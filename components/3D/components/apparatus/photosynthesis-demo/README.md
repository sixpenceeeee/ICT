# 光合作用演示器（`PhotosynthesisDemo` / `photosynthesis-demo`）

## 职责

玻璃钟罩内水槽养金鱼藻，倒扣漏斗收集氧气泡入倒置集气管，台灯从上方照射，lightOn 开灯、oxygenRate 驱动气泡串与集气段。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `PhotosynthesisDemo`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `lightOn` | `boolean` | `true` | 台灯是否点亮，驱动灯泡/光斑/杆上指示 |
| `oxygenRate` | `number` | `0.6` | 光合放氧速率 0~1，驱动气泡串数量与集气管气段高度 |

### 调用方式

```js
import { mount, PhotosynthesisDemo } from "./3D/components/apparatus/photosynthesis-demo/index.js";
const ctrl = mount("#stage", { props: {"lightOn":true,"oxygenRate":0.6} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（生物解剖与显微模型）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
