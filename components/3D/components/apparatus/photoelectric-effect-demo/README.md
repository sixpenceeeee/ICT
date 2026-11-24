# 光电效应实验装置（`PhotoelectricEffectDemo` / `photoelectric-effect-demo`）

## 职责

底座上紫外灯管横照可调升降锌板，铜联线接验电器，金箔张角指示锌板带电状态，紫外灯可见紫光光束。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PhotoelectricEffectDemo`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `uvOn` | `boolean` | `true` | 紫外灯是否开启，控制灯管发光与紫光光束 |
| `zincCharged` | `boolean` | `true` | 锌板是否带电，驱动验电器金箔张角（带电0.42rad/放电0.06rad） |

### 调用方式

```js
import { mount, PhotoelectricEffectDemo } from "./3D/components/apparatus/photoelectric-effect-demo/index.js";
const ctrl = mount("#stage", { props: {"uvOn":true,"zincCharged":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（光学仪器）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
