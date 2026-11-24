# 生物实验组件（biology）

本目录含 12 个独立 WeduLab 生物实验组件，每个一目录：
`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。

| slug | 标题 | 源码 | 依赖 chunk |
|---|---|---|---|
| [`atp`](atp/README.md) | 细胞的能量“货币” · ATPLab | 77 KB | 10 |
| [`cell`](cell/README.md) | 细胞 · 三维结构 | 214 KB | 8 |
| [`deeptime`](deeptime/README.md) | 四十亿年 · DeepTime | 117 KB | 6 |
| [`dna`](dna/README.md) | DNA 的结构 · DNALab | 45 KB | 8 |
| [`eco`](eco/README.md) | 生态系统 · EcoLab | 281 KB | 6 |
| [`gene`](gene/README.md) | 基因的表达 · GeneLab | 63 KB | 9 |
| [`immune`](immune/README.md) | 体液免疫 · ImmuneLab | 70 KB | 8 |
| [`micro`](micro/README.md) | 显微镜实验台 · MicroLab | 302 KB | 7 |
| [`pea`](pea/README.md) | 孟德尔豌豆杂交实验 · PeaLab | 112 KB | 10 |
| [`plant`](plant/README.md) | 植物的一生 · PlantLab | 157 KB | 12 |
| [`stem`](stem/README.md) | 细胞的分化 · StemLab | 68 KB | 8 |
| [`stomach`](stomach/README.md) | 胃的结构与功能 · StomachLab | 85 KB | 7 |

## 与上下层的关系

上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。

## 已知的坑与纪律

- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。
- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。
