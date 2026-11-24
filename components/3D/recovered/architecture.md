# 知了实验室（Zhiliao Lab）逆向还原架构说明

本文件记录通过 **REA（Reverse Engineer Anything `rea@6.5.0`）** 浏览器场景抓包、静态 JS 应用图谱分析与 Babel AST / 运行时模块导出，对 `https://lab.raymind-blog.top` 全站进行逆向解析与离线复刻的技术细节。

## 1. 逆向手段与证据链

1. **REA 浏览器场景抓包（`rea capture-browser-scenario`）**：
   - 使用原生 Chrome 驱动捕获 `/`、`/experiments?subject=physics&stage=high`、`/experiment/high-phys-ticker` 的 DOM、无障碍树、页面截图与完整网络请求序列。
   - 捕获到 `/api/experiments` 返回的全量 143 项实验目录（`data/experiments.json`）。
2. **REA 静态 JS 图谱分析（`rea analyze-javascript-application`）**：
   - 分析成果摘要保存在 [`rea-analysis.json`](rea-analysis.json)（Evidence ID：`ev_275ceb3dc071c66b3daed0f75524d2b46529b4b0549224e13702e8590ddd1df4`）。
   - 识别出主入口与懒加载分包拓扑（Vite + React 19 + React Router + Three.js + `@react-three/fiber` + `@react-three/drei`）。
3. **资源完备性拉取**：
   - 主分包与样式：`index`、`react-core`、`three-core`、`SceneBoundary`、`lab-workspace`、`LabPage`、`HeroScene`、`PreviewScene`、`AdminPage`、`heart-volume.worker`。
   - 105 个本地 `.woff2` 字体（Inter / Noto Sans SC 子集）。
   - 143 张实验卡片预览图（`/previews/*.png`）。
   - 4 张地理球面高精度贴图（`/geography/earth-day.jpg`、`lola-relief.jpg`、`lroc-color.jpg`、`moon-nearside.jpg`）。
   - 无任何运行期外部 CDN 依赖（Drei `PRESETS` 仅作为静态映射表存在，场景未请求远程 `.hdr`）。
4. **源码可读化与 143 场景全量提取**：
   - [`src/`](src/README.md) 下保留全部分包的词法格式化可读 JS/CSS 代码。
   - [`scenes-catalog.json`](scenes-catalog.json) 从运行期场景注册表完整提取全部 143 项实验的 `id`、`model`、`goal`、`camera`、`target`、`defaults`、`fields`（参数范围与单位）、`presets`（示范案例）、`steps`（实验步骤）、`principle`（实验原理）、`limitation`（模型边界）、`source`（参考来源）、`headers`（记录表头）。

## 2. 前端路由拓扑（React Router）

| 路径 | 页面模块 | 功能说明 |
|---|---|---|
| `/` | `index` + `HeroScene` | 首页，含 3D 三角粒子大脑交互场景、滚动叙事与学科快速入口 |
| `/experiments` | `index` + `PreviewScene` | 实验广场，支持按学科（物理/化学/生物/地理）、学段（小学/初中/高中/大学）与别名搜索 |
| `/experiment/:id` | `LabPage` + `lab-workspace` + `SceneBoundary` + `three-core` | 3D 交互实验室，含参数面板、预设示范、折线/柱状图、原理抽屉、数据记录与 CSV 导出 |
| `/account` | `index` | 我的探索（登录、注册、邮箱验证码验证、个人实验足迹） |
| `/admin` | `AdminPage` | 运营管理后台（访问趋势图表、实验访问方式批量切换、用户分析、反馈与新实验建议处理） |
| `/privacy` | `index` | 隐私说明页 |

## 3. REST API 契约（由 `server.mjs` 完整本地实现）

- **实验目录**：
  - `GET /api/experiments` → `{ experiments: [...] }`
  - `GET /api/experiments/:id` → `{ experiment: {...} }`（支持 `access: "member"` 鉴权控制）
- **账号与认证（HttpOnly Cookie 会话 + 本地状态持久化 `data/runtime-state.json`）**：
  - `GET /api/auth/me` → `{ user: null | { id, email, emailVerified, isAdmin, createdAt, lastLoginAt } }`
  - `POST /api/auth/email-code`、`POST /api/auth/register`、`POST /api/auth/login`、`POST /api/auth/login-code`、`POST /api/auth/verify-email`、`POST /api/auth/logout`
  - `GET /api/account/activity` → `{ activity: [{ experiment_id, title, visits, activeSeconds, interactions, lastVisit }] }`
- **访问统计与反馈**：
  - `POST /api/visits` → `{ visitId }`
  - `POST /api/visits/:id`（15s 前台心跳 `heartbeat` 与交互计数 `interaction`）
  - `POST /api/analytics/pageview`
  - `POST /api/submissions`（支持带图反馈/新实验建议）
- **管理后台（`/api/admin/*`，内置演示管理员 `admin@zhiliao.local` / `admin123`）**：
  - `GET /api/admin/overview`、`GET /api/admin/analytics`、`GET /api/admin/users`、`GET /api/admin/users/:id/activity`
  - `GET /api/admin/experiments`、`POST /api/admin/experiments/access`
  - `GET /api/admin/submissions`、`POST /api/admin/submissions/:id`、`GET /api/admin/submissions/:id/image`

## 4. 实验内容分布（共 143 项）

| 学科 | 小学 | 初中 | 高中 | 大学 | 合计 |
|---|---|---|---|---|---|
| 物理 (`physics`) | 0 | 50 | 10 | 0 | **60** |
| 化学 (`chemistry`) | 0 | 45 | 0 | 0 | **45** |
| 生物 (`biology`) | 0 | 13 | 10 | 0 | **23** |
| 地理 (`geography`) | 0 | 7 | 8 | 0 | **15** |
| **合计** | **0** | **115** | **28** | **0** | **143** |
