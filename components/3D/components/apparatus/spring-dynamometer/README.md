# 弹簧测力计（`SpringDynamometer` / `spring-dynamometer`）

## 职责

带牛顿刻度面板、动态拉伸螺旋弹簧、红色指示游标、吊环与下挂钩的 3D 弹簧测力计。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `SpringDynamometer`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `value` | `number` | `4.5` | 受力示数 (N) |
| `max` | `number` | `10` | 最大量程 (N) |

### 调用方式

```js
import { mount, SpringDynamometer } from "./3D/components/apparatus/spring-dynamometer/index.js";
const ctrl = mount("#stage", { props: {"value":4.5,"max":10} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Bs`）。
- 关联实验场景：`friction-measure`、`friction-board`、`friction-stack`、`rolling-friction`、`action-reaction`、`pulley-work`、`lever-equilibrium`、`pulley-comparison`、`pulley-block`、`horizontal-fixed` 等共 17 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
