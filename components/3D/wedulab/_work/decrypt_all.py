#!/usr/bin/env python3
"""解密所有加密实验源码到 _work/src/ 供组件拆分分析。"""
import os, json, base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ROOT = 'D:/codeplus/ICT/3D/wedulab'
ADIR = ROOT + '/site/assets'
OUT = ROOT + '/_work/src'
os.makedirs(OUT, exist_ok=True)

keys = json.load(open(ROOT + '/site/api/lab-keys.json', encoding='utf-8'))
routes = json.load(open(ROOT + '/recovered/routes.json', encoding='utf-8'))

ok, fail = 0, []
for item in routes['labs']:
    chunk = item['chunk']
    pid = chunk[:-3] if chunk.endswith('.js') else chunk
    encp = os.path.join(ADIR, pid + '.enc')
    if not os.path.isfile(encp) or pid not in keys:
        fail.append((pid, 'no enc or key'))
        continue
    enc = open(encp, 'rb').read()
    key = base64.b64decode(keys[pid]['key'])
    try:
        plain = AESGCM(key).decrypt(enc[:12], enc[12:], None)
        text = plain.decode('utf-8')
        with open(os.path.join(OUT, pid + '.js'), 'w', encoding='utf-8') as f:
            f.write(text)
        ok += 1
    except Exception as e:
        fail.append((pid, repr(e)))

print('decrypted:', ok, 'fail:', len(fail))
for p, e in fail:
    print('  FAIL', p, e)

# copy 2 plain experiments too
for pid in ['Page-DcsziTJp', 'Page-DlYTO27o']:
    src = os.path.join(ADIR, pid + '.js')
    if os.path.isfile(src):
        with open(src, encoding='utf-8') as f:
            t = f.read()
        with open(os.path.join(OUT, pid + '.js'), 'w', encoding='utf-8') as f:
            f.write(t)
        print('copied plain:', pid, len(t))

# stats
sizes = []
for fn in os.listdir(OUT):
    sizes.append((fn, os.path.getsize(os.path.join(OUT, fn))))
sizes.sort(key=lambda x: -x[1])
print('\ntotal src files:', len(sizes))
print('largest 8:')
for fn, sz in sizes[:8]:
    print('  %-24s %d KB' % (fn, sz//1024))
print('smallest 5:')
for fn, sz in sizes[-5:]:
    print('  %-24s %d KB' % (fn, sz//1024))
