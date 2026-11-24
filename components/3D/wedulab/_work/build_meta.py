#!/usr/bin/env python3
"""从首页 HTML 提取实验元数据，与路由表/源码合并，生成组件清单 meta.json。"""
import os, re, json, html

ROOT = 'D:/codeplus/ICT/3D/wedulab'
home = open(ROOT + '/site/index.html', encoding='utf-8').read()
routes = json.load(open(ROOT + '/recovered/routes.json', encoding='utf-8'))

# <section><h3><a href="/labs/volt">标题</a></h3><p>描述</p><p class="seo-meta">学科：物理 · ...</p></section>
sections = re.findall(r'<section><h3><a href="(/labs/[^"]+)">([^<]+)</a></h3><p>([^<]*)</p><p class="seo-meta">([^<]*)</p></section>', home)

meta = {}
for href, title, desc, seo in sections:
    slug = href.split('/')[-1]
    m = re.search(r'学科：([^·]+)', seo)
    subject_zh = m.group(1).strip() if m else ''
    m2 = re.search(r'适用学段：([^·]+)', seo)
    stage_zh = m2.group(1).strip() if m2 else ''
    m3 = re.search(r'知识点：(.+)', seo)
    knowledge = m3.group(1).strip() if m3 else ''
    meta[slug] = {
        'slug': slug,
        'route': href,
        'title': html.unescape(title),
        'description': html.unescape(desc),
        'subjectZh': subject_zh,
        'stageZh': stage_zh,
        'knowledge': knowledge,
        'seoMeta': html.unescape(seo),
    }

print('sections parsed:', len(meta))

# map slug -> chunk, source file
slug2chunk = {r['route'].split('/')[-1]: r['chunk'] for r in routes['labs']}
SRC = ROOT + '/_work/src'

subject_map = {'物理':'physics','化学':'chemistry','生物':'biology','地理':'geography',
               '数学':'math','信息技术':'information','美术':'art','历史':'history','英语':'english'}

items = []
for slug, chunk in slug2chunk.items():
    pid = chunk[:-3] if chunk.endswith('.js') else chunk
    srcf = os.path.join(SRC, pid + '.js')
    mm = meta.get(slug, {})
    subj_zh = mm.get('subjectZh', '').split('、')[0].strip()
    subj = subject_map.get(subj_zh, 'other')
    src = open(srcf, encoding='utf-8').read() if os.path.isfile(srcf) else ''
    # detect imports
    mods = re.findall(r'from["\']([^"\']+)["\']', src)
    shared = sorted(set(m.split('/')[-1] for m in mods if '/assets/' in m))
    encrypted = os.path.isfile(ROOT + '/site/assets/' + pid + '.enc')
    items.append({
        'id': slug,
        'slug': slug,
        'route': '/labs/' + slug,
        'title': mm.get('title', slug),
        'description': mm.get('description', ''),
        'subject': subj,
        'subjectZh': subj_zh,
        'stageZh': mm.get('stageZh', ''),
        'knowledge': mm.get('knowledge', ''),
        'pageId': pid,
        'chunk': chunk,
        'encrypted': encrypted,
        'srcBytes': len(src),
        'sharedChunks': shared,
    })

items.sort(key=lambda x: (x['subject'], x['id']))
with open(ROOT + '/_work/meta.json', 'w', encoding='utf-8') as f:
    json.dump(items, f, ensure_ascii=False, indent=2)

from collections import Counter
print('subjects:', dict(Counter(x['subject'] for x in items)))
print('encrypted:', sum(1 for x in items if x['encrypted']), 'plain:', sum(1 for x in items if not x['encrypted']))
print('meta.json saved, items:', len(items))
