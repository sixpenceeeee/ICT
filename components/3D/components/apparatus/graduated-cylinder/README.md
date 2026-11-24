# 带刻度量筒 / 集气筒（`GraduatedCylinder` / `graduated-cylinder`）

## 职责

带高清 mL 刻度贴图量筒/集气定量玻璃筒。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GraduatedCylinder`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `0.55` | 圆柱筒半径 |
| `height` | `number` | `2` | 总高 |
| `capacity` | `number` | `200` | 满刻度 mL |
| `inverted` | `boolean` | `false` | 是否倒置（排水集气刻度方向） |

### 调用方式

```js
import { mount, GraduatedCylinder } from "./3D/components/apparatus/graduated-cylinder/index.js";
const ctrl = mount("#stage", { props: {"radius":0.55,"height":2,"capacity":200,"inverted":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Oa`）。
- 关联实验场景：`chem-oxygen`、`chem-electrolysis`、`chem-golden-rain`、`chem-air-oxygen`、`chem-simple-distillation`、`chem-distillation-apparatus`、`chem-barium-neutralization`、`chem-hydrogen-water`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
