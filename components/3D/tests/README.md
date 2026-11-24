# 3D/tests — 端到端自动化验证

## 职责

通过真实 Node 后端与无头 Chromium（`playwright-core` + SwiftShader WebGL）验证复刻站点的 API 契约、资源完备性、四学科 3D 渲染与交互记录闭环。

## 内容

- [`verify_replica.mjs`](verify_replica.mjs)：启动隔离状态文件的临时服务，依次校验 `/api/health`、`/api/experiments`（143 项）、全量预览图、登录与后台接口、`/` 首页 3D 粒子大脑、`/experiments` 学科/学段切换、物理/化学/生物/地理 4 学科 3D 实验渲染、参数预设与实验数据记录、`/privacy`、`/account` 登录及 `/admin` 统计页，并断言零页面错误/控制台错误/HTTP 4xx-5xx。
- [`verify_components.mjs`](verify_components.mjs)：对 [`../components/`](../components/README.md) 进行 6 层校验——全量 143 实验目录 + 343 个独立仪器与模型目录（162 抽离 + 181 手写）完整性、488 个 ES Module 入口 `esbuild` 编译零警告/零错误、真实 Chromium ESM 加载全部 143 项实验 + 343 项独立仪器模块、以及 9 项典型实验 + 48 项代表器材 `mount()` + 181 件手写器材逐件挂载 + 多器材自定义拼装的真 WebGL 三维渲染验证，最后对 [`../components/gallery.html`](../components/gallery.html) 做卡片数与点击挂载冒烟，并把 `components/` 单独当根目录再服务一次（断言 343 张卡片、含地球贴图的 4 件挂载、0 外网请求）——这一层是「组件包可单独拷走」的验收。

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)；`npm run verify` 跑复刻站端到端，`npm run components:verify` 单独跑组件库五层校验。

## 已知的坑与纪律

- 依赖 `C:\Program Files\Google\Chrome\Application\chrome.exe` 与工作区根 `node_modules/playwright-core`。
