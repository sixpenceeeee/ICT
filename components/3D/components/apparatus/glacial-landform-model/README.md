# 冰川地貌模型（`GlacialLandformModel` / `glacial-landform-model`）

## 职责

山地底板示U形谷陡壁平底剖面、角峰、冰斗围椅凹地与白色冰川带冰舌，谷缘布冰碛色点。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GlacialLandformModel`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

- 仅标准空间变换属性（`at` / `rotation` / `scale`）

### 调用方式

```js
import { mount, GlacialLandformModel } from "./3D/components/apparatus/glacial-landform-model/index.js";
const ctrl = mount("#stage", { props: {} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
