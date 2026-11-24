# 抽卡片观察硬币的惯性（`inertia-card`）

## 职责

独立封装的「抽卡片观察硬币的惯性」（物理 · 初中 · 运动与摩擦）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 36435 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `speed`（抽卡速度）：0.2 ~ 2 
- `coefficient`（币与卡摩擦因数）：0.1 ~ 0.3 
- `mass`（硬币质量）：5 ~ 20 g
- `height`（杯内沿高度）：10 ~ 16 cm

### 复用的共享 3D 器材

- `ScaleRuler`、`LabBench`、`LabelBadge`、`ActionButton`、`LineArrow2D`、`MetalBlock`、`CylinderRod`、`Polyline3D`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
