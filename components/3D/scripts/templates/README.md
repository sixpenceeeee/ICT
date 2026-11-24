# 3D/scripts/templates — 生成器拷入产物的模板

## 职责

存放不经过 AST 抽离、由 `extract_components.mjs` 直接拷进 `components/` 的两份模板：手写器材共用的 Three.js 几何套件，以及器材总览页。改这里 → 重跑 `npm run components:build` → 产物更新。

## 内容

- [`lab-kit.js`](lab-kit.js)：产出 `components/_shared/lab-kit.js`。导出 `MAT`（30+ PBR 材质预设：钢、黄铜、铁、铝、木、橡胶、陶瓷、玻璃、水、水银、岩浆、灯泡、clear 轻薄透明件等）、`mat(kind, extra)`、几何原语 `P.box/cyl/sph/tor/cone/plane/disc/cap`（参数与 Three.js 构造函数一致）与 `grp(props, ...children)`。124 个手写器材全部只用这一层。
- [`serve_components.mjs`](serve_components.mjs) / [`start.bat`](start.bat) / [`start.sh`](start.sh)：产出 `components/serve.mjs` 与两个启动器；`node serve.mjs --open` 会起服务并打开浏览器。
- [`USAGE.md`](USAGE.md) / [`AGENTS.md`](AGENTS.md) / [`manifest.schema.json`](manifest.schema.json)：随包交付的使用说明、Agent 契约与 manifest schema。
- [`gallery.html`](gallery.html)：产出 `components/gallery.html`。纯静态 ES Module 页面：左侧分类/搜索，右侧卡片网格；点卡片用 `mountApparatusById` 挂载单件并生成参数表单，支持重置参数、重置机位、切换实验台、复制 import 片段。

## 与上下层的关系

- 上层脚本：[`../extract_components.mjs`](../extract_components.mjs)（`copyShimFiles`）、[`../build_standalone_html.mjs`](../build_standalone_html.mjs)；服务：[`../serve_gallery.mjs`](../serve_gallery.mjs)；产物：[`../../components/`](../../components/README.md)。

## 已知的坑与纪律

- `gallery.html` 用 `import("./index.js")` 且 runtime 还会取 `../public/assets/*`，所以服务根必须是整个 `3D/` 目录——用 `npm run gallery`，不要用「只把 components 目录挂成根」的静态服务器。
- 总览页在挂载前会等一帧 + 80 ms，让参数面板先撑开、stage 收到最终高度；否则 R3F 会按旧尺寸建画布，模型底部被裁。
- `lab-kit.js` 的玻璃材质走 `meshPhysicalMaterial`（`transmission`），`mat()` 会按预设里的 `physical` 标记选材质类；新增玻璃类预设要带 `physical: true`。
