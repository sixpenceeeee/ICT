import os, re
ROOT = 'D:/codeplus/ICT/3D/wedulab'
SRC = ROOT + '/_work/src'
BASE = os.path.join(ROOT, 'components', 'experiments', 'physics', 'X')
REL = '../../../../'  # @@WLB@@ -> wedulab root (from 4 levels deep)

ok = 0
fail = []
for fn in sorted(os.listdir(SRC)):
    if not fn.endswith('.js'):
        continue
    s = open(os.path.join(SRC, fn), encoding='utf-8').read().replace('@@WLB@@', REL)
    mods = re.findall(r'from["\']([^"\']+)["\']', s)
    miss = []
    for m in mods:
        if not m.endswith('.js'):
            continue
        target = os.path.normpath(os.path.join(BASE, m))
        if not os.path.isfile(target):
            miss.append((m, target))
    if not miss:
        ok += 1
    else:
        fail.append((fn, miss[:2]))

print('resolvable:', ok, '| fail:', len(fail))
for f, m in fail[:5]:
    print(' ', f)
    for x, t in m:
        print('     ', x, '->', t)
# sanity check one known file
print('\nsanity:', os.path.isfile(os.path.normpath(os.path.join(BASE, '../../../../assets/index-Ch3WoReZ.js'))))
