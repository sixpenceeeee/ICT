# 探究浮力的大小与排开液体所受重力的关系（`buoyancy`）

## 职责

独立封装的「探究浮力的大小与排开液体所受重力的关系」（物理 · 初中 · 压强与浮力）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 48271 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `mass`（物体质量）：700 ~ 1200 g
- `volume`（物体体积）：100 ~ 500 cm³
- `immersion`（浸入体积比例）：0 ~ 100 %
- `density`（液体密度）：800 ~ 1300 kg/m³

### 复用的共享 3D 器材

- `SpringDynamometer`、`ScaleRuler`、`RetortStand`、`GlassTank`、`GlassSiphonTube`、`LabBench`、`LabelBadge`、`ActionButton`、`LineArrow2D`、`MetalBlock`、`BoxBlock`、`CylinderRod`、`Polyline3D`、`OverflowCup`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
