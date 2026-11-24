# 连续函数山地地形地貌块（`LandformTerrainMesh` / `landform-terrain-mesh`）

## 职责

按二维高程函数实时生山体剖面、地表法线凹凸纹理与基岩剖面的地形沙盘原语。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LandformTerrainMesh`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `shade` | `number` | `0.65` | 植被绿化着色深浅因子 |

### 调用方式

```js
import { mount, LandformTerrainMesh } from "./3D/components/apparatus/landform-terrain-mesh/index.js";
const ctrl = mount("#stage", { props: {"shade":0.65} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `hp`）。
- 关联实验场景：`geo-alluvial-fan`、`geo-groundwater`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
