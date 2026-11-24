#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""本地镜像冒烟测试：首页 / 62 个深链接 / 关键资源 / API。"""
import urllib.request, urllib.error, json, sys

BASE = 'http://127.0.0.1:8900'
UA = {'User-Agent': 'Mozilla/5.0 Chrome/124'}

def get(path, method='GET'):
    try:
        req = urllib.request.Request(BASE + path, headers=UA, method=method)
        r = urllib.request.urlopen(req, timeout=15)
        return r.status, r.read(), r.headers.get('Content-Type', '')
    except urllib.error.HTTPError as e:
        return e.code, b'', ''
    except Exception as e:
        return -1, str(e).encode(), ''

def main():
    problems = []
    # 首页
    st, body, ct = get('/')
    print('首页 /: HTTP %d  %d bytes  %s' % (st, len(body), ct))
    if st != 200 or b'<div id="root">' not in body:
        problems.append('首页异常')

    # 62 深链接
    routes = json.load(open('recovered/routes.json', encoding='utf-8'))
    bad_routes = []
    for item in routes['labs']:
        st, body, ct = get(item['route'])
        if st != 200 or b'<div id="root">' not in body:
            bad_routes.append((item['route'], st))
    print('深链接 /labs/*: %d 条, 异常 %d 条' % (len(routes['labs']), len(bad_routes)))
    for r, st in bad_routes[:20]:
        print('   异常', r, st)
    problems += bad_routes

    # 关键静态资源
    key_assets = [
        '/assets/index-Ch3WoReZ.js',
        '/assets/index-DSYFP3J2.css',
        '/assets/Home-DqTRycK_.js',
        '/assets/aircon-CXt4f5W-.glb',
        '/assets/gzh-Cftvd3Gm.jpg',
    ]
    bad_assets = []
    for a in key_assets:
        st, body, ct = get(a)
        print('资源 %s: HTTP %d %d bytes' % (a, st, len(body)))
        if st != 200 or len(body) == 0:
            bad_assets.append(a)
    problems += bad_assets

    # API
    st, body, ct = get('/api/v1/analytics/events', 'POST')
    print('API analytics POST: HTTP %d' % st)

    print('\n=== 冒烟测试:', 'PASS' if not problems else 'FAIL %d' % len(problems), '===')
    sys.exit(0 if not problems else 1)

if __name__ == '__main__':
    main()
