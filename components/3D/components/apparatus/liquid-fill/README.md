# 动态变化溶液柱（`LiquidFill` / `liquid-fill`）

## 职责

可在每帧动画平滑插值液位的容器内流体柱与表面高光膜。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LiquidFill`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `0.55` | 液柱半径 |
| `height` | `number` | `1.4` | 最大高度 |
| `fill` | `number|function` | `0.7` | 充盈比 0~1 |
| `color` | `string` | `"#78b5c5"` | 液体主色 |

### 调用方式

```js
import { mount, LiquidFill } from "./3D/components/apparatus/liquid-fill/index.js";
const ctrl = mount("#stage", { props: {"radius":0.55,"height":1.4,"fill":0.7,"color":"#78b5c5"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `tt`）。
- 关联实验场景：`bio-leaf-starch`、`chem-oxygen`、`chem-iron-burn`、`chem-electrolysis`、`chem-reduction`、`chem-golden-rain`、`chem-air-oxygen`、`chem-fountain`、`chem-co2`、`chem-wax-melting` 等共 32 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
