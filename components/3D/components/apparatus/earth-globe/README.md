# 昼夜晨昏线 3D 地球仪球体（`EarthGlobe` / `earth-globe`）

## 职责

使用真实地球高清纹理、海洋高光、程序云层与大气瑞利散射边缘光环着色器的 3D 地球仪。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `EarthGlobe`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `1.8` | 地球球体半径 |
| `light` | `vec3` | `[0.85,0.35,0.42]` | 太阳平行光照方向向量 |
| `daylit` | `boolean` | `true` | 是否开启昼夜晨昏线真实明暗分割 |

### 调用方式

```js
import { mount, EarthGlobe } from "./3D/components/apparatus/earth-globe/index.js";
const ctrl = mount("#stage", { props: {"radius":1.8,"light":[0.85,0.35,0.42],"daylit":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Gc`）。
- 关联实验场景：`geo-rotation`、`geo-seasons`、`geo-graticule`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
