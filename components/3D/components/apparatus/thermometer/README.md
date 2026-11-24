# 玻璃水银温度计（`Thermometer` / `thermometer`）

## 职责

用于测定沸点或反应温度的实验室毛细管温度计。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `Thermometer`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `sensor` | `number` | `0.5` | 感温水银球端底端高度 |
| `top` | `number` | `2.6` | 温度计顶端总高 |

### 调用方式

```js
import { mount, Thermometer } from "./3D/components/apparatus/thermometer/index.js";
const ctrl = mount("#stage", { props: {"sensor":0.5,"top":2.6} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `vM`）。
- 关联实验场景：`chem-distillation-apparatus`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
