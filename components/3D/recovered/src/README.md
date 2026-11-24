# 3D/recovered/src — 格式化可读前端源码

## 职责

保存全部前端 JS、Web Worker 与 CSS 分包经词法格式化（保留字符串与模板字面量完整性）后的可读文件，便于检索路由、接口、物理计算模型与 Three.js 场景实现。

## 内容

- 共 13 份文件：与 [`../../public/assets/`](../../public/assets/README.md) 中全部 `.js` 与 `.css` 文件一一对应（含 `index`、`LabPage`、`lab-workspace`、`HeroScene`、`PreviewScene`、`AdminPage`、`SceneBoundary`、`heart-volume.worker`、`react-core`、`three-core`）。

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)。

## 已知的坑与纪律

- 本目录仅作可读源码参考，不直接被 [`../../server.mjs`](../../server.mjs) 挂载执行。
