# 细胞的能量“货币” · ATPLab（`atp`）

## 职责

独立封装的 WeduLab「细胞的能量“货币” · ATPLab」实验组件（生物 · 高中），供外部工程与 Agent 按单实验粒度引入、阅读或挂载。

## 内容与接口

- [`component.js`](component.js)：实验源码（加密实验（原站 `.enc`，已用本地密钥解密还原））。这是命令式 Three.js + Canvas2D + React(UI层) 的完整实现，函数名为原站压缩名，原样保留。
- [`index.js`](index.js)：统一入口，导出 `Experiment`、`manifest` 与 `mount(container, options)`
- [`manifest.json`](manifest.json)：Agent 机读元数据（标题/学科/学段/知识点/源码信息）

### 源码规模

- 还原源码约 77 KB，静态依赖 10 个共享 chunk。
- 来源实验分包：`Page-CqcLNhY6.js`

### 知识点

- ATP 是直接能源物质、ATP 的结构、ATP 与 ADP 的相互转化、ATP 合酶

## 与上下层的关系

- 所属学科目录：[生物实验列表](../README.md)；共享运行时说明见 [`_shared/`](../../../_shared/README.md)。
- 依赖的 Three.js/React 运行时来自 [`wedulab/site/assets`](../../../../site/assets)，组件不复制这些大文件。

## 已知的坑与纪律

- WeduLab 源码是**命令式 Three.js**，不是 R3F 声明式组件；`component.js` 内的器材（如电压表盘）是内联绘制函数，无法单独抽出为 `<Voltmeter/>` 这类组件。
- 组件通过本地 HTTP 服务加载（ES module + WebGL）；`file://` 直接打开不可用。运行 `python ../../start.py` 后访问站点即可在对应实验中使用。
- 源码含 `@@WLB@@`→`../../../../site` 的路径改写，其余保持原样；请勿手改产物而不同步 `_work/` 的生成脚本。
