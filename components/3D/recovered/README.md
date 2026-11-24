# 3D/recovered — 逆向工程还原产物

## 职责

保存使用 REA 与 Babel/运行时逆向工具分析 `lab.raymind-blog.top` 后产出的架构文档、场景配置总表、静态分析证据和可读源码。

## 内容

- [`architecture.md`](architecture.md)：逆向架构说明（路由表、REST API 契约、学科分布、逆向证据链）。
- [`rea-analysis.json`](rea-analysis.json)：`rea analyze-javascript-application` 生成的应用图谱与统计摘要。
- [`scenes-catalog.json`](scenes-catalog.json)：从运行期场景注册表完整导出的 **143** 个实验场景配置（参数、范围、预设、步骤、原理、模型局限、出处、数据表头）。
- [`src/`](src/README.md)：全量 13 份 JS/CSS/Worker 源码的词法格式化可读版。

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)；描述并解析 [`../public/assets/`](../public/assets/README.md) 的内部结构。

## 已知的坑与纪律

- `src/` 为混淆压缩产物经词法格式化后的源码（变量名保持短标识符），用于阅读理解与二次修改；运行态由 `public/assets/` 提供。
