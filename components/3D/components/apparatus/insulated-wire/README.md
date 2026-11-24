# 3D 绝缘外皮导线（`InsulatedWire` / `insulated-wire`）

## 职责

带哑光绝缘外皮的平滑弯折样条电路导线。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `InsulatedWire`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `points` | `vec3[]` | `[[-0.9,0.12,0.2],[0.95,0.12,0]]` | 三维控制点序列 |
| `color` | `string` | `"#263642"` | 绝缘皮颜色 |
| `radius` | `number` | `0.027` | 线径 |

### 调用方式

```js
import { mount, InsulatedWire } from "./3D/components/apparatus/insulated-wire/index.js";
const ctrl = mount("#stage", { props: {"points":[[-0.9,0.12,0.2],[-0.2,0.32,-0.2],[0.4,0.22,0.25],[0.95,0.12,0]],"color":"#263642","radius":0.027} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `qt`）。
- 关联实验场景：`high-phys-hooke`、`high-phys-resistivity`、`high-phys-emf`、`high-phys-induction`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
