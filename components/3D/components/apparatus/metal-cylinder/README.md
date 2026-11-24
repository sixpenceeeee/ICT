# 精密金属圆柱轴（`MetalCylinder` / `metal-cylinder`）

## 职责

高中设备用圆柱形金属机械构件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `MetalCylinder`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `radius` | `number` | `0.2` | 半径 |
| `length` | `number` | `0.9` | 轴长 |

### 调用方式

```js
import { mount, MetalCylinder } from "./3D/components/apparatus/metal-cylinder/index.js";
const ctrl = mount("#stage", { props: {"radius":0.2,"length":0.9,"color":"#909ea4"} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（实验台、标注与通用原语）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `kt`）。
- 关联实验场景：`high-phys-ticker`、`high-phys-newton`、`high-phys-energy`、`high-phys-projectile`、`high-phys-resistivity`、`high-phys-emf`、`high-phys-induction`、`high-phys-momentum`、`high-phys-interference`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
