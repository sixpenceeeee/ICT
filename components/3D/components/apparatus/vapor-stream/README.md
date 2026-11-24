# 蒸馏蒸气定向流动微粒（`VaporStream` / `vapor-stream`）

## 职责

表示蒸馏水蒸气或气体顺管路输送的白雾流场颗粒。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `VaporStream`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `from` | `vec3` | `[-1,0.9,0]` | 起点 |
| `to` | `vec3` | `[1,0.9,0]` | 终点 |
| `active` | `boolean` | `true` | 是否开启流动 |

### 调用方式

```js
import { mount, VaporStream } from "./3D/components/apparatus/vapor-stream/index.js";
const ctrl = mount("#stage", { props: {"from":[-1,0.9,0],"to":[1,0.9,0],"active":true,"count":10} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `su`）。
- 关联实验场景：`chem-simple-distillation`、`chem-distillation-apparatus`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
