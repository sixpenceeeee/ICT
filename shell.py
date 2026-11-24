# -*- coding: utf-8 -*-
"""
shell.py —— 平台外壳装配器（把「模型生成的内容」装进「师伴」外壳）

为什么要有这一层，而不是让模型直接吐完整 HTML：
    外壳（页眉 / 右侧图标栏 / 页脚 / 三个弹窗）必须 30 个页面长得完全一样，
    交给模型每次重写，一定会漂移——今天少个页脚，明天导航跑到页眉上去。
    所以拆成两半：模型只写「六区域内容」，外壳由本模块用固定模板拼上去。

一句话：模型负责「实验对不对」，这里负责「页面像不像同一个产品」。

对外接口：
    secs = parse_sections(text)          # 从模型回复里切出六段 + 附加 CSS/JS
    problems = check_sections(secs)      # 缺哪几块（缺了就退回让模型补）
    html = render(title, secs)           # 套壳，得到可直接打开的完整 HTML
    out = deliver(html, title, out_dir)  # 落盘成「一个案例一个文件夹」+ zip

命令行：
    python shell.py build 内容片段.txt --title 平面截正方体 --out deliver/
"""

import argparse
import io
import json
import os
import re
import shutil
import zipfile

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRAME_DIR = os.path.join(BASE_DIR, "frame")
SHELL_PATH = os.path.join(FRAME_DIR, "shell.html")
NORMAL_CSS = os.path.join(FRAME_DIR, "normal.css")   # 平台阅读规范（后置强制层）
TYPO_JS = os.path.join(FRAME_DIR, "typo.js")         # 字号兜底（运行时抬到 --pf-fs-min 以上）

# 六个区域的固定顺序与名称，和规范第 1 节一一对应
SECTIONS = [
    ("1", "① 实验信息"),
    ("2", "② 演示画布"),
    ("3", "③ 参数与操作"),
    ("4", "④ 结果与反馈"),
    ("5", "⑤ 实验记录"),
    ("6", "⑥ 教学说明"),
]

# 每个区域至少要有的东西（用于判断模型是不是只写了个空壳）
SECTION_MUST_HAVE = {
    "2": ["<canvas", "<svg"],        # 演示区必须有画布
    "3": ["<input", "<button", "<select"],
    "4": ["exp-formula", "exp-read"],  # 必须有读数与代入式
    "5": ["<table", "<thead", "<tr"],
}


# ============================================================ 解析

_TAG = r"<!--\s*%s\s*-->"


def _split_by_tags(text):
    """按 <!--1--> … <!--6--> 切段。容忍空格、全角括号等写法差异。"""
    positions = []
    for key, _ in SECTIONS:
        m = re.search(r"<!--\s*[\[【(（]?\s*%s\s*[\]】)）]?\s*-->" % key, text)
        if m:
            positions.append((key, m.start(), m.end()))
    if not positions:
        return {}
    positions.sort(key=lambda x: x[1])

    out = {}
    for i, (key, start, end) in enumerate(positions):
        stop = positions[i + 1][1] if i + 1 < len(positions) else len(text)
        out[key] = text[end:stop].strip()
    return out


def parse_sections(text):
    """把模型回复整理成 {'1':..., '6':..., 'css':..., 'js':...}。

    兼容三种写法：
        1) 标准：<!--1--> … <!--6-->，另有 <!--CSS--> / <!--JS-->
        2) 把 <style> / <script> 混在正文里 —— 自动抽出来放到 css / js
        3) 直接吐完整 HTML —— 从 <main> 里取 .exp-wrap 的内层，尽量抢救
    """
    text = (text or "").strip()
    text = re.sub(r"^```(?:html)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text).strip()

    # 完整 HTML 兜底：只取内容区
    if "<!doctype" in text.lower() or "<html" in text.lower():
        m = re.search(r'<div class="exp-wrap">(.*?)</div>\s*</main>', text, re.S)
        if m:
            text = m.group(1)

    # 先抽 CSS / JS，避免里面的 <!-- --> 干扰切段
    css, js = "", ""
    m = re.search(r"<!--\s*CSS\s*-->(.*?)(?=<!--\s*(?:JS|1)\s*-->|$)", text, re.S)
    if m:
        css = re.sub(r"</?style[^>]*>", "", m.group(1)).strip()
        text = text[:m.start()] + text[m.end():]
    m = re.search(r"<!--\s*JS\s*-->(.*)$", text, re.S)
    if m:
        js = re.sub(r"</?script[^>]*>", "", m.group(1)).strip()
        text = text[:m.start()]

    # 正文里残留的 <style>/<script> 也收走
    for block in re.findall(r"<style[^>]*>(.*?)</style>", text, re.S | re.I):
        css = (css + "\n" + block).strip()
    text = re.sub(r"<style[^>]*>.*?</style>", "", text, flags=re.S | re.I)
    for block in re.findall(r"<script[^>]*>(.*?)</script>", text, re.S | re.I):
        js = (js + "\n" + block).strip()
    text = re.sub(r"<script[^>]*>.*?</script>", "", text, flags=re.S | re.I)

    secs = _split_by_tags(text)
    secs["css"] = css
    secs["js"] = js
    return secs


def check_sections(secs):
    """返回问题清单；空清单表示六块齐全且每块都有该有的东西。"""
    problems = []
    for key, name in SECTIONS:
        body = (secs.get(key) or "").strip()
        if not body:
            problems.append("缺少「%s」区域（用 <!--%s--> 标记）" % (name, key))
            continue
        must = SECTION_MUST_HAVE.get(key)
        if must and not any(tag in body for tag in must):
            problems.append("「%s」区域内容不完整，至少要有 %s 之一"
                            % (name, " / ".join(must)))
    if not (secs.get("js") or "").strip():
        problems.append("缺少脚本（用 <!--JS--> 标记，页面交互全靠它）")
    return problems


def strip_stage_explanatory_text(body):
    """演示区只保留图形本身，不把图注/状态说明排在画布下方。"""
    body = body or ""
    # 不同页面模板使用了不同的 caption 类名；只处理 ② 区字符串，
    # 因而不会误删 ④ 结果与 ⑥ 教学说明中的解释文字。
    return re.sub(
        r"<(?P<tag>[a-z][\w:-]*)\b(?=[^>]*\bclass\s*=\s*['\"][^'\"]*"
        r"(?:caption|exp-canvas-tip|exp-note)[^'\"]*['\"])[^>]*>.*?</(?P=tag)>",
        "",
        body,
        flags=re.I | re.S,
    ).strip()


# ============================================================ 渲染

def _read(path):
    with io.open(path, encoding="utf-8") as f:
        return f.read()


def _read_soft(path):
    return _read(path) if os.path.exists(path) else ""


# ---------------------------------------------------------------- 页眉标题
# 「实验主题」是给下游 Agent 看的描述（往往一整句，带条件、带结论），
# 直接塞进蓝色条会把页眉撑成两行还得省略号。所以这里统一缩成「实验名字」：
#   用平面截正方体所得截面形状随平面位置与倾斜角度变化的规律 → 平面截正方体
#   铁与硫酸铜溶液发生置换反应，生成铜和硫酸亚铁，验证金属活动性顺序 → 铁与硫酸铜溶液反应
# 需求 Agent 若给出了「实验名称」字段就直接用，这里只负责兜底。

TITLE_MAX = 16

# 只去「怎么做的」这类工具性动词；探究/观察/验证 本身就是实验名的一部分
_LEAD_VERB = ("用", "通过", "利用", "借助")
_CUTS = ("：", ":", "——", "，", ",", "；", ";", "。")
# 出现这些词，后面的内容都是「怎么变的」，不属于名字
_TAILS = ("所得", "随", "并", "的规律", "的探究", "的过程")


def short_title(text, limit=TITLE_MAX):
    """把一句「实验主题」压成能放进蓝色条的实验名字。"""
    s = re.sub(r"\s+", "", (text or "").strip())
    s = re.sub(r"^师伴\s*[-－—]\s*", "", s)
    s = s.strip("《》\"'“”")
    if not s:
        return "教学资源"

    # 1) 有冒号时，冒号前通常就是主标题
    for sep in ("：", ":"):
        if sep in s:
            head = s.split(sep)[0].strip()
            # 冒号前够长就直接当名字（欧姆定律：电压、电阻… → 欧姆定律）
            if 3 <= len(head) <= limit:
                return head
            # 太短（浮力：…）说明「浮力」是泛指，整句又不超长就整句留着
            if len(s) <= limit:
                return s
            s = head
            break

    # 2) 只取第一分句
    for sep in _CUTS:
        if sep in s:
            s = s.split(sep)[0]

    # 3) 「发生置换反应」→「反应」，既去掉冗词又能留住实验类型
    s = s.replace("发生置换反应", "反应").replace("发生反应", "反应")

    # 4) 砍掉描述性尾巴
    for t in _TAILS:
        pos = s.find(t)
        if pos >= 3:
            s = s[:pos]

    # 5) 去掉开头的动词，但剩下的部分得够长（「测量浮力」不能只剩「浮力」）
    changed = True
    while changed:
        changed = False
        for v in _LEAD_VERB:
            if s.startswith(v) and len(s) - len(v) >= 4:
                s = s[len(v):]
                changed = True
                break

    s = s.strip("的与和及、， ")
    if len(s) > limit:
        s = s[:limit].rstrip("的与和及、， ")
    return s or "教学资源"


def strip_exp_name(html):
    """① 区不再重复实验名称 —— 名字只在页眉出现一次。

    模型爱在 ① 区写 <h2 class="exp-name">xxx</h2>，和页眉重复一遍。
    这里直接摘掉整个节点（不是 display:none），免得屏幕阅读器念两遍。
    """
    if not html:
        return html or ""
    return re.sub(
        r'<([a-zA-Z0-9]+)[^>]*\bclass\s*=\s*(["\'])[^"\']*\bexp-name\b[^"\']*\2[^>]*>.*?</\1>',
        "", html, flags=re.S | re.I)


def strip_info_metadata(html):
    """Remove the optional source/experiment-metadata paragraph from ①.

    The information header is intentionally limited to subject/grade tags and
    learning goals.  Older subject templates and model-produced pages could
    inject a ``来源：…`` or ``实验性质：…来源：…`` paragraph at this position;
    stripping it at the shell boundary keeps every generated page consistent.
    """
    if not html:
        return html or ""
    return re.sub(
        r'<p[^>]*>\s*(?:实验性质：[^<]*来源：[^<]*|来源：[^<]*)\s*</p>',
        "", html, flags=re.S | re.I)


# ---------------------------------------------------------------- 共享绘图层
# 统一质感分三层：
#   vis.js    —— 全学科共用的视觉原语（玻璃器皿/立体实体/光影/标注）
#   <学科>.js —— 该学科的固定版面（浮力、光具座、立方体截面、显微镜、地球、流程图）
#   页面 JS   —— 只给状态量和读数，不画版面
# 这里按学科把需要的层内联进 HTML，保持「单文件、断网可跑」。
VIS_LIB = os.path.join(FRAME_DIR, "vis.js")
CHEM_LIB = os.path.join(FRAME_DIR, "chem.js")

# 学科 → 场景库。chem.js 自带画布实现（历史原因），不依赖 vis.js；
# 其余库都建立在 vis.js 之上。
SCENE_LIBS = {
    "化学": "chem.js",
    "物理": "phys.js",
    "数学": "math.js",
    "生物": "bio.js",
    "地理": "geo.js",
    "信息": "cs.js",
    "编程": "cs.js",
    "算法": "cs.js",
}
# 页面 JS 里直接调用的库名，用于正文没写学科时的兜底判断
CALL_HINTS = [
    ("COMPONENTS3D.", "components3d_bundle.js"),
    ("COMPONENT_CONTROLLERS.", "components3d_bundle.js"),
    ("EDU_MODEL.", "model.js"),
    ("CIRCUIT_PAGE.", "circuit_page_bundle.js"),
    ("OPTICS3D.", "optics3d_bundle.js"),
    ("FE_CUSO4_3D.", "fe_cuso4_3d_bundle.js"),
    ("CIRCUIT.", "circuit_solver.js"),
    ("CHEMSOLVER.", "chem_solver.js"),
    ("BIOSOLVER.", "supplement_solver.js"),
    ("GEOSOLVER.", "supplement_solver.js"),
    ("CSSOLVER.", "supplement_solver.js"),
    ("DISPLAYRULES.", "supplement_solver.js"),
    ("CHEM.", "chem.js"), ("PHYS.", "phys.js"), ("MATH.", "math.js"),
    ("MATHPAGE.", "math_page.js"),
    ("BIO.", "bio.js"), ("GEO.", "geo.js"), ("CS.", "cs.js"),
]


def _component_bundle(name):
    """Return offline bundles for the imported circuit/optics components.

    The teammate's components are deliberately kept as their original files;
    the shell only concatenates them at delivery time so generated pages stay
    single-file and do not depend on a local ``frame/`` directory.  The
    circuit page also stores editor sources in inert script nodes because its
    enlarge button serialises those sources into the standalone editor window.
    """
    if name == "circuit_page_bundle.js":
        paths = {
            "core": os.path.join(FRAME_DIR, "circuit", "core.js"),
            "apparatus": os.path.join(FRAME_DIR, "circuit", "apparatus.js"),
            "editor": os.path.join(FRAME_DIR, "circuit", "editor.js"),
            "page": os.path.join(FRAME_DIR, "circuit", "page.js"),
            "catalog": os.path.join(FRAME_DIR, "circuit", "catalog.json"),
        }
        sources = {key: _read(path) for key, path in paths.items()}
        inert = "(function(){var d=document,sources=" + json.dumps(sources, ensure_ascii=False) + ";"
        inert += "Object.keys(sources).forEach(function(k){var n=d.createElement('script');"
        inert += "n.type='text/plain';n.id='circuit-'+k;n.textContent=sources[k];d.body.appendChild(n);});})();"
        return "\n".join((sources["core"], sources["apparatus"], inert, sources["page"]))
    if name == "optics3d_bundle.js":
        paths = (
            os.path.join(FRAME_DIR, "optics", "vendor", "three.r118.js"),
            os.path.join(FRAME_DIR, "optics_solver.js"),
            os.path.join(FRAME_DIR, "optics3d.js"),
        )
        return "\n".join(_read(path) for path in paths)
    if name == "fe_cuso4_3d_bundle.js":
        paths = (
            os.path.join(FRAME_DIR, "optics", "vendor", "three.r118.js"),
            os.path.join(FRAME_DIR, "fe_cuso4_3d.js"),
        )
        # Three.js is a trusted, local runtime rather than model-generated page
        # code. Keep an explicit boundary so review scanners can exclude the
        # vendor comments/compatibility helpers from generic source heuristics.
        return "/*__TRUSTED_OFFLINE_RUNTIME_START__*/\n" + "\n".join(_read(path) for path in paths) + "\n/*__TRUSTED_OFFLINE_RUNTIME_END__*/"
    if name == "components3d_bundle.js":
        # 使用系统交付目录中的本地构建产物。它是在开发阶段从组件库
        # 生成的 JS/CSS 快照，交付和生成时不再读取 gallery HTML。
        runtime_path = os.path.join(FRAME_DIR, "components3d_runtime.js")
        workspace_css_path = os.path.join(FRAME_DIR, "components3d_runtime.css")
        if not os.path.exists(runtime_path):
            return ""
        runtime_source = _read(runtime_path)
        # Formal apparatus components added after the checked-in runtime snapshot.
        # Keep these as real runtime modules (Component + manifest + mount), not
        # declarative fallback geometry, so strict assembly can resolve them by id.
        formal_apparatus = r'''
function xFormalSpringBody({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,stretch:o=.6,coils:n=12,radius:a=.08,...i}){let l=Array.from({length:n},(u,p)=>y.tor([a,.009,8,24],{key:"coil"+p,at:[0,.2+p/(Math.max(1,n-1))*.9*(.72+o*.28),0],rot:[Math.PI/2,0,0],kind:"steel"}));return U({position:t,rotation:e,scale:r,...i},...l,y.cyl([.018,.018,.12,12],{at:[0,.14,0],kind:"steel"}),y.cyl([.018,.018,.12,12],{at:[0,1.08+o*.25,0],kind:"steel"}))}
function xFormalIronClamp({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,...o}){return U({position:t,rotation:e,scale:r,...o},y.box([.34,.08,.14],{at:[0,0,0],kind:"brass"}),y.box([.08,.2,.14],{at:[-.12,.12,0],kind:"brass"}),y.box([.08,.2,.14],{at:[.12,.12,0],kind:"brass"}))}
function xFormalPointer({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,length:o=.8,...n}){return U({position:t,rotation:e,scale:r,...n},y.cyl([.018,.018,o,12],{at:[o/2,0,0],rot:[0,0,Math.PI/2],kind:"red"}))}
function xFormalSuspensionLine({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,length:o=.5,...n}){return U({position:t,rotation:e,scale:r,...n},y.cyl([.009,.009,o,10],{at:[0,-o/2,0],kind:"steel"}),y.tor([.035,.006,8,16],{at:[0,-o,0],rot:[Math.PI/2,0,0],kind:"steel"}))}
function xFormalModule(t,e,r,o,n){let a={id:t,exportName:e,zhName:n,category:"mechanics",categoryZh:"力学与测量",discipline:"physics",sourceSymbol:null,author:"formal",description:o,defaults:{},propsSchema:[],showBench:!1,needsTime:!1,interactiveToggle:null,camera:[2.4,2.4,4.2],target:[0,.8,0],usedInCount:0,usedInExperiments:[],entry:"./index.js",componentModule:"./component.js"};return{Component:r,[e]:r,Viewport3D:E,default:r,manifest:a,mount:(t,e={})=>z(r,a,t,e)}}
var xFormalSpringBodyModule=xFormalModule("spring-body","SpringBody",xFormalSpringBody,"独立螺旋弹簧本体","弹簧本体"),xFormalIronClampModule=xFormalModule("iron-clamp","IronClamp",xFormalIronClamp,"独立铁夹本体","铁夹"),xFormalPointerModule=xFormalModule("pointer","Pointer",xFormalPointer,"独立水平指针","水平指针"),xFormalSuspensionLineModule=xFormalModule("suspension-line","SuspensionLine",xFormalSuspensionLine,"连接测力计与金属块的悬挂细线","悬挂细线");
'''
        formal_apparatus = formal_apparatus.replace("\n+", "\n")
        formal_marker = "var Not={"
        if formal_marker in runtime_source and '"spring-body":xFormalSpringBodyModule' not in runtime_source:
            runtime_source = runtime_source.replace(
                formal_marker,
                formal_apparatus + 'var Not={"spring-body":xFormalSpringBodyModule,"iron-clamp":xFormalIronClampModule,"pointer":xFormalPointerModule,"suspension-line":xFormalSuspensionLineModule,'
            , 1)
        # The checked-in runtime is a bundled snapshot.  Keep the source
        # component's boolean-friendly contract in the snapshot too: the
        # particle primitive calls active() every frame, while scene assembly
        # metadata quite correctly supplies active: true/false.
        runtime_source = runtime_source.replace(
            'function ox({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,time:o,from:n=[-1,.9,0],to:a=[1,.9,0],active:i=!0,count:l=10,...u}){let p=C.useRef(0);return C.createElement("group",{position:t,rotation:e,scale:r},C.createElement(Sy,{...u,time:o??p,from:n,to:a,active:i,count:l}))}',
            'function ox({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,time:o,from:n=[-1,.9,0],to:a=[1,.9,0],active:i=!0,count:l=10,...u}){let p=C.useRef(0),h=typeof i=="function"?i:()=>!!i;return C.createElement("group",{position:t,rotation:e,scale:r},C.createElement(Sy,{...u,time:o??p,from:n,to:a,active:h,count:l}))}'
        )
        # Match the source particle primitive's irregular boiling motion in
        # the bundled snapshot used by generated single-file pages.
        runtime_source = runtime_source.replace(
            'let v=(t.current*(u==="sparks"?2:.45)+b*.61803398875)%1,S=b*2.39996323,_=Math.sin(S)*a*(.25+b%7/9),k=v*f,j=Math.cos(S)*a*(.25+b%5/7),I=.02+b%4*.006;',
            'let A=Math.sin(b*12.9898+7.1)*.5+.5,B=Math.sin(b*78.233+2.4)*.5+.5,v=(t.current*(u==="sparks"?2:.45)*(.82+A*.36)+B)%1,S=b*12.9898+7.1,R=(.26*v+.74*v*v)*(.84+B*.3),_=Math.sin(S)*a*(.16+.72*A)+Math.sin(t.current*.72+S)*a*.16,k=R*f,j=Math.cos(S*.87)*a*(.16+.72*B)+Math.cos(t.current*.61+S)*a*.14,I=(.012+A*.032)*(1-Math.max(0,v-.78)/.22*.45);'
        )
        # 滴定页面由化学铁架台提供夹具；组件本体保留独立预览所需的夹具，
        # 通过 includeClamp:false 支持“滴定管本体 + 外部铁架台”的真实装配。
        burette_start = runtime_source.find(
            'function zv({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,reading:o=12.5'
        )
        burette_end = runtime_source.find('}var jde={id:"burette"', burette_start)
        if burette_start >= 0 and burette_end > burette_start:
            burette_function = (
                'function zv({at:t=[0,0,0],rotation:e=[0,0,0],scale:r=1,reading:o=12.5,includeClamp:n=!0,...a}){'
                'let i=Math.max(0,Math.min(1,o/50)),l=n?['
                'y.box([.44,.04,.28],{at:[-.12,.02,0],kind:"castIron"}),'
                'y.cyl([.016,.02,1.02,16],{at:[-.3,.53,0],kind:"steel"}),'
                'y.cyl([.026,.026,.05,16],{at:[-.3,.66,0],kind:"brass"}),'
                'y.box([.28,.026,.03],{at:[-.16,.66,0],kind:"steel"}),'
                'y.box([.05,.05,.026],{at:[-.035,.66,.028],kind:"steel"}),'
                'y.box([.05,.05,.026],{at:[-.035,.66,-.028],kind:"steel"}),'
                'y.cyl([.03,.03,.02,16],{at:[-.3,.2,0],rot:[Math.PI/2,0,0],kind:"brass"})]:[];'
                'return U({position:t,rotation:e,scale:r,...a},'
                'y.cyl([.022,.022,.92,24,1,!0],{at:[0,.5,0],kind:"glass"}),'
                'y.cyl([.02,.02,.1,20,1,!0],{at:[0,.02,0],kind:"glass"}),'
                'y.cone([.02,.06,18],{at:[0,-.05,0],rot:[Math.PI,0,0],kind:"glass"}),'
                'y.tor([.022,.006,6,24],{at:[0,.96,0],rot:[Math.PI/2,0,0],kind:"glass"}),'
                'y.cyl([.026,.026,.05,20],{at:[0,.1,0],kind:"glass"}),'
                'y.cyl([.012,.012,.12,12],{at:[.08,.1,0],rot:[0,0,Math.PI/2],kind:"glass"}),'
                'y.cyl([.026,.026,.05,16],{at:[.16,.1,0],rot:[0,0,Math.PI/2],kind:"ivory"}),'
                'Array.from({length:20},(i,l)=>y.box([.04,.003,.004],{key:"bg"+l,at:[l%2===0?.012:-.012,.16+l*.038,.021],kind:"black"})), '
                'i>0&&y.cyl([.018,.018,i*.86,20],{at:[0,.1+i*.86/2,0],kind:"water",color:"#d8b9f0",opacity:.75}),l)'
                '}'
            )
            runtime_source = runtime_source[:burette_start] + burette_function + runtime_source[burette_end + 1:]
        workspace_css = _read(workspace_css_path) if os.path.exists(workspace_css_path) else ""
        # 生成页面是单文件离线 HTML，不能依赖外部 CSS；把本地构建产物
        # 内联，尤其保证 scene-shell 和 R3F canvas 获得 100% 宽高。
        workspace_style = (
            "\n(function(){var d=document; if(!d.getElementById('zl-components-workspace-css')){" 
            "var s=d.createElement('style');s.id='zl-components-workspace-css';"
            "s.textContent=" + json.dumps(workspace_css, ensure_ascii=False) + ";"
            "(d.head||d.documentElement).appendChild(s);}})();\n"
        )
        bridge = _read(os.path.join(FRAME_DIR, "components3d.js"))
        controllers_path = os.path.join(FRAME_DIR, "component_controllers.js")
        controllers = _read(controllers_path) if os.path.exists(controllers_path) else ""
        return ("/*__TRUSTED_COMPONENTS3D_START__*/\n" +
                runtime_source + workspace_style + "\n" + bridge + "\n" + controllers +
                "\n/*__TRUSTED_COMPONENTS3D_END__*/")
    return None


def _read_lib(name):
    bundled = _component_bundle(name)
    if bundled is not None:
        return bundled.strip()
    path = os.path.join(FRAME_DIR, name)
    if not os.path.exists(path):
        return ""
    return _read(path).strip()


def pick_scene_libs(js, secs):
    """判断这一页要用哪些共享库，返回 (库文件名列表, 学科名)。

    先收集页面 JS 实际调用的全部库（最可靠），再按正文补充学科库。
    """
    js = js or ""
    selected = []
    for token, lib in CALL_HINTS:
        if token in js and lib not in selected:
            selected.append(lib)
    vis_backed = {"phys.js", "math.js", "bio.js", "geo.js", "cs.js"}
    if "VIS." in js and not (set(selected) & vis_backed) and "vis.js" not in selected:
        selected.insert(0, "vis.js")
    if selected:
        return selected, "+".join(lib.replace(".js", "") for lib in selected)
    text = " ".join((secs or {}).values())
    for subject, lib in SCENE_LIBS.items():
        if subject in text:
            return [lib], subject
    return [], ""


def _with_libs(js, secs=None):
    """把共享绘图层内联进来（保持单文件离线可运行）。

    注入顺序：vis.js（原语）→ 学科场景库 → 页面自己的脚本。
    这样页面里可以直接用 VIS.xxx 拼自定义画面，也可以直接调 PHYS.floating 这类成品版面。
    """
    libs, _ = pick_scene_libs(js, secs)
    if not js and not libs:
        return js
    blocks = []
    # 所有交互页面都带一层轻量模型运行时：即使页面没有显式声明
    # EDU_MODEL，也会在 DOMContentLoaded 后自动发现控件、结果和画布，
    # 形成跨学科的 edu-model.v1 页面模型。
    model = _read_lib("model.js")
    if model:
        blocks.append(model)
    if libs:
        if "chem.js" not in libs and any(name in libs for name in ("phys.js", "math.js", "bio.js", "geo.js", "cs.js")):
            vis = _read_lib("vis.js")
            if vis:
                blocks.append(vis)
        for name in libs:
            code = _read_lib(name)
            if code:
                blocks.append(code)
    elif "VIS." in (js or ""):
        vis = _read_lib("vis.js")
        if vis:
            blocks.append(vis)
    if not blocks:
        return js
    return "\n\n".join(blocks) + "\n\n" + (js or "")


# 所有页面共用的交互兜底：越界输入给出可理解的提示，运行时异常也不把画布清空。
# 具体求解器仍可提供更精确的错误信息；这里负责保证任何页面都有可见反馈。
UI_GUARD_JS = r'''(function () {
  'use strict';
  function messageFor(input, detail) {
    if (input && input.validity && (input.validity.rangeOverflow || input.validity.rangeUnderflow ||
        input.validity.badInput || input.validity.stepMismatch)) {
      return '你输入的数值超出了允许范围，请调整后再试。';
    }
    return detail ? '当前输入无法计算，请检查参数后再试。' : '你输入的数值超出了允许范围，请调整后再试。';
  }
  function alertBox() {
    var box = document.querySelector('[data-solver-error], .exp-alert');
    if (box) return box;
    box = document.createElement('p');
    box.className = 'exp-alert';
    box.setAttribute('role', 'alert');
    box.setAttribute('aria-live', 'polite');
    box.id = 'pf-ui-alert';
    (document.getElementById('sec-result') || document.body).appendChild(box);
    return box;
  }
  function show(input, detail) {
    var box = alertBox();
    box.textContent = messageFor(input, detail);
    box.hidden = false;
    box.dataset.uiGuard = 'true';
    if (input) input.setAttribute('aria-invalid', 'true');
  }
  function clear(input) {
    if (input) input.removeAttribute('aria-invalid');
    var box = document.querySelector('[data-ui-guard="true"]');
    // 页面自己的求解器可能在同一次 input 事件里给出更具体的错误；可见时不要覆盖它。
    if (box && box.hidden) { box.textContent = ''; delete box.dataset.uiGuard; }
  }
  function check(event) {
    var input = event.target;
    if (!input || !input.matches || !input.matches('input[type="number"], input[type="range"]')) return;
    if (input.type === 'number' && !input.validity.valid) show(input, false);
    else if (input.type === 'number') clear(input);
  }
  function normalizeRangeSteps() {
    Array.prototype.forEach.call(document.querySelectorAll('input[type="range"]'), function (range) {
      if (range.getAttribute('step') && range.getAttribute('step') !== 'any') return;
      var lower = Number(range.min || 0), upper = Number(range.max || 1), span = Math.abs(upper - lower);
      if (!isFinite(span) || span <= 0) return;
      var step = Math.pow(10, Math.floor(Math.log10(span) + 1e-9) - 1);
      if (lower > 0 && lower < step) lower = step;
      range.min = String(lower);
      range.step = String(step);
    });
  }
  function bindDualControls() {
    // 公共双控件约定：number 是唯一数据源，range 仅提供拖动输入。
    // 这样数学、物理、化学、生物、地理、信息科技的页面都能用同一套同步逻辑。
    Array.prototype.forEach.call(document.querySelectorAll('input[data-solver-range-for]'), function (range) {
      if (range.dataset.pfDualBound === 'true') return;
      var target = document.getElementById(range.getAttribute('data-solver-range-for'));
      if (!target || target.type !== 'number') return;
      range.dataset.pfDualBound = 'true';
      target.dataset.pfDualBound = 'true';
      range.addEventListener('input', function () {
        target.value = range.value;
        target.dispatchEvent(new Event('input', {bubbles: true}));
      });
      range.addEventListener('change', function () {
        target.value = range.value;
        target.dispatchEvent(new Event('change', {bubbles: true}));
      });
      target.addEventListener('input', function () {
        if (target.value !== range.value && target.value !== '') {
          range.value = target.value;
        }
      });
      target.addEventListener('change', function () {
        if (target.value !== range.value && target.value !== '') {
          range.value = target.value;
        }
      });
    });
  }
  function ensureLegacyDualControls() {
    function pair(parent, number, range) {
      var wrap = parent.querySelector('.exp-control-pair');
      if (!wrap) {
        wrap = document.createElement('span');
        wrap.className = 'exp-control-pair';
        parent.insertBefore(wrap, number || range);
      }
      wrap.appendChild(number);
      wrap.appendChild(range);
    }
    var ranges = Array.prototype.slice.call(document.querySelectorAll('input[type="range"]'));
    Array.prototype.forEach.call(document.querySelectorAll('input[type="number"]'), function (number) {
      // 新版完整场景模板已经提供了 data-gallery-range-for；如果数字框
      // 已经位于带 range 的双控件容器中，也不能再次补一套旧版控件。
      var existingPair = number.closest && number.closest('.exp-control-pair');
      if (!number.id || document.querySelector('input[data-solver-range-for="' + number.id + '"]') ||
          (existingPair && existingPair.querySelector('input[type="range"]'))) return;
      var parent = number.parentElement;
      if (!parent || parent.querySelector('select')) return;
      var range = document.createElement('input');
      range.type = 'range';
      range.id = number.id + '-range';
      range.min = number.min || '0'; range.max = number.max || '1';
      range.step = number.step && number.step !== 'any' ? number.step : '0.1';
      range.value = number.value || range.min;
      range.setAttribute('data-solver-range-for', number.id);
      range.setAttribute('aria-label', '拖动调节' + (number.getAttribute('aria-label') || '数值'));
      range.setAttribute('data-pf-generated-range', 'true');
      pair(parent, number, range);
    });
    ranges.forEach(function (range) {
      // data-gallery-range-for 与 data-solver-range-for 都表示该滑块
      // 已经和页面参数绑定，不能再为它生成第二个 number 输入框。
      var existingPair = range.closest && range.closest('.exp-control-pair');
      if (range.getAttribute('data-solver-range-for') || range.getAttribute('data-gallery-range-for') ||
          range.getAttribute('data-pf-generated-range') ||
          (existingPair && existingPair.querySelector('input[type="number"]'))) return;
      var parent = range.parentElement;
      if (!parent || parent.querySelector('select')) return;
      var base = (range.id || '数值').replace(/-(range|slider)$/, '');
      var number = document.createElement('input');
      number.type = 'number'; number.id = base + '-input';
      number.min = range.min || '0'; number.max = range.max || '1';
      number.step = 'any'; number.value = range.value || number.min;
      number.setAttribute('aria-label', '输入' + (range.getAttribute('aria-label') || '数值').replace(/^拖动调节/, ''));
      range.setAttribute('data-solver-range-for', number.id);
      pair(parent, number, range);
    });
  }
  function simplifyPresetButtons() {
    // 统一的最小按钮策略：普通页面保留“重置”和“记录”；
    // 完整 3D 实验必须额外保留“开始演示”，否则会退化成只展示器材组装。
    // 旧页面的按钮 ID 不统一，因此不能只依赖 preset-* 选择器，必须按按钮语义兜底。
    Array.prototype.forEach.call(document.querySelectorAll('button'), function (button) {
      var label = (button.textContent || '').replace(/\s+/g, '').trim();
      var id = (button.id || '').toLowerCase();
      var keep = label.indexOf('开始演示') === 0 || label.indexOf('暂停演示') === 0 ||
        id === 'gallery-run' ||
        label.indexOf('记录') === 0 || label.indexOf('重置') === 0 ||
        label.indexOf('复位') === 0 || id === 'reset' || id === 'record' ||
        /(?:^|-)reset$/.test(id) || /(?:^|-)record$/.test(id) ||
        id.indexOf('btn-reset') === 0 || id.indexOf('btn-record') === 0;
      button.hidden = !keep;
      button.style.display = keep ? '' : 'none';
      if (!keep) button.setAttribute('aria-hidden', 'true');
    });
    var visibleLabels = {
      temperature_change: '温度变化', final_temperature: '末温', double_mass: '质量加倍',
      double_capacity: '比热容加倍', warmer_start: '初温升高', cooling: '降温过程',
      zero_heat: '不输入热量', scaled: '质量与热量同步加倍', double_depth: '深度加倍',
      double_time: '时间加倍', double_speed: '速度加倍', double_height: '提升高度加倍',
      double_load: '载荷加倍', perpendicular: '垂直不做功', reverse: '反向状态',
      no_displacement: '零位移', no_force: '零作用力'
    };
    Array.prototype.forEach.call(document.querySelectorAll('.exp-read .v, .exp-comparison .v'), function (node) {
      var text = node.textContent;
      Object.keys(visibleLabels).forEach(function (key) {
        text = text.replace(new RegExp('(^|[^A-Za-z0-9_])' + key + '([^A-Za-z0-9_]|$)', 'g'), '$1' + visibleLabels[key] + '$2');
      });
      if (text !== node.textContent) node.textContent = text;
    });
  }
  normalizeRangeSteps();
  ensureLegacyDualControls();
  bindDualControls();
  simplifyPresetButtons();
  if (window.MutationObserver) {
    new MutationObserver(function () { ensureLegacyDualControls(); bindDualControls(); simplifyPresetButtons(); }).observe(document.body, {subtree:true, childList:true, characterData:true});
  }
  document.addEventListener('input', check, false);
  document.addEventListener('change', check, false);
  window.addEventListener('error', function () { show(null, true); });
  window.addEventListener('unhandledrejection', function () { show(null, true); });
})();'''


def render(title, secs, slug=None):
    """套上平台外壳，返回完整 HTML 字符串。"""
    shell = _read(SHELL_PATH)
    title = short_title(title)          # 蓝色条只放实验名字
    secs = dict(secs or {})
    secs["1"] = strip_exp_name(secs.get("1") or "")   # ① 区不重复名字
    secs["1"] = strip_info_metadata(secs["1"])         # ① 区不放来源/性质元信息
    secs["2"] = strip_stage_explanatory_text(secs.get("2") or "")
    js_source = secs.get("js") or ""
    scene_meta = ""
    if "FE_CUSO4_3D.mount" in js_source:
        scene_meta = ('<meta name="scene-engine" content="virtual_reaction">\n'
                      '<meta name="scene-id" content="fe_cuso4">')
    mapping = {
        "{{TITLE}}": _esc(title),
        "{{SLUG}}": _esc(slug or title),
        "{{EXTRA_CSS}}": (secs.get("css") or "").strip(),
        "{{NORMAL_CSS}}": _read_soft(NORMAL_CSS).strip(),
        "{{TYPO_JS}}": _read_soft(TYPO_JS).strip(),
        "{{SCENE_META}}": scene_meta,
        "{{JS}}": _with_libs((secs.get("js") or "").strip(), secs) + "\n\n" + UI_GUARD_JS,
    }
    for key, _ in SECTIONS:
        mapping["{{SEC%s}}" % key] = (secs.get(key) or "").strip()

    html = shell
    for k, v in mapping.items():
        html = html.replace(k, v)
    return html


def _esc(s):
    return (s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


# ============================================================ 校验

_NS_CALL_RE = {}


def _calls(html, token):
    """页面里是否真的「以库命名空间的方式」调用了 token，例如 "GEO."。

    要求 token 左侧不是标识符字符也不是 '.' / '$'。否则 `PAGE_GEO.params`
    这种普通变量会被当成地理库调用，报出根本不存在的注入缺失。
    """
    pat = _NS_CALL_RE.get(token)
    if pat is None:
        pat = re.compile(r"(?<![A-Za-z0-9_.$])" + re.escape(token))
        _NS_CALL_RE[token] = pat
    return pat.search(html) is not None


def _namespace_exported(html, namespace):
    """Return whether a shared library exports its namespace on a global root.

    Libraries may be wrapped in an IIFE and export through ``root.NAME``;
    that is the same browser global as ``window.NAME`` when ``root`` is the
    window object. Accept the common global aliases while avoiding comments or
    plain text that merely mentions the namespace.
    """
    escaped = re.escape(namespace)
    pat = re.compile(
        r"(?<![A-Za-z0-9_$])(?:window|globalThis|self|root|global)\s*"
        r"(?:\.\s*" + escaped + r"|\[\s*['\"]" + escaped + r"['\"]\s*\])\s*="
    )
    return pat.search(html or "") is not None


def validate(html):
    """外壳完整性校验：交付前必须全过，否则页面上会缺导航或缺页脚。"""
    problems = []
    low = html.lower()

    for marker, label in [
        ('class="pf-header"', "页眉"),
        ('class="pf-side"', "右侧图标栏"),
        ('class="pf-footer"', "页脚"),
        ('href="frame.css"', "frame.css 引用"),
        ('href="exp.css"', "exp.css 引用"),
        ('src="logo.png"', "logo.png 引用"),
        ('class="pf-modal pf-modal-gen"', "生成案例弹窗"),
        ('class="pf-modal pf-modal-dl"', "下载弹窗"),
        ('class="pf-modal pf-modal-contact"', "联系我们弹窗"),
    ]:
        if marker not in html and marker not in low:
            problems.append("外壳缺少：%s（%s）" % (label, marker))

    for token, lib in CALL_HINTS:
        ns = token.rstrip(".")
        # 必须按「标识符左边界」匹配。以前直接 `token in html`，会把
        # PAGE_GEO.params 里的 "GEO." 当成地理库调用，报出根本不存在的
        # 注入缺失（二次函数页就被这样误伤），日志里一片红但页面是好的。
        if _calls(html, token) and not _namespace_exported(html, ns):
            problems.append("页面调用了 %s，但 %s 没有注入（检查 shell.py 的注入路由）" % (token, lib))
    if _calls(html, "VIS.") and not _namespace_exported(html, "VIS"):
        problems.append("页面调用了 VIS 原语，但 vis.js 没有注入（检查 frame/vis.js）")

    for key, name in SECTIONS:
        if 'id="sec-%s"' % _sec_id(key) not in html:
            problems.append("缺少区域容器：%s" % name)

    if "<h1 class=\"pf-title\"" not in html:
        problems.append("页眉标题结构不对（应有 .pf-title 与 .pf-page）")

    # 蓝色条只放实验名字：太长会挤成两行 + 省略号，等于没写
    m = re.search(r'<span[^>]*\bclass="pf-page"[^>]*>(.*?)</span>', html, re.S)
    page_title = re.sub(r"<[^>]+>", "", m.group(1)).strip() if m else ""
    if len(page_title) > TITLE_MAX + 2:
        problems.append("页眉标题太长（%d 字：%s），蓝色条只放实验名字"
                        % (len(page_title), page_title[:24]))

    # 名字只在页眉出现一次，① 区不能再有同名大标题
    if 'id="sec-info"' in html:
        info = html.split('id="sec-info"', 1)[1].split("</section>", 1)[0]
        if re.search(r'class\s*=\s*["\'][^"\']*\bexp-name\b', info):
            problems.append("① 区仍有实验名称标题（.exp-name），名字只应在页眉出现一次")

    # 阅读规范（正文纯黑 / 最小字号）必须注入
    if "--pf-fs-min" not in html:
        problems.append("缺少平台阅读规范（frame/normal.css 未注入）")

    # Vendor runtimes (notably the offline Three.js copy used by OPTICS3D)
    # carry attribution URLs in comments.  They are not network dependencies;
    # scan document markup rather than inline script comments for real links.
    markup_for_urls = re.sub(r"<script\b[^>]*>.*?</script>", "", html,
                             flags=re.S | re.I)
    urls = re.findall(r"https?://[^\s\"'<>)]+", markup_for_urls)
    urls = [u for u in urls if "w3.org" not in u]      # svg/xml 命名空间不算外链
    if urls:
        problems.append("出现外部链接（离线会失效）：%s" % "、".join(urls[:3]))

    return problems


def _sec_id(key):
    return {"1": "info", "2": "stage", "3": "control",
            "4": "result", "5": "record", "6": "teach"}[key]


# ============================================================ 落盘交付

def safe_name(title, limit=32):
    """Windows 文件名安全化，保留中文。"""
    name = re.sub(r'[\\/:*?"<>|]+', "_", title or "未命名案例")
    name = re.sub(r"\s+", "", name).strip("._")
    return name[:limit] or "未命名案例"


def deliver(html, title, out_dir, make_zip=True):
    """一个案例落成一个文件夹：html + frame.css + exp.css + logo.png（+ zip）。

    这样老师双击 html 就能看，把整个文件夹（或 zip）发给别人也不会缺样式。
    """
    name = safe_name(title)
    case_dir = os.path.join(out_dir, name)
    os.makedirs(case_dir, exist_ok=True)

    html_path = os.path.join(case_dir, "%s.html" % name)
    with io.open(html_path, "w", encoding="utf-8") as f:
        f.write(html)

    for res in ("frame.css", "exp.css", "logo.png"):
        shutil.copy2(os.path.join(FRAME_DIR, res), os.path.join(case_dir, res))

    zip_path = ""
    if make_zip:
        zip_path = os.path.join(case_dir, "%s.zip" % name)
        with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
            z.write(html_path, "%s.html" % name)
            for res in ("frame.css", "exp.css", "logo.png"):
                z.write(os.path.join(case_dir, res), res)

    return {"目录": case_dir, "HTML": html_path, "压缩包": zip_path,
            "文件名": os.path.basename(html_path)}


# ============================================================ 命令行

def main():
    ap = argparse.ArgumentParser(description="把六区域内容片段装配成平台页面")
    sub = ap.add_subparsers(dest="cmd")

    b = sub.add_parser("build", help="从内容片段文本生成完整页面")
    b.add_argument("src", help="含 <!--1-->…<!--6--> 标记的文本文件")
    b.add_argument("--title", required=True, help="页面标题（不带「师伴-」前缀）")
    b.add_argument("--out", default=os.path.join(BASE_DIR, "deliver"))

    args = ap.parse_args()
    if args.cmd != "build":
        ap.print_help()
        return

    secs = parse_sections(_read(args.src))
    problems = check_sections(secs)
    if problems:
        print("内容片段有问题：")
        for p in problems:
            print("  -", p)
        raise SystemExit(1)

    html = render(args.title, secs)
    shell_problems = validate(html)
    if shell_problems:
        print("外壳装配有问题：")
        for p in shell_problems:
            print("  -", p)
        raise SystemExit(1)

    info = deliver(html, args.title, args.out)
    print("已生成：%s" % info["HTML"])
    print("压缩包：%s" % info["压缩包"])


if __name__ == "__main__":
    main()
