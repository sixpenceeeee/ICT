# 可调直流学生电源（`PowerSupply` / `power-supply`）

## 职责

带数显窗口与红黑可接端子柱的学生用直流电源 / 恒流电源。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PowerSupply`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `voltage` | `number` | `6` | 输出电压(V)或电流(A) |
| `currentMode` | `boolean` | `false` | 是否为恒流电源模式 |

### 调用方式

```js
import { mount, PowerSupply } from "./3D/components/apparatus/power-supply/index.js";
const ctrl = mount("#stage", { props: {"voltage":6,"currentMode":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Hh`）。
- 关联实验场景：`solenoid`、`circuit`、`lamp-power`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
