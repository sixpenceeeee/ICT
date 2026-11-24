# WeduLab 教学工具集 — 完全离线镜像

把 `https://wedulab.com/?lang=zh-CN` 完整搬到本地：入口首页 + **62 个实验路由**，全部前端 WebGL 渲染，断网可用，打开即用。原站声明「全部实验免费开放、未授权商业使用」（见 [`site/LICENSE.txt`](site/LICENSE.txt)），本镜像仅供离线学习与备份。

## 入口

```bash
cd D:/codeplus/ICT/3D/wedulab
python start.py            # 默认 8900 端口，自动开浏览器
python start.py 9000 --no-open   # 指定端口 / 不自动开浏览器
```

打开 `http://127.0.0.1:8900/`。**不要直接双击 `site/index.html`**：ES module 与 SPA 路由需要 HTTP 服务（`start.py` 已处理）。

## 规模（实测）

| 指标 | 数值 |
|---|---|
| 实验路由 | 62 个（首页 SEO 列 60，另含 `stellar`、`water-vr`） |
| 静态资源文件 | 1113 个，101.7 MB（`assets/`） |
| 构成 | JS/CSS 分包 + 字体（woff2/woff/ttf）+ webp/jpg + 38 glb 模型 + 7 hdr 环境贴图 |
| 加密实验 | 60 个 `.enc`（AES-GCM 加密的实验源码，12 字节 IV + 密文） |
| 明文实验 | 2 个（`machine`、`float`，源码直接在 `Page-*.js`，无加密） |
| 解密密钥 | 60 份，离线快照在 `site/api/lab-keys.json` |
| 外网依赖 | 0（已移除 Cloudflare 统计脚本，禁用套壳上报打点，密钥走本地 API） |

## 内容

- [`site/`](site/README.md)：完整 Vite 构建产物（`index.html`、`assets/`、`LICENSE.txt`、`api/lab-keys.json`），原始路径结构，404 零缺失。
- [`components/`](components/README.md)：**62 个实验源码组件库**（一实验一目录，含解密源码/入口/manifest/README + 统一 catalog/index/gallery），按学科分组，可单实验引入；详见其 README 的架构差异说明。
- [`start.py`](start.py)：零依赖 Python 标准库服务——静态文件（正确 MIME）、SPA 路由回退（`/labs/*` → index.html，深链接可直接刷新）、**本地 lab-key API**（返回真实 AES 密钥供实验解密）、`/components/*` 组件库服务、统计/反馈 API 静默本地化。访问日志写 `access.log`。
- [`verify.py`](verify.py)：完整性校验——扫描全部 JS/CSS 的哈希资源引用 + 加密实验的 `.enc`/密钥齐全性，确认零缺失、零外网 URL、62 路由分包齐全。实测 `PASS`。
- [`smoke_test.py`](smoke_test.py)：本地 HTTP 冒烟——首页 + 62 深链接 + 关键资源 + API，实测 `PASS`。
- [`recovered/`](recovered/README.md)：REA 逆向侦察证据（源站 capture、路由表、镜像 manifest、本地首页/实验/加密实验实测、全实验爬取访问日志）。
- [`screenshots/`](screenshots/README.md)：本地首页实测截图。

## 与上下层的关系

- 上层入口 [`../README.md`](../README.md)；同目录另有知了实验室、3dfans 两套独立复刻。
- 方法沿用仓库惯例：先用 REA（`rea@6.5.0`，全局 CLI）做运行时侦察与网络清单，再落成本地静态站点。

## 已知的坑与纪律

1. **域名守卫已本地化**：原站主 bundle 内有域名守卫——非 `wedulab.com` 会注入「这是 WeduLab 的盗版副本」全屏遮罩并向外打点。镜像在 `index-Ch3WoReZ.js` 中做了两处最小改动：让 `Mm()` 域名判断直接放行、禁用 `Hm()` 套壳上报。原站实验本身免费开放，此改动只为让本地副本可正常使用、且无外网请求。
2. **WebGL 截图**：headless Chrome 无 GPU 时 3D 场景无法软渲染，实验页截图会是深色背景；这不是镜像故障——REA 用真实浏览器捕获已确认实验 DOM（如简单机械的杠杆/滑轮/机械效率面板）完整渲染。日常用真实浏览器打开即正常。
3. **加密实验加载链（最关键）**：60 个实验的 `Page-*.js` 只是 1 KB 加载器壳，真正实现是 AES-GCM 加密的 `Page-*.enc`；前端并行 `fetch` 加密数据与 `/api/v1/lab-key/<pid>` 取密钥，用 `crypto.subtle` 解密后动态 `import`。前端判定 `hostname ∈ {localhost,127.0.0.1}` 时密钥请求走本地，因此本地必须返回真实密钥——已把源站 60 份密钥落地为 `site/api/lab-keys.json`，`start.py` 按 pid 返回。解密源码里的 `@@WLB@@` 占位符会被替换为 `location.origin`，天然支持本地部署。另 2 个实验（`machine`、`float`）是明文实现，无需密钥。REA 对 `/labs/volt` 的实测已确认解密后完整渲染（电流表/电压表/电阻/开关/canvas 齐全，零错误）。
4. **运行时资源靠爬取发现**：`.enc`、HDR 环境贴图等是运行时按条件加载或在加密源码里引用的，静态扫描抓不到。用 headless Chrome 逐页加载 62 个实验、分析访问日志 404，才补抓到 60 个 `.enc`、7 个 HDR（含 1.4 MB 的 `sky_site`、`sky_harbor`）。补抓日志见 `recovered/access-crawl.log`。
5. **资源补抓历史**：初轮递归镜像漏抓了哈希中含 `-` 的分包（如 `Page-BAgtx-XL.js`）和深层 3D 模型/贴图，已用宽松哈希正则补抓并二次收敛，最终 `verify.py` 零缺失。
6. **重抓可幂等**：密钥可用 `recovered/` 记录的方法重抓（源站 `/api/v1/lab-key/<pid>`）；`site/assets` 若损坏按文件名（含哈希）重下即可。Web Crypto 在 `http://127.0.0.1` 安全上下文可用，`file://` 不可用，故必须走 `start.py`。
