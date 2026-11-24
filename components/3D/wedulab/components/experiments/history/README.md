# 历史实验组件（history）

本目录含 3 个独立 WeduLab 历史实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`atlas`](atlas/README.md) | 疆域变迁 · HistoryAtlas | 350 KB | 6 |
| [`oracle`](oracle/README.md) | 甲骨文 · OracleLab | 93 KB | 5 |
| [`war`](war/README.md) | 著名战役沙盘 · WarTable | 174 KB | 6 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
