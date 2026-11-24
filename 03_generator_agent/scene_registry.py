# -*- coding: utf-8 -*-
"""Reusable page skeleton selection by subject and teaching topic.

Keep topic matching, prompt guidance, and generation-time hard checks in one
place so they cannot silently disagree.
"""

import json
from pathlib import Path
import re
import sys

SOLVER_ROOT = Path(__file__).resolve().parent / "solvers"
GENERATOR_ROOT = Path(__file__).resolve().parent
if str(GENERATOR_ROOT) not in sys.path:
    sys.path.insert(0, str(GENERATOR_ROOT))
if str(SOLVER_ROOT) not in sys.path:
    sys.path.insert(0, str(SOLVER_ROOT))

from mathematics.lesson_models import SOLVERS as MATH_REFERENCES
from physics.lesson_models import SOLVERS as PHYSICS_REFERENCES
from component_assemblies import assembly_record, component_plan, knowledge_scene_match
from gallery_component_reference import gallery_experiment, match_gallery_experiment

PHYSICS_MODELS = json.loads(
    (SOLVER_ROOT / "physics" / "lesson_models.json").read_text(encoding="utf-8"))
MATH_MODELS = json.loads(
    (SOLVER_ROOT / "mathematics" / "lesson_models.json").read_text(encoding="utf-8"))


def lesson_skeleton(key, model, subject="物理"):
    namespace = "PHYS" if subject == "物理" else "MATH"
    api = namespace + "." + model["api"]
    numeric_limits = "正数范围 1e-9 到 1e9，其余数值的绝对值至多 1e9，并遵守题型范围。" if subject == "物理" else ""
    prefix = model["prefix"]
    inputs = "、".join(f"{name}（{meaning}）" for name, meaning in model["inputs"].items())
    fields = "、".join(f"{name}（{meaning}）" for name, meaning in model["fields"].items())
    cases = json.dumps(list(model["cases"].values()), ensure_ascii=False, separators=(",", ":"))
    reference = (PHYSICS_REFERENCES if subject == "物理" else MATH_REFERENCES)[model["api"]]
    readouts = [{field: result[field] for field in model["fields"]}
                for result in map(reference, model["cases"].values())]
    sample = json.dumps(readouts[0], ensure_ascii=False, separators=(",", ":"))
    states = {field: sorted({row[field] for row in readouts if isinstance(row[field], str)})
              for field in model["fields"]}
    state_values = json.dumps({field: values for field, values in states.items() if values},
                              ensure_ascii=False, separators=(",", ":"))
    return {
        "id": ("physics-" if subject == "物理" else "math-") + key,
        "subject": subject, "patterns": model["patterns"],
        "visual_type": model["visual"], "api": model.get("draw"), "solver_api": api,
        "lesson_model": model, "layout": model["layout"],
        "component_assembly": list(component_plan(("physics-" if subject == "物理" else "math-") + key)),
        "controls": "每个参数使用真实可见控件，变化时重新求解并刷新读数、图示。",
        "solver_contract": (
            f'{model["assumptions"]} 输入字段：{inputs}。{numeric_limits}'
            '参数控件分别标记 data-solver-input="字段名"；'
            '数值优先使用 type=number step=any，枚举用 select。'
            f'初始状态可用验收表首行。每个控件的范围和精度必须能达到以下验收输入：{cases}。'
            f'每次 render 先保存 window.__{prefix}_REQUEST__，调用 const result={api}(request)，'
            f'保存 window.__{prefix}_RESULT__。可见读数用 data-solver-field 标记：{fields}。'
            f'验收表首行对应的真实输出：{sample}。验收中的状态原文：{state_values}。'
            '状态判断使用求解器的实际字符串，禁止猜测或转换成英文枚举；教学解释另用独立元素。'
            '每次求解成功后调用 VIS.bindSolverReadouts(result)，由平台按字段直接绑定原值。'
            '结果标签和单位置于标记外。若没有结果，调用 VIS.bindSolverReadouts(null) 清空旧读数。'
            '如需保留两位小数，将近似值显示在标记外。绘图与读数使用同一 result。'
            '若求解抛错，清空结果、图和旧读数，'
            '并在 data-solver-error 元素中显示错误。'
        ),
    }


SCENE_SKELETONS = [
    {
        "id": "chemistry-solubility-ksp", "subject": "化学",
        "patterns": r"Ksp|K_sp|溶度积|溶解平衡|共同离子效应|沉淀溶解平衡|溶解度积",
        "visual_type": "apparatus", "api": "CHEM.solubility",
        "solver_api": "CHEMSOLVER.solveSolubilityEquilibrium",
        "layout": "演示区只画难溶盐晶体、溶液离子和可逆溶解/结晶过程；参数区调整 Ksp 与各溶解离子的初始浓度；结果区分别显示纯方程、离子积表达式、初始离子积 Q、饱和状态和摩尔溶解度。",
        "controls": "用 data-chem-ksp-value 标记 Ksp 数值控件；按离子化学计量顺序用 data-chem-ksp-ion-index 标记各离子的初始浓度输入框。控件必须是可精细输入小浓度的 number input（min=0、step=any）；每次变化都重新调用求解器并更新读数和 CHEM.solubility 图。",
        "solver_contract": "请求为 {solid_formula:'CaF2',Ksp:4e-11,ions:[{formula:'Ca',charge:2,coefficient:1,initial_concentration_mol_L:0},{formula:'F',charge:-1,coefficient:2,initial_concentration_mol_L:0}]}。离子、整数电荷及系数由知识/页面明确给出，不猜测价态；求解器先检查离子化学计量能否还原固体化学式且电荷和为 0，再按 Q=Π[cᵢ]ᵛⁱ 分类未饱和/饱和/过饱和。未饱和时用对数空间二分法解 Ksp=Π(cᵢ,0+νᵢs)^νⁱ，得到共同离子背景下的额外摩尔溶解度；离子积超过 Ksp 时报告有沉淀倾向，不计算沉淀量。暴露 window.__CHEM_KSP_REQUEST__ / window.__CHEM_KSP_RESULT__；`data-chem-ksp-equation` 只放 result.dissolution_equation，禁止附加 Q 表达式、状态提示或其他文案；补充的 Q 表达式放在独立 `data-chem-ksp-expression`；Q、状态和 s 分别用 data-chem-ksp-ion-product、data-chem-ksp-state、data-chem-ksp-solubility 标记。状态必须显示中文“不饱和/饱和/过饱和”；过饱和时 s 显示“无定义（过饱和）”或“不计算（过饱和）”。同一结果传给 CHEM.solubility(cv,result)。页面变形必须实际提高 Ksp、增加共同离子浓度，并将 Q/Ksp 变形到临界点下方/等于/上方。首版按理想稀溶液、固定温度下给定的 Ksp 工作，不推算温度依赖、活度系数、络合或过饱和后的沉淀终态。",
    },
    {
        "id": "chemistry-redox-electron-balance", "subject": "化学",
        "patterns": r"氧化还原|电子守恒|电子转移|半反应法|氧化数变化|氧化数配平",
        "visual_type": "diagram", "api": "CHEM.redox",
        "solver_api": "CHEMSOLVER.solveRedox",
        "layout": "②演示区只展示氧化数变化与电子转移图；③参数区明确显示酸性/碱性条件和物种顺序验证控件；④结果区显示带电荷的最简离子方程式、氧化/还原元素、失电子/得电子数与守恒结论。",
        "controls": "给定反应物、生成物化学式、电荷、物态和反应介质；每次重算都暴露请求/结果。保留“交换物质顺序验证”按钮：反转反应物及生成物数组后重算，用于真实页面层变形测试。",
        "solver_contract": "输入 {medium:'acidic'|'basic'|'酸性'|'碱性',reactants:[{formula,charge,phase?}],products:[{formula,charge,phase?}]}。反应物/生成物核心物种由教师/需求明确给出，必须提供正确整数电荷；H+ 与 OH- 由求解器按介质自动补入，H2O 可作为显式核心物种（如 H2O2 歧化）。内部枚举仅 9 种固定的 H2O 与 H+/OH- 侧别组合，再调用精确原子/电荷配平；从常见氧化数规则推导氧化数分布，检查每个元素的升降与电子得失相等。输出带电荷和下标的最简方程式、系数、氧化数变化、电子守恒、原子/电荷计数。每次 render 调用 CHEMSOLVER.solveRedox(request)，暴露 window.__CHEM_REDOX_REQUEST__ / window.__CHEM_REDOX_RESULT__，再把同一结果传给 CHEM.redox(cv,result)。方程式、电子数和变化表分别标记 data-chem-redox-equation、data-chem-redox-electrons、data-chem-redox-changes；交换顺序按钮标记 data-chem-redox-reorder，反转两侧物种顺序后同样重新调用求解器。首版只处理常见且氧化数能唯一判定的化学式；不预测产物、不判定反应热力学可行性或动力学；无法唯一识别氧化数、输入物种不足或守恒失败时必须显示错误。",
    },
    {
        "id": "chemistry-precipitation-quantitative", "subject": "化学",
        "patterns": r"沉淀反应|生成沉淀|沉淀质量|沉淀物质的量|硫酸钡|氯化银|碳酸钙沉淀|氢氧化铜|氢氧化铁|氢氧化镁",
        "visual_type": "apparatus", "api": "CHEM.precipitation",
        "solver_api": "CHEMSOLVER.solvePrecipitation",
        "layout": "②演示区只展示混合前后烧杯和固体沉淀颗粒；参数区调整两份溶液浓度、体积、单位和反应进度；结果区展示沉淀化学式/质量、限量试剂、净离子方程式与守恒检查。",
        "controls": "两份溶液分别提供浓度、体积、单位控件，反应进度提供 0–1 控件；所有控件变化都重建 solutions 请求并调用 CHEMSOLVER.solvePrecipitation，使用同一结果更新沉淀质量、离子方程式和 CHEM.precipitation。",
        "solver_contract": "输入 {solutions:[{formula,concentration_mol_L,volume,volume_unit:'mL'|'L'},...两份],progress:0..1}。首版只接受目录中明确列出的 AgNO3/NaCl、BaCl2/Na2SO4、CaCl2/Na2CO3、CuSO4/NaOH、FeCl3/NaOH、MgSO4/NaOH 配对，其他组合必须显示不支持错误，不能猜测产物或判成无沉淀。每次变化调用 CHEMSOLVER.solvePrecipitation(request)，暴露 window.__CHEM_PRECIP_REQUEST__ / window.__CHEM_PRECIP_RESULT__；将原子计量、浓度体积换算、限量试剂、沉淀物质的量与质量、净离子方程式都从同一结果读取。每份溶液控件使用 data-chem-precip-concentration-index、data-chem-precip-volume-index、data-chem-precip-unit-index；进度使用 data-chem-precip-progress；可见分子方程式、净离子方程式、沉淀质量分别使用 data-chem-precip-equation、data-chem-precip-net-ionic、data-chem-precip-mass；沉淀质量以 g 显示至少保留三位小数，或换算为 mg；实验图调用 CHEM.precipitation(cv,result)。模型仅覆盖目录中的定性完全沉淀，不模拟 Ksp/溶解平衡、络合、沉淀纯度或副反应。",
    },
    {
        "id": "chemistry-solution-mixing-stoichiometry", "subject": "化学",
        "patterns": r"溶液混合|混合.{0,12}溶液|溶液.{0,12}(?:混合|浓度|体积|限量试剂|理论产量)|浓度.{0,12}(?:毫升|体积|混合|限量试剂)",
        "visual_type": "apparatus", "api": None,
        "solver_api": "CHEMSOLVER.solveSolutionMixing",
        "layout": "演示区显示混合前的各溶液和混合后的反应现象；参数区调整各反应物溶液的浓度、体积和反应进度；结果区显示限量试剂、剩余量、产物量和守恒。",
        "controls": "每个反应物溶液均提供带索引标记的浓度、体积和单位控件；从控件读取状态，调用 CHEMSOLVER.solveSolutionMixing，所有读数由同一结果更新。",
        "solver_contract": "输入 {reactants:[化学式或对象],products:[化学式或对象],solutions:[{concentration_mol_L,volume,volume_unit:'mL'|'L'}...] 与反应物顺序对应,progress:0..1}。调用 CHEMSOLVER.solveSolutionMixing(request)，暴露 window.__CHEM_MIX_REQUEST__ 与 window.__CHEM_MIX_RESULT__。页面控件分别用 data-chem-mix-concentration-index、data-chem-mix-volume-index、data-chem-mix-unit-index 和 data-chem-mix-progress 标记；每次变化都重建请求并重新求解。求解器用 n=cV 将各溶液换算为 mol，再复用配平与反应计量算法；方程、限量试剂、剩余量、产物量、元素/电荷守恒均读取同一结果。可见方程式标记 data-chem-mix-equation。当前只支持 mol/L 与 mL/L，不预测产物、不从质量换算、不模拟平衡。",
    },
    {
        "id": "chemistry-stoichiometry-limiting-reagent", "subject": "化学",
        "patterns": r"限量试剂|过量试剂|理论产量|反应物剩余|反应进度|反应物用量|化学计量",
        "visual_type": "apparatus", "api": None,
        "solver_api": "CHEMSOLVER.solveStoichiometry",
        "layout": "演示区展示给定反应的反应物、生成物与反应进度；参数区调整反应物物质的量和反应进度；结果区显示限量/过量试剂、剩余量、生成量及元素守恒。",
        "controls": "用 data-chem-stoich-amount-index 标记每种反应物的物质的量控件，用 min=0、max=1 的 input 控件标记 data-chem-stoich-progress；每次控件变化都重建请求并调用 CHEMSOLVER.solveStoichiometry。输入范围应允许对限量试剂临界配比进行下方/等值/上方实测。方程、系数、限量试剂、剩余量、生成量和守恒结果必须从同一返回对象读取。",
        "solver_contract": "输入 {reactants:[化学式或{formula,charge?,phase?}],products:[化学式或对象],initial_amounts_mol:[与反应物顺序对应的初始物质的量],progress:0..1}。调用 CHEMSOLVER.solveStoichiometry(request)，暴露 window.__CHEM_STOICH_REQUEST__ 与 window.__CHEM_STOICH_RESULT__。求解器内部先精确配平给定反应，再以 ξ_max=min(n_i/ν_i)、ξ=progress·ξ_max 计算限量试剂、反应物消耗/剩余、产物生成量，并复核元素/电荷守恒。可见方程式放在 data-chem-stoich-equation 元素中并读取 result.equation；所有读数读取同一结果。质量审查会实际操作数量和进度控件，检查全部物质的量同比缩放、进度 0/0.5/1、限量试剂临界点下方/等值/上方，并用 Python 参考实现复算。物质的量单位为 mol；当前不从质量/浓度推算物质的量，不预测产物，不处理可逆平衡。输入或守恒校验失败时显示错误状态，不回退手写读数。",
    },
    {
        "id": "chemistry-equation-balance", "subject": "化学",
        "patterns": r"化学方程式.{0,30}配平|方程式.{0,12}配平|配平.{0,40}(?:化学)?(?:反应)?方程式|原子守恒",
        "visual_type": "diagram", "api": None,
        "solver_api": "CHEMSOLVER.balanceEquation",
        "layout": "演示区以化学方程式为主体，配套展示反应前后各元素原子数对照；参数/操作区允许逐步尝试系数，结果区显示最简整数系数与独立守恒核验。",
        "controls": "从明确给定的反应物和生成物构造求解请求；化学式、系数、方程式和原子数必须来自 CHEMSOLVER.balanceEquation 的同一结果。逐个输入学生尝试的系数，反应物/生成物输入分别标记 data-chem-balance-coefficient-side 和 data-chem-balance-coefficient-index；每次输入变化调用 CHEMSOLVER.checkCoefficients，并更新 window.__CHEM_BALANCE_STUDENT_COEFFICIENTS__ 与 window.__CHEM_BALANCE_STUDENT_CHECK__。在 data-chem-balance-student-check 输出中同时反映 balanced 和 primitive 状态。不得让模型猜系数、猜生成物或用文字自报守恒。",
        "solver_contract": "输入 {reactants:[化学式或{formula,charge?,phase?}],products:[化学式或对象]}。调用 CHEMSOLVER.balanceEquation(request)，将原始请求和返回结果分别暴露到 window.__CHEM_BALANCE_REQUEST__ 与 window.__CHEM_BALANCE_RESULT__。返回的 coefficients 是反应物/生成物两侧最简正整数系数；equation、atom_counts、charge_counts 和 checks 都必须读取同一 result。可见方程式放在带 data-chem-balance-equation 属性的元素中，并直接以 result.equation 更新。学生系数输入使用 data-chem-balance-coefficient-side='reactants|products' 与 data-chem-balance-coefficient-index 标记；每次变化读取两侧系数数组，调用 CHEMSOLVER.checkCoefficients(request, values)，并暴露 window.__CHEM_BALANCE_STUDENT_COEFFICIENTS__ 和 window.__CHEM_BALANCE_STUDENT_CHECK__。data-chem-balance-student-check 必须同步显示 balanced / primitive 状态，供浏览器将全部系数同时乘以 2 后检查“仍配平但非最简”。支持嵌套括号/中括号、元素下标和水合物点号；离子电荷以对象 charge 整数提供。当前只平衡给定物质，不推断反应产物；多解、无正系数解或求解失败时显示错误状态，禁止回退为模型手写答案。",
    },
    {
        "id": "chemistry-acid-base-titration", "subject": "化学",
        "patterns": r"酸碱中和滴定|酸碱滴定|中和滴定|滴定|当量点",
        "visual_type": "apparatus", "api": "CHEM.titration",
        "solver_api": "CHEMSOLVER.solveAcidBaseTitration",
        # 酸碱滴定使用独立器材组装：143 个完整实验目录中没有完全同名的
        # 滴定场景，因此绑定一个稳定的生成场景 ID，由统一运行时按下方
        # component_assembly 装配滴定管、铁架台和锥形瓶，而不是回到 Canvas。
        "gallery_scene_id": "chemistry-acid-base-titration",
        "gallery_scene_title": "酸碱中和滴定（三维器材组装）",
        "gallery_component_ids": [
            "chem-lab-bench", "chem-stand", "burette", "conical-flask",
            "dropper-pipette", "reagent-bottle"
        ],
        "component_assembly": [
            {"id": "chem-lab-bench", "at": [0, 0, 0],
             "props": {"width": 7.4, "depth": 3.2}},
            {"id": "chem-stand", "at": [-1.25, 0.32, 0],
             "props": {"height": 3.2, "clampAt": 2.05, "arm": 0.9}},
            {"id": "burette", "at": [-0.38, 1.45, 0.58],
             "props": {"reading": 25, "includeClamp": False}},
            {"id": "conical-flask", "at": [-0.38, 0.72, 0.05],
             "props": {"fill": 0.34, "color": "#d8b9f0"}},
            {"id": "dropper-pipette", "at": [1.18, 0.5, 0.34],
             "rotation": [0, 0, -0.55], "scale": 0.45},
            {"id": "reagent-bottle", "at": [1.72, 0.62, 0.25],
             "props": {"text": "NaOH"}}
        ],
        "gallery_camera": [4.9, 3.5, 7.4],
        "gallery_target": [0, 1.25, 0],
        "layout": "②区只展示滴定管向锥形瓶逐滴加入滴定液的实验主图；包含铁架台、滴定管刻度、锥形瓶、指示剂颜色和当量点提示。④区单独展示 pH—滴入体积曲线，在曲线上标出理论当量点和当前输入位置。",
        "controls": "控制酸/碱浓度、样品体积和滴定液体积/单位；改变任何一个值都重新调用 CHEMSOLVER.solveAcidBaseTitration，并将同一个结果传给 Three.js 器材控制器与所有读数。",
        "solver_contract": "首版只适用于强一元酸 HCl/HBr/HI/HNO3/HClO4 与强一元碱 LiOH/NaOH/KOH，按 1:1 完全中和；按 25°C、理想溶液处理，并纳入水的自电离以稳定当量点附近 pH。弱酸弱碱、多元酸碱、活度系数和指示剂误差不在适用范围。请求格式为 {acid:{formula,concentration_mol_L,volume,volume_unit},base:{formula,concentration_mol_L,volume,volume_unit}}；每次参数更新调用 CHEMSOLVER.solveAcidBaseTitration(request)，暴露 window.__CHEM_TITRATION_REQUEST__ / window.__CHEM_TITRATION_RESULT__。体积输入标记 data-chem-titration-acid-volume / data-chem-titration-base-volume，浓度标记 data-chem-titration-acid-concentration / data-chem-titration-base-concentration，单位选择标记 data-chem-titration-acid-unit / data-chem-titration-base-unit。显示方程式用 data-chem-titration-equation；pH、当量体积、过量酸碱量均从 result 读取；绘制装置调用 CHEM.titration(cv,result)，曲线上的每个样本都必须再次调用 CHEMSOLVER.solveAcidBaseTitration 后交给 CHEM.titrationCurve(cv,samples,result)。求解失败时显示错误状态，不得手写回退。",
    },
    {
        "id": "chemistry-electrolysis", "subject": "化学",
        "patterns": r"电解水|水的组成|水由氢.{0,8}氧.{0,8}元素组成|氢氧元素|正氧负氢|氢二氧一|霍夫曼电解器",
        "visual_type": "apparatus", "api": None, "solver_api": None,
        "mode": "展示型",
        "layout": "②演示区使用完整实验库的电解水器材组合：电解装置、两侧集气管、导管、电极与刻度读数；气体体积和电解状态由页面参数驱动。",
        "controls": "电压与电解时间使用真实可见控件；改变参数时同步更新气体体积读数、装置状态和 Three.js 组件属性。",
        "required": ["电解水装置", "阴极氢气", "阳极氧气", "体积比 2:1"],
    },
    {
        "id": "chemistry-gas-collection", "subject": "化学",
        "patterns": r"气体制取|气体收集|排水集气|集气方式|制取氢气|收集氢气|制取二氧化碳|收集二氧化碳|制取氧气|气体体积定量|气体体积|目标气体|理想气体|PV\s*=\s*nRT|制得\s*(?:H2|O2|CO2)",
        "visual_type": "apparatus", "api": "CHEM.gasCollection",
        "solver_api": "CHEMSOLVER.solveGasCollection",
        "layout": "②演示区只展示实验器材图：反应发生器、导气管以及排水集气槽或气体注射器；用器材细节体现玻璃、液面和气泡，不在演示区展示步骤清单。",
        "controls": "控制各反应物物质的量、反应进度、温度、总压强和集气方式；每次改变都调用 CHEMSOLVER.solveGasCollection，以同一个结果更新方程、限量试剂、气体体积、读数与 CHEM.gasCollection。",
        "solver_contract": "请求为 {reactants:[化学式或{formula,phase}],products:[化学式或{formula,phase}],initial_amounts_mol:[与反应物顺序对应],progress:0..1,gas_formula,temperature_c,total_pressure_kpa,collection_method:'dry'|'over_water'}。目标气体必须是唯一一个 phase 为 g/gas/气态的生成物。内部调用 CHEMSOLVER.solveStoichiometry 求限量试剂与实际产气量，再用 PV=nRT 计算体积；R=8.31446261815324 L·kPa·mol⁻¹·K⁻¹。水上集气使用 Antoine 水蒸气压（0–100°C），按 P干气=P总压−P水蒸气修正。暴露 window.__CHEM_GAS_REQUEST__ / window.__CHEM_GAS_RESULT__。各反应物用 data-chem-gas-amount-index，进度/温度/总压/集气方式分别用 data-chem-gas-progress、data-chem-gas-temperature、data-chem-gas-pressure、data-chem-gas-method 标记；可见方程式和气体体积分别用 data-chem-gas-equation / data-chem-gas-volume 标记。所有读数和 CHEM.gasCollection(cv,result) 必须使用同一求解结果；求解失败时显示错误状态。只计算给定反应、指定目标气体和理想气体体积，不预测产物、反应收率、气体溶解或泄漏。",
    },
    {
        "id": "chemistry-reaction-compare", "subject": "化学",
        "patterns": r"置换反应|硫酸铜|金属活动性|酸碱中和|溶液变色|反应前后|化学反应",
        "visual_type": "apparatus", "api": "FE_CUSO4_3D.mount",
        "solver_api": "CHEMSOLVER.solveStoichiometry",
        "component_engine": "fe-cuso4-3d", "component_api": "FE_CUSO4_3D.mount",
        "layout": "单一反应容器：烧杯、硫酸铜溶液、铁片和液面组件组合在同一 Three.js 演示区；随反应进度显示溶液由蓝色变浅绿色、铁片表面析出红色铜，并保留方程式条。",
        "controls": "只允许调整铁粉物质的量、硫酸铜物质的量和反应时间；每次变化调用 CHEMSOLVER.solveStoichiometry，以同一个结果更新限量试剂、铁的剩余量、铜析出量、溶液颜色和单容器 Three.js 演示图。",
        "solver_contract": "请求为 {reactants,products,initial_amounts_mol:[n(Fe),n(CuSO4)],progress:0..1}，由反应时间 0–60 s 映射到 progress。调用 CHEMSOLVER.solveStoichiometry(request)，暴露 window.__CHEM_STOICH_REQUEST__ 与 window.__CHEM_STOICH_RESULT__。可见方程式、限量试剂、剩余量和生成量全部读取同一结果；反应物控件标记 data-chem-stoich-amount-index，时间控件标记 data-chem-stoich-progress；演示区调用 FE_CUSO4_3D.mount(canvas,{progress,time,volume})，不得回退到双烧杯 CHEM.scene。",
    },
    {
        "id": "chemistry-separation-stages", "subject": "化学",
        "patterns": r"粗盐提纯|过滤|蒸发结晶|溶解.{0,6}过滤|分离提纯|结晶实验|实验室制取",
        "visual_type": "process", "api": "CHEM.stages",
        "layout": "按真实实验顺序显示阶段卡；每阶段使用匹配的烧杯、漏斗或蒸发皿，并标明当前物态/观察现象。",
        "controls": "用步骤切换或逐步推进控制阶段；允许调节的变量必须影响对应阶段，不要将多步骤实验画成反应双烧杯。",
    },
    {
        "id": "chemistry-molecular-model", "subject": "化学",
        "patterns": r"分子|球棍|原子模型|化学键|微观结构|空间构型",
        "visual_type": "molecular", "api": None,
        "layout": "中心分子/粒子模型 + 原子与键图例 + 结构或计数结果；使用球棍或粒子阵列表达微观结构。",
        "controls": "参数控制原子种类、数目、键或构型；不得将反应宏观器材骨架硬套到分子模型。",
    },
    {
        "id": "physics-optics-3d", "subject": "物理",
        "patterns": r"凸透镜|透镜成像|光具座|物距|像距|放大率",
        "visual_type": "apparatus", "api": "OPTICS3D.mount", "solver_api": "OPTICS.solve",
        "component_engine": "optics3d", "component_api": "OPTICS3D.mount",
        "layout": "3D 光具座、凸透镜、物体、光屏和三条特殊光线；像的位置、性质与清晰度全部由薄透镜求解结果驱动。",
        "controls": "焦距、物距、物高和光屏位置使用 data-optics-control 控件；组件实时更新光具座、光线、像距、放大率和记录表。",
        "solver_contract": "页面调用 OPTICS3D.mount(canvas, model)；组件内部每次状态更新调用 OPTICS.solve(model)，并暴露 window.__OPTICS_MODEL__、window.__OPTICS_RESULT__ 和 window.__OPTICS_VIEW__。f、u、h、s 使用 data-optics-control，v、m、kind、sharp 使用 data-optics-readout；图示、读数、公式和记录表共用同一结果。",
    },
    {
        "id": "physics-thin-lens", "subject": "物理",
        "patterns": r"凸透镜",
        "visual_type": "apparatus", "api": "PHYS.optics", "solver_api": "PHYS.solveThinLens",
        "layout": "光具座、凸透镜、物体、光屏和焦点标注，像的位置由成像计算决定。",
        "controls": "提供物距和焦距的输入框与滑块，二者同步；典型状态覆盖物距小于、等于、大于焦距，以及等于两倍焦距；移动光屏不改变理论像距。",
        "solver_contract": "页面每次参数更新调用 PHYS.solveThinLens(request)，并把同一结果传给 PHYS.optics(canvas, config, result)。页面暴露 __PHYS_LENS_REQUEST__、__PHYS_LENS_RESULT__ 供独立复算；物距和焦距均提供输入框与滑块，输入可使用小数，滑块使用适合教学范围的步进。",
    },
    *(lesson_skeleton(key, model) for key, model in PHYSICS_MODELS.items()),
    *(lesson_skeleton(key, model, "数学") for key, model in MATH_MODELS.items()),
    {
        "id": "physics-optics-bench", "subject": "物理",
        "patterns": r"凸透镜|光具座|物距|像距|透镜成像",
        "visual_type": "apparatus", "api": "PHYS.optics",
        "layout": "光具座 + 光学元件 + 物/像 + 带方向的光路 + 焦点和物像距标注。平面镜/折射变体需按其原理調整，不可誤用凸透鏡模型。",
        "controls": "物距、焦距、屏位置等控件要与成像位置、光线和公式读数共用状态。",
    },
    {
        "id": "physics-circuit-lab", "subject": "物理",
        "patterns": r"欧姆定律|电路|电压|电流|电阻|串联|并联",
        "visual_type": "apparatus", "api": "CIRCUIT_PAGE.mount",
        "solver_api": "CIRCUIT.solve",
        "component_engine": "circuit_page",
        "component_api": "CIRCUIT_PAGE.mount",
        "layout": "电源、开关、导线、用电器和电表组成可读电路；导线与元件端点必须由求解器模型的节点连接关系绘制。",
        "controls": "电压、电阻、开关或接线状态改变时，每次 render 都调用 CIRCUIT.solve、CIRCUIT.bindMeters 和 CIRCUIT.draw；画面、表头、公式与 __DATA__ 全部从同一个 solverResult 读取。",
        "solver_contract": "页面使用 CIRCUIT_PAGE.mount(svg, config) 装配电路器材组件；组件内部以 CIRCUIT.solve(config) 计算网表，并把同一状态暴露为 window.__CIRCUIT_MODEL__、window.__CIRCUIT_RESULT__ 和 window.__CIRCUIT_STATE__，再由 CIRCUIT_VIEW.render 绘制真实器材与导线。电源、开关、电流表、电压表和电阻必须来自 config.components，参数控件变化必须重建 config 并实时重算；表计、公式和记录表只能读取该结果，求解失败时清空读数并显示错误，不得回退手算或静态图。",
    },
    {
        "id": "math-square-pyramid-section-3d", "subject": "数学",
        "patterns": r"正四棱锥截面|四棱锥截面|平面截.{0,5}(正四棱锥|四棱锥)|截(正)?四棱锥|四棱锥被平面截",
        "visual_type": "geometry", "api": "MATH.squarePyramidSection", "solver_api": "MATH.solveSquarePyramidCut",
        "layout": "可旋转真 3D 正四棱锥 + 截面高亮 + 底面顶点与锥顶标签 + 截面边数、面积和体积比例。",
        "controls": "底面边长、锥高、截平面法向量与偏移量共同驱动图形；复位视角调用 MATH.resetView(cv)。",
        "solver_contract": "当前只支持正四棱锥：正方形底面中心与锥顶垂直对齐。每次 render 先调用 MATH.solveSquarePyramidCut({base,height,n,offset})，再将同一结果传给 MATH.squarePyramidSection(cv,cfg,result)。顶点、截面、边数、面积、体积和 __GEO__ 必须来自同一求解结果；禁止另写截面求交。该立体截面最多为五边形；无交截面时显示无截面。"
    },
    {
        "id": "math-triangular-prism-section-3d", "subject": "数学",
        "patterns": r"三棱柱截面|平面截.{0,5}三棱柱|截三棱柱|三棱柱被平面截",
        "visual_type": "geometry", "api": "MATH.triangularPrismSection", "solver_api": "MATH.solveTriangularPrismCut",
        "layout": "可旋转真 3D 三棱柱 + 截面高亮 + 六个顶点标签 + 截面边数、面积和体积比例。",
        "controls": "底边、底面高、棱柱长、截平面法向量与偏移量共同驱动图形；复位视角调用 MATH.resetView(cv)。",
        "solver_contract": "当前模型为直三棱柱，底面是以底边为水平边、顶点位于中垂线上的等腰三角形。每次 render 先调用 MATH.solveTriangularPrismCut({base,triangleHeight,length,n,offset})，再将同一结果传给 MATH.triangularPrismSection(cv,cfg,result)。计算出的顶点、边数、面积、体积和图示必须共用结果对象；不得另写求交或手工猜截面边数。"
    },
    {
        "id": "math-cuboid-section-3d", "subject": "数学",
        "patterns": r"长方体截面|长方体切面|平面截.{0,5}长方体|截长方体|长方体被平面截",
        "visual_type": "geometry", "api": "MATH.cuboidSection", "solver_api": "MATH.solveCuboidCut",
        "layout": "可旋转真 3D 长方体 + 截面高亮 + 顶点/棱标注 + 截面边数、面积和体积比例。",
        "controls": "长、宽、高与截平面法向量、偏移量共同驱动图形；复位视角必须调用 MATH.resetView(cv)。",
        "solver_contract": "每次 render 先调用 MATH.solveCuboidCut({dimensions:[长,宽,高],n,offset})，再将同一对象传给 MATH.cuboidSection(cv,cfg,result)。坐标原点位于长方体中心，尺寸沿 x/y/z 轴。求解结果含顶点、边数、形状、面积和平面残差；画面、标签、公式、记录和 __GEO__ 必须由同一结果驱动，不得另写截面求交。凸长方体截面最多 6 边；无交截面时应明确显示无截面。"
    },
    {
        "id": "math-solid-volume", "subject": "数学",
        "patterns": r"立体体积|组合体体积|体积计算|体积公式|圆柱体体积|圆锥体体积|球体体积|棱柱体积|棱锥体积",
        "visual_type": "geometry", "api": "MATH.solveSolidVolume", "solver_api": "MATH.solveSolidVolume",
        "layout": "按输入尺寸绘制目标立体，展示体积表达式、数值结果和立方单位；数值来自结构化体积求解结果。",
        "controls": "尺寸参数变化后重新计算；组合体仅对明确声明为互不重叠的组成部分求和。切割问题须用体积分割守恒复核。",
        "solver_contract": "支持 cube/cuboid/triangular_prism/square_pyramid/cylinder/cone/sphere。页面每次 render 调用 MATH.solveSolidVolume(request)，将 request/result 暴露到 window.__MATH_VOLUME_REQUEST__ 和 window.__MATH_VOLUME_RESULT__；体积读数必须读取 result.volume/result.unit。分割问题另外调用 MATH.checkVolumePartition(original,[parts]) 并暴露检查结果。",
    },
    {
        "id": "math-spatial-metrics", "subject": "数学",
        "patterns": r"空间距离|异面直线距离|点到直线距离|点到平面距离|线面角|二面角|线线角|空间角度|线面距离|面面距离",
        "visual_type": "geometry", "api": "MATH.solveSpatialMetrics", "solver_api": "MATH.solveSpatialMetrics",
        "layout": "空间点线面示意图 + 当前距离/角度及计算对象标识；数值结果从结构化空间求解请求读取。",
        "controls": "改变点、方向向量或平面法向量时重新求解；角度按较小角输出并标明单位。",
        "solver_contract": "直线格式为 line_point + line_direction，平面格式为 plane_normal + plane_offset（n·x=offset）。页面每次 render 调用 MATH.solveSpatialMetrics(request)，将请求与结果分别暴露到 window.__MATH_SPATIAL_REQUEST__ 和 window.__MATH_SPATIAL_RESULT__；距离/角度读数必须使用 result.value 和 result.unit，角度在 0°–90°。",
    },
    {
        "id": "math-sphere-section", "subject": "数学",
        "patterns": r"球体截面|球截面|平面截球|球面截面|球被平面截",
        "visual_type": "geometry", "api": "MATH.sphereSection", "solver_api": "MATH.solveSphereCut",
        "layout": "球体主图 + 截面圆高亮 + 截面圆心、半径和面积；使用同一解析求解结果。",
        "controls": "球半径、截平面法向量和偏移量驱动画面；相切与无交状态要有明确呈现。",
        "solver_contract": "模型为球心在原点的球体。每次 render 调用 MATH.solveSphereCut({radius,n,offset})，将同一结果传给 MATH.sphereSection(cv,cfg,result)，并暴露 window.__MATH_SPHERE_RESULT__。截面圆心、半径、面积和边界必须来自该求解结果。",
    },
    {
        "id": "math-cone-net-unfolding", "subject": "数学",
        "patterns": r"圆锥(?:的)?(?:侧面)?(?:展开图|展开|侧面积展开)|圆锥侧面展开图",
        "visual_type": "geometry", "api": None, "solver_api": "MATH.solveConeNet",
        "layout": "左侧展示圆锥侧面扇形与底圆展开图，右侧展示折叠后的圆锥；标注母线、扇形角、底面周长和面积守恒。",
        "controls": "调整底面半径、高或展开图尺寸后重新求解；无效扇形尺寸须明确提示，不得显示成合格圆锥。",
        "solver_contract": "输入 {radius,height,net:{sector_radius,sector_angle_deg,cap_radius},segments}。每次状态更新调用 MATH.solveConeNet(request)，暴露 window.__MATH_CONE_NET_REQUEST__ 与 window.__MATH_CONE_NET_RESULT__。扇形半径须等于母线 sqrt(r²+h²)，扇形弧长须等于底面周长 2πr，扇形角须为 360r/l 度，底圆半径须等于 r；展开前后总面积守恒。有效状态用 result.sector_boundary 绘制扇形、result.base_boundary 绘制底圆，并用 result.side_grid/result.apex 绘制折叠圆锥；result.valid 为 false 时显示错误，不得回退为合格图。",
    },
    {
        "id": "math-cone-section", "subject": "数学",
        "patterns": r"圆锥截面|平面截圆锥|圆锥被平面截|圆锥体截面",
        "visual_type": "geometry", "api": "MATH.coneSection", "solver_api": "MATH.solveConeCut",
        "layout": "直圆锥主图 + 截平面交线高亮 + 截面类型与面积；图形和结果由同一圆锥求解结果驱动。",
        "controls": "底面半径、高度、截平面法向量和偏移量驱动画面；每次改变后重新求解。",
        "solver_contract": "模型为底面 z=-height/2、顶点 z=height/2、轴沿 z 轴的直圆锥。每次 render 调用 MATH.solveConeCut({radius,height,n,offset})，将同一结果传给 MATH.coneSection(cv,cfg,result)，并暴露 window.__MATH_CONE_RESULT__。截面面积和边界不得在页面内另算；无交、相切、过顶点状态须正确表达。",
    },
    {
        "id": "math-cylinder-net-unfolding", "subject": "数学",
        "patterns": r"圆柱(?:的)?(?:侧面)?(?:展开图|展开|表面积展开)|圆柱侧面展开图",
        "visual_type": "geometry", "api": None, "solver_api": "MATH.solveCylinderNet",
        "layout": "左侧展示圆柱侧面矩形与两个底圆的展开图，右侧展示折叠后的圆柱；标明周长、高度和面积守恒。",
        "controls": "调整圆柱半径、高度或展开图尺寸后重新求解；无效尺寸须清楚提示，不得仍显示为正确展开结果。",
        "solver_contract": "输入 {radius,height,net:{lateral_width,lateral_height,cap_radii:[r1,r2]},segments}。每次状态更新调用 MATH.solveCylinderNet(request)，暴露 window.__MATH_CYLINDER_NET_REQUEST__ 与 window.__MATH_CYLINDER_NET_RESULT__。矩形宽须等于 2πr、高须等于 h，两个底圆半径均须等于 r；展开面积须与 2πrh+2πr² 守恒。有效状态下的折叠圆柱用 result.surface_grid 和 result.top_cap/bottom_cap 绘制；result.valid 为 false 时显示错误状态，不得回退为合格图。",
    },
    {
        "id": "math-cylinder-section", "subject": "数学",
        "patterns": r"圆柱截面|平面截圆柱|圆柱被平面截|圆柱体截面",
        "visual_type": "geometry", "api": "MATH.cylinderSection", "solver_api": "MATH.solveCylinderCut",
        "layout": "直圆柱主图 + 截平面交线高亮 + 截面面积与截线类型；演示图必须由圆柱求解结果驱动。",
        "controls": "半径、高度、平面法向量和偏移量驱动画面；参数变化后重新求解，提供复位。",
        "solver_contract": "模型为轴沿 z 轴、中心在原点的直圆柱。每次 render 调用 MATH.solveCylinderCut({radius,height,n,offset})，将同一结果传给 MATH.cylinderSection(cv,cfg,result)，并暴露 window.__MATH_CYLINDER_RESULT__。面积和截面边界不得在页面内另行计算；无交/相切状态必须正确显示。",
    },
    {
        "id": "math-cube-cut-3d", "subject": "数学",
        "patterns": r"正方体截面|平面截.{0,5}(正方体|立方体)|截正方体|截立方体",
        "visual_type": "geometry", "api": "MATH.cubeCut", "solver_api": "MATH.solveCubeCut",
        "layout": "可旋转真 3D 立方体 + 截平面与截面高亮 + 顶点/边标注 + 边数面积结果。",
        "controls": "倾角、方位和偏移映射到 theta/phi/t；提供恢复默认视角按钮时必须调用 MATH.resetView(cv)。",
        "solver_contract": "页面每次 render 用同一组参数先调用 MATH.solveCubeCut({a, n, offset})，将返回对象存入 window.__MATH_CUBE_RESULT__，然后调用 MATH.cubeCut(cv, cfg, result) 绘图。n·x=offset 定义截平面；结果含截面顶点、边数、形状、面积和平面残差。所有标签、边数、面积、公式与 __GEO__ 必须读取该返回对象，禁止页面另写截面求交或用文案猜边数。边数只允许正方体平面截面能形成的 3–6 边；无有效截面时明确显示无截面。"
    },
    {
        "id": "math-quadratic", "subject": "数学",
        "patterns": r"二次函数|抛物线|一元二次方程",
        "visual_type": "graph", "api": "MATH.funcPlot", "solver_api": "MATH.solveQuadratic",
        "layout": "坐标网格、抛物线、顶点、对称轴和坐标轴交点，读数与图像共用同一结果。",
        "controls": "提供 a、b、c 数值控件。a 为零时显示错误；支持开口翻转和零个、一个、两个实根。",
        "solver_contract": "a、b、c 使用 type=number 或 range 的控件，分别标记 data-solver-input=\"a\"、\"b\"、\"c\"。每次 render 从控件读取数值 {a,b,c}，绝对值不得超过 1000000，且 |a| 至少为 0.000001。先保存 window.__MATH_QUADRATIC_REQUEST__，使用 const result=MATH.solveQuadratic(request)，保存 window.__MATH_QUADRATIC_RESULT__，再调用 MATH.funcPlot(cv,cfg,result)。可见读数用 data-solver-field 标记 vertex_x、vertex_y、axis_x、discriminant、roots、y_intercept、opening。每个标记只放值，标签和单位在标记外，数值至少保留七位有效数字或直接显示原值。roots 按升序显示，用逗号分隔，无实根时显示 —；opening 显示结果原文。求解失败时清空结果对象、读数和画布，在 data-solver-error 元素中显示错误。",
    },
    {
        "id": "math-function-exploration", "subject": "数学",
        "patterns": r"一次函数|函数图像|函数曲线|系数与图像",
        "visual_type": "graph", "api": "MATH.funcPlot",
        "layout": "坐标网格 + 函数曲线 + 关键点/对称轴/交点 + 参数变化提示。",
        "controls": "系数滑块应即时改变曲线与对应关键量；公式、图像和数据表来自同一次计算。",
    },
    {
        "id": "math-cuboid-net-folding", "subject": "数学",
        "patterns": r"长方体(?:的)?(?:展开图|展开与折叠|折叠)|(?:展开图|展开与折叠).{0,6}长方体",
        "visual_type": "geometry", "api": None, "solver_api": "MATH.solveCuboidNet",
        "layout": "长方体矩形面展开图 + 折叠后的空间视图；显示长宽高、面尺寸匹配和可折叠判定。",
        "controls": "改变长宽高或矩形面布局后重新求解；有效性提示和六面空间坐标必须由同一求解结果驱动。",
        "solver_contract": "输入 {dimensions:[长,宽,高],faces:[{x,y,width,height},...]}，六个矩形的平面位置和面宽高均须为有限正数。每次状态更新调用 MATH.solveCuboidNet(request)，暴露 window.__MATH_CUBOID_NET_REQUEST__ 与 window.__MATH_CUBOID_NET_RESULT__。求解器检查平面矩形不重叠、公共边完整等长、六面连通且恰有五条铰链，再传播 90° 折叠坐标，校验每个面的边长与其空间轴尺寸相符、六个法向互异、公共棱闭合。绘图、面尺寸提示和判定必须共用结果；不适用于曲面立体展开。",
    },
    {
        "id": "math-cube-net-folding", "subject": "数学",
        "patterns": r"(?:正方体|立方体)(?:的)?(?:展开图|展开与折叠|折叠)|(?:展开图|展开与折叠).{0,6}(?:正方体|立方体)",
        "visual_type": "geometry", "api": None, "solver_api": "MATH.solveCubeNet",
        "layout": "正方体六面展开网格 + 折叠后的六面空间视图；提供有效/无效判定、面法向和公共棱闭合信息。",
        "controls": "拖动或选择六个网格面后重新求解；有效性、六面空间位置与图形必须来自同一 MATH.solveCubeNet 结果。",
        "solver_contract": "输入 {cells:[[x,y],...]}，cells 必须恰有六个不重叠的整数网格正方形。每次状态更新调用 MATH.solveCubeNet({cells,edge_length}) 并暴露 window.__MATH_CUBE_NET_REQUEST__ 与 window.__MATH_CUBE_NET_RESULT__。求解器以邻接图连通性、五条公共棱树结构、90°折叠传播后的六个不同轴向法向及公共棱端点闭合残差判定；绘图、有效性提示和折叠空间坐标均必须使用同一 result.faces。仅支持正方体六方格展开图；不适用于长方体或曲面立体。",
    },
    {
        "id": "math-spatial-geometry", "subject": "数学",
        "patterns": r"空间想象|展开与折叠|外接球|内接球|空间几何|立体几何|长方体",
        "visual_type": "geometry", "api": None,
        "layout": "立体对象主视图 + 可交互视角/步骤 + 关键几何量；图形标记与结果区使用一致的数据。",
        "controls": "旋转、展开或尺寸参数必须影响几何图形；如有视角控制，提供可工作的视角复位。",
    },
    {
        "id": "biology-photosynthesis-leaf", "subject": "生物",
        "patterns": r"光合作用|光照.{0,12}(植物|幼苗|生长|株高|叶片|茎)|植物.{0,12}(有光|无光|黑暗|光照).{0,12}(生长|幼苗|株高|叶片|茎)|绿叶在光下制造有机物|叶片淀粉|绿叶制造淀粉",
        "visual_type": "diagram", "api": "BIO.photosynthesis",
        "no_step_flow": True,
        "layout": "只绘制实验对象主图：有自然叶形和叶脉的叶片、光照/遮光或碘液显色结果。画布不得放步骤清单、六步流程、按钮或阶段导航。",
        "controls": "实验阶段切换放在③区，通过 phase='light'|'covered'|'iodine' 更新主图；不得把操作流程画进②演示区。",
    },
    {
        "id": "biology-microscope", "subject": "生物",
        "patterns": r"显微镜|洋葱表皮|细胞观察|显微视野",
        "visual_type": "apparatus", "api": "BIO.microscope",
        "layout": "圆形视野 + 可辨认细胞/组织 + 倍率与标尺信息 + 观察记录。",
        "controls": "倍率、染色或样本参数应改变视野和可见结构；数量/尺寸读数须与图示同源。",
    },
    {
        "id": "biology-process", "subject": "生物",
        "patterns": r"光合作用|遗传|豌豆|性状分离|细胞分裂|生理过程|食物链",
        "visual_type": "diagram", "api": None,
        "layout": "②演示区只显示实验对象/结构/结果图；阶段说明和逐步操作放在③区或⑥区，不能把流程列表塞进图中。",
        "controls": "时间、条件或遗传组合驱动主图/计数；需要逐步操作时放到③区控件，提供复位，不在②区绘制步骤导航。",
    },
    {
        "id": "geography-earth", "subject": "地理",
        "patterns": r"地球自转|地球公转|昼夜交替|四季成因|太阳高度|地球光照",
        "visual_type": "diagram", "api": "GEO.earth",
        "layout": "地球球体 + 经纬网 + 太阳光照方向 + 昼夜线/季节标记。",
        "controls": "日期、倾角或自转时刻同步更新光照、位置与读数。",
    },
    {
        "id": "geography-cross-section", "subject": "地理",
        "patterns": r"地层|地质剖面|地球圈层|地形剖面|等高线",
        "visual_type": "diagram", "api": "GEO.profile",
        "layout": "地表轮廓 + 分层剖面 + 图例/高度或深度标尺。",
        "controls": "图层或剖面参数应更新对应地形/岩层，并在结果区解释空间关系。",
    },
    {
        "id": "informatics-algorithm", "subject": "信息科技",
        "patterns": r"算法|排序|二分查找|数据结构|程序流程|数据流|位串",
        "visual_type": "process", "api": "CS.flow",
        "layout": "步骤节点/数据结构 + 当前状态高亮 + 输入输出和执行次数。",
        "controls": "播放/单步/重置改变算法状态；执行序列须与参考实现一致。",
    },
]


SCENE_CONFIG_DIR = Path(__file__).resolve().parent / "scenes"

# 旋转视角是一个受限的交互能力，不是所有 geometry 页面都默认开启。
# 当前只开放给数学立体几何场景；后续新增学科或其他视觉类型时，必须
# 明确加入白名单并补齐对应的拖动与复位实现，避免生成器误加旋转控件。
ROTATABLE_VIEW_SCENE_IDS = {
    "math-square-pyramid-section-3d",
    "math-triangular-prism-section-3d",
    "math-cuboid-section-3d",
    "math-solid-volume",
    "math-spatial-metrics",
    "math-sphere-section",
    "math-cone-net-unfolding",
    "math-cone-section",
    "math-cylinder-net-unfolding",
    "math-cylinder-section",
    "math-cube-cut-3d",
    "math-cuboid-net-folding",
    "math-cube-net-folding",
    "math-spatial-geometry",
    "math-sphereContact",
    "math-surfacePath",
    "math-cavalieri",
    "math-orthographic",
}


def interaction_capabilities(scene_id):
    """Return the explicit interaction contract for a registered scene.

    The return shape is deliberately small and serialisable so the generator,
    prompts and reviewer can share it without reimplementing topic heuristics.
    """
    rotatable = scene_id in ROTATABLE_VIEW_SCENE_IDS
    return {
        "rotatable_view": rotatable,
        "view_reset": rotatable,
        "supported_subjects": ["数学"] if rotatable else [],
        "view_state": ["yaw", "pitch"] if rotatable else [],
        "reset_api": "MATH.resetView(canvas)" if rotatable else None,
    }


def _load_scene_metadata():
    """Load scene metadata from every subject JSON file.

    The detailed solver contracts remain in the existing skeletons during
    migration. JSON is the source for components, required elements and
    visual metadata used by generation and review.
    """
    metadata = {}
    for path in sorted(SCENE_CONFIG_DIR.glob("*.json")):
        metadata.update(json.loads(path.read_text(encoding="utf-8")))
    return metadata


SCENE_METADATA = _load_scene_metadata()
# Subject supplements are intentionally metadata-first.  A scene can be
# registered with components, layout and required elements before its solver
# exists; it is then a display-only scene until a later solver migration
# promotes it to a compute scene.
_registered_ids = {item["id"] for item in SCENE_SKELETONS}
for _scene_id, _config in SCENE_METADATA.items():
    if _scene_id in _registered_ids or not _config.get("patterns"):
        continue
    SCENE_SKELETONS.append({
        "id": _scene_id,
        "subject": _config.get("subject", "通用"),
        "patterns": _config["patterns"],
        "visual_type": _config.get("visual_type", "diagram"),
        "api": _config.get("api"),
        "solver_api": _config.get("solver_api"),
        "layout": _config.get("layout", "按场景配置组合图示、控件与结果卡。"),
        "controls": _config.get("controls", "控件变化必须同步更新图示和结果。"),
        "mode": _config.get("mode", "展示型"),
    })
for _skeleton in SCENE_SKELETONS:
    _config = SCENE_METADATA.setdefault(_skeleton["id"], {})
    # JSON is the public scene contract. During migration, fill any omitted
    # fields from the legacy skeleton so every caller sees one complete shape.
    for _key in ("patterns", "layout", "controls", "api", "solver_api", "visual_type",
                 "component_engine", "component_api", "component_assembly",
                 "component_assembly_plan"):
        if _key in _skeleton and _key not in _config:
            _config[_key] = _skeleton[_key]
    _config.setdefault("subject", _skeleton.get("subject", "通用"))
    _config.setdefault("mode", "计算型" if _config.get("solver_api") else "展示型")
    _config.setdefault("interaction_capabilities", interaction_capabilities(_skeleton["id"]))
    _assembly = assembly_record(_skeleton["id"])
    if _assembly:
        # 所有场景（包括原 143 参考场景）的显式装配契约都必须直接进入
        # 运行时字段；只保留组件 ID 会导致器材回退到默认散放。
        if _assembly.get("assembly"):
            _config["component_assembly"] = list(_assembly["assembly"])
            _config["component_assembly_plan"] = list(_assembly["assembly"])
            _config["component_assembly_ids"] = list(_assembly.get("components") or ())
            _config["component_coordinate_frame"] = dict(_assembly.get("coordinateFrame") or {})
            _config["component_camera"] = list(_assembly.get("camera") or ())
            _config["component_target"] = list(_assembly.get("target") or ())
        else:
            _config.setdefault("component_assembly_plan", _assembly)
    _config.setdefault("component_assembly", list(component_plan(_skeleton["id"])))
    _skeleton.update({key: value for key, value in _config.items()
                      if key not in {"subject", "mode"}})
    _skeleton["component_assembly"] = list(_config.get("component_assembly") or ())

# 生物页面的主画面必须是实验对象/器材，而不是统计图。曲线和条形图
# 只能作为结果区辅助信息；这里统一把生物场景的主画布声明为 apparatus，
# 让生成器、提示词和审查器使用同一条“虚拟实验室”规则。
for _skeleton in SCENE_SKELETONS:
    if _skeleton.get("subject") == "生物":
        _skeleton["visual_type"] = "apparatus"
        _skeleton["layout"] = "虚拟生物实验室：实验器材/培养容器 + 生物实验对象 + 可观察状态；数据图表只放在④结果区。"
        SCENE_METADATA.setdefault(_skeleton["id"], {})["visual_type"] = "apparatus"
        SCENE_METADATA[_skeleton["id"]]["layout"] = _skeleton["layout"]


def scene_config(scene_id):
    """Return the external JSON configuration for a registered scene."""
    return dict(SCENE_METADATA.get(scene_id, {}))


SUBJECT_DEFAULTS = {
    "化学": ("chemistry-lab", "apparatus", "化学实验通用版面：先明确反应器材、物态和观察现象；若命中已注册主题，必须优先使用其专用骨架。"),
    "物理": ("physics-investigation", "apparatus", "物理探究版面：器材/实验对象 + 可操作变量 + 同步测量读数；若命中已注册主题，必须优先使用其专用骨架。"),
    "数学": ("math-exploration", "graph", "数学探究版面：根据对象选函数图、统计图或几何图，展示关键量与可复算依据；若命中已注册主题，必须优先使用其专用骨架。"),
    "生物": ("biology-laboratory", "apparatus", "虚拟生物实验室版面：②区呈现实验器材、培养容器和生物对象；步骤与阶段操作放③区，数据图表只放④区。"),
    "地理": ("geography-spatial", "diagram", "地理空间过程版面：地图/球体/剖面与图例配套，突出空间位置或时间演变。"),
    "信息科技": ("informatics-stepper", "process", "信息科技步骤版面：状态序列/节点图 + 逐步执行控件 + 输出。"),
    "信息": ("informatics-stepper", "process", "信息科技步骤版面：状态序列/节点图 + 逐步执行控件 + 输出。"),
}

# On overlap, choose the most specific chemistry interaction before broad
# scene patterns. For example, acid/base titration also mentions solution
# concentration and volume, while gas collection may mention equation balance.
SCENE_PRIORITY = {
    # 专用组件场景必须先于物理光学/电路泛化骨架，避免同一需求落到旧模板。
    "physics-optics-3d": 110,
    "physics-thin-lens": 20,
    "physics-circuit-lab": 95,
    "physics-springElasticity": 105,
    "physics-buoyancy": 105,
    # 具体的数学立体/截面场景必须优先于 ``math-spatial-geometry``
    # 这种泛化兜底场景。需求文本通常同时包含“空间几何”和“正方体截面”，
    # 若只按首次命中，会错误落到无求解器的展示页。
    "math-square-pyramid-section-3d": 70,
    "math-triangular-prism-section-3d": 70,
    "math-cuboid-section-3d": 70,
    "math-sphere-section": 70,
    "math-cone-section": 70,
    "math-cylinder-section": 70,
    "math-cube-cut-3d": 70,
    "math-solid-volume": 65,
    "math-spatial-metrics": 65,
    "biology-enzyme": 80,
    "biology-respiration": 80,
    "biology-ecosystem-foodweb": 80,
    "geography-scale-distance": 80,
    "geography-climate-reading": 80,
    "geography-population-resources": 80,
    "informatics-binary-representation": 80,
    "informatics-data-visualization": 80,
    "informatics-sensor-control": 80,
    "chemistry-solubility-ksp": 100,
    "chemistry-redox-electron-balance": 95,
    "chemistry-precipitation-quantitative": 90,
    "chemistry-acid-base-titration": 90,
    "chemistry-electrolysis": 100,
    "chemistry-gas-collection": 90,
    "chemistry-solution-mixing-stoichiometry": 80,
    "chemistry-stoichiometry-limiting-reagent": 75,
    "chemistry-equation-balance": 70,
    "chemistry-separation-stages": 60,
    "chemistry-molecular-model": 60,
    "chemistry-reaction-compare": 50,
}

SUBJECT_ALIASES = {
    "物理学": "物理", "化学": "化学", "数学": "数学", "生物学": "生物",
    "地理学": "地理", "信息技术": "信息科技", "信息": "信息科技",
    "计算机": "信息科技", "编程": "信息科技", "算法": "信息科技",
}


def _runtime_assembly(scene_id, fallback=None):
    """Return the detailed uniform assembly contract for a scene."""
    record = assembly_record(scene_id)
    if isinstance(record, dict) and record.get("assembly"):
        return record
    return fallback if isinstance(fallback, dict) else {}


def select_page_skeleton(req):
    """Return the highest-priority topic skeleton, else the subject default."""
    req = req or {}
    subject = str(req.get("学科", "")).strip()
    subject = SUBJECT_ALIASES.get(subject, subject)
    explicit_scene = str(req.get("场景ID") or req.get("scene_id") or "").strip()
    if explicit_scene:
        for item in SCENE_SKELETONS:
            if item.get("id") == explicit_scene:
                reference = gallery_experiment(explicit_scene)
                if reference:
                    result = dict(item)
                    result["gallery_scene_id"] = explicit_scene
                    result["gallery_scene_title"] = reference.get("title", "")
                    result["gallery_component_ids"] = list(reference.get("components") or ())
                    result["gallery_assembly"] = list(reference.get("assembly") or ())
                    result["gallery_coordinate_frame"] = dict(reference.get("coordinateFrame") or {})
                    result["component_reference"] = ("课程实验器材装配预注册库"
                                                     if reference.get("curriculumBasis")
                                                     else "内置完整实验场景库 / 完整实验（143）")
                    # The legacy skeleton may already contain an empty tuple/list.
                    # ``setdefault`` would preserve that empty value and silently
                    # drop the gallery assembly from the actual render contract.
                    contract = _runtime_assembly(explicit_scene, reference)
                    result["component_assembly"] = list(contract.get("assembly") or reference.get("components") or ())
                    if contract.get("coordinateFrame"):
                        result["component_coordinate_frame"] = dict(contract["coordinateFrame"])
                    if contract.get("camera"):
                        result["component_camera"] = list(contract["camera"])
                    if contract.get("target"):
                        result["component_target"] = list(contract["target"])
                    return result
                return dict(item)
    topic = str(req.get("实验主题", ""))
    # 实验名称是教师需求中最稳定的主题锚点。模型可能把“平面截正方体”
    # 展开成一段不再重复“正方体”的实验主题，因此必须和主题、目标一起参与
    # 场景匹配，否则会被“空间几何”泛化场景抢走。
    haystack = " ".join(str(req.get(k, "")) for k in
                        ("实验名称", "实验主题", "原始需求", "技术要点", "学习目标", "交互要求"))
    if isinstance(req.get("交互要求"), list):
        haystack += " " + " ".join(map(str, req["交互要求"]))

    # 这是组件装配实验的规范路由：先命中课程契约，再禁止旧 gallery 场景
    # high-phys-hooke 把 insulated-wire / overlay-plot 等历史器材带入新页面。
    if subject == "物理" and re.search(r"弹力.{0,12}形变量|形变量.{0,12}弹力|胡克定律|弹簧弹力", haystack, re.I):
        spring_id = "physics-springElasticity"
        spring_item = next((item for item in SCENE_SKELETONS if item.get("id") == spring_id), None)
        spring_contract = assembly_record(spring_id) or {}
        if spring_item and spring_contract:
            result = dict(spring_item)
            result["gallery_scene_id"] = spring_id
            result["gallery_scene_title"] = spring_contract.get("title", "")
            result["gallery_component_ids"] = list(spring_contract.get("components") or ())
            result["gallery_assembly"] = list(spring_contract.get("assembly") or ())
            result["gallery_coordinate_frame"] = dict(spring_contract.get("coordinateFrame") or {})
            result["component_reference"] = "课程实验器材装配预注册库"
            result["component_assembly"] = list(spring_contract.get("assembly") or ())
            result["component_assembly_plan"] = list(spring_contract.get("assembly") or ())
            result["component_coordinate_frame"] = dict(spring_contract.get("coordinateFrame") or {})
            result["component_camera"] = list(spring_contract.get("camera") or ())
            result["component_target"] = list(spring_contract.get("target") or ())
            return result

    # 浮力实验使用课程专用的“测力计 + 物块 + 溢水杯 + 量筒”组合，
    # 禁止被 143 参考场景中的旧标注牌、箭头和轨迹组件覆盖。
    if subject == "物理" and re.search(r"浮力|阿基米德原理|排开液体|浸入液体", haystack, re.I):
        buoyancy_id = "physics-buoyancy"
        buoyancy_item = next((item for item in SCENE_SKELETONS if item.get("id") == buoyancy_id), None)
        buoyancy_contract = assembly_record(buoyancy_id) or {}
        if buoyancy_item and buoyancy_contract:
            result = dict(buoyancy_item)
            result["gallery_scene_id"] = buoyancy_id
            result["gallery_scene_title"] = buoyancy_contract.get("title", "")
            result["gallery_component_ids"] = list(buoyancy_contract.get("components") or ())
            result["gallery_assembly"] = list(buoyancy_contract.get("assembly") or ())
            result["gallery_coordinate_frame"] = dict(buoyancy_contract.get("coordinateFrame") or {})
            result["component_reference"] = "课程实验器材装配预注册库"
            result["component_assembly"] = list(buoyancy_contract.get("assembly") or ())
            result["component_assembly_plan"] = list(buoyancy_contract.get("assembly") or ())
            result["component_coordinate_frame"] = dict(buoyancy_contract.get("coordinateFrame") or {})
            result["component_camera"] = list(buoyancy_contract.get("camera") or ())
            result["component_target"] = list(buoyancy_contract.get("target") or ())
            return result

    # 伽利略理想斜面使用专用课程装配契约，不能再回落到旧 gallery
    # 记录，否则会把标注牌、按钮、圆柱杆和轨迹辅助件误装进实验画面。
    if subject == "物理" and re.search(r"伽利略.{0,8}斜面|斜面.{0,8}伽利略", haystack, re.I):
        incline_id = "physics-inclinedPlane"
        incline_item = next((item for item in SCENE_SKELETONS if item.get("id") == incline_id), None)
        incline_contract = assembly_record(incline_id) or {}
        if incline_item and incline_contract:
            result = dict(incline_item)
            result["gallery_scene_id"] = incline_id
            result["gallery_scene_title"] = incline_contract.get("title", "")
            result["gallery_component_ids"] = list(incline_contract.get("components") or ())
            result["gallery_assembly"] = list(incline_contract.get("assembly") or ())
            result["gallery_coordinate_frame"] = dict(incline_contract.get("coordinateFrame") or {})
            result["component_reference"] = "课程实验器材装配预注册库"
            result["component_assembly"] = list(incline_contract.get("assembly") or ())
            result["component_assembly_plan"] = list(incline_contract.get("assembly") or ())
            result["component_coordinate_frame"] = dict(incline_contract.get("coordinateFrame") or {})
            result["component_camera"] = list(incline_contract.get("camera") or ())
            result["component_target"] = list(incline_contract.get("target") or ())
            return result

    if subject == "物理" and re.search(r"力的作用是相互的|牛顿第三定律|作用力.{0,5}反作用力", haystack):
        scene_id = "physics-action-reaction"
        contract = assembly_record(scene_id) or {}
        if contract:
            return {
                "id": scene_id, "subject": subject, "visual_type": "apparatus",
                "gallery_scene_id": scene_id, "gallery_scene_title": contract["title"],
                "gallery_component_ids": contract["components"], "gallery_assembly": contract["assembly"],
                "component_assembly": contract["assembly"],
                "component_coordinate_frame": contract["coordinateFrame"],
                "component_reference": "课程实验器材装配预注册库",
            }

    knowledge_match = knowledge_scene_match(haystack, subject)

    # The named Galileo experiment is a hard route. Generic words such as
    # “运动规律” must not win against the dedicated incline-plane scene.
    if subject == "物理" and re.search(r"伽利略.{0,8}斜面|斜面.{0,8}伽利略", haystack, re.I):
        reference = gallery_experiment("galileo-incline") or {}
        gallery_match = {"scene_id": "galileo-incline", **reference}
    else:
        gallery_match = match_gallery_experiment(haystack, subject)

    def decorate(item):
        """Attach the matched complete-experiment reference to the skeleton."""
        result = dict(item)
        if gallery_match:
            result["gallery_scene_id"] = gallery_match["scene_id"]
            result["gallery_scene_title"] = gallery_match.get("title", "")
            result["gallery_component_ids"] = list(gallery_match.get("components") or ())
            result["gallery_assembly"] = list(gallery_match.get("assembly") or ())
            result["gallery_coordinate_frame"] = dict(gallery_match.get("coordinateFrame") or {})
            result["component_reference"] = ("课程实验器材装配预注册库"
                                             if gallery_match.get("curriculumBasis")
                                             else "内置完整实验场景库 / 完整实验（143）")
            # Always replace the legacy empty assembly. Both former 143
            # references and newer curriculum scenes use the same explicit
            # spatial contract in the renderer.
            contract = _runtime_assembly(gallery_match["scene_id"], gallery_match)
            if contract.get("assembly"):
                result["component_assembly"] = list(contract["assembly"])
                result["component_assembly_plan"] = list(contract["assembly"])
                result["component_coordinate_frame"] = dict(contract.get("coordinateFrame") or {})
                result["component_camera"] = list(contract.get("camera") or ())
                result["component_target"] = list(contract.get("target") or ())
            else:
                result["component_assembly"] = list(gallery_match.get("components") or ())
        if knowledge_match:
            topic_title, expanded_id, expanded = knowledge_match
            result["knowledge_scene_id"] = expanded_id
            result["knowledge_scene_title"] = topic_title
            # 已经匹配到专用 gallery/课程场景时，知识主题扩展只能补充
            # 原理和事实，不能覆盖专用场景的器材、装配和坐标框架。
            if not gallery_match:
                # The renderer consumes this field directly.  Do not leave the
                # detailed plan in a side-channel while passing only IDs.
                result["component_assembly"] = list(expanded.get("assembly") or ())
                result["component_assembly_plan"] = list(expanded.get("assembly") or ())
                result["component_coordinate_frame"] = dict(expanded.get("coordinateFrame") or {})
                result["component_camera"] = list(expanded.get("camera") or ())
                result["component_target"] = list(expanded.get("target") or ())
                result["component_reference"] = "统一扩展完整实验场景库 / 知识库主题扩展"
            # Knowledge topics that map to an existing complete scene should use
            # its preset camera and runtime; newly expanded topics use mountByNeed.
            if expanded.get("source") == "gallery143" and not gallery_match:
                result["gallery_scene_id"] = expanded.get("referenceSceneId")
                result["gallery_scene_title"] = expanded.get("title", topic_title)
                result["gallery_component_ids"] = list(expanded.get("components") or ())
                result["gallery_assembly"] = list(expanded.get("assembly") or ())
                result["gallery_coordinate_frame"] = dict(expanded.get("coordinateFrame") or {})
                result["component_reference"] = "统一扩展完整实验场景库 / 已有143场景"
            else:
                result["expanded_scene_id"] = expanded_id
        return result

    # Galileo's incline experiment must use the dedicated incline-plane
    # solver/layout.  Do not let the generic “motion” pattern win merely
    # because the learning goals mention acceleration and motion.
    if subject == "物理" and re.search(r"伽利略.{0,8}斜面|斜面.{0,8}伽利略", haystack, re.I):
        for item in SCENE_SKELETONS:
            if item.get("id") == "physics-inclinedPlane":
                return decorate(item)

    # “欧姆定律/探究电流与电压、电阻的关系” used to fall through to the
    # legacy CIRCUIT_PAGE renderer.  Route it explicitly to the closest
    # complete experiment in the embedded 143-scene catalog so the page uses
    # the catalog's Three.js apparatus and scene assembly instead.
    if subject == "物理" and re.search(
            r"欧姆定律|探究电流.{0,8}电压.{0,8}电阻|电流.{0,8}电压.{0,8}电阻|I\s*[=＝]\s*U\s*/\s*R",
            haystack, re.I):
        reference = gallery_experiment("lamp-power") or {}
        gallery_match = {"scene_id": "lamp-power", **reference}
        # Use a dedicated display skeleton instead of returning the legacy
        # physics-circuit-lab skeleton.  The latter carries CIRCUIT_PAGE and
        # CIRCUIT.solve metadata, which makes it look as if the old circuit
        # renderer is still authoritative even though the actual page should
        # be rendered by the complete Three.js gallery scene.
        return decorate({
            "id": "physics-ohms-law",
            "subject": "物理",
            "visual_type": "apparatus",
            "mode": "展示型",
            "patterns": r"欧姆定律|探究电流与电压电阻关系",
            "layout": "电源、开关、滑动变阻器、电流表、电压表和导线组成可观察的完整三维电路实验场景。",
            "controls": "参数变化必须传递给完整 Three.js 实验场景，并同步更新电表读数和结果。",
            "required": ("电源", "电流表", "电压表", "电阻", "电路连接"),
        })

    # 凸透镜成像默认走二维光具座模板（PHYS.optics），保证输出与
    # 物距/焦距求解器一致，并提供输入框+滑块。只有需求明确写出 3D、
    # 三维、立体或旋转视角时才使用 3D 组件。
    if subject == "物理" and re.search(r"凸透镜|透镜成像|物距.*焦距|焦距.*像距", haystack, re.I):
        view = str(req.get("光学视图") or "") + " " + haystack
        target = "physics-optics-3d" if re.search(r"3d|三维|立体|旋转视角", view, re.I) else "physics-thin-lens"
        for item in SCENE_SKELETONS:
            if item.get("id") == target:
                    return decorate(item)

    # 高置信度的金属置换请求必须优先进入反应对照场景。否则“硫酸铜
    # 溶液”中的“溶液”可能把请求误路由到通用溶液混合模板，导致页面
    # 出现 HCl/NaOH 控件而不是铁钉、硫酸铜和反应现象。
    # 只对明确的置换/金属活动性/铁-硫酸铜组合启用，普通浓度和体积
    # 混合请求仍走 chemistry-solution-mixing-stoichiometry。
    if subject == "化学":
        # Ksp/沉淀平衡是数值求解场景，不能被“离子/原子”这类宽泛词命中
        # 的完整分子场景覆盖。否则页面会出现原子结构模型，而不是烧杯、
        # 溶液离子、晶体和 Q/Ksp 状态。先锁定专用 Ksp 求解模板。
        if re.search(r"Ksp|K_sp|溶度积|溶解平衡|共同离子效应|沉淀溶解平衡|溶解度积", haystack, re.I):
            gallery_match = None
            for item in SCENE_SKELETONS:
                if item.get("id") == "chemistry-solubility-ksp":
                    return decorate(item)
        # “水的组成/电解水”是独立的电解实验，不应落入仅支持三种
        # 制气反应的气体制取求解器；它使用完整实验库的 chem-electrolysis
        # 器材组合，并由展示型页面自己的电压/时间状态驱动。
        if re.search(r"电解水|水的组成|水由氢.{0,8}氧.{0,8}元素组成|氢氧元素|正氧负氢|氢二氧一|霍夫曼电解器", haystack, re.I):
            for item in SCENE_SKELETONS:
                if item.get("id") == "chemistry-electrolysis":
                    # 水的电解必须使用专用课程契约，不能被同名的 143
                    # 参考场景覆盖成通用玻璃容器/试剂器材清单。
                    contract = assembly_record("chemistry-electrolysis") or {}
                    result = dict(item)
                    result["gallery_scene_id"] = "chemistry-electrolysis"
                    result["gallery_scene_title"] = contract.get("title", "水的组成：电解水实验")
                    result["gallery_component_ids"] = list(contract.get("components") or ())
                    result["gallery_assembly"] = list(contract.get("assembly") or ())
                    result["gallery_coordinate_frame"] = dict(contract.get("coordinateFrame") or {})
                    result["component_reference"] = "课程实验专用器材契约（独立于143参考场景）"
                    result["component_assembly"] = list(contract.get("assembly") or ())
                    result["component_assembly_plan"] = list(contract.get("assembly") or ())
                    result["component_coordinate_frame"] = dict(contract.get("coordinateFrame") or {})
                    result["component_camera"] = list(contract.get("camera") or ())
                    result["component_target"] = list(contract.get("target") or ())
                    result["controller_id"] = contract.get("controllerId")
                    return result
        reaction_terms = (
            r"置换反应", r"金属活动性", r"铁与硫酸铜",
            r"铁钉.*硫酸铜", r"硫酸铜.*铁钉", r"铁.*硫酸铜",
        )
        if any(re.search(term, haystack, re.I) for term in reaction_terms):
            for item in SCENE_SKELETONS:
                if item.get("id") == "chemistry-reaction-compare":
                    return decorate(item)

    matches = []
    for index, item in enumerate(SCENE_SKELETONS):
        if item["subject"] == subject and re.search(item["patterns"], haystack, re.I):
            priority = SCENE_PRIORITY.get(item["id"], 0)
            topic_match = subject == "数学" and bool(re.search(item["patterns"], topic, re.I))
            if subject == "物理":
                label = (item.get("lesson_model") or {}).get("title", "")
                if label and label in topic:
                    topic_match = len(label)
                else:
                    topic_match = max((len(match[0]) for match in re.finditer(item["patterns"], topic, re.I)), default=0)
            matches.append((priority, topic_match, -index, item))
    if matches:
        return decorate(max(matches, key=lambda match: match[:3])[3])
    if subject == "数学" and re.search(r"概率|统计|平均数|方差|抽样", haystack):
        return decorate({"id": "math-statistics", "subject": subject,
                "visual_type": "graph", "api": None,
                "layout": "数据样本/分布图 + 可调整样本或参数 + 统计量结果与计算依据。",
                "controls": "样本变更必须同步更新图表、均值/方差等统计量和记录表。"})
    key, visual_type, layout = SUBJECT_DEFAULTS.get(
        subject, ("general-investigation", "diagram", "按教学对象选择清晰的图示、操作与结果布局。"))
    return decorate({"id": key, "subject": subject, "visual_type": visual_type,
            "api": None, "layout": layout,
            "controls": "每个控件都应改变教学对象或结果；显示公式、读数与图形须共用同一状态。"})


def required_scene_call(req):
    """Compatibility helper used by hard validation."""
    skeleton = select_page_skeleton(req)
    api = skeleton.get("api")
    if not api:
        return None
    return re.escape(api).replace(r"\.", r"\s*\.\s*") + r"\s*\(", api


def required_solver_call(req):
    """Return required numerical solver API and call pattern for a topic."""
    solver = select_page_skeleton(req).get("solver_api")
    if not solver:
        return None
    return re.escape(solver).replace(r"\.", r"\s*\.\s*") + r"\s*\(", solver
