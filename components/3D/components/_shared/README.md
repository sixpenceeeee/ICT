# 3D/components/_shared — 共享 3D 运行时与厂商桥接层

## 职责

为全量 143 个独立实验组件与 343 个独立器材组件提供无副作用的共享 Three.js / React / React Three Fiber 运行时（`Viewport3D`、材质、光照舞台、生物与化学配置构造器、`mountExperiment` 挂载器）。

## 内容

- [`runtime.js`](runtime.js)：共享 3D 核心运行时（含 885 个共享原语导出与 `__resolvePublicAsset` 本地资源解析）
- [`vendor-index.js`](vendor-index.js)：基于 `recovered/src/index-DbRby0u2.js` 剥离 `#root` 自动挂载副作用后的 React DOM + 图标导出桥接
- [`vendor-scene-boundary.js`](vendor-scene-boundary.js)：R3F `Canvas`、`useFrame`、`useThree` 与错误边界桥接
- [`lab-workspace.css`](lab-workspace.css)：3D 舞台 HUD 与浮动标签样式
- [`lab-kit.js`](lab-kit.js)：手写器材共用的 Three.js 几何原语（`P.box/cyl/sph/tor/cone/plane/disc/cap`）与 30+ 材质预设（钢、黄铜、玻璃、木、橡胶、陶瓷、水银、岩浆……），源码在源仓库的 `scripts/templates/lab-kit.js`
- [`vendor/`](vendor/)：内置的 React 桥（`react-core-*.js`）、Three.js（`three-core-*.js`）与心脏体积 Web Worker，运行时从这里 import，不再回指 `../public/assets`
- [`assets/geography/`](assets/geography/)：地球与月球贴图（`earth-day.jpg`、`lroc-color.jpg`、`lola-relief.jpg`、`moon-nearside.jpg`），由 `__resolvePublicAsset` 解析到包内
- **自包含**：以上 vendor 与 assets 都在包内，`components/` 可单独拷走；唯一要求是经 HTTP 打开（`node serve.mjs`）

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；底层复用源仓库 `recovered/src/` 的 `three-core` 与 `react-core`。

## 已知的坑与纪律

- `vendor-index.js` 已移除原入口自动执行 `createRoot(#root)` 的副作用，允许任何页面或测试环境安全静态 import。
- `runtime.js` 生成时打了一处补丁：OrbitControls 的桌面端最近距离由原站的 `4 m` 放宽到 `1.2 m`，否则试管、镜片、表头这类小器材既看不全也缩放不进去。补丁在 `extract_components.mjs` 里有断言，模式匹配不到会直接报错，不会静默失效。
- `lab-kit.js` 与 `gallery.html` 是从 `scripts/templates/` 拷入的，改模板后要重跑生成。
