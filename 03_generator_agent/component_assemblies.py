"""Reusable Three.js apparatus plans for generated experiment pages.

The plan contains semantic Chinese names rather than implementation details.
The browser bridge resolves those names against the system's built-in 343-item
catalog, so a component can be replaced in the catalog without changing page
templates or generated page code.
"""

from __future__ import annotations

import json
from pathlib import Path

from gallery_component_reference import gallery_plan, gallery_title


_CURRICULUM_ASSEMBLIES = Path(__file__).resolve().parent / "scene_catalog" / "curriculum_experiment_assemblies.json"
_CURRICULUM_CACHE: dict | None = None
_ASSEMBLY_CATALOG = Path(__file__).resolve().parent / "scene_catalog" / "experiment_assemblies.json"
_ASSEMBLY_CACHE: dict | None = None
SCENE_ID_ALIASES = {
    "physics.spring.elasticity": "physics-springElasticity",
    "physics-spring-elasticity": "physics-springElasticity",
    "physics-inclinedPlane": "physics-galileo-incline",
    "physics-galileo-incline": "physics-galileo-incline",
}

CUSTOM_THREE_FALLBACK_CONTRACT = (
    "若所需器材或动态现象不在343项独立器材目录中，允许在同一个 Three.js 装配场景中使用 "
    "COMPONENTS3D.mountByNeed(container, {components:[...], custom:[...]}) 补绘；"
    "custom 仅使用 type 为 box/sphere/cylinder/cone/torus/bubbles/vapor/steam 的声明式 Three.js 几何，"
    "并把当前参数或时间通过 controller.setProps 传入，使气泡、蒸汽、火焰等现象实时变化。"
    "已有器材不得重复自绘，禁止图片、静态截图或另起 renderer。"
    "若页面存在对应的组件专用控制器，必须优先使用 "
    "COMPONENT_CONTROLLERS.create(controllerId, components3d, {onUpdate})；"
    "控制器负责参数归一化、实验计算和 componentProps 更新，页面不得为同一器材重复实现另一套参数换算。"
    "物理控制器包括 physics-spring-elasticity、physics-hooked-weights、physics-iron-stand-assembly、"
    "physics-pulley、physics-inclined-cart、physics-friction、physics-pendulum、physics-optical-bench、"
    "physics-circuit、physics-electromagnet、physics-thermal-heating、physics-measuring-instrument；"
    "化学控制器包括 chemistry-acid-base-titration、chemistry-water-electrolysis、chemistry-gas-generation、"
    "chemistry-gas-collection、chemistry-boiling、chemistry-solution-mixing、chemistry-precipitation、"
    "chemistry-filtration、chemistry-distillation、chemistry-ph-indicator、chemistry-combustion、"
    "chemistry-heating-reaction。"
)


def _curriculum_plans() -> dict:
    """Load textbook experiment assembly plans without depending on gallery HTML."""
    global _CURRICULUM_CACHE
    if _CURRICULUM_CACHE is not None:
        return _CURRICULUM_CACHE
    try:
        data = json.loads(_CURRICULUM_ASSEMBLIES.read_text(encoding="utf-8"))
        _CURRICULUM_CACHE = data.get("plans", {}) if isinstance(data, dict) else {}
    except (OSError, ValueError, TypeError, json.JSONDecodeError):
        _CURRICULUM_CACHE = {}
    return _CURRICULUM_CACHE


def curriculum_plan(scene_id: str) -> dict | None:
    """Return a registered textbook experiment assembly plan, if present."""
    plan = _curriculum_plans().get(SCENE_ID_ALIASES.get(scene_id, scene_id))
    return dict(plan) if isinstance(plan, dict) else None


def _assembly_catalog() -> dict:
    """Load the delivery-time merged scene/knowledge assembly catalog."""
    global _ASSEMBLY_CACHE
    if _ASSEMBLY_CACHE is not None:
        return _ASSEMBLY_CACHE
    try:
        data = json.loads(_ASSEMBLY_CATALOG.read_text(encoding="utf-8"))
        _ASSEMBLY_CACHE = data if isinstance(data, dict) else {}
    except (OSError, ValueError, TypeError, json.JSONDecodeError):
        _ASSEMBLY_CACHE = {}
    return _ASSEMBLY_CACHE


def assembly_record(scene_id: str) -> dict | None:
    """Return the complete apparatus-and-assembly record for a scene."""
    data = _assembly_catalog()
    lookup_id = SCENE_ID_ALIASES.get(scene_id, scene_id)
    record = (data.get("scenes") or {}).get(lookup_id)
    if not isinstance(record, dict):
        record = (data.get("expandedCompleteExperiments") or {}).get(lookup_id)
    if not isinstance(record, dict):
        record = (data.get("completeExperiments") or {}).get(lookup_id)
    if not isinstance(record, dict):
        mapped = (data.get("knowledgeSceneMap") or {}).get(scene_id)
        if mapped:
            record = (data.get("expandedCompleteExperiments") or {}).get(mapped)
    return dict(record) if isinstance(record, dict) else None


def knowledge_scene_match(text: str, subject: str = "") -> tuple[str, str, dict] | None:
    """Match a knowledge topic to its deduplicated complete-scene id."""
    data = _assembly_catalog()
    topics = data.get("knowledgeTopics") or {}
    mapping = data.get("knowledgeSceneMap") or {}
    expanded = data.get("expandedCompleteExperiments") or {}
    haystack = str(text or "")
    candidates = []
    for key, record in topics.items():
        title = str(key).split(":", 1)[-1]
        if title and title in haystack:
            if subject and isinstance(record, dict) and record.get("subject") not in (subject, "通用"):
                continue
            target = mapping.get(key)
            if target and isinstance(expanded.get(target), dict):
                candidates.append((len(title), title, target, expanded[target]))
    if not candidates:
        return None
    _, title, target, record = max(candidates, key=lambda item: item[0])
    return title, target, dict(record)


SCENE_COMPONENT_PLANS = {
    "chemistry-reaction-compare": ("烧杯", "溶液", "铁片"),
    "chemistry-acid-base-titration": ("铁架台", "滴定管", "锥形瓶"),
    "chemistry-precipitation-quantitative": ("烧杯", "溶液", "固体粉末"),
    "chemistry-gas-collection": ("铁架台", "反应烧杯", "导管", "集气瓶"),
    "chemistry-electrolysis": ("化学铁架台", "电解水装置", "量筒", "玻璃导管"),
    "physics-thin-lens": ("光具座", "蜡烛", "凸透镜", "光屏"),
    "physics-spring-elasticity": ("物理铁架台", "弹簧", "钩码", "刻度尺", "测力计"),
    "physics-springElasticity": ("lab-bench", "retort-stand", "iron-clamp", "spring-body", "hooked-weights", "scale-ruler", "pointer"),
    "physics-buoyancy": ("烧杯", "溶液", "金属片", "测力计"),
    "biology-microscope": ("显微镜", "载玻片"),
    "biology-photosynthesis-leaf": ("培养皿", "培养箱"),
}

# The generator's skeleton ids and the gallery's complete-experiment ids are
# not always identical.  These aliases let the gallery apparatus recipes act
# as references for the corresponding generated page skeletons.
GALLERY_SCENE_ALIASES = {
    "physics-thin-lens": "lens",
    "physics-optics-3d": "lens",
    "physics-circuit-lab": "circuit",
    "physics-buoyancy": "buoyancy",
    "chemistry-electrolysis": "chem-electrolysis",
    # The 143-scene catalog does not use “欧姆定律” as a title.  Its closest
    # complete junior-physics apparatus scene is the lamp-power experiment,
    # which contains the power supply, switch, rheostat, ammeter, voltmeter,
    # wires and the complete Three.js assembly.
    "physics-ohms-law": "lamp-power",
    "physics-circuit-lab": "lamp-power",
}


def component_plan(scene_id: str) -> tuple[str, ...]:
    """Return the semantic apparatus plan for a registered scene."""
    merged = assembly_record(scene_id)
    if merged and merged.get("components"):
        return tuple(merged["components"])
    explicit = tuple(SCENE_COMPONENT_PLANS.get(scene_id, ()))
    if explicit:
        return explicit
    curriculum = curriculum_plan(scene_id)
    if curriculum:
        return tuple(curriculum.get("components") or ())
    reference_id = GALLERY_SCENE_ALIASES.get(scene_id, scene_id)
    return gallery_plan(reference_id)


def reference_component_ids(scene_id: str) -> tuple[str, ...]:
    """Return exact catalog ids from the complete-experiment reference."""
    reference_id = GALLERY_SCENE_ALIASES.get(scene_id, scene_id)
    return gallery_plan(reference_id)


def component_contract(scene_id: str, gallery_scene_id: str | None = None,
                       assembly_scene_id: str | None = None) -> str:
    """Text contract inserted into the model prompt for a scene."""
    merged = assembly_record(assembly_scene_id or scene_id)
    if merged:
        steps = "；".join(
            f"{item.get('step')}. {item.get('role')}（{item.get('component')}）"
            for item in merged.get("assembly") or ()
        )
        # 若路由已经明确绑定了完整实验场景，提示词与最终页面保持一致；
        # 否则才使用装配库记录中的参考场景。
        ref = str(gallery_scene_id or merged.get("referenceSceneId") or "")
        mount = (
            "演示区必须调用 COMPONENTS3D.mountByNeed 或 COMPONENTS3D.mountAssembly，"
            "按统一场景契约的 components、assembly、coordinateFrame、camera 和 target 组装；"
            "referenceSceneId 只能作为布局参考，禁止直接调用 143 完整场景运行时"
        )
        return (
            f"场景库预注册实验：{merged.get('title', scene_id)}。"
            "所需独立器材 ID：" + "、".join(merged.get("components") or ()) + "。"
            + ("必需器材白名单：" + "、".join(merged.get("requiredComponents") or ()) + "。"
               if merged.get("requiredComponents") else "")
            + ("禁止器材：" + "、".join(merged.get("forbiddenComponents") or ()) + "。"
               if merged.get("forbiddenComponents") else "")
            + "装配顺序：" + (steps or "按器材列表从实验台开始依次放置") + "。"
            + mount + "。装配必须使用统一空间坐标框架：优先使用 assembly[].anchor 映射到 "
            "coordinateFrame.anchors，再由运行时把局部原点、at、rotation、scale 和 props 传给组件；"
            "当器材存在机械或管路连接时，必须优先声明 instanceId、parent、parentPort、childPort；"
            "导管和导线等双端器材使用 portConnections 声明两端目标，运行时会按端口自动吸附/生成路径，"
            "只有未声明端口的旧契约才允许回退到 anchor；不得只写 connectsTo 就声称已经完成精确连接。"
            + ("该条目已形成完整场景契约，必须使用显式锚点，禁止自动散放和默认原点堆叠。"
               if merged.get("placementPolicy") == "explicit-anchors"
               else "没有精确坐标时只能使用运行时受控自动布局，不得把组件全部放在默认原点。")
            + "器材必须来自系统内置 343 项 Three.js 独立器材目录，不得另写同名手绘器材。"
            + CUSTOM_THREE_FALLBACK_CONTRACT
        )
    curriculum = curriculum_plan(scene_id)
    if curriculum:
        steps = "；".join(
            f"{item.get('step')}. {item.get('role')}（{item.get('component')}）"
            for item in curriculum.get("assembly") or ()
        )
        return (
            f"教材实验 {curriculum.get('title', scene_id)} 的预注册器材组合为："
            + "、".join(curriculum.get("components") or ())
            + "。装配顺序：" + steps
            + "。必须按 connectsTo 连接关系和 coordinateFrame.anchors 组装；组件只能从系统器材目录解析，"
            "不得用手绘图替代。当前该条目为器材装配预注册，若尚未绑定 scene.js/model.js，"
            "不得声称已经完成过程仿真。" + CUSTOM_THREE_FALLBACK_CONTRACT
        )
    plan = component_plan(scene_id)
    reference_id = gallery_scene_id or GALLERY_SCENE_ALIASES.get(scene_id, scene_id)
    reference_ids = gallery_plan(reference_id)
    if reference_ids:
        return (
            f"内置完整实验器材参考场景为 {reference_id}（{gallery_title(reference_id)}），"
            "推荐复用其 sharedApparatus 对应的组件 ID：" + "、".join(reference_ids) + "。"
            "演示区必须调用 COMPONENTS3D.mountByNeed 或 COMPONENTS3D.mountAssembly，"
            "并可把 " + reference_id + " 仅作为器材与布局参考，"
            "组件必须来自系统内置的 343 项独立器材目录，不得另写同名手绘器材。"
            + CUSTOM_THREE_FALLBACK_CONTRACT
        )
    if not plan:
        return (
            "本场景暂无预注册器材组合；若演示类型为 apparatus，可按实验需要调用 "
            "COMPONENTS3D.mountByNeed；缺失器材或现象遵循：" + CUSTOM_THREE_FALLBACK_CONTRACT
        )
    names = "、".join(plan)
    return (
        f"本场景推荐独立器材：{names}。演示区必须使用 "
        "COMPONENTS3D.mountByNeed(container, {needs:[{name:'中文器材名'}]}) 或 "
        "COMPONENTS3D.mountAssembly，并按场景契约传入坐标和镜头；"
        "器材必须由组件库解析和挂载，不得另写一套同名手绘器材。" + CUSTOM_THREE_FALLBACK_CONTRACT
    )

