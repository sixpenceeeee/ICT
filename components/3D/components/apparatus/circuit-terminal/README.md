# 可点击正负接线柱（`CircuitTerminal` / `circuit-terminal`）

## 职责

支持点击选中高亮光环的交互式正/负极端子柱。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `CircuitTerminal`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `positive` | `boolean` | `true` | true 为红色正极，false 为黑色负极 |
| `selected` | `boolean` | `false` | 是否处于连线选中高亮状态 |

### 调用方式

```js
import { mount, CircuitTerminal } from "./3D/components/apparatus/circuit-terminal/index.js";
const ctrl = mount("#stage", { props: {"positive":true,"selected":false} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `an`）。
- 关联实验场景：`solenoid`、`circuit`、`lamp-power`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
