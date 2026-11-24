# 3D/components/experiments — 143 项分学科独立实验组件

## 职责

按学科分目录存放全部 **143 个**从 `lab-workspace` 抽离出的独立 3D 实验模块，每个实验独享一个文件夹，内含独立的 3D `Scene` 组件、仿真 `model`、机读 `manifest.json` 与单入口 `index.js`。

## 内容

- [物理（60 项）](physics/README.md)
- [化学（45 项）](chemistry/README.md)
- [生物（23 项）](biology/README.md)
- [地理（15 项）](geography/README.md)

## 与上下层的关系

- 上层入口：[组件库总览](../README.md)；公共依赖：[共享运行时](../_shared/README.md) 与 [独立器材库](../apparatus/README.md)。

## 已知的坑与纪律

- 全部 143 个子目录均由 `scripts/extract_components.mjs` 生成并配齐 `README.md`。
