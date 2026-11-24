# _work — 组件拆分临时分析目录

本目录保存组件拆分的分析中间产物：

- `decrypt_all.py`：解密 60 个 `.enc` 到 `src/`
- `src/Page-*.js`：62 个实验的明文源码（60 解密 + 2 明文）
- `build_meta.py` / `meta.json`：实验元数据（标题/学科/描述/知识点）
- `probe_apparatus.cjs`：Babel AST 分析器材函数
- `verify_*.py`：模块路径可解析性验证

## 关键结论（架构差异）

经 AST 分析，WeduLab 的 62 个实验源码**全部是命令式 Three.js + Canvas2D + React(仅UI层)**：

- **0 个 R3F JSX 元素**（无 `<mesh>`/`<group>`），全部用 `new THREE.Mesh(...)` 命令式构建
- 器材（电压表盘、地球仪等）是**内联的局部函数**（`function To(){ canvas2d... }`），变量名压缩（To/Ci/Pi...），无独立 export 边界
- 与 `3D/components/` 现有库（R3F + AST 抽离 + 具名可复用组件）架构完全不同

因此无法像现有库那样抽出可直接挂载的 `<Voltmeter/>` R3F 组件——那需要人工重写器材为 R3F 组件。
