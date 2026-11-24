# 感应起电机（`WimshurstMachine` / `wimshurst-machine`）

## 职责

双盘相对旋转感应起电机，玻璃介质盘带12片铝箔扇形贴片，配集电梳、两只莱顿瓶、放电叉球隙与摇柄，静电系列演示用。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `WimshurstMachine`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `speed` | `number` | `0.35` | 摇柄转速 0~1，驱动两盘相对反转与摇柄转角，≥0.55 时球隙出火花 |
| `spark` | `boolean` | `true` | 是否允许显示放电火花 |

### 调用方式

```js
import { mount, WimshurstMachine } from "./3D/components/apparatus/wimshurst-machine/index.js";
const ctrl = mount("#stage", { props: {"speed":0.35,"spark":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（电学与磁学）](../README.md)；本件为手写 Three.js 几何（不依赖压缩符号），共用材质/几何原语见 [`_shared/lab-kit.js`](../../_shared/lab-kit.js)。
- 关联实验场景：独立原语 / 复合组件。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
