# 3D/public/assets — 前端分包与本地字体

## 职责

提供知了实验室全部前端运行代码、Three.js 渲染核心、143 项 3D 场景工作区与中英文字体子集。

## 内容

- 主入口与核心：`index-DbRby0u2.js`、`index-UnIlQN6B.css`、`react-core-Dpr9Zc_A.js`、`three-core-Bg346pBp.js`、`SceneBoundary-6Tko3Ds7.js`。
- 页面与工作区：`HeroScene-Ct7PNwiT.js`、`PreviewScene-DV-9pM-S.js`、`LabPage-ByAYzpBP.js`、`lab-workspace-Cy8SAFjC.js`、`lab-workspace-Bb9882oS.css`、`heart-volume.worker-DbPF_SIE.js`、`AdminPage-za2FPkTV.js`、`AdminPage-BJGUwEDJ.css`。
- 字体文件：105 个 `inter-*.woff2` 与 `noto-sans-sc-*.woff2` 本地字体分片。

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)；所有 JS/CSS 的可读格式化版本保存在 [`../../recovered/src/`](../../recovered/src/README.md)。

## 已知的坑与纪律

- 文件名包含 Vite 内容哈希，禁止手动重命名。
