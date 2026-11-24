# 力学滑轨小车（`DynamicsCart` / `dynamics-cart`）

## 职责

高精度金属导轨小车，可叠加配重、遮光片与风帆模块。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DynamicsCart`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `fan` | `boolean` | `false` | 是否安装反冲风扇组件 |
| `weights` | `number` | `2` | 车上配重块数量 |
| `flag` | `boolean` | `true` | 是否安装光电门挡光片 |
| `travel` | `number` | `0` | 位移距离（控制车轮转动） |

### 调用方式

```js
import { mount, DynamicsCart } from "./3D/components/apparatus/dynamics-cart/index.js";
const ctrl = mount("#stage", { props: {"fan":false,"angle":0,"weights":2,"flag":true,"travel":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `hc`）。
- 关联实验场景：`high-phys-ticker`、`high-phys-newton`、`high-phys-momentum`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
