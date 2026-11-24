# 3D — 3D 站点离线复刻工程

本目录装三套互不依赖的复刻站点，共用同一套方法：先用 REA（Reverse Engineer Anything）
做运行时侦察与网络清单，再落成本地可跑、断网可用的静态站点 + 轻量后端。

| 站点 | 目录 | 规模 | 入口 |
|---|---|---|---|
| 知了实验室（`lab.raymind-blog.top`） | 本目录根（`server.mjs` / `components/` / `public/` / `recovered/`） | 143 项 3D 交互实验 + 343 个独立 3D 仪器/模型组件（162 抽离 + 181 手写） | `npm start` |
| 3dfans 知识课堂（`3dfans.site`） | [`3dfans/`](3dfans/README.md) | 355 件作品 / 7 分类 / 245 MB | `python start.py` |
| WeduLab 教学工具集（`wedulab.com`） | [`wedulab/`](wedulab/README.md) | 62 个实验路由 / 1046 文件 / 84 MB | `python start.py` |

## 职责

基于 **REA（Reverse Engineer Anything）** 与 AST/运行时模块逆向分析，将 `https://lab.raymind-blog.top`（知了实验室：物理 60 / 化学 45 / 生物 23 / 地理 15，共 **143 项** 3D 交互实验）完整复刻为可脱离外网、本地独立运行的全栈 Web 应用，并保留逆向还原的可读源码、场景参数目录与 REA 分析证据。

## 内容

- [`package.json`](package.json)：工程入口与校验脚本（`npm start`、`npm run verify`）。
- [`server.mjs`](server.mjs)：零第三方依赖的 Node.js HTTP 全栈服务（静态资源 + SPA 路由回退 + 完整 `/api/*` 本地后端）。
- [`components/`](components/README.md)：按实验逐一抽离的 **143 个独立 3D 实验组件** 与 **343 个一器材/模型一目录独立 3D 组件**（162 件从场景抽离 + 181 件按课标手写的常规器材，覆盖物理电/力/光、化学器皿与安全防护、生物解剖显微模型、地理气象地貌与地图教具，附 `catalog.json` 与 `manifest.json` 机读契约）。直接看可双击单文件版 [`components/gallery-standalone.html`](components/gallery-standalone.html)（`file://` 免起服务，内置全部 343 个器材 + 143 套实验）；源码集成/ESM 版可用 [`components/gallery.html`](components/gallery.html)（`npm run gallery` 后访问 `http://127.0.0.1:4180/components/gallery.html`）。**该目录是自包含交付包**——React/Three vendor、Web Worker、地理贴图都在 `_shared/` 内，可单独拷走，`node components/serve.mjs` 即可运行；Agent 调用契约见 [`components/AGENTS.md`](components/AGENTS.md)。
- [`scripts/`](scripts/README.md)：AST 组件抽离脚本 [`extract_components.mjs`](scripts/extract_components.mjs)、手写器材清单 [`apparatus_extra.mjs`](scripts/apparatus_extra.mjs) 与源码 [`apparatus_src/`](scripts/apparatus_src/)、总览页/几何套件模板 [`templates/`](scripts/templates/)。
- [`data/`](data/README.md)：143 项实验元数据目录 [`experiments.json`](data/experiments.json) 及运行期状态落盘约定。
- [`public/`](public/README.md)：完整静态前端与零外网依赖资源（HTML、JS/CSS 分包、Web Worker、105 份 `.woff2` 字体、143 份预览图、4 份地理球面贴图）。
- [`recovered/`](recovered/README.md)：逆向还原资产（[`architecture.md`](recovered/architecture.md)、[`rea-analysis.json`](recovered/rea-analysis.json)、[`scenes-catalog.json`](recovered/scenes-catalog.json) 与格式化可读源码 [`src/`](recovered/src/README.md)）。
- [`tests/`](tests/README.md)：自动化端到端验收脚本 [`verify_replica.mjs`](tests/verify_replica.mjs) 与组件库全量校验 [`verify_components.mjs`](tests/verify_components.mjs)。

## 与上下层的关系

- 上层工作区入口在 [`../README.md`](../README.md)；依赖根目录 `node_modules/` 中的 `playwright-core`（仅 `npm run verify` 测试脚本使用，`server.mjs` 本身无外部 npm 依赖）。
- 逆向采集过程使用了工作区全局安装的 `rea`（`rea@6.5.0`）与根目录克隆的 [`../REA/`](../REA/README.md) 文档规范。

## 已知的坑与纪律

1. **启动命令**：在 `3D/` 目录执行 `npm start`（默认监听 `http://127.0.0.1:4173`，可通过 `PORT` 或 `--port` 覆盖）。打开 `http://127.0.0.1:4173/experiments?subject=physics&stage=high` 即可直接体验。
2. **本地账号与后台**：本地演示管理员账号为 `admin@zhiliao.local` / `admin123`；邮箱验证码在本地模式统一接受 `123456`（不向外发送邮件）。
3. **运行状态文件**：`server.mjs` 首次运行时会在 `data/` 生成 `runtime-state.json`（已被根 `.gitignore` 忽略），测试可通过 `ZHILAO_STATE_FILE` 环境变量隔离。
4. **外网零依赖**：已验证首页 3D 粒子大脑、四学科实验卡片、143 套场景、地理地球/月球贴图与字体全部由本地提供，无外网请求。
5. **组件库重跑会整目录重建**：`components/` 是 `scripts/extract_components.mjs` 的产物，手改会被覆盖。手写器材源码在 `scripts/apparatus_src/`、元数据在 `scripts/apparatus_extra.mjs`；改完跑 `npm run components:build`，再用 `npm run components:verify` 过五层校验。

## 二、3dfans 知识课堂（[`3dfans/`](3dfans/README.md)）

上面四节描述的是知了实验室，入口在**本目录根**（`npm start`）。`3dfans/` 是另一套独立交付，
不共用任何代码或依赖，单独启动：

- **职责**：把 `https://3dfans.site` 的公开前台整站搬到本地——355 件作品、7 个分类、
  355 份封面（含 55 个视频封面）、101 份 Noto Sans SC 字体，断网可浏览/搜索/看详情。
- **入口**：`cd 3dfans && python start.py`（默认 `http://127.0.0.1:8899/`）；Windows 双击
  `3dfans/start.bat`。**不要双击 `index.html`**，`file://` 下模块与 fetch 会被拦。
- **规模**：245 MB、`site/` 内 844 个文件；`site/api` 209 MB（内容快照 + 封面）、
  `site/assets` 31 MB（JS/CSS/主视觉/懒加载分块）、`site/fonts` 4.6 MB。
- **实现**：`start.py` 用 Python 标准库做了三件事——静态服务、只读 API 快照
  （`/api/content`、`/api/works/<id>`、`/api/uploads/<file>`）、SPA 深链接回退。
- **验证基线**：`tools/verify_local.py` 输出 `checked=954 non200=0`；REA 抓本地首页
  159 条网络请求全部指向 `127.0.0.1`；「首页→分类→详情」8 个动作全 `completed`。
- **与原站的主要差异**：原站 `/` 与深链接因缺 SPA 回退直接 404，镜像修好了；Google Fonts
  改为本地；`common.js` 里的百度统计停用；登录/发布/后台依赖原站后端，镜像内不可用。
- **未闭环项**：原站 `/api/works/{id}` 有「每 IP 每天 10 个不同作品」的配额，本轮取到 10 份
  真实详情，其余 345 份用 `/api/content` 的公开字段合成（缺 `external_url`/`source_url`）。
  隔天或换出口 IP 重跑 `python tools/crawl_all.py` 可续抓，脚本幂等。

细节、坑与截图见 [`3dfans/README.md`](3dfans/README.md)。
