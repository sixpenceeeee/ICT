# 牛角管（`DeliveryAdapter` / `delivery-adapter`）

## 职责

玻璃弯管：一端长直管贴地，弯折成上翘出液短嘴，管口斜切带椭圆沿。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DeliveryAdapter`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `length` | `number` | `0.26` | 长直管长（米） |
| `bendAngle` | `number` | `115` | 弯折内角（度，常规110~120） |
| `radius` | `number` | `0.009` | 管外径半径（米） |

### 调用方式

```js
import { mount, DeliveryAdapter } from "./3D/components/apparatus/delivery-adapter/index.js";
const ctrl = mount("#stage", { props: {"length":0.26,"bendAngle":115,"radius":0.009} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
