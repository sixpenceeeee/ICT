# 地质剖面底层方基座（`TerrainBlock` / `terrain-block`）

## 职责

地貌与海底地形实验常用的深海蓝灰地质剖面基岩托座。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `TerrainBlock`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `width` | `number` | `4.5` | 基座长度 |
| `depth` | `number` | `2.8` | 基座纵深 |
| `thickness` | `number` | `0.5` | 地质底座厚度 |

### 调用方式

```js
import { mount, TerrainBlock } from "./3D/components/apparatus/terrain-block/index.js";
const ctrl = mount("#stage", { props: {"width":4.5,"depth":2.8,"top":0.4,"thickness":0.5,"color":"#203745"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `kn`）。
- 关联实验场景：`geo-contours`、`geo-plates`、`geo-erosion`、`geo-ocean`、`geo-fronts`、`geo-breezes`、`geo-folds-faults`、`geo-alluvial-fan`、`geo-groundwater`、`geo-ocean-currents`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
