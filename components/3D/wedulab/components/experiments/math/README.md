# 数学实验组件（math）

本目录含 6 个独立 WeduLab 数学实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`conic`](conic/README.md) | 圆锥曲线 · ConicLab | 36 KB | 5 |
| [`construct`](construct/README.md) | 尺规作图 · ConstructLab | 29 KB | 4 |
| [`func`](func/README.md) | 函数图像 · FuncLab | 31 KB | 3 |
| [`geo`](geo/README.md) | 立体几何 · GeoSpace | 91 KB | 6 |
| [`pythagoras`](pythagoras/README.md) | 勾股定理 · PythagoLab | 27 KB | 4 |
| [`wonder`](wonder/README.md) | 趣味数学 · WonderLab | 39 KB | 8 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
