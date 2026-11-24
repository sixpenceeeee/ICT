#!/usr/bin/env python3
"""生成组件库索引文件：_shared、学科 README、顶层 index.js / gallery.html / README。"""
import os, json

ROOT = 'D:/codeplus/ICT/3D/wedulab'
OUT = ROOT + '/components'
cat = json.load(open(OUT + '/catalog.json', encoding='utf-8'))

SUBJECT_ZH = {'physics':'物理','chemistry':'化学','biology':'生物','geography':'地理',
              'math':'数学','information':'信息技术','art':'美术','history':'历史',
              'english':'英语','other':'综合'}

# ---------- _shared/mount.js ----------
os.makedirs(OUT + '/_shared', exist_ok=True)
mount_js = r'''/**
 * WeduLab 实验组件挂载器
 *
 * WeduLab 实验源码是命令式 Three.js + Canvas2D + React(UI层)，与主入口 bundle
 * (index-Ch3WoReZ.js) 的内部 React/ReactDOM 运行时深度耦合；该 bundle 未导出
 * createRoot，无法在脱离站点的环境里用独立 ReactDOM 挂载。
 * 可靠的挂载方式：iframe 到站点对应实验路由（本地镜像已完整可运行）。
 */
const SITE_ORIGIN = (typeof window !== 'undefined' && window.__WEDULAB_ORIGIN__) ||
  'http://127.0.0.1:8900';

export function mountLab(Experiment, manifest, container, options = {}) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) throw new Error('mountLab: container not found');
  const height = options.height || 720;
  const iframe = document.createElement('iframe');
  iframe.src = SITE_ORIGIN + manifest.route + '?lang=zh-CN';
  iframe.title = manifest.title;
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('allow', 'fullscreen; clipboard-read; clipboard-write');
  iframe.style.cssText = `width:100%;height:${typeof height === 'number' ? height + 'px' : height};border:0;border-radius:12px;background:#0f1216;`;
  el.appendChild(iframe);
  return {
    manifest, iframe,
    unmount() { iframe.remove(); },
    getExperiment() { return Experiment; },
  };
}

export function listExperiments(catalog, filter = {}) {
  let items = catalog.experiments || catalog;
  if (filter.subject) items = items.filter((x) => x.subject === filter.subject);
  if (filter.q) {
    const q = String(filter.q).toLowerCase();
    items = items.filter((x) =>
      (x.title || '').toLowerCase().includes(q) ||
      (x.id || '').toLowerCase().includes(q) ||
      (x.knowledge || '').toLowerCase().includes(q));
  }
  return items;
}

export default mountLab;
'''
open(OUT + '/_shared/mount.js', 'w', encoding='utf-8').write(mount_js)

shared_readme = '''# _shared — WeduLab 组件共享运行时说明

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
'''
open(OUT + '/_shared/README.md', 'w', encoding='utf-8').write(shared_readme)

# ---------- 学科 README ----------
by_subject = {}
for e in cat['experiments']:
    by_subject.setdefault(e['subject'], []).append(e)
for subj, items in by_subject.items():
    zh = SUBJECT_ZH.get(subj, subj)
    lines = [
        '# %s实验组件（%s）' % (zh, subj),
        '',
        '本目录含 %d 个独立 WeduLab %s实验组件，每个一目录：' % (len(items), zh),
        '`component.js`（解密源码）+ `index.js`（入口）+ `manifest.json` + `README.md`。',
        '',
        '| slug | 标题 | 源码 | 依赖 chunk |',
        '|---|---|---|---|',
    ]
    for e in sorted(items, key=lambda x: x['id']):
        lines.append('| [`%s`](%s/README.md) | %s | %d KB | %d |' % (
            e['id'], e['id'], e['title'], e['sourceBytes'] // 1024, len(e['sharedChunks'])))
    lines += [
        '',
        '## 与上下层的关系',
        '',
        '上层组件库入口 [`../README.md`](../README.md)；共享运行时 [`../../_shared/README.md`](../../_shared/README.md)。',
        '',
        '## 已知的坑与纪律',
        '',
        '- 这些是命令式 Three.js 源码组件，非 R3F；`component.js` 原样保留压缩函数名。',
        '- 挂载依赖本地站点运行（`python ../../../start.py`），见各组件 README。',
    ]
    open(OUT + '/experiments/' + subj + '/README.md', 'w', encoding='utf-8').write('\n'.join(lines) + '\n')

exp_readme = '''# experiments — WeduLab 实验组件（按学科）

共 **%d 个**独立实验组件，按学科分组：%s。
每实验一目录，含 `component.js` / `index.js` / `manifest.json` / `README.md`。

## 与上下层的关系

- 上层 [`../README.md`](../README.md)；共享运行时 [`../_shared/README.md`](../_shared/README.md)；机读清单 [`../catalog.json`](../catalog.json)。
- 来源为 WeduLab 加密构建产物，经解密还原；详见每个组件的 README。

## 已知的坑与纪律

- 组件是命令式 Three.js 源码，非 R3F；不可直接套用现有 R3F gallery 的挂载方式。
''' % (cat['count'], '、'.join('%s %d' % (SUBJECT_ZH.get(k, k), v) for k, v in sorted(cat['subjects'].items())))
open(OUT + '/experiments/README.md', 'w', encoding='utf-8').write(exp_readme)

# ---------- top index.js ----------
index_js = '''/**
 * WeduLab 组件库统一入口
 * 导出 loadCatalog / loadExperiment / listExperiments / mountLab。
 *
 * catalog.json 用 fetch 加载（浏览器不允许以 ES module 方式 import JSON，
 * 服务器对 .json 返回 application/json MIME）。
 */
import { listExperiments, mountLab } from "./_shared/mount.js";

export { listExperiments, mountLab };

let _catalog = null;
export async function loadCatalog() {
  if (!_catalog) _catalog = await fetch("./catalog.json").then((r) => r.json());
  return _catalog;
}

export async function loadExperiment(id) {
  const catalog = await loadCatalog();
  const e = catalog.experiments.find((x) => x.id === id);
  if (!e) throw new Error("unknown experiment: " + id);
  const m = await import(`./experiments/${e.subject}/${e.id}/component.js`);
  return m.default;
}

export async function mountById(id, container, options = {}) {
  const catalog = await loadCatalog();
  const e = catalog.experiments.find((x) => x.id === id);
  if (!e) throw new Error("unknown experiment: " + id);
  const Experiment = await loadExperiment(id);
  return mountLab(Experiment, e, container, options);
}

export default { loadCatalog, loadExperiment, listExperiments, mountLab, mountById };
'''
open(OUT + '/index.js', 'w', encoding='utf-8').write(index_js)

# ---------- gallery.html ----------
gallery = '''<!doctype html>
<html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>WeduLab 实验组件库</title>
<style>
:root{--bg:#0f1216;--panel:#171b21;--line:#2a3038;--text:#e6eaf0;--sub:#9aa4b2;--accent:#4ea3ff}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:14px/1.6 system-ui,sans-serif}
header{padding:18px 22px;border-bottom:1px solid var(--line)}header h1{margin:0;font-size:20px}header p{margin:4px 0 0;color:var(--sub)}
.wrap{display:grid;grid-template-columns:320px 1fr;height:calc(100vh - 74px)}
aside{border-right:1px solid var(--line);overflow:auto;padding:14px}
input,select{width:100%;padding:8px 10px;background:#0b0e12;color:var(--text);border:1px solid var(--line);border-radius:8px;margin-bottom:10px}
.grp{color:var(--sub);font-size:12px;margin:14px 0 6px;text-transform:uppercase;letter-spacing:.08em}
.item{display:block;width:100%;text-align:left;padding:8px 10px;background:transparent;color:var(--text);border:1px solid transparent;border-radius:8px;cursor:pointer}
.item:hover,.item.on{background:var(--panel);border-color:var(--line)}.item small{color:var(--sub);float:right}
main{padding:18px 22px;overflow:auto}.title{font-size:18px;margin:0 0 4px}.meta{color:var(--sub);margin-bottom:14px}
#stage{margin-top:12px;min-height:420px}.hint{background:var(--panel);border:1px solid var(--line);padding:12px;border-radius:10px;color:var(--sub)}
</style></head><body>
<header><h1>WeduLab 实验组件库 · __COUNT__ 个实验</h1><p>先运行 <code>python ../../start.py</code> 启动本地镜像，再在下方选择实验预览。组件为命令式 Three.js 源码，按学科分组。</p></header>
<div class="wrap"><aside>
<input id="q" placeholder="搜索标题 / slug / 知识点"><select id="subject"><option value="">全部学科</option></select>
<div id="list"></div></aside>
<main><h2 class="title" id="title">选择一个实验</h2><div class="meta" id="meta"></div>
<div class="hint" id="hint">WeduLab 源码与主 bundle 运行时耦合，预览通过 iframe 指向站点实验路由，功能与站点完全一致。</div>
<div id="stage"></div></main></div>
<script type="module">
import { listExperiments, mountLab, loadCatalog } from "./index.js";
const subjZh={physics:"物理",chemistry:"化学",biology:"生物",geography:"地理",math:"数学",information:"信息技术",art:"美术",history:"历史",english:"英语",other:"综合"};
const q=document.getElementById("q"), subject=document.getElementById("subject"), list=document.getElementById("list");
const title=document.getElementById("title"), meta=document.getElementById("meta"), stage=document.getElementById("stage");
const catalog=await loadCatalog();
for(const s of Object.keys(catalog.subjects)){const o=document.createElement("option");o.value=s;o.textContent=(subjZh[s]||s)+" ("+catalog.subjects[s]+")";subject.appendChild(o);}
let current=null;
function render(){const items=listExperiments(catalog,{q:q.value,subject:subject.value});list.innerHTML="";let last=null;
 for(const e of items){if(e.subject!==last){last=e.subject;const h=document.createElement("div");h.className="grp";h.textContent=subjZh[last]||last;list.appendChild(h);}
  const b=document.createElement("button");b.className="item"+(current&&current.id===e.id?" on":"");b.innerHTML=e.title+"<small>"+(e.encrypted?"🔒":"")+"</small>";
  b.onclick=()=>select(e);list.appendChild(b);}}
function select(e){current=e;title.textContent=e.title;meta.textContent=[subjZh[e.subject]||e.subject,e.stageZh,e.sourceBytes+"KB",e.encrypted?"解密还原":"明文"].filter(Boolean).join(" · ");
 stage.innerHTML="";mountLab(null,e,stage,{height:680});render();}
q.oninput=render;subject.onchange=render;render();
</script></body></html>
'''.replace('__COUNT__', str(cat['count']))
open(OUT + '/gallery.html', 'w', encoding='utf-8').write(gallery)

# ---------- top README.md ----------
subj_line = ' / '.join('%s(%d)' % (SUBJECT_ZH.get(k, k), v) for k, v in sorted(cat['subjects'].items()))
top_readme = '''# WeduLab/components — 实验源码组件库

把 WeduLab 全部 **__COUNT__ 个实验**按单实验粒度拆成可独立引入、阅读、挂载的组件目录，机读索引齐全，忠实保留原站源码。

## 职责

基于仓库 REA 逆向侦察 + AES-GCM 解密还原，将 `wedulab.com` 的 62 个实验（60 个加密 `.enc` + 2 个明文）逐一拆成标准 ES 模块组件，供后续 Agent / 工程按单实验粒度检索、阅读或引入。与 [`../site/`](../site/README.md) 的完整镜像站点相互独立，不改动原站运行。

## 内容

- [`index.js`](index.js)：统一入口，导出 `loadCatalog` / `loadExperiment(id)` / `mountById(id, container, opts)` / `listExperiments(filter)` / `mountLab`
- [`catalog.json`](catalog.json)：62 个实验的全量机读索引（标题/学科/学段/知识点/源码字节/共享 chunk/加密标记）
- [`experiments/`](experiments/README.md)：按学科分组的 **62 个实验目录**：__SUBJ__。各含 `component.js` / `index.js` / `manifest.json` / `README.md`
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
'''.replace('__COUNT__', str(cat['count'])).replace('__SUBJ__', subj_line)
open(OUT + '/README.md', 'w', encoding='utf-8').write(top_readme)

# ---------- verify.py ----------
import shutil
shutil.copyfile(ROOT + '/_work/verify_template.py', OUT + '/verify.py')

print('index files generated. subjects:', len(by_subject))
