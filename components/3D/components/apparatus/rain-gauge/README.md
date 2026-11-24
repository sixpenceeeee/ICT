# 雨量筒（`RainGauge` / `rain-gauge`）

## 职责

铸铁底座+金属圆筒+顶部承水漏斗（带滤网），配套刻度玻璃量杯置于座侧，量杯水位随降水变化。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `RainGauge`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `rainfall` | `number` | `0.35` | 降水量 0~1，驱动量杯水位与五道刻线的对应关系 |

### 调用方式

```js
import { mount, RainGauge } from "./3D/components/apparatus/rain-gauge/index.js";
const ctrl = mount("#stage", { props: {"rainfall":0.35} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
