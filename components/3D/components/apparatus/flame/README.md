# 三层发光动态火焰（`Flame` / `flame`）

## 职责

实时呼吸闪烁的焰心、内焰、外焰与橙黄色点光源照明组件。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `Flame`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `on` | `boolean` | `true` | 是否点亮 |
| `size` | `number` | `1.5` | 火焰尺寸缩放 |

### 调用方式

```js
import { mount, Flame } from "./3D/components/apparatus/flame/index.js";
const ctrl = mount("#stage", { props: {"on":true,"size":1.5} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Ar`）。
- 关联实验场景：`chem-oxygen`、`chem-iron-burn`、`chem-dust`、`chem-reduction`、`chem-snake`、`chem-air-oxygen`、`chem-water-smoke`、`chem-extinguisher`、`chem-peroxide-co2`、`chem-oxygen-support` 等共 15 项。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
