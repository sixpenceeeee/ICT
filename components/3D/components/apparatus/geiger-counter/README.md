# 盖革计数器（`GeigerCounter` / `geiger-counter`）

## 职责

后仰手持主机带表盘指针、量程旋钮、喇叭孔与计数指示灯，配圆柱铝探棒（端部黄铜环+云母探测窗），编织电缆相连。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `GeigerCounter`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `reading` | `number` | `0.45` | 表盘读数 0~1，驱动指针在弧形刻度上偏转 |
| `cps` | `number` | `40` | 计数率，>20 时点亮计数指示灯 |

### 调用方式

```js
import { mount, GeigerCounter } from "./3D/components/apparatus/geiger-counter/index.js";
const ctrl = mount("#stage", { props: {"reading":0.45,"cps":40} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
