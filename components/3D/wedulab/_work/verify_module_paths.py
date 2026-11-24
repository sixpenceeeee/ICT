#!/usr/bin/env python3
"""验证：把 @@WLB@@ 替换为相对路径后，实验源码的所有静态 import 指向真实存在的文件。"""
import os, re, json

ROOT = 'D:/codeplus/ICT/3D/wedulab'
SRC = ROOT + '/_work/src'
ASSETS = ROOT + '/site/assets'
# component source lives at components/experiments/<subject>/<slug>/component.js
# relative path from that dir to site/assets:
REL = '../../../../site/assets'

ok_all = 0
fail_files = []
for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.js'):
        continue
    s = open(os.path.join(SRC, fn), encoding='utf-8').read().replace('@@WLB@@', REL)
    # static imports (skip dynamic locale imports which use ./N_M-xxx.js relative to blob URL)
    mods = re.findall(r'from["\']([^"\']+)["\']', s)
    missing = []
    for m in mods:
        if not m.endswith('.js'):
            continue
        # resolve relative to a hypothetical component dir
        target = os.path.normpath(os.path.join(ROOT, 'components/experiments/physics/X', m))
        if not os.path.isfile(target):
            missing.append((m, target))
    if not missing:
        ok_all += 1
    else:
        fail_files.append((fn, missing[:3]))

print('files with all static imports resolvable:', ok_all)
print('files with missing imports:', len(fail_files))
for fn, miss in fail_files[:10]:
    print(' ', fn)
    for m, t in miss:
        print('     ', m)

# dynamic locale imports check: they are ./N_M-xxx.js - must exist in assets
dyn_missing = set()
for fn in sorted(os.listdir(SRC)):
    s = open(os.path.join(SRC, fn), encoding='utf-8').read()
    for m in re.findall(r'import\(["\']\./([^"\']+\.js)["\']\)', s):
        if m not in os.listdir(ASSETS):
            dyn_missing.add(m)
print('\ndynamic locale chunks missing from assets:', len(dyn_missing))
for m in sorted(dyn_missing)[:20]:
    print('  ', m)
