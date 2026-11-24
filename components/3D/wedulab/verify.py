#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""WeduLab 镜像完整性校验。

校验口径：只把「Vite 产物中真实会请求的哈希资源名」当作应存在文件；
JS 里的裸模块标识 / 变量名（如 Three.js、Lensflare.js、A.bin）不算。
"""
import os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, "site")
ADIR = os.path.join(SITE, "assets")
ROUTES = os.path.join(HERE, "recovered", "routes.json")

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

# Vite hashed asset: a base name + '-' + a hash segment (>=6 alnum/-/_), with an ext.
HASHED = re.compile(r'\b[A-Za-z0-9_][A-Za-z0-9_.\-]*-[A-Za-z0-9_\-]{5,}\.(?:js|css|woff2?|ttf|otf|png|jpe?g|svg|webp|gif|json|glb|gltf|mp3|wav|mp4|bin|ico|txt|hdr|ktx2|basis)\b')

def main():
    problems = []
    if not os.path.isdir(ADIR):
        print("致命：缺少 site/assets 目录"); sys.exit(1)
    local = set(os.listdir(ADIR))

    # 1) 扫描所有本地 js/css，检查其引用的「哈希资源」是否都在本地
    missing_refs = set()
    ext_urls = set()
    scanned = 0
    for fn in os.listdir(ADIR):
        if not (fn.endswith('.js') or fn.endswith('.css')):
            continue
        scanned += 1
        t = open(os.path.join(ADIR, fn), encoding='utf-8', errors='replace').read()
        for m in HASHED.finditer(t):
            name = m.group(0)
            if name not in local:
                missing_refs.add(name)
        for u in re.findall(r'https?://[^\s"\'`)<>\\]+', t):
            u = u.rstrip('.,;)')
            if not any(x in u for x in ('w3.org', 'react.dev', 'wedulab.', 'threejs.org', 'ip.sb', 'x.com')):
                ext_urls.add(u)

    # 2) 路由分包齐全
    route_missing = []
    if os.path.isfile(ROUTES):
        data = json.load(open(ROUTES, encoding='utf-8'))
        for item in data.get('labs', []):
            if item['chunk'] not in local:
                route_missing.append((item['route'], item['chunk']))
        for r, c in data.get('home', []):
            if c not in local:
                route_missing.append((r, c))

    index_ok = os.path.isfile(os.path.join(SITE, 'index.html'))

    # 3) 加密实验：加密数据 .enc + 解密密钥 必须齐全，否则实验无法加载
    enc_missing = []
    key_missing = []
    keys = {}
    kp = os.path.join(SITE, 'api', 'lab-keys.json')
    if os.path.isfile(kp):
        keys = json.load(open(kp, encoding='utf-8'))
    for item in data.get('labs', []):
        pid = item['chunk'][:-3] if item['chunk'].endswith('.js') else item['chunk']
        # only encrypted labs have a loader stub; plain labs ship full code in the .js
        js = open(os.path.join(ADIR, item['chunk']), encoding='utf-8', errors='replace').read()
        if 'lab-key' in js and 'AES-GCM' in js:
            if pid + '.enc' not in local:
                enc_missing.append(pid)
            if pid not in keys:
                key_missing.append(pid)

    print("扫描 js/css:", scanned, "| 本地资源文件:", len(local))
    print("首页 index.html:", "OK" if index_ok else "缺失")
    print("路由分包数:", len(data.get('labs', [])) if os.path.isfile(ROUTES) else '?', "| 缺失:", len(route_missing))
    for r, c in route_missing[:30]:
        print("   路由", r, "缺", c)
    print("引用但缺失的哈希资源:", len(missing_refs))
    for n in sorted(missing_refs)[:40]:
        print("   缺失", n)
    print("加密实验 .enc 缺失:", len(enc_missing), enc_missing[:20])
    print("加密实验 密钥缺失:", len(key_missing), key_missing[:20])
    print("可疑外网 URL:", len(ext_urls))
    for u in sorted(ext_urls)[:20]:
        print("   ", u[:120])

    ok = (index_ok and not route_missing and not missing_refs and not ext_urls
          and not enc_missing and not key_missing)
    print("\n=== 结论:", "PASS 完整可离线运行" if ok else "WARN 存在缺口", "===")
    sys.exit(0 if ok else 1)

if __name__ == '__main__':
    main()
