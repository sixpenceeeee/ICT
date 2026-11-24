# 透明玻璃水槽（`GlassTank` / `glass-tank`）

## 职责

菲涅尔玻璃材质方形水槽，常用于浮力、排水集气与阿基米德实验。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GlassTank`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `width` | `number` | `1.8` | 宽度 |
| `height` | `number` | `1.6` | 槽体总高 |
| `depth` | `number` | `1.3` | 前后深度 |
| `level` | `number` | `1.1` | 内部液位高度 |

### 调用方式

```js
import { mount, GlassTank } from "./3D/components/apparatus/glass-tank/index.js";
const ctrl = mount("#stage", { props: {"width":1.8,"height":1.6,"depth":1.3,"level":1.1} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `jn`）。
- 关联实验场景：`piston-pump`、`buoyancy`、`pressure`、`vessels`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
