#!/usr/bin/env python3
"""按 3D/components 规范生成 WeduLab 组件库。
一实验一目录：component.js(解密源码) + index.js + manifest.json + README.md。
"""
import os, re, json, shutil

ROOT = 'D:/codeplus/ICT/3D/wedulab'
OUT = ROOT + '/components'
SRC = ROOT + '/_work/src'
meta = json.load(open(ROOT + '/_work/meta.json', encoding='utf-8'))

# 补全两个未在 SEO 首页出现的实验
special = {
    'stellar': dict(title='恒星的一生 · StellarLab', description='恒星的一生：从星云坍缩、原恒星、主序星到红巨星、超新星与白矮星/中子星/黑洞，按质量追踪恒星的演化路径与核聚变过程。', subject='geography', subjectZh='地理', stageZh='高中', knowledge='恒星演化、核聚变、主序星、超新星'),
    'water-vr': dict(title='水循环 VR 沙盘 · WaterCycleVR', description='水循环三维 VR 沙盘：浸入式观察蒸发、水汽输送、降水、径流与下渗，人工增雨、海陆热力差异与水量平衡。', subject='geography', subjectZh='地理', stageZh='初中、高中', knowledge='水循环环节、人工增雨、海陆差异、水量平衡'),
}
for it in meta:
    if it['id'] in special:
        it.update(special[it['id']])

SUBJECT_ZH = {'physics':'物理','chemistry':'化学','biology':'生物','geography':'地理',
              'math':'数学','information':'信息技术','art':'美术','history':'历史',
              'english':'英语','other':'综合'}

# 清理重建
if os.path.isdir(OUT):
    shutil.rmtree(OUT)
os.makedirs(OUT, exist_ok=True)
os.makedirs(OUT + '/experiments', exist_ok=True)
os.makedirs(OUT + '/_shared', exist_ok=True)

REL = '../../../../site'  # @@WLB@@ -> wedulab/site（源码自带 /assets/）


def component_code(pid, encrypted, src_text):
    if encrypted:
        code = src_text.replace('@@WLB@@', REL)
    else:
        # 明文实验用 ./xxx.js 相对 assets 自身，改写为绝对路径
        code = re.sub(r'(["\'])\./([A-Za-z0-9_.\-]+\.js)\1',
                      lambda m: m.group(1) + REL + '/assets/' + m.group(2) + m.group(1),
                      src_text)
        # __vite__mapDeps 里的 "assets/xxx.js"（无 ./ 前缀）也要改为绝对路径
        code = re.sub(r'(["\'])assets/([A-Za-z0-9_.\-]+\.js)\1',
                      lambda m: m.group(1) + REL + '/assets/' + m.group(2) + m.group(1),
                      code)
    return ('// WeduLab 实验组件源码 · %s\n// 由 _work/decrypt_all.py 从加密构建产物还原，'
            '原样保留；@@WLB@@ 已替换为本地 site 相对路径。\n' % pid) + code


def readme(slug, it):
    enc = '加密实验（原站 `.enc`，已用本地密钥解密还原）' if it['encrypted'] else '明文实验（源码直接在构建产物中）'
    kb = it.get('knowledge', '')
    lines = [
        '# %s（`%s`）' % (it['title'], slug),
        '',
        '## 职责',
        '',
        '独立封装的 WeduLab「%s」实验组件（%s · %s），供外部工程与 Agent 按单实验粒度引入、阅读或挂载。' % (
            it['title'], SUBJECT_ZH.get(it['subject'], it['subject']), it.get('stageZh', '')),
        '',
        '## 内容与接口',
        '',
        '- [`component.js`](component.js)：实验源码（%s）。这是命令式 Three.js + Canvas2D + React(UI层) 的完整实现，函数名为原站压缩名，原样保留。' % enc,
        '- [`index.js`](index.js)：统一入口，导出 `Experiment`、`manifest` 与 `mount(container, options)`',
        '- [`manifest.json`](manifest.json)：Agent 机读元数据（标题/学科/学段/知识点/源码信息）',
        '',
        '### 源码规模',
        '',
        '- 还原源码约 %d KB，静态依赖 %d 个共享 chunk。' % (it['srcBytes'] // 1024, len(it['sharedChunks'])),
        '- 来源实验分包：`%s`' % it['chunk'],
    ]
    if kb:
        lines += ['', '### 知识点', '', '- ' + kb.replace('、', '、')]
    lines += [
        '',
        '## 与上下层的关系',
        '',
        '- 所属学科目录：[%s实验列表](../README.md)；共享运行时说明见 [`_shared/`](../../../_shared/README.md)。' % SUBJECT_ZH.get(it['subject'], ''),
        '- 依赖的 Three.js/React 运行时来自 [`wedulab/site/assets`](../../../../site/assets)，组件不复制这些大文件。',
        '',
        '## 已知的坑与纪律',
        '',
        '- WeduLab 源码是**命令式 Three.js**，不是 R3F 声明式组件；`component.js` 内的器材（如电压表盘）是内联绘制函数，无法单独抽出为 `<Voltmeter/>` 这类组件。',
        '- 组件通过本地 HTTP 服务加载（ES module + WebGL）；`file://` 直接打开不可用。运行 `python ../../start.py` 后访问站点即可在对应实验中使用。',
        '- 源码含 `@@WLB@@`→`../../../../site` 的路径改写，其余保持原样；请勿手改产物而不同步 `_work/` 的生成脚本。',
    ]
    return '\n'.join(lines) + '\n'


def index_code(slug, it):
    return """/**
 * WeduLab 实验组件入口：%s
 * 用法：import { mount, Experiment } from "./index.js";
 */
import { mountLab } from "../../../_shared/mount.js";
import Experiment from "./component.js";
import meta from "./manifest.json";

export const manifest = meta;
export { Experiment };

export function mount(container, options = {}) {
  return mountLab(Experiment, meta, container, options);
}

export default Experiment;
""" % it['title']


count = 0
catalog = []
by_subject = {}
for it in meta:
    slug = it['id']
    subj = it['subject']
    d = os.path.join(OUT, 'experiments', subj, slug)
    os.makedirs(d, exist_ok=True)
    pid = it['pageId']
    src_path = os.path.join(SRC, pid + '.js')
    src_text = open(src_path, encoding='utf-8').read()

    with open(os.path.join(d, 'component.js'), 'w', encoding='utf-8') as f:
        f.write(component_code(pid, it['encrypted'], src_text))

    manifest = {
        'id': slug,
        'title': it['title'],
        'subject': subj,
        'subjectZh': SUBJECT_ZH.get(subj, ''),
        'stageZh': it.get('stageZh', ''),
        'description': it['description'],
        'knowledge': it['knowledge'],
        'route': it['route'],
        'sourceChunk': it['chunk'],
        'pageId': pid,
        'encrypted': it['encrypted'],
        'sourceBytes': it['srcBytes'],
        'sharedChunks': it['sharedChunks'],
        'entry': './index.js',
        'componentModule': './component.js',
        'architecture': 'imperative-threejs',
    }
    with open(os.path.join(d, 'manifest.json'), 'w', encoding='utf-8') as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    with open(os.path.join(d, 'index.js'), 'w', encoding='utf-8') as f:
        f.write(index_code(slug, it))

    with open(os.path.join(d, 'README.md'), 'w', encoding='utf-8') as f:
        f.write(readme(slug, it))

    catalog.append(manifest)
    by_subject.setdefault(subj, []).append(slug)
    count += 1

catalog.sort(key=lambda x: (x['subject'], x['id']))
with open(OUT + '/catalog.json', 'w', encoding='utf-8') as f:
    json.dump({
        'name': 'WeduLab 实验组件库',
        'source': 'https://wedulab.com',
        'architecture': 'imperative-threejs',
        'count': count,
        'subjects': {k: len(v) for k, v in sorted(by_subject.items())},
        'experiments': catalog,
    }, f, ensure_ascii=False, indent=2)

print('generated experiments:', count)
print('subjects:', {k: len(v) for k, v in sorted(by_subject.items())})
