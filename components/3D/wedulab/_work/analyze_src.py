#!/usr/bin/env python3
"""分析所有解密实验源码的 import 依赖、导出、组件模式，用于制定拆分策略。"""
import os, re, json
from collections import Counter, defaultdict

SRC = 'D:/codeplus/ICT/3D/wedulab/_work/src'

# gather all import module specifiers
mod_counter = Counter()
file_imports = {}
export_symbols = Counter()
sizes = {}

for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.js'):
        continue
    s = open(os.path.join(SRC, fn), encoding='utf-8').read()
    sizes[fn] = len(s)
    # module specifiers: from"xxx"  or  from 'xxx'
    mods = re.findall(r'from["\']([^"\']+)["\']', s)
    mods += re.findall(r'import\(["\']([^"\']+)["\']\)', s)
    file_imports[fn] = mods
    for m in mods:
        mod_counter[m] += 1
    # exports
    for sym in re.findall(r'export\{([^}]+)\}', s):
        for part in sym.split(','):
            part = part.strip()
            if ' as default' in part:
                export_symbols['default'] += 1

print('=== IMPORT MODULES (count of source files importing) ===')
for m, c in mod_counter.most_common():
    print('  %3d  %s' % (c, m))

print('\n=== files with export default: %d / %d ===' % (export_symbols['default'], len(sizes)))

# Which shared chunks are needed (site/assets hashed files)?
local_assets = set(os.listdir('D:/codeplus/ICT/3D/wedulab/site/assets'))
print('\n=== imported asset availability ===')
missing = set()
for m in mod_counter:
    mm = re.sub(r'^@@WLB@@', '', m)
    base = mm.split('/')[-1]
    if base.endswith('.js') and base not in local_assets:
        missing.add(base)
print('missing imported js chunks:', len(missing))
for x in sorted(missing):
    print('  ', x)
