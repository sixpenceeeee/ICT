# -*- coding: utf-8 -*-
"""
llm.py —— 大模型调用的统一封装（零第三方依赖，只用 Python 自带的库）

这个文件只做一件事：把"一段对话"发给大模型，把"模型的回复"拿回来。
不管你后面用的是 DeepSeek、GLM 还是华为云 MaaS，只要它兼容 OpenAI 的接口格式，
改一下 .env 里的三个值就能切换，业务代码一个字都不用动。
"""

import http.client
import json
import os
import socket
import ssl
import sys
import time
import urllib.error
import urllib.request

# ============ 1. 配置 ============

# 没有配 API key 时，用这段假数据让流程依然能跑通（方便你先看懂结构）
MOCK_REPLY = """{
  "学科": "物理",
  "年级": "初中九年级",
  "实验名称": "欧姆定律",
  "实验主题": "欧姆定律：电压、电阻与电流的关系",
  "学习目标": [
    "理解电压是推动电流的原因，电阻是对电流的阻碍",
    "能通过调节滑动变阻器改变电阻，观察电流变化",
    "能用 I=U/R 解释观察到的现象"
  ],
  "核心变量": [
    {"名称": "电压 U", "范围": "1~6 V", "单位": "V"},
    {"名称": "电阻 R", "范围": "5~50 Ω", "单位": "Ω"}
  ],
  "交互要求": [
    "拖动滑块改变电压和电阻，实时刷新电流数值",
    "用柱状图直观对比电流大小",
    "电流过大时给出安全提示"
  ],
  "技术要点": "单文件 HTML，用原生 JS 计算并绘制 Canvas 图表，不依赖任何 CDN",
  "风险点": ["电压过高可能烧毁元件，需要上限提示", "避免出现真实导线连接的操作引导"]
}"""


def load_env(path=None):
    """读取同目录下的 .env 文件，把里面的键值对塞进环境变量。

    不装 python-dotenv 也能用，就十几行。已存在的环境变量优先级更高。
    """
    if path is None:
        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
    if not os.path.exists(path):
        return
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip('"').strip("'")
            # 不覆盖外部已经设置好的环境变量
            os.environ.setdefault(key, value)


def get_config():
    """从环境变量里读出三样东西：密钥、接口地址、模型名。"""
    return {
        "api_key": os.getenv("LLM_API_KEY", "").strip(),
        # 默认用 DeepSeek 做本地调试（便宜、稳定），换成华为云 MaaS 只改这里
        "base_url": os.getenv("LLM_BASE_URL", "https://api.deepseek.com/v1").rstrip("/"),
        "model": os.getenv("LLM_MODEL", "deepseek-chat").strip(),
    }


# ============ 2. 网络层：会重试，也会换路 ============
#
# 为什么要这一层：2026-11-23 跑「探究二力平衡」时挂在这里——
#     SSL: UNEXPECTED_EOF_WHILE_READING
# 排查结论是**网络瞬时抖动**，不是配置错：同一个 key、同一个 base_url，
# 过几分钟再调就正常回了「你好」。可原来的代码一次失败就 raise，
# 整条流水线中止，一次抖动废掉一次生成。
#
# 还有一个 Windows 特有的坑：urllib 会读注册表里的系统代理（如 127.0.0.1:7897），
# 于是 Python 走代理，而 git bash 里的 curl 不读注册表、走直连——两边表现不一致，
# 很容易误判成「Python 坏了」。国内模型的 base_url 往往直连更稳，
# 所以这里备好「代理 / 直连」两条路线，TLS 握手失败就换一条再试。

# 这些异常属于「再试一次可能就好」，不是配置问题
_TRANSIENT_EXC = (
    ssl.SSLError,
    ssl.SSLEOFError,
    socket.timeout,
    TimeoutError,
    ConnectionResetError,
    ConnectionAbortedError,
    ConnectionRefusedError,
    http.client.RemoteDisconnected,
    http.client.IncompleteRead,
    OSError,
)

# 值得重试的 HTTP 状态：限流 + 网关/服务端临时故障
_RETRY_HTTP = {408, 429, 500, 502, 503, 504}


def _brief(e):
    """把异常压成一行，便于在重试提示里显示。"""
    msg = str(getattr(e, "reason", "") or e)
    return msg.replace("\n", " ")[:90]


def _is_transient(exc):
    """这次失败值不值得再试一次。"""
    if isinstance(exc, urllib.error.HTTPError):
        return exc.code in _RETRY_HTTP
    if isinstance(exc, urllib.error.URLError):
        return isinstance(exc.reason, _TRANSIENT_EXC)
    return isinstance(exc, _TRANSIENT_EXC)


def _routes():
    """可尝试的路线：[(说明, opener), ...]。有系统代理就先代理，再直连。"""
    try:
        proxies = urllib.request.getproxies()
    except Exception:
        proxies = {}
    out = []
    if proxies.get("https") or proxies.get("http"):
        out.append(("系统代理 " + (proxies.get("https") or proxies.get("http")),
                    urllib.request.build_opener()))
    out.append(("直连", urllib.request.build_opener(urllib.request.ProxyHandler({}))))
    return out


def _post(req_factory, timeout, retries):
    """发出请求，带重试与换路；返回解析后的 JSON。"""
    routes = _routes()
    total = max(1, retries) * len(routes)
    last = None
    for attempt in range(1, total + 1):
        label, opener = routes[(attempt - 1) % len(routes)]
        try:
            with opener.open(req_factory(), timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if not _is_transient(e):
                raise                      # 401/403/400 是配置问题，重试没意义
            last = e
            detail = "HTTP %s" % e.code
        except Exception as e:
            if not _is_transient(e):
                raise
            last = e
            detail = "%s: %s" % (type(e).__name__, _brief(e))
        if attempt < total:
            wait = min(8.0, 1.5 ** (attempt - 1))
            sys.stderr.write("   [重试 %d/%d] %s 失败（%s），%.1fs 后换路重试\n"
                             % (attempt, total - 1, label, detail, wait))
            time.sleep(wait)
    raise last if last is not None else RuntimeError("请求失败，但没有捕获到异常")


def _network_hint(cfg, exc):
    """重试全部失败后，给一条能直接照做的排查建议。"""
    lines = [
        "网络请求失败，已自动重试 %s 次仍不通。" % os.getenv("LLM_MAX_RETRIES", "3"),
        "  接口地址：%s" % cfg["base_url"],
        "  模型名：%s" % cfg["model"],
        "  最后一次错误：%s: %s" % (type(exc).__name__, _brief(exc)),
        "",
        "按顺序排查（每步都能 10 秒内确认）：",
        "  1) 代理：系统代理开着但代理软件没启动，最常表现为 TLS 握手被掐断。",
        "     先试关掉代理（或让代理规则直连这个域名）再跑一次。",
        "  2) 自己验一下线路：python llm.py 会打印配置并做一次真实调用。",
        "  3) 地址末尾要带 /v1（如 .../compatible-mode/v1），不要带斜杠结尾。",
        "  4) key 与模型名要匹配：key 是哪个平台的，就要用那个平台开通的模型。",
    ]
    return "\n".join(lines)


# ============ 3. 核心：发一次 HTTP 请求 ============

def call_llm(messages, temperature=0.3, timeout=120, max_tokens=None, retries=None):
    """把 messages 发给大模型，返回 (文本结果, 是否是假数据)。

    messages 是一个列表，格式就是 OpenAI 的标准格式：
        [{"role": "system", "content": "你是..."},
         {"role": "user",   "content": "帮我..."}]

    max_tokens 一定要在生成大段内容（例如整个 HTML）时显式给足。
    不传的话走平台默认值（DeepSeek 是 4096），一个完整教学页面很容易被截断，
    表现就是"输出到一半没了"，然后校验报"结尾不是 </html>"。

    retries：网络失败时最多试几轮（每轮会换一条路线：代理 ↔ 直连）。
    也可以用环境变量 LLM_MAX_RETRIES 统一改，默认 3。
    """
    cfg = get_config()

    # 没配 key → 走假数据模式，保证第一次运行能看到完整效果
    if not cfg["api_key"]:
        return MOCK_REPLY, True

    # 准备请求体：模型名 / 对话内容 / 随机性
    payload = {
        "model": cfg["model"],
        "messages": messages,
        "temperature": temperature,
    }
    if max_tokens:
        payload["max_tokens"] = max_tokens

    body_bytes = json.dumps(payload, ensure_ascii=False).encode("utf-8")

    def make_req():
        # 每次重试都要新的 Request：body 被读过一次就不能再用
        return urllib.request.Request(
            url=cfg["base_url"] + "/chat/completions",
            data=body_bytes,
            headers={
                "Content-Type": "application/json",
                "Authorization": "Bearer " + cfg["api_key"],
            },
            method="POST",
        )

    if retries is None:
        try:
            retries = int(os.getenv("LLM_MAX_RETRIES", "3"))
        except ValueError:
            retries = 3

    try:
        body = _post(make_req, timeout, retries)
    except urllib.error.HTTPError as e:
        detail = e.read().decode("utf-8", "ignore")[:500]
        raise RuntimeError(
            "调用失败，HTTP %s\n返回内容：%s\n\n"
            "常见原因：key 不对 / 模型名写错 / 这个模型没开通 / base_url 少了 /v1" % (e.code, detail)
        )
    except Exception as e:
        raise RuntimeError(_network_hint(cfg, e))

    # 标准的 OpenAI 返回结构里，正文在 choices[0].message.content
    choice = body["choices"][0]
    content = choice["message"]["content"]

    # 截断是生成类任务最常见的静默失败：接口不报错，但内容只出来一半。
    # 必须把 finish_reason 打出来，否则你只会看到"校验不通过"却不知道为什么。
    if choice.get("finish_reason") == "length":
        usage = body.get("usage") or {}
        sys.stderr.write(
            "   [警告] 输出被截断：finish_reason=length，已输出 %d 字符 / %s tokens。\n"
            "          处理办法：调大 max_tokens，或在提示词里压缩篇幅要求。\n"
            % (len(content), usage.get("completion_tokens", "?"))
        )

    return content, False


# ============ 4. 自检：出问题先跑这个 ============
# 用法（在 01_single_agent 目录下）：python llm.py

if __name__ == "__main__":
    load_env()
    c = get_config()
    print("配置文件：%s" % (".env" if os.path.exists(
        os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")) else "（未找到 .env，用默认值）"))
    print("  api_key  ：%s" % ("已设置（%d 位）" % len(c["api_key"]) if c["api_key"] else "未设置 → 会返回假数据"))
    print("  base_url ：%s" % c["base_url"])
    print("  model    ：%s" % c["model"])
    try:
        routes = urllib.request.getproxies()
        print("  系统代理 ：%s" % (routes.get("https") or routes.get("http") or "无"))
    except Exception:
        pass
    print()
    if not c["api_key"]:
        print("没有 key，跳过真实调用。")
        sys.exit(0)
    print("发一次最小请求……")
    t0 = time.time()
    try:
        txt, mock = call_llm([{"role": "user", "content": "只回复两个字：你好"}],
                             temperature=0, timeout=30, max_tokens=20)
    except Exception as e:
        print("\n[失败] %s" % e)
        sys.exit(1)
    print("[成功] 耗时 %.1fs，模型回复：%s" % (time.time() - t0, txt.strip()[:50]))
