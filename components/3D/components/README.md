# 3D/components — 模块化 3D 实验与独立器材组件库

## 职责

将 `3D/recovered/src/lab-workspace-Cy8SAFjC.js` 拆解为 **按单个实验独立封装（143 套）+ 按单个 3D 仪器语义化复用（343 个）** 的标准 ES 模块组件库，方便后续 Agent 检索、单模块阅读、修改或按需挂载渲染。器材部分由 **162 件抽离件 + 181 件手写的课标常规器材** 组成。

## 内容

- [`index.js`](index.js)：统一入口，导出 `EXPERIMENT_LOADERS`、`loadExperiment(id)`、`mountById(id, el, opts)`、`listExperiments(filter)`、`apparatus` 与 `catalog`
- [`catalog.json`](catalog.json)：143 个实验 + 343 个独立器材的全量机读索引
- [`experiments/`](experiments/README.md)：按 `physics`(60) / `chemistry`(45) / `biology`(23) / `geography`(15) 分组存放的 **143 个独立实验目录**（各含 `index.js` / `scene.js` / `model.js` / `manifest.json` / `README.md`）
- [`apparatus/`](apparatus/README.md)：**343 个一器材一目录独立 3D 仪器/台面原语组件**（如 `Voltmeter`、`Ammeter`、`SlidingRheostat`、`FixedResistor`、`SpringDynamometer`、`PanBalance`、`BarMagnet`、`ConvexLens`、`AlcoholLamp`、`LiebigCondenser` 等）
- [`gallery-standalone.html`](gallery-standalone.html)：**单文件免服务版总览页（约 5.23 MB）**——内置全部 343 个器材 + 143 套实验、Three/React、贴图与样式，**可直接鼠标双击用 `file://` 打开**，无需 Node.js 或本地服务器
- [`gallery.html`](gallery.html)：模块化 ESM 版总览页——左侧分类/搜索，右侧单件挂载 + 实时改参（需 HTTP 打开）
- [`start.bat`](start.bat) / [`start.sh`](start.sh)：**双击即用**的启动器，内部调用 `node serve.mjs --open` 并自动打开浏览器（用于 `gallery.html` 与 ESM 源码开发）
- [`serve.mjs`](serve.mjs)：**包内自带的零依赖静态服务**（以本目录为根），`node serve.mjs` 后访问 `http://127.0.0.1:4180/gallery.html`
- [`USAGE.md`](USAGE.md)：人读的使用说明（三种调用方式、API、manifest 契约、限制）
- [`AGENTS.md`](AGENTS.md)：**Agent 调用契约**（读索引 → 选 id → 加载 → 挂载 → 改参 → 卸载）
- [`manifest.schema.json`](manifest.schema.json)：器材 manifest 的 JSON Schema
- [`_shared/`](_shared/README.md)：共享 Three.js / R3F / 材质 / 光源 / `Viewport3D` 运行时与实验挂载器；手写器材共用的几何/材质套件在 [`_shared/lab-kit.js`](_shared/lab-kit.js)

## 自包含

- 本目录**可以单独拷走运行**，支持两种交付形态：
  1. **直接打开看**：拷走单一文件 `gallery-standalone.html`，鼠标双击即可在浏览器 `file://` 离线查看与交互全部 343 个器材 + 143 套实验；
  2. **给项目/Agent 按模块集成**：拷走整个 `components/` 目录，React / Three 的 vendor、Web Worker、地理贴图都在 `_shared/` 内，不引用 `../public/`，运行时零外网请求；通过自带 `node serve.mjs`（或任意静态 HTTP 服务）访问 ESM 模块即可。

## 与上下层的关系

- 本目录是**自包含交付包**：React/Three vendor、Worker 与贴图都在 `_shared/` 内，可单独拷贝运行（`node serve.mjs`）。
- 在源仓库中，它由 `3D/scripts/extract_components.mjs` 从 `3D/recovered/src/lab-workspace-Cy8SAFjC.js` 抽离生成；这两处仅用于回溯，包内运行不依赖它们。

## 已知的坑与纪律

- 本目录与原全站运行入口（[`../server.mjs`](../server.mjs) + [`../public/`](../public/README.md)）相互独立，不影响原站 `npm start` 与 `npm run verify`；修改源码提取逻辑请改 [`../scripts/extract_components.mjs`](../scripts/extract_components.mjs) 后重跑生成。
- **想双击直接打开看**：打开 [`gallery-standalone.html`](gallery-standalone.html)。**不要直接鼠标双击 [`gallery.html`](gallery.html)**：浏览器禁止 `file://` 页面加载 ES Module，原版总览页需要通过本目录的 `start.bat` 或 `node serve.mjs` 启动。
- **重跑会整目录重建**：`components/` 下不要手改产物。手写器材的源码在 [`../scripts/apparatus_src/`](../scripts/apparatus_src/)，元数据在 [`../scripts/apparatus_extra.mjs`](../scripts/apparatus_extra.mjs)；`_shared/lab-kit.js` 与 `gallery.html` 也从 [`../scripts/templates/`](../scripts/templates/) 拷入。
