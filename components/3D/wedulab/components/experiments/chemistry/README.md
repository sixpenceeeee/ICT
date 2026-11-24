# 化学实验组件（chemistry）

本目录含 9 个独立 WeduLab 化学实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`analysis`](analysis/README.md) | 化学分析实验台 · AnalytLab | 115 KB | 12 |
| [`catalyst`](catalyst/README.md) | 催化剂实验室 · CatalystLab | 52 KB | 7 |
| [`electro`](electro/README.md) | 原电池与电解池 · ElectroLab | 158 KB | 16 |
| [`gas`](gas/README.md) | 实验室制取气体 · GasLab | 62 KB | 13 |
| [`mechanism`](mechanism/README.md) | 反应机理 · 分子动画 | 54 KB | 4 |
| [`orbital`](orbital/README.md) | 原子轨道 · 电子云 | 51 KB | 5 |
| [`periodic`](periodic/README.md) | 元素周期表 · PeriodicLab | 72 KB | 6 |
| [`reaction`](reaction/README.md) | 化学反应 · 微观世界 | 39 KB | 4 |
| [`vsepr`](vsepr/README.md) | 分子构型 · VSEPR | 47 KB | 4 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
