# _shared — WeduLab 组件共享运行时说明

本目录提供组件挂载器 [`mount.js`](mount.js)。

## 运行时来源

WeduLab 实验源码是**命令式 Three.js**，其 React / Three / i18n 运行时全部来自站点构建产物
[`../../site/assets/`](../../site/assets)：主入口 `index-Ch3WoReZ.js`、`three.module-LqKx5YLA.js`、
`classroom-*.js`、`kit-*.js` 等共享 chunk。组件不复制这些大文件，而是通过相对路径
`../../../../site/assets/` 直接引用（在各 `component.js` 的 import 中可见）。

## 挂载方式

主入口 bundle 未导出 `createRoot`，实验组件与站点运行时深度耦合，无法脱离站点用独立
ReactDOM 挂载。因此 [`mount.js`](mount.js) 的 `mountLab()` 使用 iframe 指向站点实验路由，
这是唯一可靠且忠实的挂载方式。前置条件：先 `python ../../start.py` 启动本地镜像。

## 与上下层的关系

上层 [`../README.md`](../README.md)；被各实验 [`index.js`](../experiments/README.md) 引用。
