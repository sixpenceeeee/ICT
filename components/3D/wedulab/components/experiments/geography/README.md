# 地理实验组件（geography）

本目录含 13 个独立 WeduLab 地理实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`atmos`](atmos/README.md) | 大气环流粒子课堂 | 83 KB | 5 |
| [`contour`](contour/README.md) | 等高线 3D 课堂 | 67 KB | 4 |
| [`drift`](drift/README.md) | 海陆的变迁 | 191 KB | 8 |
| [`earth`](earth/README.md) | 地球运动课堂 | 134 KB | 9 |
| [`karst`](karst/README.md) | 地质构造与喀斯特沙盘 · KarstLab | 70 KB | 4 |
| [`quake`](quake/README.md) | 穿透地球 · QuakeLab | 122 KB | 9 |
| [`river`](river/README.md) | 流水地貌 · RiverLab | 130 KB | 6 |
| [`rock`](rock/README.md) | 岩石的一生 · RockLab | 163 KB | 11 |
| [`stellar`](stellar/README.md) | 恒星的一生 · StellarLab | 65 KB | 8 |
| [`tide`](tide/README.md) | 潮汐的形成 · TideLab | 74 KB | 13 |
| [`typhoon`](typhoon/README.md) | 飞进风眼 · TyphoonLab | 147 KB | 8 |
| [`water`](water/README.md) | 水循环三维沙盘 · WaterCycle | 28 KB | 6 |
| [`water-vr`](water-vr/README.md) | 水循环 VR 沙盘 · WaterCycleVR | 60 KB | 5 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
