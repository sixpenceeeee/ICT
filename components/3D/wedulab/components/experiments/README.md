# experiments — WeduLab 实验组件（按学科）

共 **62 个**独立实验组件，按学科分组：美术 2、生物 12、化学 9、英语 1、地理 13、历史 3、信息技术 2、数学 6、物理 14。
每实验一目录，含 `component.js` / `index.js` / `manifest.json` / `README.md`。

## 与上下层的关系

- 上层 [`../README.md`](../README.md)；共享运行时 [`../_shared/README.md`](../_shared/README.md)；机读清单 [`../catalog.json`](../catalog.json)。
- 来源为 WeduLab 加密构建产物，经解密还原；详见每个组件的 README。

## 已知的坑与纪律

- 组件是命令式 Three.js 源码，非 R3F；不可直接套用现有 R3F gallery 的挂载方式。
