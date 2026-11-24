# 直形玻璃冷凝管（`LiebigCondenser` / `liebig-condenser`）

## 职责

双层夹套玻璃冷凝管，含进出水支管、磨口接头与内部冷凝液冷却水着色。可作为单个 3D 仪器独立挂载到任意 DOM 容器预览与调参，或在 React Three Fiber `<Canvas>` / `<Viewport3D>` 中自由拼装调用。

## 内容与接口

- [`index.js`](index.js)：独立入口，导出 `LiebigCondenser`、`Component`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`component.js`](component.js)：独立封装的 R3F 三维组件（内置中心偏移与默认参数）
- [`manifest.json`](manifest.json)：Agent 机读参数契约与默认机位元数据

### 可配置 Props

| 属性名 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `from` | `vec3` | `[-1.1,1.25,0]` | 蒸气入口坐标 |
| `to` | `vec3` | `[1.1,0.55,0]` | 馏分出口坐标 |
| `cooling` | `boolean` | `true` | 是否通入冷凝循环水 |

### 调用方式

```js
import { mount, LiebigCondenser } from "./3D/components/apparatus/liebig-condenser/index.js";
const ctrl = mount("#stage", { props: {"from":[-1.1,1.25,0],"to":[1.1,0.55,0],"cooling":true} });
```

## 与上下层的关系

- 所属分类目录：[独立器材总表（化学器皿与加热）](../README.md)；共享原语来自 [`_shared/runtime.js`](../../_shared/runtime.js)（源符号 `bM`）。
- 关联实验场景：`chem-distillation-apparatus`。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 `scripts/apparatus_catalog.mjs` 自动生成，请勿手改产物文件。
