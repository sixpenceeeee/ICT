# -*- coding: utf-8 -*-
"""统一的场景配置与渲染调度。

场景配置只描述场景使用哪个确定性求解器、哪些页面组件和哪些审查元数据。
具体 HTML 仍由现有学科模板生成，保证迁移过程中保留已经验收的页面行为。
"""

from dataclasses import dataclass
import json
import re
from pathlib import Path
from typing import Any, Callable, Mapping

from solvers.law_layers import contract_for
from component_assemblies import assembly_record, component_plan


def _force_3d_demo_surface(sections, skeleton):
    """Make section ② an actual Three.js apparatus surface.

    Legacy subject templates may still return a canvas-based illustration.  We
    replace only the demonstration surface here; result charts in later
    sections remain untouched.  The old drawing calls are removed from the
    page script so a missing canvas cannot silently become a 2D fallback.
    """
    visual = str(sections.get("2") or "")
    # Complete gallery templates already contain their own stable host IDs,
    # fallback canvas, metadata and controller wiring.  Do not replace that
    # surface with the legacy generated-3d-components wrapper: doing so leaves
    # two mount scripts in the same page and the controller cannot find its
    # intended ``gallery-components`` host.
    if (
        skeleton.get("gallery_scene_id")
        or re.search(r'id=["\']gallery-components["\']', visual, re.I)
        or re.search(r'gallery-component-host', visual, re.I)
    ):
        return sections
    if ("data-components3d-stage" in visual or "component3d-stage" in visual) and not re.search(r"<\s*(?:canvas|svg)\b", visual, re.I):
        return sections
    scene_id = str(skeleton.get("id") or "generated-scene")
    components = list(skeleton.get("component_assembly_ids") or component_plan(scene_id) or ())
    assembly = list(skeleton.get("component_assembly") or skeleton.get("component_assembly_plan") or ())
    contract = assembly_record(scene_id) or {}
    custom = list(contract.get("custom") or skeleton.get("component_custom") or ())
    required = list(contract.get("requiredComponents") or skeleton.get("requiredComponents") or ())
    forbidden = list(contract.get("forbiddenComponents") or skeleton.get("forbiddenComponents") or ())
    frame = skeleton.get("component_coordinate_frame") or {}
    camera = skeleton.get("component_camera") or []
    target = skeleton.get("component_target") or []
    title = str(skeleton.get("topic") or skeleton.get("title") or scene_id)
    spec = json.dumps({
        "id": scene_id + "-3d-demo", "components": components, "assembly": assembly,
        "custom": custom, "requiredComponents": required, "forbiddenComponents": forbidden,
        "strictComponents": bool(required or forbidden),
        "coordinateFrame": frame, "anchors": frame.get("anchors") or {},
        "camera": camera, "target": target, "autoFitCamera": True,
        "placementPolicy": "explicit-anchors", "noInferredPlacement": True,
    }, ensure_ascii=False, separators=(",", ":"))
    sections["2"] = (
        '<div class="component3d-stage generated-3d-demo" data-components3d-stage="true" '
        'data-scene-engine="COMPONENTS3D" data-scene-id="%s">'
        '<div id="generated-3d-components" class="component3d-host" aria-label="%s的Three.js三维实验器材组合"></div>'
        '<p class="component3d-caption">演示区由场景库器材、锚点和空间坐标自动组装；可拖动查看三维结构。</p></div>'
        % (scene_id, title)
    )
    js = str(sections.get("js") or "")
    # These are apparatus illustrations, not result charts.  Keep chart APIs
    # such as titrationCurve available in the result area.
    js = re.sub(
        r"(?m)^\s*[^\n;]*(?:CHEM|DISPLAYRULES)\s*\.\s*(?:solubility|precipitation|redox|titration|gasCollection|drawOptics)\s*\([^;\n]*\);?\s*",
        "",
        js,
    )
    js += """
(function(){
  var host=document.getElementById('generated-3d-components'), spec=__GENERATED_3D_SPEC__, view=null;
  function sync(){
    if(!view||typeof view.setProps!=='function')return;
    try{var data=window.__DATA__||{};view.setProps({params:data.params||{},result:data.result||{},phase:data.phase||0});}catch(ignore){}
  }
  if(host&&window.COMPONENTS3D&&window.COMPONENTS3D.mountByNeed){
    window.COMPONENTS3D.mountByNeed(host,spec).then(function(controller){
      view=controller;host.dataset.componentsReady='true';sync();
      window.setInterval(sync,250);
    }).catch(function(error){host.dataset.components3dError='true';host.textContent='3D器材装配失败：'+error.message;});
  }else if(host){host.dataset.components3dError='true';host.textContent='未加载Three.js器材运行时';}
})();
""".replace("__GENERATED_3D_SPEC__", spec)
    sections["js"] = js
    return sections


@dataclass(frozen=True)
class SceneSpec:
    scene_id: str
    subject: str
    solver: str
    components: tuple[str, ...]
    required: tuple[str, ...]
    visual_type: str
    mode: str = "展示型"
    config_resolver: Callable[[Mapping[str, Any]], Any] | None = None
    config_serializer: Callable[[Mapping[str, Any]], Any] | None = None


SCENE_SPECS = {
    "chemistry-solubility-ksp": SceneSpec(
        "chemistry-solubility-ksp", "化学", "solveSolubilityEquilibrium",
        ("experiment_stage", "parameter_controls", "result_cards", "particle_diagram", "records_table", "csv_export"),
        ("化学方程式", "离子电荷", "Q 值", "溶液状态", "粒子示意图"), "particle"),
    "chemistry-acid-base-titration": SceneSpec(
        "chemistry-acid-base-titration", "化学", "solveAcidBaseTitration",
        ("experiment_stage", "parameter_controls", "result_cards", "comparison_panel", "records_table", "csv_export"),
        ("滴定装置", "pH", "当量点", "中和方程式"), "apparatus"),
    "chemistry-precipitation-quantitative": SceneSpec(
        "chemistry-precipitation-quantitative", "化学", "solvePrecipitation",
        ("experiment_stage", "parameter_controls", "result_cards", "records_table", "csv_export"),
        ("沉淀化学式", "限量试剂", "净离子方程式", "沉淀质量"), "apparatus"),
    "chemistry-gas-collection": SceneSpec(
        "chemistry-gas-collection", "化学", "solveGasCollection",
        ("experiment_stage", "parameter_controls", "result_cards", "records_table", "csv_export"),
        ("气体制取装置", "限量试剂", "目标气体体积", "水蒸气压修正"), "apparatus"),
    "chemistry-redox-electron-balance": SceneSpec(
        "chemistry-redox-electron-balance", "化学", "solveRedox",
        ("experiment_stage", "parameter_controls", "result_cards", "records_table", "csv_export"),
        ("氧化数变化", "电子守恒", "带电荷离子方程式"), "diagram"),
}


def _load_external_specs():
    root = Path(__file__).resolve().parent / "scenes"
    loaded = {}
    for path in sorted(root.glob("*.json")):
        loaded.update(json.loads(path.read_text(encoding="utf-8")))
    for scene_id, data in loaded.items():
        current = SCENE_SPECS.get(scene_id)
        if current is None:
            SCENE_SPECS[scene_id] = SceneSpec(
                scene_id,
                data.get("subject", "通用"),
                data.get("solver", ""),
                tuple(data.get("components", ())),
                tuple(data.get("required", ())),
                data.get("visual_type", "diagram"),
                data.get("mode", "计算型" if data.get("solver") else "展示型"),
            )
        else:
            SCENE_SPECS[scene_id] = SceneSpec(
                current.scene_id,
                data.get("subject", current.subject),
                data.get("solver", current.solver),
                tuple(data.get("components", current.components)),
                tuple(data.get("required", current.required)),
                data.get("visual_type", current.visual_type),
                data.get("mode", current.mode),
                current.config_resolver,
                current.config_serializer,
            )


_load_external_specs()


def scene_spec(scene_id: str, fallback: Mapping[str, Any] | None = None) -> SceneSpec:
    """返回注册场景，未迁移的数学和物理场景使用骨架元数据。"""
    registered = SCENE_SPECS.get(scene_id)
    if registered:
        return registered
    data = fallback or {}
    subject = str(data.get("subject") or "通用")
    return SceneSpec(
        scene_id, subject, str(data.get("solver_api") or ""),
        ("experiment_stage", "parameter_controls", "result_cards", "records_table"),
        tuple(), str(data.get("visual_type") or "diagram"),
        str(data.get("mode") or ("计算型" if data.get("solver_api") else "展示型")))


def render_registered_scene(req, skeleton, *, render_solver, hard_validate,
                            resolvers=None, serializers=None):
    """统一调用配置解析器、学科模板和页面验收。

    返回 ``(sections, metadata)``。没有专用配置解析器的场景返回 ``None``，
    由生成器继续使用通用数学、物理模板或模型生成流程。
    """
    spec = scene_spec(skeleton.get("id"), skeleton)
    resolver = (resolvers or {}).get(spec.scene_id)
    serializer = (serializers or {}).get(spec.scene_id)
    config = resolver(req or {}) if resolver is not None else None
    sections = render_solver(req or {}, skeleton, config=config)
    if sections is None:
        return None
    sections = _force_3d_demo_surface(sections, skeleton)
    if spec.subject in ("数学", "物理"):
        problems = hard_validate(sections, req or {}, managed_readouts=True)
    else:
        problems = hard_validate(sections, req or {})
    # Every generated demonstration page now uses the same 3D assembly path;
    # numeric solvers still own the result cards/tables, but their apparatus
    # surface is also a real Three.js scene.
    gallery_scene_id = str(skeleton.get("gallery_scene_id") or "")
    assembly = tuple(skeleton.get("component_assembly") or ())
    section_text = "\n".join(str(value) for value in sections.values())
    requires_gallery_assembly = True
    if requires_gallery_assembly:
        if not assembly:
            problems.append("3D装配契约缺失：component_assembly 为空")
        if not ("component3d-stage" in section_text or "data-components3d-stage" in section_text):
            problems.append("3D装配契约缺失：页面没有 component3d-stage/data-components3d-stage")
    if not re.search(r"COMPONENTS3D\.(?:mountByNeed|mountAssembly)\b", section_text):
        problems.append("3D装配契约缺失：页面没有统一独立器材装配入口")
    stage_text = str(sections.get("2") or "")
    has_component_host = bool(re.search(
        r'(?:gallery|catalog)-component-host|id=["\'](?:gallery|catalog)-components["\']',
        stage_text, re.I
    ))
    if re.search(r"<\s*(?:canvas|svg)\b", stage_text, re.I) and not has_component_host:
        problems.append("演示区禁止使用 Canvas/SVG，必须使用 Three.js 3D 器材组合")
    metadata = {
        "场景配置": {
            "scene_id": gallery_scene_id or spec.scene_id,
            "学科": spec.subject,
            "求解器": spec.solver,
            "组件": list(spec.components),
            "Three.js器材组合": list(assembly or component_plan(spec.scene_id)),
            "gallery_scene_id": gallery_scene_id,
            "必需元素": list(spec.required),
            "绘图类型": spec.visual_type,
            "模式": spec.mode,
        },
        "生成契约通过": not problems,
        "问题": problems,
        "求解器分层": contract_for(spec.scene_id, spec.solver, spec.mode).as_dict(),
    }
    if serializer is not None:
        metadata["页面参数"] = serializer(req or {})
    return sections, metadata

