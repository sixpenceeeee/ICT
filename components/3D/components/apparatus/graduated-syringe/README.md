# 定量注射器（300 mL）（`GraduatedSyringe` / `graduated-syringe`）

## 职责

含针筒刻度贴图、可变行程推杆与橡胶活塞的大容量测量注射器。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GraduatedSyringe`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `volume` | `number` | `120` | 活塞当前推拉刻度 (mL) |
| `capacity` | `number` | `300` | 最大容量 (mL) |

### 调用方式

```js
import { mount, GraduatedSyringe } from "./3D/components/apparatus/graduated-syringe/index.js";
const ctrl = mount("#stage", { props: {"volume":120,"capacity":300} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `Li`）。
- 关联实验场景：`chem-co2`、`chem-lime-aging`、`chem-peroxide-co2`、`chem-hydrogen-peroxide`、`chem-chlorate-oxygen`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
