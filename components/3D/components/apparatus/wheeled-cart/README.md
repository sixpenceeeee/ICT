# 四轮摩擦实验小车（`WheeledCart` / `wheeled-cart`）

## 职责

可用于斜面滑动、牛顿第一定律惯性演示的四轮小车。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `WheeledCart`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `length` | `number` | `0.45` | 车身长度 |
| `width` | `number` | `0.28` | 车身宽度 |
| `wheelRadius` | `number` | `0.055` | 车轮半径 |
| `deck` | `number` | `0.16` | 载物平台高度 |

### 调用方式

```js
import { mount, WheeledCart } from "./3D/components/apparatus/wheeled-cart/index.js";
const ctrl = mount("#stage", { props: {"length":0.45,"width":0.28,"wheelRadius":0.055,"deck":0.16} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `W5`）。
- 关联实验场景：`resistance-motion`、`inertia-cart`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
