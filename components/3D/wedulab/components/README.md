# WeduLab/components — 实验源码组件库

把 WeduLab 全部 **62 个实验**按单实验粒度拆成可独立引入、阅读、挂载的组件目录，机读索引齐全，忠实保留原站源码。

## 职责

基于仓库 REA 逆向侦察 + AES-GCM 解密还原，将 `wedulab.com` 的 62 个实验（60 个加密 `.enc` + 2 个明文）逐一拆成标准 ES 模块组件，供后续 Agent / 工程按单实验粒度检索、阅读或引入。与 [`../site/`](../site/README.md) 的完整镜像站点相互独立，不改动原站运行。

## 内容

- [`index.js`](index.js)：统一入口，导出 `loadCatalog` / `loadExperiment(id)` / `mountById(id, container, opts)` / `listExperiments(filter)` / `mountLab`
- [`catalog.json`](catalog.json)：62 个实验的全量机读索引（标题/学科/学段/知识点/源码字节/共享 chunk/加密标记）
- [`experiments/`](experiments/README.md)：按学科分组的 **62 个实验目录**：美术(2) / 生物(12) / 化学(9) / 英语(1) / 地理(13) / 历史(3) / 信息技术(2) / 数学(6) / 物理(14)。各含 `component.js` / `index.js` / `manifest.json` / `README.md`
- [`_shared/`](_shared/README.md)：共享挂载器 `mount.js` 与运行时说明（Three.js/React 运行时来自 `site/assets`）
- [`gallery.html`](gallery.html)：组件总览页——学科筛选/搜索 + iframe 预览；配合本地镜像服务使用

### 组件目录结构（每个实验）

```
experiments/<subject>/<slug>/
├── component.js     # 解密还原的实验源码（命令式 Three.js，原样保留）
├── index.js         # 入口：Experiment / manifest / mount()
├── manifest.json    # Agent 机读元数据
└── README.md        # 职责、接口、来源、纪律
```

## 与上下层的关系

- 上层镜像入口：[`../README.md`](../README.md)；源码来源 `site/assets/Page-*.enc` 经 `site/api/lab-keys.json` 解密；生成脚本在 [`../_work/`](../_work/README.md)。
- 镜像站点：[`../site/`](../site/README.md)；`index-Ch3WoReZ.js` 为共享运行时主入口。

## 已知的坑与纪律

1. **架构差异（必读）**：WeduLab 实验源码是**命令式 Three.js + Canvas2D + React(UI层)**，不是 R3F 声明式组件。电压表盘等器材是内联绘制函数、变量名压缩（如 `To`/`Ci`），**没有独立组件边界**。因此本库拆分粒度是「实验」，而非现有 `3D/components` 那样的「电压表/电流表」器材组件。
2. **挂载方式**：主入口 bundle 未导出 `createRoot`，组件与站点运行时深度耦合，无法脱离站点用独立 ReactDOM 挂载。`index.js` 的 `mount()` 通过 iframe 指向站点实验路由（唯一可靠方式）。使用前需 `python ../start.py` 启动本地镜像（默认 `http://127.0.0.1:8900`），再打开 `gallery.html`。`file://` 不可用。
3. **源码忠实性**：`component.js` 原样保留解密源码，仅把 `@@WLB@@` 替换为 `../../../../site`；62 个组件的静态 import 已全部验证可解析。压缩函数名是原站产物特征。
4. **重生成会整目录重建**：勿手改产物；改 `../_work/gen_components.py` 与 `gen_index.py` 后重跑（从 `../_work/src/` 重新生成）。
5. **许可**：原站声明免费但禁止转售/冒名/商业应用（见 [`../site/LICENSE.txt`](../site/LICENSE.txt)），本库仅作离线学习与源码研究。
