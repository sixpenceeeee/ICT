# 3D 空间矢量箭头（`ArrowVector` / `arrow-vector`）

## 职责

由圆柱杆与圆锥箭镞组成的立体力学受力 / 气流 / 磁场矢量箭头。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `ArrowVector`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `from` | `vec3` | `[-0.7,0.45,0]` | 起点 |
| `to` | `vec3` | `[0.8,0.45,0]` | 箭头指向终点 |
| `color` | `string` | `"#f4bf6e"` | 颜色 |

### 调用方式

```js
import { mount, ArrowVector } from "./3D/components/apparatus/arrow-vector/index.js";
const ctrl = mount("#stage", { props: {"from":[-0.7,0.45,0],"to":[0.8,0.45,0],"color":"#f4bf6e"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `vn`）。
- 关联实验场景：`geo-rotation`、`geo-seasons`、`geo-graticule`、`geo-plates`、`geo-fronts`、`geo-breezes`、`geo-folds-faults`、`geo-ocean-currents`、`geo-moon-phases`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
