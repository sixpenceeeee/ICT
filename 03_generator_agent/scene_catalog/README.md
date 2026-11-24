# 内置完整实验场景库

这里保存系统交付时使用的完整实验场景元数据，不依赖开发者电脑上的 gallery HTML。

- `gallery_catalog.json`：143 个完整实验、343 个独立器材的机器可读目录。
- 每个实验记录包含 `sceneId`、学科、器材 ID、参数字段、默认值、镜头、观察目标、模型和步骤。
- `assembly` 保存器材组合、共享器材名、镜头目标和对应的运行时组装模块；`runtime` 保存入口、场景模块、模型模块和 manifest 路径。
- `coordinateFrame.anchors` 保存统一的隐形场景锚点；`assembly[].anchor` 必须引用锚点，运行时再结合每个组件的局部原点、`props`、旋转和缩放计算最终位置。
- `experiment_assemblies.json`：交付时使用的统一场景装配库（schemaVersion 3），合并 143 个完整实验、全部注册场景和知识库主题；每条记录都包含 `components`、`assembly`、`camera`、`target`、来源和装配状态。
- 每个非 143 场景都必须是可执行的“完整场景契约”：包含 `sceneContractVersion`、`runtimeMode: assembly-controller`、`coordinateFrame.anchors`、带 `anchor` 的 `assembly`、`placementPolicy: explicit-anchors`、`parameterBindings`、`runtimeContract`、`teachingContract` 和 `qualityGate`。其中 `teachingContract` 保存教材/课表依据、目标、步骤、观察证据和安全边界。
- `expandedCompleteExperiments` 是去重后的完整场景集合：当前包含 335 个完整实验场景（143 个原始完整实验 + 192 个知识库主题扩展场景），并通过 `knowledgeSceneMap` 为全部 203 个知识库主题建立映射。
- 203 个知识库主题中，与原始 143 个完整实验重复的主题复用原场景；其余主题生成独立的完整场景装配记录。器材均从本地 343 项 Three.js 独立器材目录校验。
- 若场景所需器材或动态现象不在 343 项目录中，生成契约允许使用组件运行时的 `custom` Three.js 几何兜底（如 `bubbles`、`vapor`、`steam`），并通过 `setProps` 与实验参数/时间同步。
- 生成器通过 `gallery_component_reference.py` 读取本文件，再由 `scene_registry.py` 将用户需求匹配到 `gallery_scene_id`。
- 实际 Three.js 场景组装由 `frame/components3d_runtime.js` 和 `frame/components3d.js` 执行。

数据流：

```text
用户需求 → scene_catalog/gallery_catalog.json → sceneId
        → COMPONENTS3D.mountForScene(sceneId)
        → 本地 Three.js 完整实验场景
```

对于尚未拥有完整 `scene.js` 的扩展场景，生成器会读取
`experiment_assemblies.json` 的完整 `assembly` 契约，调用
`COMPONENTS3D.mountByNeed`，同时传入坐标框架、镜头、目标点和参数绑定；运行时
禁止退回到按器材名称猜位置。原始完整实验和与其重复的知识主题仍调用
`COMPONENTS3D.mountForScene`，使用预设镜头和空间布局。所有新增器材组装页面都必须
经过同一空间装配协议；缺少显式锚点会触发质量门禁，而不是把组件无约束地堆到默认原点。

`gallery_catalog.json` 是开发期从完整实验目录导入后的交付快照；运行生成页面时不会再次读取外部 gallery 文件。
