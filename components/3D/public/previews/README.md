# 3D/public/previews — 实验广场卡片预览图

## 职责

存放全部 143 项交互实验在 `/experiments` 广场列表展示用的 PNG 缩略图。

## 内容

- 共 143 份 PNG 文件，命名规则与 [`../../data/experiments.json`](../../data/experiments.json) 中每条记录的 `preview` 字段一一对应（`<preview>.png`）。

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)；前端在图片加载失败时会回退到 `PreviewScene-DV-9pM-S.js` 的 3D 预览。

## 已知的坑与纪律

- 已由 [`../../tests/verify_replica.mjs`](../../tests/verify_replica.mjs) 校验 143/143 全部存在且可正常渲染。
