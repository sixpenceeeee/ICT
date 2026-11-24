# screenshots — 实测截图

- `home.png`：本地镜像首页（`http://127.0.0.1:8900/?lang=zh-CN`）的真实渲染截图，1440×1000，显示完整实验卡片网格、学科筛选与页脚。
- `components-gallery.png`：组件库总览页（`http://127.0.0.1:8900/components/gallery.html`）截图，1440×1000，显示 62 个实验按学科分组的列表、搜索框与学科筛选。

## 已知的坑与纪律

- 实验页（`/labs/*`）为 WebGL 3D 场景，headless Chrome 无 GPU 时无法软渲染，截图只会是深色背景，故不留存。实验本体经 REA 真实浏览器 DOM 捕获确认正常（见 `../recovered/`）。
