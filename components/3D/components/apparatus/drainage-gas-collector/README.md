# 排水集气装置（`DrainageGasCollector` / `drainage-gas-collector`）

## 职责

集成透明水槽、铁架台铁夹、倒置刻度集气量筒与连续逸出气泡的排水集气组合（源自 chem-hydrogen-water）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DrainageGasCollector`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `volume` | `number|function` | `90` | 收集气体体积 (0~200 mL) |
| `active` | `boolean|function` | `true` | 是否连续释放集气气泡 |

### 调用方式

```js
import { mount, DrainageGasCollector } from "./3D/components/apparatus/drainage-gas-collector/index.js";
const ctrl = mount("#stage", { props: {"volume":90,"active":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Wj`）。
- 关联实验场景：`chem-hydrogen-water`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
