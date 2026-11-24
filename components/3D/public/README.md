# 3D/public — 完整静态前端资源目录

## 职责

存放全站前端页面、JS/CSS 分包、WebGL/Three.js 实验引擎、字体、实验缩略图与地理贴图，保证全站 100% 离线可访问。

## 内容

- `index.html`：SPA 入口页面（`知了实验室 · 让好奇心，看得见。`）。
- `favicon.svg`：站点图标。
- [`assets/`](assets/README.md)：10 个 Vite 构建产物（JS/CSS/Web Worker）与 105 个 `.woff2` 本地字体文件。
- [`previews/`](previews/README.md)：143 张实验广场卡片预览图（PNG）。
- [`geography/`](geography/README.md)：4 张地理球面高精度贴图（JPG）。

## 与上下层的关系

- 由 [`../server.mjs`](../server.mjs) 的 `serveStatic` 提供服务，未知前端路由回退到 `index.html`。
- 对应格式化可读源码与场景解析见 [`../recovered/`](../recovered/README.md)。

## 已知的坑与纪律

- `assets/` 与 `previews/` 均为从目标站同步的离线资产，请勿随意删改文件名（入口 HTML 与 CSS/JS 内部按哈希文件名引用）。
