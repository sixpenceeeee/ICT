# 验证动量守恒定律（`high-phys-momentum`）

## 职责

独立封装的「验证动量守恒定律」（物理 · 高中 · 碰撞与动量）3D 交互实验组件模块，供外部工程与 Agent 按单实验粒度直接引入、渲染或调用求解模型。

## 内容与接口

- [`index.js`](index.js)：统一组件入口，导出 `experiment`、`Scene`、`manifest`、`Viewport3D` 与 `mount(container, options)`
- [`scene.js`](scene.js)：React Three Fiber 三维交互场景 `Scene`（提取自原 `lab-workspace` 第 20208 行）
- [`model.js`](model.js)：实验参数、预设、原理、`result()` 与 `record()` 仿真模型 `experimentConfig`
- [`manifest.json`](manifest.json)：Agent 机读参数/表头/器材契约

### 可调参数

- `m1`（左车质量）：0.35 ~ 0.85 kg
- `m2`（右车质量）：0.35 ~ 0.85 kg
- `u1`（左车初速度）：0.35 ~ 1.05 m/s
- `u2`（右车初速度）：-0.45 ~ 0.2 m/s
- `restitution`（恢复系数 e）：0 ~ 1 
- `progress`（观察进度）：0 ~ 100 %

### 复用的共享 3D 器材

- `DynamicsCart`、`TiltedRamp`、`SupportBracket`、`LabBench`、`PhysicsLabBench`、`InstrumentSignPlate`、`ActionButton`、`DraggableHandle`、`OverlayPlot`、`LineArrow2D`、`MetalBlock`、`MachinedBlock`、`CylinderRod`、`MetalCylinder`、`Polyline3D`（定义见 [apparatus](../../../apparatus/README.md)）

## 与上下层的关系

- 所属学科目录：[物理实验列表](../README.md)；依赖共享运行时 [`_shared/runtime.js`](../../../_shared/runtime.js)。

## 已知的坑与纪律

- 本目录由源仓库的 `scripts/extract_components.mjs` 基于 AST 自动抽离；本包为生成产物，请勿手改。
