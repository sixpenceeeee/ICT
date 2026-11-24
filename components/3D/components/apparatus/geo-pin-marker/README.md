# 地球表面经纬度追踪线圈（`GeoPinMarker` / `geo-pin-marker`）

## 职责

沿指定经度线与纬度圈生成高亮相交标记的地理空间定位线架。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GeoPinMarker`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `lat` | `number` | `39.9` | 纬度 (-90~90) |
| `lon` | `number` | `116.4` | 经度 (-180~180) |
| `radius` | `number` | `1.82` | 球面贴合半径 |

### 调用方式

```js
import { mount, GeoPinMarker } from "./3D/components/apparatus/geo-pin-marker/index.js";
const ctrl = mount("#stage", { props: {"lat":39.9,"lon":116.4,"radius":1.82} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `f8`）。
- 关联实验场景：`geo-graticule`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
