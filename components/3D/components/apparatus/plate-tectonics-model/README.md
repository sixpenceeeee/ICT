# 板块俯冲碰撞与地震火山带模型（`PlateTectonicsModel` / `plate-tectonics-model`）

## 职责

呈现岩石圈洋陆板块俯冲消亡带、海沟弧后火山岩浆柱与裂谷生长边界的立体地质模型。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PlateTectonicsModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `mode` | `number` | `0` | 边界类型 0=汇聚俯冲 1=张裂生长 2=转换断层 |
| `amount` | `number` | `60` | 板块错动行程 0~100 |

### 调用方式

```js
import { mount, PlateTectonicsModel } from "./3D/components/apparatus/plate-tectonics-model/index.js";
const ctrl = mount("#stage", { props: {"mode":0,"amount":60} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `LabBench`）。
- 关联实验场景：`geo-plates`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
