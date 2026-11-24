# 数字传感器（`DigitalSensor` / `digital-sensor`）

## 职责

带液晶屏与探头的数字传感器，可切换温度/光照/声音/运动。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `DigitalSensor`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `kind` | `string` | `"temperature"` | 'temperature' / 'light' / 'sound' / 'motion' |
| `value` | `number` | `0.62` | 显示值 (0~1) |

### 调用方式

```js
import { mount, DigitalSensor } from "./3D/components/apparatus/digital-sensor/index.js";
const ctrl = mount("#stage", { props: {"kind":"temperature","value":0.62} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（力学与测量）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
