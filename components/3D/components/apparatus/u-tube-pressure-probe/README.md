# 液体压强金属膜盒探头（`UTubePressureProbe` / `u-tube-pressure-probe`）

## 职责

含黄铜膜盒探头、密封橡皮膜与导压透明胶管的微小压强计探头组件（源自 pressure）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `UTubePressureProbe`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `orientation` | `number` | `0` | 橡皮膜探头朝向角（度） |

### 调用方式

```js
import { mount, UTubePressureProbe } from "./3D/components/apparatus/u-tube-pressure-probe/index.js";
const ctrl = mount("#stage", { props: {"orientation":0} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Ac`）。
- 关联实验场景：`pressure`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
