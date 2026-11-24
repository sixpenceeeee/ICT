# 3D 轴向可拖拽交互手柄（`DraggableHandle` / `draggable-handle`）

## 职责

支持按 X/Y 轴在三维视口内指针捕获拖动的绿色脉冲光环手柄。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DraggableHandle`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `label` | `string` | `"左右拖动手柄"` | 悬浮提示 |
| `value` | `number` | `0` | 当前受控值 |
| `min` | `number` | `-10` | 下限 |
| `max` | `number` | `10` | 上限 |

### 调用方式

```js
import { mount, DraggableHandle } from "./3D/components/apparatus/draggable-handle/index.js";
const ctrl = mount("#stage", { props: {"label":"左右拖动手柄","value":0,"min":-10,"max":10,"step":1,"axis":"x"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `$r`）。
- 关联实验场景：`high-phys-ticker`、`high-phys-hooke`、`high-phys-newton`、`high-phys-energy`、`high-phys-projectile`、`high-phys-resistivity`、`high-phys-emf`、`high-phys-induction`、`high-phys-momentum`、`high-phys-interference`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
