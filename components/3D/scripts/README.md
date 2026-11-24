# 3D/scripts — AST 组件抽离脚本与手写器材源

## 职责

从 [`../recovered/src/lab-workspace-Cy8SAFjC.js`](../recovered/src/lab-workspace-Cy8SAFjC.js) 自动执行 Babel AST 解析、依赖闭包划分与无副作用代码生成，产出 [`../components/`](../components/README.md) 下的 143 个独立实验组件、343 个分目录独立 3D 仪器/学科模型组件（162 件抽离 + 181 件手写）与共享运行时；同时把器材总览页 [`../components/gallery.html`](../components/gallery.html) 与手写件共用的几何套件 [`../components/_shared/lab-kit.js`](../components/_shared/lab-kit.js) 拷进产物。

## 内容

- [`extract_components.mjs`](extract_components.mjs)：主提取脚本（依赖根目录 `node_modules/@babel/parser` 与 `code/eduforge` 的 `@babel/traverse`/`@babel/generator`/`@babel/types`）。
- [`apparatus_catalog.mjs`](apparatus_catalog.mjs)：162 件「抽离件」的清单、属性契约与封装生成器（物理电学/家用电路/力学流体/光学、化学器皿、生物细胞与器官解剖、地理地球/月球/地形断层等）；文件末尾把 `EXTRA_APPARATUS` 合并成 `APPARATUS_DEFINITIONS` 全量清单。
- [`apparatus_extra.mjs`](apparatus_extra.mjs)：181 件「手写件」的元数据（中文名、描述、分类、机位、prop 说明）。`defaults` 与 `propsSchema` 不手写，而是从组件函数签名反解，保证文档与代码不脱节。
- [`apparatus_src/`](apparatus_src/)：手写件的组件源码，按学科分十个文件——第一批六件 `electricity.js` 17、`mechanics.js` 14、`optics.js` 11、`chemistry.js` 24、`biology.js` 8、`geography.js` 6；第二批按课标清单补齐四件 `electricity_more.js` 10、`mechanics_more.js` 12、`optics_more.js` 4、`chemistry_more.js` 18；第三轮按课标缺口调研扩容 57 件 `expansion_<id>.js`（物理 6 + 化学 11 + 生物 15 + 地理 25，一件一文件）。统一用 `/* @component <id> */` 分段，`extract_components.mjs` 按标记切段后原样落成 `components/apparatus/<id>/component.js`。
- [`templates/lab-kit.js`](templates/lab-kit.js)：手写件共用的 Three.js 几何原语（`P.box/cyl/sph/tor/cone/plane/disc/cap`）与 30+ 材质预设，产出为 `components/_shared/lab-kit.js`。
- [`templates/gallery.html`](templates/gallery.html)：器材总览页模板（分类/搜索/单件挂载/实时改参），产出为 `components/gallery.html`。
- [`build_standalone_html.mjs`](build_standalone_html.mjs)：单文件 HTML 离线打包器，用 `esbuild` 把全部 343 个器材与 143 套实验、Three/React 运行时、CSS、4 张地理 JPG（base64）及心脏 Worker `file://` 内联回退打成单一文件 [`../components/gallery-standalone.html`](../components/gallery-standalone.html)（支持鼠标双击 `file://` 直接打开）；对应 `npm run components:html`，也会在 `extract_components.mjs` 构建末尾自动调用。
- [`templates/serve_components.mjs`](templates/serve_components.mjs)：包内自带静态服务，产出为 `components/serve.mjs`（以 components/ 为根，支持 `--open` 自动开浏览器）。
- [`templates/start.bat`](templates/start.bat) / [`templates/start.sh`](templates/start.sh)：双击即用的启动器，产出到 `components/`（Windows 用户不必碰命令行）。
- [`templates/USAGE.md`](templates/USAGE.md) / [`templates/AGENTS.md`](templates/AGENTS.md) / [`templates/manifest.schema.json`](templates/manifest.schema.json)：使用说明、Agent 调用契约与 manifest schema，随包产出到 `components/`。
- [`serve_gallery.mjs`](serve_gallery.mjs)：总览页的零依赖静态服务，服务根是整个 `3D/`（因为 `runtime.js` 还要取 `../public/assets/*`）；`npm run gallery`，默认 `http://127.0.0.1:4180/components/gallery.html`。

## 与上下层的关系

- 上层目录：[`../README.md`](../README.md)；输出目录：[`../components/README.md`](../components/README.md)；校验脚本：[`../tests/verify_components.mjs`](../tests/verify_components.mjs)。

## 已知的坑与纪律

- 每次重新执行都会**整目录重建** `3D/components/`，请勿直接手改产物。要加/改手写器材，改 `apparatus_src/*.js` 与 `apparatus_extra.mjs`（两处 id 必须对应，缺元数据会直接抛错）；再跑 `npm run components:build`。
- Windows 的批量删除守卫会拦下「一次删 1400+ 文件」，此时用 `ZL_COMPONENTS_CLEAN=0 npm run components:build` 原地覆盖；代价是不清理已下线器材的旧目录，所以**删件仍要用默认的整目录重建**。
- `runtime.js` 生成时会把 OrbitControls 的 `minDistance` 从 4 m 放宽到 1.2 m（否则小器材无法近看），补丁带断言；改动这段生成逻辑要同步 `_shared/README.md` 的说明。
- `apparatus_src/*.js` 是模板而不是可独立运行的模块：它们按「落盘后」的相对位置写 `../../_shared/lab-kit.js`，在 `scripts/` 下直接 import 会解析失败，属预期，别在那里补一份 `_shared`。
- 提取时会把 `public/assets` 的 React/Three vendor、心脏 Worker 与 `public/geography` 的 4 张贴图拷进 `components/_shared/`，并把 runtime 的 import 与 `__resolvePublicAsset` 改成包内路径——这是「components 可单独拷走」的实现点，改动时别把路径改回 `../../public`。
- 提取后跑 `npm run components:verify`（六层契约：目录完整性/自包含文件 → esbuild 全量编译 → Chrome ESM 加载 → WebGL 挂载，含 181 件手写件逐件挂载 → gallery 冒烟 → 以 components 为根的自包含验收，断言 0 外网请求）。
