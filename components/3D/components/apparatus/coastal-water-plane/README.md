# 海岸地形与动态波浪海面模型（`CoastalWaterPlane` / `coastal-water-plane`）

## 职责

结合陆地植被斜坡、海岸线粒子波形动画与折射水体的地理海岸地貌沙盘模块。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `CoastalWaterPlane`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `coast` | `boolean` | `true` | 是否开启海岸波浪粒子与浪花拍岸着色器 |
| `daylight` | `number` | `1` | 昼夜光照强度 0~1 |

### 调用方式

```js
import { mount, CoastalWaterPlane } from "./3D/components/apparatus/coastal-water-plane/index.js";
const ctrl = mount("#stage", { props: {"coast":true,"daylight":1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `ep`）。
- 关联实验场景：`geo-breezes`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
