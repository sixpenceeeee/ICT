# 有色气体扩散粒子云（`GasDiffusionCloud` / `gas-diffusion-cloud`）

## 职责

柔光广告牌粒子渲染的有色气溶胶 / 气体扩散云团。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GasDiffusionCloud`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `amount` | `number|function` | `1.5` | 气体浓度与散射密度 |
| `color` | `string` | `"#a16fbe"` | 气体特征色（如碘蒸气紫、NO₂棕红） |

### 调用方式

```js
import { mount, GasDiffusionCloud } from "./3D/components/apparatus/gas-diffusion-cloud/index.js";
const ctrl = mount("#stage", { props: {"amount":1.5,"color":"#a16fbe","height":1.9,"radius":0.45} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Jl`）。
- 关联实验场景：`chem-water-smoke`、`chem-iodine-sublimation`、`chem-candle-observation`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
