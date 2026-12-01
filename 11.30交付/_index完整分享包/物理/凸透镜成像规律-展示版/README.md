# 《探究凸透镜成像规律》离线展示版

入口：`探究凸透镜成像规律-组件装配版.html`

本次修正版保留原版 `探究凸透镜成像规律.html` 不变，展示版复用系统生成模板 `03_generator_agent/output/教学资源_凸透镜成像规律：物距与像距、像的大小和正倒、虚实之间的关系.html` 的平台外壳、`normal.css` 阅读规范、信息区、演示区、控制区、结果区和实验记录区；仅替换演示与联动逻辑。页面使用本地 Three.js r118 和正式 COMPONENTS3D 运行时，支持离线打开。页面不在脚本中重绘光具座、蜡烛、透镜或光屏，而是通过 `COMPONENTS3D.mountByNeed` 的四项装配配置挂载正式组件。

装置沿同一光轴布置：光具座、蜡烛火焰、凸透镜光心、光屏中心等高。蜡烛和光屏都可在 3D 画布中拖动，也可用右侧滑块调节。结果区明确区分物距 `u`、理论像距 `v` 与实测光屏位置 `s`；光线、屏上像和清晰度由同一套 `OPTICS.solve` 参数驱动。

核心挂载实例为：`bench-main=optical-bench`、`candle-main=optical-candle`、`lens-main=convex-lens`、`screen-main=optical-screen`。装配配置明确设置 `at`、`rotation`、`connectsTo`，并使用 `strictComponents:true`；实际运行没有程序化回退。正式器材源码随目录复制到 `资源/正式器材组件/` 供核对。

页面控制器通过实例级 `componentProps` 移动已挂载的蜡烛和光屏；光线、理论像距、像的大小/方向和屏上清晰度均来自 `资源/optics_solver.js` 的同一结果。三条特殊光线使用正式 `polyline-3d` 组件，标签使用正式 `label-badge` 组件，和装配场景共用 Three.js 相机，因此旋转视角时会随场景一起转动。

## 实测交付物

- `四组实际测试结果.md` / `四组实际测试结果.json`
- `截图-默认视角-缩小像.png`
- `截图-放大像.png`
- `截图-旋转视角-光线随场景.png`
- `资源/LICENSE-three.txt`

默认与重置均回到 `f=10 cm、u=30 cm、s=15 cm`，为倒立、缩小、清晰实像。交付前通过浏览器实际读取了 `data-components3d-ids`，操作了物距和光屏位置，并完成四组条件测试；页面错误为 0。
