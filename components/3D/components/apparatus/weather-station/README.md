# 校园自动气象观测系统（`WeatherStation` / `weather-station`）

## 职责

混凝土基座+立杆集成站：顶部风向标+三杯风速杯，中部南倾太阳能板+百叶辐射罩，下部主机盒（液晶屏+状态灯+键盘）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `WeatherStation`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `online` | `boolean` | `true` | 在线状态，驱动液晶屏绿色数据条/离线黑屏与状态指示灯颜色 |
| `windSpeed` | `number` | `0.4` | 风速 0~1.5，驱动顶部风杯组旋转角与残影环 |
| `windDir` | `number` | `0.2` | 风向 0~1（映射整圈），驱动顶部风向标方位 |

### 调用方式

```js
import { mount, WeatherStation } from "./3D/components/apparatus/weather-station/index.js";
const ctrl = mount("#stage", { props: {"online":true,"windSpeed":0.4,"windDir":0.2} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
