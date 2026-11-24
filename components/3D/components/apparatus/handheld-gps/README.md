# 手持GPS接收机（`HandheldGps` / `handheld-gps`）

## 职责

灰黄双色壳手持机：液晶屏（经纬度/海拔读数条+6格卫星信号条）+十字方向键+红绿功能键+顶部螺旋天线+腕带垂环，satellites 驱动信号格点亮数与读数明暗（0 为搜索态）。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `HandheldGps`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `satellites` | `number` | `5` | 锁定卫星数 0~8，驱动屏上信号格与读数显示 |

### 调用方式

```js
import { mount, HandheldGps } from "./3D/components/apparatus/handheld-gps/index.js";
const ctrl = mount("#stage", { props: {"satellites":5} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（地理天体与地形模型）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
