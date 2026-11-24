# 物理实验组件（physics）

本目录含 14 个独立 WeduLab 物理实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`atom`](atom/README.md) | 原子的结构与光谱 · AtomLab | 90 KB | 7 |
| [`fields`](fields/README.md) | 电场与磁场 · FieldLab | 262 KB | 14 |
| [`float`](float/README.md) | 液体压强与浮力 · FloatLab | 55 KB | 0 |
| [`heat`](heat/README.md) | 传热与物态变化 · HeatLab | 90 KB | 10 |
| [`machine`](machine/README.md) | 简单机械 · MachineLab | 91 KB | 0 |
| [`motion`](motion/README.md) | 运动与力 · MotionLab | 93 KB | 10 |
| [`nucleus`](nucleus/README.md) | 云室与原子核 · NucleusLab | 110 KB | 10 |
| [`optics`](optics/README.md) | 光学实验台 · OpticsLab | 98 KB | 11 |
| [`photon`](photon/README.md) | 光电效应与光子 · PhotonLab | 53 KB | 12 |
| [`rocket`](rocket/README.md) | 神舟发射与返回 · RocketLab | 556 KB | 15 |
| [`sound`](sound/README.md) | 声现象 · SoundLab | 105 KB | 11 |
| [`thermo`](thermo/README.md) | 热力学 · ThermoLab | 159 KB | 10 |
| [`volt`](volt/README.md) | VoltLab 电学实验台 | 201 KB | 9 |
| [`waves`](waves/README.md) | 振动与波 · WaveLab | 67 KB | 10 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
