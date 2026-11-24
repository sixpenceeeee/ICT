# 精密机械加工金属块（`MachinedBlock` / `machined-block`）

## 职责

用于高中精密仪表外壳的带倒角微磨砂金属长方体。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `MachinedBlock`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `size` | `vec3` | `[0.95,0.4,0.7]` | 尺寸 |
| `color` | `string` | `"#6e7e86"` | 颜色 |

### 调用方式

```js
import { mount, MachinedBlock } from "./3D/components/apparatus/machined-block/index.js";
const ctrl = mount("#stage", { props: {"size":[0.95,0.4,0.7],"color":"#6e7e86","metal":0.72,"rough":0.29} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `J`）。
- 关联实验场景：`high-phys-ticker`、`high-phys-hooke`、`high-phys-newton`、`high-phys-energy`、`high-phys-projectile`、`high-phys-resistivity`、`high-phys-emf`、`high-phys-induction`、`high-phys-momentum`、`high-phys-interference`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
