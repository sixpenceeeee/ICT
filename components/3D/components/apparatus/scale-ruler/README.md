# 毫米/厘米刻度直尺（`ScaleRuler` / `scale-ruler`）

## 职责

CanvasTexture 高清毫米/厘米分度直尺。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ScaleRuler`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `length` | `number` | `3.4` | 几何长度 |
| `max` | `number` | `50` | 最大刻度数值 |
| `unit` | `string` | `"cm"` | 刻度单位 |
| `vertical` | `boolean` | `false` | 是否竖直放置 |
| `reverse` | `boolean` | `false` | 是否反向标注 |

### 调用方式

```js
import { mount, ScaleRuler } from "./3D/components/apparatus/scale-ruler/index.js";
const ctrl = mount("#stage", { props: {"length":3.4,"max":50,"unit":"cm","vertical":false,"reverse":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Le`）。
- 关联实验场景：`resistance-motion`、`maxwell-wheel`、`galileo-incline`、`inertia-card`、`inertia-cart`、`friction-measure`、`friction-board`、`friction-stack`、`rolling-friction`、`action-reaction` 等共 42 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
