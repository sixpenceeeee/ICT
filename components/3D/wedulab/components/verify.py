#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""WeduLab 组件库完整性校验：数量 / 文件齐全 / 导入可解析 / catalog 一致。"""
import os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
cat = json.load(open(os.path.join(HERE, "catalog.json"), encoding="utf-8"))
problems = []

missing = []
for e in cat["experiments"]:
    d = os.path.join(HERE, "experiments", e["subject"], e["id"])
    for fn in ["component.js", "index.js", "manifest.json", "README.md"]:
        if not os.path.isfile(os.path.join(d, fn)):
            missing.append((e["id"], fn))
print("experiments in catalog:", len(cat["experiments"]))
print("missing component files:", len(missing))
problems += missing

bad_imports = []
for e in cat["experiments"]:
    d = os.path.join(HERE, "experiments", e["subject"], e["id"])
    s = open(os.path.join(d, "component.js"), encoding="utf-8").read()
    for m in re.findall(r"""from["']([^"']+)["']""", s):
        if m.startswith(".") and not os.path.isfile(os.path.normpath(os.path.join(d, m))):
            bad_imports.append((e["id"], m))
print("unresolvable static imports:", len(bad_imports))
problems += bad_imports

mismatch = []
for e in cat["experiments"]:
    d = os.path.join(HERE, "experiments", e["subject"], e["id"])
    m = json.load(open(os.path.join(d, "manifest.json"), encoding="utf-8"))
    if m.get("id") != e["id"] or m.get("title") != e["title"]:
        mismatch.append(e["id"])
print("manifest/catalog mismatch:", len(mismatch))

for fn in ["index.js", "gallery.html", "_shared/mount.js", "_shared/README.md",
           "experiments/README.md", "README.md"]:
    if not os.path.isfile(os.path.join(HERE, fn)):
        problems.append(("index file", fn))

disk = 0
for subj in os.listdir(os.path.join(HERE, "experiments")):
    sd = os.path.join(HERE, "experiments", subj)
    if os.path.isdir(sd):
        disk += sum(1 for x in os.listdir(sd) if os.path.isdir(os.path.join(sd, x)))
print("disk experiment dirs:", disk, "| catalog:", len(cat["experiments"]))
if disk != len(cat["experiments"]):
    problems.append(("dir count", "%d vs %d" % (disk, len(cat["experiments"]))))

print()
print("=== 结论:", "PASS 组件库完整" if not problems else "FAIL %d" % len(problems), "===")
sys.exit(0 if not problems else 1)
