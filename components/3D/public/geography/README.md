# 3D/public/geography — 地理 3D 场景贴图

## 职责

提供地理学科（昼夜交替、四季、月相观测、月球地形等）Three.js 球面网格所需的本地高清贴图。

## 内容

- `earth-day.jpg`
- `lola-relief.jpg`
- `lroc-color.jpg`
- `moon-nearside.jpg`

## 与上下层的关系

- 上层目录为 [`../README.md`](../README.md)；由 `assets/lab-workspace-Cy8SAFjC.js` 按 `/geography/<name>.jpg` 路径加载。

## 已知的坑与纪律

- 已在无头浏览器中实测 `geo-moon-phases` 等场景零 404 加载并通过验证。
