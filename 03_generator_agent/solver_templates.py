# -*- coding: utf-8 -*-
"""Configuration-driven deterministic pages for registered solver scenes."""

import copy
import html
import json
import re

from page_components import (render_action_buttons, render_learning_goals,
                             render_model_controls, render_model_result_cards,
                             render_number_control, render_record_table,
                             render_comparison_panel, render_result_card, render_slider_number_control,
                             render_subject_tags, render_select_control,
                             render_range_number_control)


# This is a deliberate allowlist: ion identities and charges come from reviewed
# entries, never from model guesses. Ksp may be supplied by the request; only
# CaF2 retains the project's established example value as a default.
KSP_SOLIDS = [
    {
        "formula": "CaF2", "display": "CaF₂", "names": ["氟化钙", "CaF2"],
        "default_ksp": 4e-11,
        "ions": [
            {"formula": "Ca", "display": "Ca²⁺", "charge": 2, "coefficient": 1,
             "aliases": [r"Ca\s*2\s*\+", r"钙离子"]},
            {"formula": "F", "display": "F⁻", "charge": -1, "coefficient": 2,
             "aliases": [r"F\s*-", r"氟离子"]},
        ],
    },
    {
        "formula": "AgCl", "display": "AgCl", "names": ["氯化银", "AgCl"],
        "ions": [
            {"formula": "Ag", "display": "Ag⁺", "charge": 1, "coefficient": 1,
             "aliases": [r"Ag\s*\+", r"银离子"]},
            {"formula": "Cl", "display": "Cl⁻", "charge": -1, "coefficient": 1,
             "aliases": [r"Cl\s*-", r"氯离子"]},
        ],
    },
    {
        "formula": "PbI2", "display": "PbI₂", "names": ["碘化铅", "PbI2"],
        "ions": [
            {"formula": "Pb", "display": "Pb²⁺", "charge": 2, "coefficient": 1,
             "aliases": [r"Pb\s*2\s*\+", r"铅离子"]},
            {"formula": "I", "display": "I⁻", "charge": -1, "coefficient": 2,
             "aliases": [r"I\s*-", r"碘离子"]},
        ],
    },
    {
        "formula": "BaSO4", "display": "BaSO₄", "names": ["硫酸钡", "BaSO4"],
        "ions": [
            {"formula": "Ba", "display": "Ba²⁺", "charge": 2, "coefficient": 1,
             "aliases": [r"Ba\s*2\s*\+", r"钡离子"]},
            {"formula": "SO4", "display": "SO₄²⁻", "charge": -2, "coefficient": 1,
             "aliases": [r"SO\s*4\s*2\s*-", r"硫酸根"]},
        ],
    },
    {
        "formula": "CaCO3", "display": "CaCO₃", "names": ["碳酸钙", "CaCO3"],
        "ions": [
            {"formula": "Ca", "display": "Ca²⁺", "charge": 2, "coefficient": 1,
             "aliases": [r"Ca\s*2\s*\+", r"钙离子"]},
            {"formula": "CO3", "display": "CO₃²⁻", "charge": -2, "coefficient": 1,
             "aliases": [r"CO\s*3\s*2\s*-", r"碳酸根"]},
        ],
    },
    {
        "formula": "Mg(OH)2", "display": "Mg(OH)₂", "names": ["氢氧化镁", "Mg(OH)2"],
        "ions": [
            {"formula": "Mg", "display": "Mg²⁺", "charge": 2, "coefficient": 1,
             "aliases": [r"Mg\s*2\s*\+", r"镁离子"]},
            {"formula": "OH", "display": "OH⁻", "charge": -1, "coefficient": 2,
             "aliases": [r"OH\s*-", r"氢氧根"]},
        ],
    },
]

_SUBSCRIPTS = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789")
_SUPERSCRIPTS = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "0123456789-+")
_SUPERSCRIPT_DIGITS = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")


class KspConfigurationError(ValueError):
    """The request is outside the reviewed Ksp page configuration catalog."""


TITRATION_ACIDS = [
    {"formula": "HCl", "name": "盐酸", "aliases": ["盐酸", "HCl"]},
    {"formula": "HBr", "name": "氢溴酸", "aliases": ["氢溴酸", "HBr"]},
    {"formula": "HI", "name": "氢碘酸", "aliases": ["氢碘酸", "HI"]},
    {"formula": "HNO3", "name": "硝酸", "aliases": ["硝酸", "HNO3"]},
    {"formula": "HClO4", "name": "高氯酸", "aliases": ["高氯酸", "HClO4"]},
]
TITRATION_BASES = [
    {"formula": "LiOH", "name": "氢氧化锂", "aliases": ["氢氧化锂", "LiOH"]},
    {"formula": "NaOH", "name": "氢氧化钠", "aliases": ["氢氧化钠", "烧碱", "NaOH"]},
    {"formula": "KOH", "name": "氢氧化钾", "aliases": ["氢氧化钾", "KOH"]},
]

PRECIPITATION_REACTIONS = [
    {
        "id": "silver-chloride", "reactants": ["AgNO3", "NaCl"],
        "names": ["硝酸银", "氯化钠", "AgNO3", "NaCl"],
        "display": ["AgNO₃", "NaCl"], "precipitate": "AgCl",
        "precipitate_display": "AgCl", "colors": ["#eef2f4", "#9daab3"],
    },
    {
        "id": "barium-sulfate", "reactants": ["BaCl2", "Na2SO4"],
        "names": ["氯化钡", "硫酸钠", "BaCl2", "Na2SO4"],
        "display": ["BaCl₂", "Na₂SO₄"], "precipitate": "BaSO4",
        "precipitate_display": "BaSO₄", "colors": ["#f4f4ed", "#b7c1c8"],
    },
    {
        "id": "calcium-carbonate", "reactants": ["CaCl2", "Na2CO3"],
        "names": ["氯化钙", "碳酸钠", "CaCl2", "Na2CO3"],
        "display": ["CaCl₂", "Na₂CO₃"], "precipitate": "CaCO3",
        "precipitate_display": "CaCO₃", "colors": ["#f1eee6", "#aa9a78"],
    },
    {
        "id": "copper-hydroxide", "reactants": ["CuSO4", "NaOH"],
        "names": ["硫酸铜", "氢氧化钠", "CuSO4", "NaOH"],
        "display": ["CuSO₄", "NaOH"], "precipitate": "Cu(OH)2",
        "precipitate_display": "Cu(OH)₂", "colors": ["#9bd8ed", "#348eb6"],
    },
    {
        "id": "iron-iii-hydroxide", "reactants": ["FeCl3", "NaOH"],
        "names": ["氯化铁", "氢氧化钠", "FeCl3", "NaOH"],
        "display": ["FeCl₃", "NaOH"], "precipitate": "Fe(OH)3",
        "precipitate_display": "Fe(OH)₃", "colors": ["#d8a06c", "#97572f"],
    },
    {
        "id": "magnesium-hydroxide", "reactants": ["MgSO4", "NaOH"],
        "names": ["硫酸镁", "氢氧化钠", "MgSO4", "NaOH"],
        "display": ["MgSO₄", "NaOH"], "precipitate": "Mg(OH)2",
        "precipitate_display": "Mg(OH)₂", "colors": ["#f1f4f5", "#aab8c2"],
    },
]

GAS_REACTIONS = [
    {
        "id": "zinc-hydrogen", "reactants": ["Zn", "HCl"],
        "products": [("ZnCl2", "aq"), ("H2", "g")],
        "names": ["锌", "盐酸", "氢气", "Zn", "HCl", "H2"], "gas": "H2",
        "display": ["Zn", "HCl"],
    },
    {
        "id": "calcium-carbonate-carbon-dioxide", "reactants": ["CaCO3", "HCl"],
        "products": [("CaCl2", "aq"), ("H2O", "l"), ("CO2", "g")],
        "names": ["碳酸钙", "盐酸", "二氧化碳", "CaCO3", "HCl", "CO2"], "gas": "CO2",
        "display": ["CaCO₃", "HCl"],
    },
    {
        "id": "hydrogen-peroxide-oxygen", "reactants": ["H2O2"],
        "products": [("H2O", "l"), ("O2", "g")],
        "names": ["过氧化氢", "氧气", "H2O2", "O2"], "gas": "O2",
        "display": ["H₂O₂"],
    },
]

REDOX_REACTIONS = [
    {
        "id": "permanganate-iron", "names": ["高锰酸钾", "高锰酸根", "亚铁", "Fe²⁺", "MnO4"],
        "medium": "acidic",
        "reactants": [{"formula": "MnO4", "charge": -1, "phase": "aq"},
                      {"formula": "Fe", "charge": 2, "phase": "aq"}],
        "products": [{"formula": "Mn", "charge": 2, "phase": "aq"},
                     {"formula": "Fe", "charge": 3, "phase": "aq"}],
    },
    {
        "id": "dichromate-sulfite", "names": ["重铬酸根", "亚硫酸根", "Cr2O7", "SO3"],
        "medium": "acidic",
        "reactants": [{"formula": "Cr2O7", "charge": -2, "phase": "aq"},
                      {"formula": "SO3", "charge": -2, "phase": "aq"}],
        "products": [{"formula": "Cr", "charge": 3, "phase": "aq"},
                     {"formula": "SO4", "charge": -2, "phase": "aq"}],
    },
    {
        "id": "hypochlorite-iodide", "names": ["次氯酸根", "碘离子", "ClO", "I"],
        "medium": "basic",
        "reactants": [{"formula": "ClO", "charge": -1, "phase": "aq"},
                      {"formula": "I", "charge": -1, "phase": "aq"}],
        "products": [{"formula": "Cl", "charge": -1, "phase": "aq"},
                     {"formula": "IO3", "charge": -1, "phase": "aq"}],
    },
    {
        "id": "peroxide-disproportionation", "names": ["过氧化氢", "H2O2"],
        "medium": "acidic",
        "reactants": [{"formula": "H2O2", "charge": 0, "phase": "aq"}],
        "products": [{"formula": "H2O", "charge": 0, "phase": "l"},
                     {"formula": "O2", "charge": 0, "phase": "g"}],
    },
]


def _request_text(req):
    parts = [str(req.get("实验主题", "")), str(req.get("实验名称", "")),
             str(req.get("原始需求", "")), str(req.get("input", ""))]
    for key in ("学习目标", "交互要求", "技术要点", "风险点"):
        value = req.get(key) or []
        parts.extend([str(x) for x in value] if isinstance(value, list) else [str(value)])
    for item in req.get("核心变量", []) or []:
        if isinstance(item, dict):
            parts.extend(str(value) for value in item.values())
    return " ".join(parts)


def _normalized_text(value):
    return (str(value or "").translate(_SUBSCRIPTS).translate(_SUPERSCRIPTS)
            .replace("×10", "e").replace("·10", "e"))


def _species_match(value, catalog):
    text = _normalized_text(value).strip()
    if not text:
        return None
    for item in sorted(catalog, key=lambda entry: len(entry["formula"]), reverse=True):
        for alias in item["aliases"]:
            if alias.isascii():
                if re.search(r"(?<![A-Za-z0-9])%s(?![A-Za-z0-9])" % re.escape(alias), text, re.I):
                    return item
            elif alias in text:
                return item
    return None


def _titration_species(req, kind):
    if kind == "acid":
        catalog = TITRATION_ACIDS
        direct_keys = ("酸化学式", "酸", "酸液", "acid_formula", "acid")
        unsupported = ("乙酸", "醋酸", "硫酸", "磷酸", "碳酸", "氢氟酸", "H2SO4", "H3PO4", "H2CO3", "HF")
        default_formula = "HCl"
        label = "酸"
    else:
        catalog = TITRATION_BASES
        direct_keys = ("碱化学式", "碱", "碱液", "base_formula", "base")
        unsupported = ("氨水", "氨", "氢氧化钙", "氢氧化钡", "Ca(OH)2", "Ba(OH)2", "NH3")
        default_formula = "NaOH"
        label = "碱"

    for key in direct_keys:
        value = req.get(key)
        if value is None:
            continue
        if isinstance(value, dict):
            value = value.get("formula") or value.get("化学式") or value.get("名称") or ""
        if not str(value).strip():
            continue
        generic_labels = {"酸", "强酸", "强一元酸", "待测酸", "待测酸液", "酸液"} if kind == "acid" else {
            "碱", "强碱", "强一元碱", "滴定液", "滴定剂", "碱液"}
        if str(value).strip() in generic_labels:
            continue
        matched = _species_match(value, catalog)
        if matched:
            return matched
        raise ValueError("当前滴定页面未登记该%s；支持的%s为：%s。" % (
            label, label, "、".join(item["name"] for item in catalog)))

    text = _normalized_text(_request_text(req))
    matched = _species_match(text, catalog)
    if matched:
        return matched
    for item in unsupported:
        if item.isascii():
            if re.search(r"(?<![A-Za-z0-9])%s(?![A-Za-z0-9])" % re.escape(item), text, re.I):
                raise ValueError("当前滴定模型不适用%s；仅支持登记的强一元酸和强一元碱。" % item)
        elif item in text:
            raise ValueError("当前滴定模型不适用%s；仅支持登记的强一元酸和强一元碱。" % item)
    return next(item for item in catalog if item["formula"] == default_formula)


def _parse_request_number(value):
    if isinstance(value, bool) or value is None:
        return None
    if isinstance(value, (int, float)):
        return float(value)
    if isinstance(value, dict):
        for key in ("初始值", "初值", "数值", "值", "value", "default", "范围", "range"):
            if key in value and value[key] is not None:
                number = _parse_request_number(value[key])
                if number is not None:
                    return number
        return None
    text = _normalized_text(value).replace("^", "")
    text = re.sub(r"[xX×·]\s*10\s*([+-]?\d+)", r"e\1", text)
    match = re.search(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?", text)
    if not match:
        return None
    try:
        number = float(match.group(0))
    except (ValueError, OverflowError):
        return None
    return number if number == number and abs(number) != float("inf") else None


def _request_unit(value, default="mL"):
    candidates = []
    if isinstance(value, dict):
        candidates.extend(value.get(key) for key in ("单位", "unit", "范围", "range") if value.get(key) is not None)
    else:
        candidates.append(value)
    for candidate in candidates:
        text = str(candidate).strip().lower()
        if re.search(r"\bml\b|毫升", text):
            return "mL"
        if re.search(r"\bl\b|升", text):
            return "L"
    return default


def _named_quantity(req, direct_keys, name_patterns, default, default_unit="mL"):
    for key in direct_keys:
        if key in req and req[key] is not None:
            number = _parse_request_number(req[key])
            if number is not None:
                return number, _request_unit(req[key], default_unit)
    variables = req.get("核心变量") or []
    if isinstance(variables, list):
        patterns = tuple(pattern.lower() for pattern in name_patterns)
        for variable in variables:
            if not isinstance(variable, dict):
                continue
            name = str(variable.get("名称") or variable.get("name") or "").lower()
            if any(pattern in name for pattern in patterns):
                raw = next((variable[key] for key in ("初始值", "初值", "数值", "值", "value", "范围", "range")
                            if variable.get(key) is not None), None)
                number = _parse_request_number(raw)
                if number is not None:
                    unit = variable.get("单位") or variable.get("unit") or raw
                    return number, _request_unit(unit, default_unit)
    return float(default), default_unit


def _nested_solution_quantity(req, containers, value_keys, unit_keys, default_unit):
    for container_key in containers:
        source = req.get(container_key)
        if not isinstance(source, dict):
            continue
        for key in value_keys:
            if source.get(key) is not None:
                number = _parse_request_number(source[key])
                if number is not None:
                    unit = next((source[unit_key] for unit_key in unit_keys
                                 if source.get(unit_key) is not None), source[key])
                    return number, _request_unit(unit, default_unit)
    return None


def _named_range_upper(req, name_patterns, fallback, fallback_unit="mL"):
    patterns = tuple(pattern.lower() for pattern in name_patterns)
    for variable in req.get("核心变量", []) or []:
        if not isinstance(variable, dict):
            continue
        name = str(variable.get("名称") or variable.get("name") or "").lower()
        if not any(pattern in name for pattern in patterns):
            continue
        raw = variable.get("范围") or variable.get("range")
        if isinstance(raw, dict):
            upper = next((raw[key] for key in ("最大值", "max", "上限") if raw.get(key) is not None), None)
            number = _parse_request_number(upper)
        else:
            text = _normalized_text(raw).replace("^", "")
            text = re.sub(r"[xX×·]\s*10\s*([+-]?\d+)", r"e\1", text)
            tokens = re.findall(r"[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?", text)
            try:
                number = float(tokens[-1]) if len(tokens) > 1 else None
            except (ValueError, OverflowError):
                number = None
        if number is not None and number >= 0:
            unit = variable.get("单位") or variable.get("unit") or raw
            return number, _request_unit(unit, fallback_unit)
    return float(fallback), fallback_unit


def resolve_acid_base_titration_config(req):
    """Normalize a supported strong-acid/strong-base titration page request."""
    req = req or {}
    acid = _titration_species(req, "acid")
    base = _titration_species(req, "base")
    acid_concentration, _ = _named_quantity(
        req, ("酸浓度", "酸液浓度", acid["name"] + "浓度", "acid_concentration_mol_L"),
        ("酸浓度", "酸液浓度", acid["name"] + "浓度", acid["formula"].lower() + "浓度",
         "acid concentration"), 0.1, "mol/L")
    acid_volume, acid_unit = _named_quantity(
        req, ("酸体积", "酸液体积", acid["name"] + "体积", "样品体积", "acid_volume"),
        ("酸体积", "酸液体积", acid["name"] + "体积", "样品体积", "待测液体积", "acid volume"),
        25.0, "mL")
    base_concentration, _ = _named_quantity(
        req, ("碱浓度", "碱液浓度", "滴定液浓度", "滴定剂浓度",
             base["name"] + "浓度", "base_concentration_mol_L"),
        ("碱浓度", "碱液浓度", "滴定液浓度", "滴定剂浓度", base["name"] + "浓度",
         base["formula"].lower() + "浓度", "base concentration"), 0.1, "mol/L")
    base_volume, base_unit = _named_quantity(
        req, ("滴加体积", "滴定体积", "碱体积", "碱液体积", base["name"] + "体积", "base_volume"),
        ("滴加体积", "滴定体积", "滴定液体积", "滴定剂体积", "碱体积", "碱液体积",
         base["name"] + "体积", base["formula"].lower() + "体积", "base volume"), 0.0, "mL")

    nested = _nested_solution_quantity(req, ("acid", "酸液"),
        ("concentration_mol_L", "concentration", "浓度"), ("concentration_unit",), "mol/L")
    if nested:
        acid_concentration = nested[0]
    nested = _nested_solution_quantity(req, ("acid", "酸液"),
        ("volume", "体积"), ("volume_unit", "体积单位"), acid_unit)
    if nested:
        acid_volume, acid_unit = nested
    nested = _nested_solution_quantity(req, ("base", "碱液", "滴定液"),
        ("concentration_mol_L", "concentration", "浓度"), ("concentration_unit",), "mol/L")
    if nested:
        base_concentration = nested[0]
    nested = _nested_solution_quantity(req, ("base", "碱液", "滴定液"),
        ("volume", "体积"), ("volume_unit", "体积单位"), base_unit)
    if nested:
        base_volume, base_unit = nested

    if not (0 < acid_concentration <= 1 and 0 < base_concentration <= 1):
        raise ValueError("酸、碱浓度必须大于 0 且不超过 1 mol/L。")
    if not (0 < acid_volume <= 1_000_000 and 0 <= base_volume <= 1_000_000):
        raise ValueError("酸液体积必须大于 0；滴定液体积不能为负数，体积输入上限为 1,000,000。")

    acid_volume_l = acid_volume / 1000 if acid_unit == "mL" else acid_volume
    base_volume_l = base_volume / 1000 if base_unit == "mL" else base_volume
    equivalence_volume_ml = acid_concentration * acid_volume_l / base_concentration * 1000
    base_volume_ml = base_volume_l * 1000
    requested_base_max, requested_base_max_unit = _named_range_upper(
        req, ("滴加体积", "滴定体积", "滴定液体积", "滴定剂体积", "碱体积",
              base["name"] + "体积", base["formula"].lower() + "体积"), base_volume, base_unit)
    requested_base_max_ml = requested_base_max * (1000 if requested_base_max_unit == "L" else 1)
    slider_max_ml = min(1_000_000.0, max(equivalence_volume_ml * 1.5,
        base_volume_ml * 1.15, requested_base_max_ml, 1.0))
    return {
        "scene_id": "chemistry-acid-base-titration",
        "acid": {"formula": acid["formula"], "name": acid["name"],
                 "concentration_mol_L": acid_concentration,
                 "volume": acid_volume, "volume_unit": acid_unit},
        "base": {"formula": base["formula"], "name": base["name"],
                 "concentration_mol_L": base_concentration,
                 "volume": base_volume, "volume_unit": base_unit},
        "equivalence_volume_ml": equivalence_volume_ml,
        "slider_max_ml": slider_max_ml,
        "modules": ["实验装置", "参数控制", "滴定曲线", "求解结果", "数据记录", "教学说明"],
        "assumptions": ["强一元酸与强一元碱", "1:1 完全中和", "25°C", "理想溶液"],
    }


def titration_template_values(req):
    config = resolve_acid_base_titration_config(req)
    return {"酸": dict(config["acid"]), "碱": dict(config["base"]),
            "理论当量体积mL": config["equivalence_volume_ml"],
            "页面模块": list(config["modules"])}


def _precipitation_formula_match(value):
    text = _normalized_text(value).replace(" ", "")
    if not text:
        return None
    for item in PRECIPITATION_REACTIONS:
        for formula in item["reactants"]:
            if text.casefold() == formula.casefold():
                return formula
        for name in item["names"]:
            if name.casefold() in text.casefold():
                return next((formula for formula in item["reactants"] if formula.casefold() == name.casefold()), None)
    return None


def _precipitation_reaction(req):
    candidates = []
    for key in ("solutions", "溶液", "反应物", "reactants"):
        value = req.get(key)
        if isinstance(value, list):
            for item in value:
                raw = item.get("formula") if isinstance(item, dict) else item
                formula = _precipitation_formula_match(raw)
                if formula and formula not in candidates:
                    candidates.append(formula)
    if len(candidates) == 2:
        for item in PRECIPITATION_REACTIONS:
            if set(item["reactants"]) == set(candidates):
                return item
    text = _normalized_text(_request_text(req))
    for item in PRECIPITATION_REACTIONS:
        if all(any(name.casefold() in text.casefold() for name in item["names"]
                   if name.casefold() == formula.casefold() or not name.isascii())
               or re.search(r"(?<![A-Za-z0-9])%s(?![A-Za-z0-9])" % re.escape(formula), text, re.I)
               for formula in item["reactants"]):
            return item
    raise ValueError("当前沉淀页面只登记了 AgNO3/NaCl、BaCl2/Na2SO4、CaCl2/Na2CO3、CuSO4/NaOH、FeCl3/NaOH、MgSO4/NaOH 配对；需求中的组合未登记。")


def _solution_from_request(req, formula, item, index, reaction):
    item = item if isinstance(item, dict) else {}
    name_index = reaction["reactants"].index(formula)
    display = reaction["display"][name_index]
    name_aliases = [formula, display] + [name for name in reaction["names"] if name.casefold() != formula.casefold()]
    concentration = _parse_request_number(
        item.get("concentration_mol_L", item.get("concentration", item.get("浓度"))))
    volume = _parse_request_number(item.get("volume", item.get("体积")))
    unit = _request_unit(item.get("volume_unit", item.get("体积单位", "mL")), "mL")
    if concentration is None:
        concentration, _ = _named_quantity(
            req, tuple(alias + "浓度" for alias in name_aliases) + (formula + "_concentration_mol_L",),
            tuple(alias + "浓度" for alias in name_aliases), 0.1, "mol/L")
    if volume is None:
        volume, unit = _named_quantity(
            req, tuple(alias + "体积" for alias in name_aliases) + (formula + "_volume",),
            tuple(alias + "体积" for alias in name_aliases), (50.0 if index == 0 else 40.0), "mL")
    if not (0 < concentration <= 1):
        raise ValueError("%s 浓度必须大于 0 且不超过 1 mol/L。" % display)
    if not (0 < volume <= 1_000_000):
        raise ValueError("%s 体积必须大于 0，且不超过 1,000,000。" % display)
    return {"formula": formula, "display": display,
            "concentration_mol_L": concentration, "volume": volume, "volume_unit": unit}


def resolve_precipitation_config(req):
    """Normalize a reviewed precipitation pair into a deterministic page config."""
    req = req or {}
    reaction = _precipitation_reaction(req)
    supplied = []
    for key in ("solutions", "溶液", "reactants"):
        if isinstance(req.get(key), list):
            supplied = req[key]
            break
    by_formula = {}
    for item in supplied:
        raw = item.get("formula") if isinstance(item, dict) else item
        formula = _precipitation_formula_match(raw)
        if formula:
            by_formula[formula] = item
    solutions = [_solution_from_request(req, formula, by_formula.get(formula), index, reaction)
                 for index, formula in enumerate(reaction["reactants"])]
    progress = _parse_request_number(req.get("progress", req.get("反应进度", 1.0)))
    progress = 1.0 if progress is None else progress
    if not 0 <= progress <= 1:
        raise ValueError("反应进度必须在 0 到 1 之间。")
    return {
        "scene_id": "chemistry-precipitation-quantitative",
        "reaction_id": reaction["id"], "reactants": reaction["reactants"],
        "display": reaction["display"], "precipitate": reaction["precipitate"],
        "precipitate_display": reaction["precipitate_display"], "colors": reaction["colors"],
        "solutions": solutions, "progress": progress,
        "modules": ["实验装置", "参数控制", "求解结果", "数据记录", "教学说明"],
        "assumptions": ["目录内定性完全沉淀", "不计算 Ksp、络合和副反应"],
    }


def precipitation_template_values(req):
    config = resolve_precipitation_config(req)
    return {"反应": config["reaction_id"], "溶液": [dict(item) for item in config["solutions"]],
            "反应进度": config["progress"], "页面模块": list(config["modules"])}


def _gas_formula_match(value):
    text = _normalized_text(value).replace(" ", "")
    if not text:
        return None
    for reaction in GAS_REACTIONS:
        for formula in reaction["reactants"] + [item[0] for item in reaction["products"]]:
            if text.casefold() == formula.casefold():
                return formula
        for name in reaction["names"]:
            if name.casefold() in text.casefold():
                for formula in reaction["reactants"] + [item[0] for item in reaction["products"]]:
                    if formula.casefold() == name.casefold():
                        return formula
    return None


def _gas_reaction(req):
    reactant_formulas = []
    product_formulas = []
    for key, target in (("reactants", reactant_formulas), ("反应物", reactant_formulas),
                        ("products", product_formulas), ("生成物", product_formulas)):
        value = req.get(key)
        if isinstance(value, list):
            for item in value:
                raw = item.get("formula") if isinstance(item, dict) else item
                formula = _gas_formula_match(raw)
                if formula and formula not in target:
                    target.append(formula)
    if reactant_formulas and product_formulas:
        for reaction in GAS_REACTIONS:
            if set(reaction["reactants"]) == set(reactant_formulas) and set(
                    item[0] for item in reaction["products"]) == set(product_formulas):
                return reaction
    text = _normalized_text(_request_text(req))
    for reaction in GAS_REACTIONS:
        if all(name.casefold() in text.casefold() for name in reaction["names"][:2]):
            return reaction
    raise ValueError("当前气体页面只登记了锌与盐酸制氢气、碳酸钙与盐酸制二氧化碳、过氧化氢制氧气。需求中的反应尚未登记。")


def _gas_numeric(req, direct_keys, patterns, default, default_unit=""):
    value, unit = _named_quantity(req, tuple(direct_keys), tuple(patterns), default, default_unit or "mL")
    return value, unit


def resolve_gas_collection_config(req):
    """Normalize a reviewed gas-reaction page into solver-ready data."""
    req = req or {}
    reaction = _gas_reaction(req)
    gas_formula = req.get("gas_formula") or req.get("目标气体") or req.get("气体化学式")
    gas_formula = _gas_formula_match(gas_formula) if gas_formula else reaction["gas"]
    if gas_formula != reaction["gas"]:
        raise ValueError("当前登记反应的目标气体只能是 %s。" % reaction["gas"])

    supplied = req.get("reactants") if isinstance(req.get("reactants"), list) else req.get("反应物", [])
    by_formula = {}
    for item in supplied or []:
        raw = item.get("formula") if isinstance(item, dict) else item
        formula = _gas_formula_match(raw)
        if formula:
            by_formula[formula] = item
    amounts = []
    for index, formula in enumerate(reaction["reactants"]):
        item = by_formula.get(formula) or {}
        amount = _parse_request_number(item.get("amount_mol", item.get("amount", item.get("物质的量"))))
        if amount is None:
            amount, _ = _gas_numeric(req,
                (formula + "物质的量", formula + "_amount_mol", "物质的量" + formula),
                (formula + "物质的量", formula + "的物质的量", formula + "用量"),
                0.02 if index == 0 else 0.05)
        if not 0 <= amount <= 1_000_000:
            raise ValueError("%s 的物质的量必须在 0 到 1,000,000 mol 之间。" % formula)
        amounts.append(amount)

    progress = _parse_request_number(req.get("progress", req.get("反应进度", 1.0)))
    progress = 1.0 if progress is None else progress
    temperature = _parse_request_number(req.get("temperature_c", req.get("温度", req.get("温度°C"))))
    if temperature is None:
        temperature, _ = _gas_numeric(req, ("温度", "temperature_c"), ("温度", "temperature"), 25.0)
    pressure = _parse_request_number(req.get("total_pressure_kpa", req.get("总压强", req.get("压强"))))
    if pressure is None:
        pressure, _ = _gas_numeric(req, ("总压强", "压强", "total_pressure_kpa"), ("总压强", "压强", "pressure"), 101.325)
    method = req.get("collection_method", req.get("集气方式", "over_water"))
    method_text = str(method).strip().lower()
    if method_text in ("over_water", "water", "排水", "排水集气"):
        method = "over_water"
    elif method_text in ("dry", "排空气", "干燥集气", "向上排空气", "向下排空气"):
        method = "dry"
    else:
        raise ValueError("集气方式只支持排水集气或干燥/排空气集气。")
    if not 0 <= progress <= 1:
        raise ValueError("反应进度必须在 0 到 1 之间。")
    if not -273.149 <= temperature <= 2_000:
        raise ValueError("温度必须高于绝对零度且不超过 2000°C。")
    if method == "over_water" and not 0 <= temperature <= 100:
        raise ValueError("Antoine 水蒸气压模型只支持 0–100°C 的排水集气。")
    if not 1e-9 <= pressure <= 100_000:
        raise ValueError("总压强必须在安全范围内。")
    return {
        "scene_id": "chemistry-gas-collection", "reaction_id": reaction["id"],
        "reactants": [{"formula": formula, "phase": "s" if formula == "Zn" else "aq"}
                      for formula in reaction["reactants"]],
        "products": [{"formula": formula, "phase": phase} for formula, phase in reaction["products"]],
        "display": reaction["display"], "gas_formula": gas_formula,
        "initial_amounts_mol": amounts, "progress": progress,
        "temperature_c": temperature, "total_pressure_kpa": pressure,
        "collection_method": method,
        "modules": ["实验装置", "参数控制", "气体体积结果", "数据记录", "教学说明"],
        "assumptions": ["理想气体", "指定反应与产率为完全反应", "排水集气使用 0–100°C Antoine 水蒸气压"],
    }


def gas_collection_template_values(req):
    config = resolve_gas_collection_config(req)
    return {"反应": config["reaction_id"], "目标气体": config["gas_formula"],
            "初始物质的量mol": list(config["initial_amounts_mol"]),
            "反应进度": config["progress"], "温度°C": config["temperature_c"],
            "总压强kPa": config["total_pressure_kpa"], "集气方式": config["collection_method"],
            "页面模块": list(config["modules"])}


def _redox_formula(value):
    text = _normalized_text(value).strip().replace(" ", "")
    return text


def _redox_reaction(req):
    supplied_r = req.get("reactants") if isinstance(req.get("reactants"), list) else []
    supplied_p = req.get("products") if isinstance(req.get("products"), list) else []
    if supplied_r and supplied_p:
        r_keys = {_redox_formula(item.get("formula") if isinstance(item, dict) else item) for item in supplied_r}
        p_keys = {_redox_formula(item.get("formula") if isinstance(item, dict) else item) for item in supplied_p}
        for reaction in REDOX_REACTIONS:
            if r_keys == {_redox_formula(item["formula"]) for item in reaction["reactants"]} and \
                    p_keys == {_redox_formula(item["formula"]) for item in reaction["products"]}:
                return reaction
    text = _normalized_text(_request_text(req)).casefold()
    for reaction in REDOX_REACTIONS:
        if sum(1 for name in reaction["names"] if _normalized_text(name).casefold() in text) >= 2:
            return reaction
    return REDOX_REACTIONS[0]


def resolve_redox_config(req):
    """Normalize a reviewed redox reaction into solver-ready core species."""
    req = req or {}
    reaction = _redox_reaction(req)
    medium = req.get("medium", req.get("介质", reaction["medium"]))
    medium_text = str(medium).strip().lower()
    medium = "basic" if medium_text in ("basic", "base", "碱性", "碱") else "acidic"
    def species_from(value, fallback):
        if not isinstance(value, list) or not value:
            return copy.deepcopy(fallback)
        rows = []
        for index, item in enumerate(value):
            source = item if isinstance(item, dict) else {"formula": item}
            formula = _redox_formula(source.get("formula"))
            if not formula:
                raise ValueError("氧化还原物种必须提供化学式")
            try:
                charge = int(source.get("charge", source.get("电荷", 0)))
            except (TypeError, ValueError):
                raise ValueError("氧化还原物种电荷必须是整数")
            rows.append({"formula": formula, "charge": charge,
                         "phase": source.get("phase", "aq")})
        return rows
    reactants = species_from(req.get("reactants"), reaction["reactants"])
    products = species_from(req.get("products"), reaction["products"])
    if len(reactants) > 5 or len(products) > 5:
        raise ValueError("每侧氧化还原核心物种最多 5 项")
    return {"scene_id": "chemistry-redox-electron-balance", "reaction_id": reaction["id"],
            "medium": medium, "reactants": reactants, "products": products,
            "modules": ["氧化数变化图", "介质与物种顺序控制", "离子方程式结果", "数据记录", "教学说明"],
            "assumptions": ["核心物种由需求明确给出", "酸/碱介质只补入 H₂O 与 H⁺/OH⁻", "不判断热力学可行性"]}


def redox_template_values(req):
    config = resolve_redox_config(req)
    return {"反应": config["reaction_id"], "介质": config["medium"],
            "反应物": copy.deepcopy(config["reactants"]), "生成物": copy.deepcopy(config["products"]),
            "页面模块": list(config["modules"])}


STOICH_DEFAULT = {
    "id": "zinc-hydrogen", "names": ["锌", "盐酸", "氢气", "Zn", "HCl", "H2"],
    "reactants": [{"formula": "Zn", "phase": "s"}, {"formula": "HCl", "phase": "aq"}],
    "products": [{"formula": "ZnCl2", "phase": "aq"}, {"formula": "H2", "phase": "g"}],
    "amounts": [0.02, 0.05],
}


def resolve_stoich_config(req):
    req = req or {}
    supplied_r = req.get("reactants") if isinstance(req.get("reactants"), list) else []
    supplied_p = req.get("products") if isinstance(req.get("products"), list) else []
    reaction = copy.deepcopy(STOICH_DEFAULT)
    if supplied_r and supplied_p:
        reaction["reactants"] = [{"formula": _redox_formula(x.get("formula") if isinstance(x, dict) else x),
                                  "phase": (x.get("phase", "aq") if isinstance(x, dict) else "aq")}
                                 for x in supplied_r]
        reaction["products"] = [{"formula": _redox_formula(x.get("formula") if isinstance(x, dict) else x),
                                 "phase": (x.get("phase", "aq") if isinstance(x, dict) else "aq")}
                                for x in supplied_p]
    text = _normalized_text(_request_text(req)).casefold()
    if not supplied_r and not supplied_p and not all(_normalized_text(n).casefold() in text for n in STOICH_DEFAULT["names"][:2]):
        raise ValueError("限量试剂模板需要明确给出反应物和生成物")
    amounts = req.get("initial_amounts_mol", req.get("物质的量", reaction["amounts"]))
    if not isinstance(amounts, list) or len(amounts) != len(reaction["reactants"]):
        amounts = list(reaction["amounts"][:len(reaction["reactants"])])
        while len(amounts) < len(reaction["reactants"]): amounts.append(0.02)
    amounts = [float(value) for value in amounts]
    progress = float(req.get("progress", req.get("反应进度", 1.0)))
    if not 0 <= progress <= 1 or any(value < 0 or value > 1000000 for value in amounts):
        raise ValueError("物质的量必须在 0 到 1,000,000 mol，反应进度必须在 0 到 1")
    return {"scene_id": "chemistry-stoichiometry-limiting-reagent", "reaction_id": reaction["id"],
            "reactants": reaction["reactants"], "products": reaction["products"],
            "initial_amounts_mol": amounts, "progress": progress,
            "modules": ["反应装置", "物质的量与进度控制", "限量试剂结果", "数据记录", "教学说明"]}


def stoich_template_values(req):
    config = resolve_stoich_config(req)
    return {"反应": config["reaction_id"], "初始物质的量mol": list(config["initial_amounts_mol"]),
            "反应进度": config["progress"], "页面模块": list(config["modules"])}


MIX_DEFAULT = {
    "id": "hydrochloric-sodium-hydroxide", "reactants": [{"formula": "HCl", "phase": "aq"}, {"formula": "NaOH", "phase": "aq"}],
    "products": [{"formula": "NaCl", "phase": "aq"}, {"formula": "H2O", "phase": "l"}],
    "solutions": [{"concentration_mol_L": 0.1, "volume": 50, "volume_unit": "mL"}, {"concentration_mol_L": 0.1, "volume": 50, "volume_unit": "mL"}],
}


def resolve_mix_config(req):
    req = req or {}
    reaction = copy.deepcopy(MIX_DEFAULT)
    if isinstance(req.get("reactants"), list) and isinstance(req.get("products"), list):
        reaction["reactants"] = [{"formula": _redox_formula(x.get("formula") if isinstance(x, dict) else x), "phase": x.get("phase", "aq") if isinstance(x, dict) else "aq"} for x in req["reactants"]]
        reaction["products"] = [{"formula": _redox_formula(x.get("formula") if isinstance(x, dict) else x), "phase": x.get("phase", "aq") if isinstance(x, dict) else "aq"} for x in req["products"]]
    solutions = req.get("solutions") if isinstance(req.get("solutions"), list) else reaction["solutions"]
    if len(solutions) != len(reaction["reactants"]):
        raise ValueError("solutions 数量必须与反应物数量一致")
    normalized = []
    for item in solutions:
        row = item or {}
        concentration = float(row.get("concentration_mol_L", row.get("浓度", 0.1)))
        volume = float(row.get("volume", row.get("体积", 50)))
        unit = str(row.get("volume_unit", row.get("体积单位", "mL")))
        if concentration < 0 or concentration > 1000000 or volume <= 0 or volume > 1000000 or unit not in ("mL", "L", "毫升", "升"):
            raise ValueError("浓度、体积或单位不在支持范围内")
        normalized.append({"concentration_mol_L": concentration, "volume": volume, "volume_unit": "L" if unit in ("L", "升") else "mL"})
    progress = float(req.get("progress", req.get("反应进度", 1.0)))
    if not 0 <= progress <= 1:
        raise ValueError("反应进度必须在 0 到 1 之间")
    return {"scene_id": "chemistry-solution-mixing-stoichiometry", "reaction_id": reaction["id"],
            "reactants": reaction["reactants"], "products": reaction["products"], "solutions": normalized, "progress": progress,
            "modules": ["溶液参数控制", "混合反应图", "物质的量换算", "数据记录", "教学说明"]}


def mix_template_values(req):
    config = resolve_mix_config(req)
    return {"反应": config["reaction_id"], "溶液": copy.deepcopy(config["solutions"]), "反应进度": config["progress"], "页面模块": list(config["modules"])}


def _redox_config_for_js(config):
    safe = {"medium": config["medium"], "reactants": config["reactants"], "products": config["products"]}
    return (json.dumps(safe, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026"))


def _redox_collection_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__REDOX_CONFIG__, $=function(s){return document.querySelector(s);};
  var medium=$('[data-chem-redox-medium]'), reorder=$('[data-chem-redox-reorder]'),
      canvas=document.getElementById('redox-diagram'), rows=document.getElementById('redox-rows'),
      alertBox=document.getElementById('redox-alert'), reversed=false;
  function render(){
    var reactants=reversed?CFG.reactants.slice().reverse():CFG.reactants.slice();
    var products=reversed?CFG.products.slice().reverse():CFG.products.slice();
    var request={medium:medium.value,reactants:reactants,products:products};
    window.__CHEM_REDOX_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solveRedox(request);
      if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒检查未通过');
      window.__CHEM_REDOX_RESULT__=result;
      $('[data-chem-redox-equation]').textContent=result.equation;
      $('[data-chem-redox-electrons]').textContent='失电子 '+result.electron_balance.lost_electrons+'，得电子 '+result.electron_balance.gained_electrons+'，转移 '+result.electron_balance.transferred_electrons+' e⁻';
      $('[data-chem-redox-changes]').textContent=(result.oxidation_changes||[]).map(function(row){
        return row.element+'：'+row.before+' → '+row.after+'（'+(row.delta>0?'失':'得')+Math.abs(row.delta)+' e⁻）';
      }).join('；');
      $('[data-chem-redox-medium-label]').textContent=result.medium==='basic'?'碱性介质':'酸性介质';
      $('[data-chem-redox-state]').textContent=result.checks.ok?'原子、电荷、电子均守恒':'无法确认守恒';
      CHEM.redox(canvas,result); alertBox.hidden=true; alertBox.textContent='';
      window.__CHEM_REDOX_CONTROLS__={medium:medium.value,reordered:reversed,reorder_button_visible:true};
      window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){
      window.__CHEM_REDOX_RESULT__=null;
      ['[data-chem-redox-equation]','[data-chem-redox-electrons]','[data-chem-redox-changes]','[data-chem-redox-state]']
        .forEach(function(selector){$(selector).textContent='—';});
      alertBox.textContent='输入无效或氧化还原求解失败：'+error.message; alertBox.hidden=false;
      /* 保留上一次有效画面，错误通过提示框反馈，避免越界输入导致白屏。 */
      window.__DATA__={params:request,result:null,checks:{ok:false}};
    }
  }
  medium.addEventListener('change',render);
  reorder.addEventListener('click',function(){reversed=!reversed; reorder.textContent=reversed?'恢复物种顺序':'交换物质顺序验证'; render();});
  document.getElementById('btn-record').addEventListener('click',function(){
    var result=window.__CHEM_REDOX_RESULT__; if(!result)return;
    var tr=document.createElement('tr'), values=[rows.children.length+1,result.medium,result.electron_balance.transferred_electrons,result.equation];
    values.forEach(function(value){var td=document.createElement('td');td.textContent=String(value);tr.appendChild(td);}); rows.appendChild(tr);
  });
  document.getElementById('btn-reset').addEventListener('click',function(){medium.value=CFG.medium;reversed=false;reorder.textContent='交换物质顺序验证';rows.textContent='';render();});
  window.addEventListener('resize',function(){if(window.__CHEM_REDOX_RESULT__)CHEM.redox(canvas,window.__CHEM_REDOX_RESULT__);});
  render();
})();'''
    return template.replace("__REDOX_CONFIG__", _redox_config_for_js(config))


def render_redox_template(req, config=None):
    """Compose an oxidation-reduction page from an allowlisted core reaction."""
    config = config or resolve_redox_config(req)
    title = html.escape(str(req.get("实验名称") or "氧化还原电子守恒"))
    goals = req.get("学习目标") or ["按酸碱介质配平氧化还原离子方程式。", "比较氧化数变化并核对电子守恒。"]
    medium_options = [("acidic", "酸性介质"), ("basic", "碱性介质")]
    species_text = lambda item: html.escape(str(item["formula"])) + ("（电荷 %s）" % item["charge"])
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(goals),
        "2": ('<div class="redox-stage"><canvas id="redox-diagram" width="880" height="620" data-visual-type="diagram" '
               'aria-label="%s 氧化数变化与电子转移图"></canvas><p class="redox-caption">图示中的氧化数变化、电子箭头和介质说明均由求解结果驱动。</p></div>' % title),
        "3": ('<div class="redox-controls">'
               + render_select_control("反应介质", "redox-medium", medium_options, config["medium"],
                                       "data-chem-redox-medium", "反应介质")
               + '<div class="redox-species"><strong>反应物</strong><span>%s</span><span>%s</span></div>' %
               (species_text(config["reactants"][0]), species_text(config["reactants"][1]) if len(config["reactants"]) > 1 else "")
               + '<div class="redox-species"><strong>生成物</strong><span>%s</span><span>%s</span></div>' %
               (species_text(config["products"][0]), species_text(config["products"][1]) if len(config["products"]) > 1 else "")
               + '<button type="button" class="exp-btn secondary" data-chem-redox-reorder>交换物质顺序验证</button>'
               + render_action_buttons([("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)])
               + '</div>'),
        "4": ('<div class="exp-formula"><div class="exp-reads">'
               + render_model_result_cards([
                   {"id": "equation", "label": "离子方程式", "marker": "data-chem-redox-equation"},
                   {"id": "electrons", "label": "电子守恒", "marker": "data-chem-redox-electrons"},
                   {"id": "changes", "label": "氧化数变化", "marker": "data-chem-redox-changes"},
                   {"id": "medium-label", "label": "当前介质", "marker": "data-chem-redox-medium-label"},
                   {"id": "state", "label": "守恒结论", "marker": "data-chem-redox-state"},
               ]) + '</div></div><div class="exp-alert" id="redox-alert" hidden></div>'),
        "5": render_record_table(["序号", "介质", "转移电子数", "配平结果"], "redox-rows"),
        "6": ('<h3>计算方法</h3><p>系统先按给定核心物种和反应介质补入水与氢离子或氢氧根，再检查原子、电荷、氧化数和电子守恒。</p>'
               '<h3>模型范围</h3><p>本页只处理需求明确给出的常见物种，不预测生成物，也不判断反应的热力学可行性或反应速率。</p>'),
        "css": ('.redox-stage{width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;'
                'background:linear-gradient(160deg,#fbfdff,#eaf3fb)}.redox-stage canvas{display:block;width:100%;height:clamp(340px,48vw,520px);max-width:100%}'
                '.redox-caption{color:#536b80;font-size:14px;line-height:1.6}.redox-controls{display:grid;gap:14px;min-width:0}'
                '.redox-controls select{width:100%;min-height:42px;padding:8px 12px;border:1px solid #c9d8e6;border-radius:8px;background:#fff;color:#20384d}'
                '.redox-species{display:grid;grid-template-columns:120px repeat(2,minmax(0,1fr));gap:8px;align-items:center;padding:10px;border:1px solid #d8e7f5;border-radius:10px;background:#f8fbfe}'
                '.redox-species span{overflow-wrap:anywhere}.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}'
                '@media(max-width:700px){.redox-stage{padding:8px}.redox-stage canvas{height:360px}.redox-species{grid-template-columns:minmax(0,1fr)}.exp-reads{grid-template-columns:minmax(0,1fr)}}'),
        "js": _redox_collection_js_template(config),
    }
    return sections


def _stoich_config_for_js(config):
    safe = {"reactants": config["reactants"], "products": config["products"],
            "reaction_compare": config.get("_scene_id") == "chemistry-reaction-compare"}
    return json.dumps(safe, ensure_ascii=False, separators=(",", ":"))


def _stoich_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__STOICH_CONFIG__, $=function(s){return document.querySelector(s);};
  var amounts=Array.from(document.querySelectorAll('[data-chem-stoich-amount-index]')).sort(function(a,b){return Number(a.dataset.chemStoichAmountIndex)-Number(b.dataset.chemStoichAmountIndex);});
  var progress=$('[data-chem-stoich-progress]'), canvas=document.getElementById('stoich-diagram'), rows=document.getElementById('stoich-rows'), alertBox=$('#stoich-alert');
  var stage=document.querySelector('.stoich-stage'), componentHost=document.getElementById('stoich-components'), componentView=null;
  var reactionCompare=!!CFG.reaction_compare, timeMax=60;
  var defaults={amounts:amounts.map(function(x){return x.value;}),progress:progress.value};
  function fmt(v){var n=Number(v);return Number.isFinite(n)?n.toPrecision(5).replace(/(?:\.0+|(\.\d*?)0+)$/,'$1'):String(v);}
  function render(){
    var timeValue=progress.valueAsNumber;
    var request={reactants:CFG.reactants,products:CFG.products,initial_amounts_mol:amounts.map(function(x){return x.valueAsNumber;}),progress:reactionCompare?Math.max(0,Math.min(1,timeValue/timeMax)):timeValue};
    window.__CHEM_STOICH_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solveStoichiometry(request); if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒检查未通过');
      window.__CHEM_STOICH_RESULT__=result;
      $('[data-chem-stoich-equation]').textContent=result.equation;
      $('[data-chem-stoich-limiting]').textContent=(result.limiting_reactants||[]).map(function(x){return x.formula;}).join('、')||'无';
      $('[data-chem-stoich-extent]').textContent=fmt(result.extent_mol)+' mol / '+fmt(result.max_extent_mol)+' mol';
      $('[data-chem-stoich-produced]').textContent=(result.products||[]).map(function(x){return x.formula+' '+fmt(x.produced_mol)+' mol';}).join('；');
      $('[data-chem-stoich-remaining]').textContent=(result.reactants||[]).map(function(x){return x.formula+' '+fmt(x.remaining_mol)+' mol';}).join('；');
      $('[data-chem-stoich-element-balance]').textContent=result.element_balance&&result.element_balance.ok?'原子守恒':'守恒检查失败';
      $('[data-chem-stoich-state]').textContent=result.stoichiometric_mix?'恰好按计量比':'存在限量试剂';
      $('#stoich-progress-label').textContent=reactionCompare?fmt(timeValue)+' s':Math.round(request.progress*100)+'%';
      var ironInitial=request.initial_amounts_mol[0]||0;
      var ironRemaining=(result.reactants&&result.reactants[0]?Number(result.reactants[0].remaining_mol):ironInitial);
      var ironLevel=ironInitial>0?Math.max(0,Math.min(1,ironRemaining/ironInitial)):1;
      var visualVolume=reactionCompare?Math.max(35,Math.min(95,50+request.initial_amounts_mol.reduce(function(a,b){return a+b;},0)*220)):75;
      if(reactionCompare && componentView && componentView.setProps){
        var visualProgress=Math.max(0,Math.min(1,Number(result.progress===undefined?request.progress:result.progress)));
        var blue=[42,139,203], green=[112,178,143];
        var solutionColor='#'+blue.map(function(v,i){return Math.round(v+(green[i]-v)*visualProgress).toString(16).padStart(2,'0');}).join('');
        var ironColor='#'+[101,113,124].map(function(v,i){var copper=[181,92,51][i];return Math.round(v+(copper-v)*Math.min(1,visualProgress*1.35)).toString(16).padStart(2,'0');}).join('');
        var fill=Math.max(0.28,Math.min(0.82,visualVolume/100));
        componentView.setProps({progress:visualProgress,time:timeValue,volume:visualVolume,componentProps:{
          'reaction-beaker':{fill:fill,color:solutionColor},
          'liquid-fill':{fill:fill,color:solutionColor},
          'metal-block':{color:ironColor}
        }});
      }else if(reactionCompare && window.FE_CUSO4_3D){
        FE_CUSO4_3D.mount(canvas,{progress:request.progress,time:timeValue,volume:visualVolume}).update({progress:request.progress,time:timeValue,volume:visualVolume});
      }else{
        CHEM.scene(canvas,{p:request.progress,V:visualVolume,nailLevel:ironLevel,leftTitle:'反应物',rightTitle:'生成物',leftSol:'反应物',rightSol:'生成物',nailLabel:'铁片',depositLabel:'生成量',arrowText:'反应进度 '+Math.round(request.progress*100)+'%'});
      }
      alertBox.hidden=true;alertBox.textContent='';window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){
      window.__CHEM_STOICH_RESULT__=null;['[data-chem-stoich-equation]','[data-chem-stoich-limiting]','[data-chem-stoich-extent]','[data-chem-stoich-produced]','[data-chem-stoich-remaining]','[data-chem-stoich-state]'].forEach(function(s){$(s).textContent='—';});
      alertBox.textContent='输入无效或反应计量求解失败：'+error.message;alertBox.hidden=false;window.__DATA__={params:request,result:null,checks:{ok:false}};
    }
  }
  if(reactionCompare && componentHost && window.COMPONENTS3D){
    window.COMPONENTS3D.mountForScene(componentHost,'chemistry-reaction-compare',{id:'chemistry-reaction-compare',camera:[4.8,3.5,6.8],target:[0,1.1,0]})
      .then(function(view){componentView=view;if(stage)stage.dataset.componentsReady='true';render();})
      .catch(function(){/* 保留 FE_CUSO4_3D 作为离线兼容回退 */});
  }
  amounts.concat([progress]).forEach(function(input){input.addEventListener('input',render);input.addEventListener('change',render);});
  $('#btn-record').addEventListener('click',function(){var result=window.__CHEM_STOICH_RESULT__;if(!result)return;var tr=document.createElement('tr'),values=[rows.children.length+1,Math.round(result.progress*100)+'%',(result.limiting_reactants||[]).map(function(x){return x.formula;}).join('、'),fmt(result.extent_mol)+' mol'];values.forEach(function(v){var td=document.createElement('td');td.textContent=String(v);tr.appendChild(td);});rows.appendChild(tr);});
  $('#btn-reset').addEventListener('click',function(){amounts.forEach(function(x,i){x.value=defaults.amounts[i];});progress.value=defaults.progress;rows.textContent='';render();});
  window.addEventListener('resize',function(){render();});render();
})();'''
    return template.replace("__STOICH_CONFIG__", _stoich_config_for_js(config))


def render_stoich_template(req, config=None):
    config = config or resolve_stoich_config(req)
    reaction_compare = config.get("_scene_id") == "chemistry-reaction-compare"
    control_specs = []
    for index, item in enumerate(config["reactants"]):
        label = (("铁粉的量 n(Fe)" if index == 0 else "硫酸铜的量 n(CuSO₄)")
                 if reaction_compare else "反应物 %s 的物质的量" % item["formula"])
        control_specs.append({"id": "stoich-amount-%d" % index,
                              "label": label,
                              "value": format(config["initial_amounts_mol"][index], ".12g"),
                              "min": "0", "max": "1000000", "unit": "mol",
                              "marker": "data-chem-stoich-amount-index", "marker_value": index,
                              "aria_label": "反应物 %d 物质的量" % (index + 1)})
    controls = render_model_controls(control_specs)
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(req.get("学习目标") or ["根据方程式和物质的量判断限量试剂。", "观察反应进度对剩余量和生成量的影响。"]),
        "2": '<div class="stoich-stage" data-components3d-stage="true"><canvas id="stoich-diagram" width="880" height="620" data-visual-type="apparatus" aria-label="烧杯、硫酸铜溶液和铁片置换反应三维演示"></canvas><div id="stoich-components" class="stoich-component-host" aria-label="Three.js 独立器材组装演示"></div><div class="stoich-components-label">装置组件：烧杯、硫酸铜溶液、铁片和反应液面。</div><p class="stoich-caption">反应进度由同一个求解结果驱动，溶液由蓝色逐渐变浅绿色，铁片表面析出红色铜。</p></div>',
        "3": '<div class="stoich-controls">%s%s%s</div>' % (controls, render_model_controls([{
            "id": "stoich-progress", "label": "反应时间" if reaction_compare else "反应进度", "kind": "range_only",
            "value": "0" if reaction_compare else format(config["progress"], ".12g"), "min": "0", "max": "60" if reaction_compare else "1", "step": "1" if reaction_compare else "0.01",
            "marker": "data-chem-stoich-progress", "aria_label": "反应时间" if reaction_compare else "反应进度",
            "range_minimum": "0", "range_maximum": "60" if reaction_compare else "1", "range_step": "1" if reaction_compare else "0.01",
            "extra_attrs": {"data-progress-label-id": "stoich-progress-label"},
        }]), render_action_buttons([("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)])),
        "4": '<div class="exp-formula"><div class="exp-reads">%s</div></div><div class="exp-alert" id="stoich-alert" hidden></div>' % render_model_result_cards([
            {"id": "equation", "label": "反应方程式", "marker": "data-chem-stoich-equation"},
            {"id": "limiting", "label": "限量试剂", "marker": "data-chem-stoich-limiting"},
            {"id": "extent", "label": "反应进度/最大进度", "marker": "data-chem-stoich-extent"},
            {"id": "produced", "label": "生成量", "marker": "data-chem-stoich-produced"},
            {"id": "remaining", "label": "剩余量", "marker": "data-chem-stoich-remaining"},
            {"id": "state", "label": "计量状态", "marker": "data-chem-stoich-state"},
            {"id": "element-balance", "label": "元素守恒", "marker": "data-chem-stoich-element-balance"},
        ]),
        "5": render_record_table(["序号", "反应进度", "限量试剂", "反应进度量"], "stoich-rows"),
        "6": ('<h3>计算方法</h3><p>铁粉和硫酸铜的物质的量决定限量试剂；反应时间按 0–60 s 映射为反应进度，演示图同步显示铁消耗、铜析出和溶液颜色变化。铁的活动性强于铜，铁片表面析出红色固体铜，溶液由蓝色逐渐变浅绿色，<b>无气泡产生</b>。</p><h3>模型范围</h3><p>本页为强制完全反应的教学近似，不模拟真实速率常数、颗粒表面积和扩散过程。</p>' if reaction_compare else '<h3>计算方法</h3><p>系统先配平给定方程式，再用各反应物初始物质的量除以对应系数比较最大反应进度，并按当前进度计算剩余量和生成量，同时核对原子守恒与电荷守恒。</p><h3>模型范围</h3><p>本页只计算需求明确给出的反应，不猜测产物，不从质量或浓度反推物质的量。</p>'),
        "css": '.stoich-stage{position:relative;width:100%;height:clamp(340px,48vw,520px);min-height:340px;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb);overflow:hidden}.stoich-stage canvas{display:block;width:100%;height:100%;max-width:100%;transition:opacity .18s ease}.stoich-component-host{position:absolute;left:14px;right:14px;top:14px;bottom:14px;height:auto;z-index:2;opacity:0;pointer-events:none;transition:opacity .18s ease}.stoich-stage[data-components-ready="true"]>canvas{opacity:0}.stoich-stage[data-components-ready="true"] .stoich-component-host{opacity:1}.stoich-components-label{margin-top:10px;color:#235f8d;font-size:15px;font-weight:700;line-height:1.5}.stoich-caption{color:#536b80;font-size:14px;line-height:1.6}.stoich-controls{display:grid;gap:14px;min-width:0}.stoich-controls input{width:100%;max-width:100%;box-sizing:border-box}.stoich-controls input[type=range]{accent-color:#438bd2;margin:8px 0}.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}@media(max-width:700px){.stoich-stage{height:360px}.stoich-component-host{left:8px;right:8px;top:8px;bottom:8px}.exp-reads{grid-template-columns:minmax(0,1fr)}}',
        "js": _stoich_js_template(config),
    }
    return sections


def _mix_config_for_js(config):
    return json.dumps({"reactants": config["reactants"], "products": config["products"]}, ensure_ascii=False, separators=(",", ":"))


def _mix_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__MIX_CONFIG__, $=function(s){return document.querySelector(s);};
  var concentrations=Array.from(document.querySelectorAll('[data-chem-mix-concentration-index]')).sort(function(a,b){return Number(a.dataset.chemMixConcentrationIndex)-Number(b.dataset.chemMixConcentrationIndex);});
  var volumes=Array.from(document.querySelectorAll('[data-chem-mix-volume-index]')).sort(function(a,b){return Number(a.dataset.chemMixVolumeIndex)-Number(b.dataset.chemMixVolumeIndex);});
  var units=Array.from(document.querySelectorAll('[data-chem-mix-unit-index]')).sort(function(a,b){return Number(a.dataset.chemMixUnitIndex)-Number(b.dataset.chemMixUnitIndex);});
  var progress=$('[data-chem-mix-progress]'), canvas=document.getElementById('mix-diagram'), rows=document.getElementById('mix-rows'), alertBox=$('#mix-alert');
  var defaults={concentrations:concentrations.map(function(x){return x.value;}),volumes:volumes.map(function(x){return x.value;}),units:units.map(function(x){return x.value;}),progress:progress.value};
  function fmt(v){var n=Number(v);return Number.isFinite(n)?n.toPrecision(5).replace(/(?:\.0+|(\.\d*?)0+)$/,'$1'):String(v);}
  function render(){
    var request={reactants:CFG.reactants,products:CFG.products,solutions:concentrations.map(function(x,i){return {concentration_mol_L:x.valueAsNumber,volume:volumes[i].valueAsNumber,volume_unit:units[i].value};}),progress:progress.valueAsNumber};
    window.__CHEM_MIX_REQUEST__=request;
    try{
      var balanceRequest={reactants:CFG.reactants,products:CFG.products};
      window.__CHEM_BALANCE_REQUEST__=balanceRequest;
      window.__CHEM_BALANCE_RESULT__=CHEMSOLVER.balanceEquation(balanceRequest);
      var result=CHEMSOLVER.solveSolutionMixing(request); if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒检查未通过');
      window.__CHEM_MIX_RESULT__=result;
      $('[data-chem-mix-equation]').textContent=result.equation;
      $('[data-chem-balance-equation]').textContent=window.__CHEM_BALANCE_RESULT__.equation;
      $('[data-chem-mix-limiting]').textContent=(result.limiting_reactants||[]).map(function(x){return x.formula;}).join('、')||'无';
      var inputRows=result.solution_inputs||[];
      $('[data-chem-mix-inputs]').textContent=(result.initial_amounts_mol||[]).map(function(value,index){return CFG.reactants[index].formula+' '+fmt(value)+' mol';}).join('；')+'（'+inputRows.length+' 份溶液）';
      $('[data-chem-mix-extent]').textContent=fmt(result.extent_mol)+' mol / '+fmt(result.max_extent_mol)+' mol';
      $('[data-chem-mix-produced]').textContent=(result.products||[]).map(function(x){return x.formula+' '+fmt(x.produced_mol)+' mol';}).join('；');
      $('[data-chem-mix-remaining]').textContent=(result.reactants||[]).map(function(x){return x.formula+' '+fmt(x.remaining_mol)+' mol';}).join('；');
      $('[data-chem-mix-balance]').textContent=result.element_balance&&result.element_balance.ok?'原子守恒':'守恒检查失败';
      $('#mix-progress-label').textContent=Math.round(request.progress*100)+'%';
      CHEM.scene(canvas,{p:request.progress,V:70,leftTitle:'混合前',rightTitle:'混合后',leftSol:'两份溶液',rightSol:'反应结果',nailLabel:'输入',depositLabel:'生成量',arrowText:'混合反应'});
      alertBox.hidden=true;alertBox.textContent='';window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){window.__CHEM_MIX_RESULT__=null;['[data-chem-mix-equation]','[data-chem-mix-limiting]','[data-chem-mix-inputs]','[data-chem-mix-extent]','[data-chem-mix-produced]','[data-chem-mix-remaining]','[data-chem-mix-balance]'].forEach(function(s){$(s).textContent='—';});alertBox.textContent='输入无效或溶液混合求解失败：'+error.message;alertBox.hidden=false;window.__DATA__={params:request,result:null,checks:{ok:false}};}
  }
  concentrations.concat(volumes,units,[progress]).forEach(function(input){input.addEventListener('input',render);input.addEventListener('change',render);});
  $('#mix-record').addEventListener('click',function(){var result=window.__CHEM_MIX_RESULT__;if(!result)return;var tr=document.createElement('tr'),values=[rows.children.length+1,Math.round(result.progress*100)+'%',(result.limiting_reactants||[]).map(function(x){return x.formula;}).join('、'),fmt(result.extent_mol)+' mol'];values.forEach(function(v){var td=document.createElement('td');td.textContent=String(v);tr.appendChild(td);});rows.appendChild(tr);});
  $('#mix-reset').addEventListener('click',function(){concentrations.forEach(function(x,i){x.value=defaults.concentrations[i];});volumes.forEach(function(x,i){x.value=defaults.volumes[i];});units.forEach(function(x,i){x.value=defaults.units[i];});progress.value=defaults.progress;rows.textContent='';render();});
  window.addEventListener('resize',render);render();
})();'''
    return template.replace("__MIX_CONFIG__", _mix_config_for_js(config))


def render_mix_template(req, config=None):
    config = config or resolve_mix_config(req)
    controls = []
    for index, item in enumerate(config["reactants"]):
        solution = config["solutions"][index]
        controls.append('<div class="mix-row"><strong>%s</strong>%s</div>' % (
            html.escape(item["formula"]),
            render_model_controls([
                {"id": "mix-concentration-%d" % index, "label": "浓度", "value": format(solution["concentration_mol_L"], ".12g"),
                 "min": "0", "max": "1000000", "unit": "mol/L", "marker": "data-chem-mix-concentration-index", "marker_value": index},
                {"id": "mix-volume-%d" % index, "label": "体积", "value": format(solution["volume"], ".12g"),
                 "min": "0.000001", "max": "1000000", "unit": solution["volume_unit"], "marker": "data-chem-mix-volume-index", "marker_value": index},
                {"id": "mix-unit-%d" % index, "label": "单位", "kind": "select", "value": solution["volume_unit"],
                 "options": [("mL", "mL"), ("L", "L")], "marker": "data-chem-mix-unit-index", "marker_value": index},
            ])))
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(req.get("学习目标") or ["用 n=cV 换算溶液中的物质的量。", "观察体积、浓度和反应进度对限量试剂的影响。"]),
        "2": '<div class="mix-stage"><canvas id="mix-diagram" width="880" height="620" data-visual-type="apparatus" aria-label="溶液混合与物质的量换算示意图"></canvas><p class="mix-caption">浓度、体积、单位和反应进度共同驱动混合结果。</p></div>',
        "3": '<div class="mix-controls">%s%s%s</div>' % ("".join(controls), render_model_controls([{
            "id": "mix-progress", "label": "反应进度", "kind": "range_only",
            "value": format(config["progress"], ".12g"), "min": "0", "max": "1", "step": "0.01",
            "marker": "data-chem-mix-progress", "aria_label": "反应进度",
        }]), render_action_buttons([("mix-record", "记录当前数据", True), ("mix-reset", "重置", False)])),
        "4": '<div class="exp-formula"><div class="exp-reads">%s</div><span data-chem-balance-equation>—</span></div><div class="exp-alert" id="mix-alert" hidden></div>' % render_model_result_cards([
            {"id": "equation", "label": "反应方程式", "marker": "data-chem-mix-equation"},
            {"id": "inputs", "label": "输入物质的量", "marker": "data-chem-mix-inputs"},
            {"id": "limiting", "label": "限量试剂", "marker": "data-chem-mix-limiting"},
            {"id": "extent", "label": "反应进度/最大进度", "marker": "data-chem-mix-extent"},
            {"id": "produced", "label": "生成量", "marker": "data-chem-mix-produced"},
            {"id": "remaining", "label": "剩余量", "marker": "data-chem-mix-remaining"},
            {"id": "balance", "label": "原子守恒", "marker": "data-chem-mix-balance"},
            {"id": "state", "label": "计量状态", "marker": "data-chem-mix-state"},
        ]),
        "5": render_record_table(["序号", "反应进度", "限量试剂", "反应进度量"], "mix-rows"),
        "6": '<h3>计算方法</h3><p>系统先用 n=cV 把每份溶液换算为物质的量，再按给定方程式计算限量试剂、剩余量和生成量，同时核对原子守恒与电荷守恒。</p><h3>模型范围</h3><p>本页只支持 mol/L 与 mL/L，不从质量推算浓度，不猜测反应产物。</p>',
        "css": '.mix-stage{width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}.mix-stage canvas{display:block;width:100%;height:clamp(340px,48vw,520px);max-width:100%}.mix-caption{color:#536b80;font-size:14px;line-height:1.6}.mix-controls{display:grid;gap:14px;min-width:0}.mix-row{display:grid;grid-template-columns:100px repeat(3,minmax(0,1fr));gap:8px;align-items:start;padding:10px;border:1px solid #d8e7f5;border-radius:10px;background:#f8fbfe}.mix-row input,.mix-row select{width:100%;max-width:100%;box-sizing:border-box}.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}@media(max-width:700px){.mix-stage{padding:8px}.mix-stage canvas{height:360px}.mix-row{grid-template-columns:minmax(0,1fr)}.exp-reads{grid-template-columns:minmax(0,1fr)}}',
        "js": _mix_js_template(config),
    }
    return sections


def _balance_config(req):
    """Normalize the explicitly supplied reaction for the balance page."""
    req = req or {}
    request_text = _normalized_text(_request_text(req))
    # The iron/copper-sulfate displacement experiment is a registered
    # reaction scene.  Its requirements usually describe the observation in
    # Chinese rather than supplying an explicit reactants/products array, so
    # fill only this allowlisted equation instead of letting the generic Zn +
    # HCl demo leak into the generated page.
    if ("硫酸铜" in request_text and "铁" in request_text):
        return {
            "reactants": [
                {"formula": "Fe", "phase": "s"},
                {"formula": "CuSO4", "phase": "aq"},
            ],
            "products": [
                {"formula": "FeSO4", "phase": "aq"},
                {"formula": "Cu", "phase": "s"},
            ],
        }
    reactants = req.get("reactants") or req.get("反应物") or [
        {"formula": "Zn", "phase": "s"}, {"formula": "HCl", "phase": "aq"}]
    products = req.get("products") or req.get("生成物") or [
        {"formula": "ZnCl2", "phase": "aq"}, {"formula": "H2", "phase": "g"}]
    def normalize(items):
        out = []
        for item in items:
            if isinstance(item, str):
                out.append({"formula": item})
            else:
                out.append({"formula": item.get("formula") or item.get("化学式"),
                            "phase": item.get("phase") or item.get("状态") or ""})
        return out
    return {"reactants": normalize(reactants), "products": normalize(products)}


def _balance_js(config):
    safe = json.dumps(config, ensure_ascii=False, separators=(",", ":"))
    return r'''(function(){
  'use strict';
  var CFG=__BALANCE_CONFIG__, $=function(s){return document.querySelector(s);};
  var canvas=document.getElementById('balance-diagram'), rows=document.getElementById('balance-rows'),
      equation=$('[data-chem-balance-equation]'), counts=$('[data-chem-balance-counts]'),
      student=$('[data-chem-balance-student-check]'), alertBox=$('#balance-alert');
  var inputs=Array.from(document.querySelectorAll('[data-chem-balance-coefficient-side]'));
  var isReactionScene=CFG._scene_id==='chemistry-reaction-compare', started=!isReactionScene;
  var startButton=document.getElementById('balance-start'), animationToken=0;
  function coeffs(){
    var out={reactants:[],products:[]};
    inputs.forEach(function(input){out[input.dataset.chemBalanceCoefficientSide][Number(input.dataset.chemBalanceCoefficientIndex)]=input.valueAsNumber;});
    return out;
  }
  function visualVolume(){
    var values=coeffs().reactants.filter(function(value){return Number.isFinite(value);});
    var total=values.reduce(function(sum,value){return sum+value;},0);
    return Math.max(40,Math.min(90,50+10*(total-Math.max(1,CFG.reactants.length))));
  }
  function draw(result,progress){
    if(window.CHEM&&CHEM.scene){CHEM.scene(canvas,{p:isReactionScene?(started?(typeof progress==='number'?progress:1):0):1,V:visualVolume(),leftTitle:'反应物',rightTitle:'生成物',leftSol:CFG.reactants.map(function(x){return x.formula;}).join(' + '),rightSol:CFG.products.map(function(x){return x.formula;}).join(' + '),nailLabel:'配平',depositLabel:'守恒',arrowText:'反应'});}
  }
  function checkStudent(){
    var values=coeffs(); window.__CHEM_BALANCE_STUDENT_COEFFICIENTS__=values;
    try{
      var result=CHEMSOLVER.checkCoefficients(window.__CHEM_BALANCE_REQUEST__,values);
      window.__CHEM_BALANCE_STUDENT_CHECK__=result;
      student.textContent='balanced='+String(result.balanced)+'；primitive='+String(result.primitive)+'；系数='+values.reactants.concat(values.products).join('、');
      student.dataset.balanced=String(result.balanced);student.dataset.primitive=String(result.primitive);
      student.className=result.balanced?'is-ok':'is-warn';
    }catch(error){
      window.__CHEM_BALANCE_STUDENT_CHECK__={balanced:false,primitive:false,error:error.message};
      student.textContent='系数无效：'+error.message;student.dataset.balanced='false';student.dataset.primitive='false';student.className='is-warn';
    }
  }
  function render(){
    var request={reactants:CFG.reactants,products:CFG.products};
    window.__CHEM_BALANCE_REQUEST__=request;
    try{
      var result=CHEMSOLVER.balanceEquation(request);window.__CHEM_BALANCE_RESULT__=result;
      if(!result.checks||result.checks.ok!==true)throw new Error('守恒校验未通过');
      equation.textContent=result.equation;
      counts.textContent='反应物原子数：'+JSON.stringify(result.atom_counts.left)+'；生成物原子数：'+JSON.stringify(result.atom_counts.right)+'；电荷：'+result.charge_counts.left+' / '+result.charge_counts.right;
      inputs.forEach(function(input){var side=input.dataset.chemBalanceCoefficientSide,index=Number(input.dataset.chemBalanceCoefficientIndex);input.value=result.coefficients[side][index];});
      checkStudent();draw(result,started?1:0);alertBox.hidden=true;alertBox.textContent='';
      window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){
      window.__CHEM_BALANCE_RESULT__=null;equation.textContent='—';counts.textContent='—';alertBox.textContent='输入无效或配平失败：'+error.message;alertBox.hidden=false;
      window.__DATA__={params:request,result:null,checks:{ok:false}};
    }
  }
  inputs.forEach(function(input){input.addEventListener('input',function(){checkStudent();draw(window.__CHEM_BALANCE_RESULT__,started?1:0);});input.addEventListener('change',function(){checkStudent();draw(window.__CHEM_BALANCE_RESULT__,started?1:0);});});
  function startReaction(){
    if(!isReactionScene||!window.__CHEM_BALANCE_RESULT__)return;
    started=true;var token=++animationToken,start=performance.now();
    if(startButton){startButton.disabled=true;startButton.textContent='反应进行中…';}
    function tick(now){
      if(token!==animationToken)return;
      var progress=Math.min(1,(now-start)/900);draw(window.__CHEM_BALANCE_RESULT__,progress);
      if(progress<1)requestAnimationFrame(tick);
      else if(startButton){startButton.disabled=false;startButton.textContent='重新开始反应';}
    }
    requestAnimationFrame(tick);
  }
  if(startButton)startButton.addEventListener('click',startReaction);
  document.getElementById('balance-record').addEventListener('click',function(){if(!window.__CHEM_BALANCE_RESULT__)return;var tr=document.createElement('tr');[rows.children.length+1,equation.textContent,student.textContent].forEach(function(v){var td=document.createElement('td');td.textContent=String(v);tr.appendChild(td);});rows.appendChild(tr);});
  document.getElementById('balance-reset').addEventListener('click',function(){animationToken++;started=!isReactionScene;if(startButton){startButton.disabled=false;startButton.textContent='开始反应';}render();rows.textContent='';});
  render();
})();'''.replace("__BALANCE_CONFIG__", safe)


def render_equation_balance_template(req, config=None):
    resolved_config = _balance_config(req)
    if config:
        # Registered scene metadata contains layout/components but may not
        # carry the chemical equation itself.  Merge it with the allowlisted
        # reaction config instead of treating metadata as a complete request.
        resolved_config.update({
            key: value for key, value in config.items()
            if value is not None and (key not in ("reactants", "products") or value)
        })
    config = resolved_config
    visual_type = "apparatus" if (
        config.get("_scene_id") == "chemistry-reaction-compare"
        or req.get("场景配置") == "chemistry-reaction-compare"
    ) else "diagram"
    is_reaction_scene = visual_type == "apparatus"
    control_specs = []
    for side in ("reactants", "products"):
        for index, item in enumerate(config[side]):
            control_specs.append({
                "id": "balance-%s-%d" % (side, index),
                "label": "%s · %s" % ("反应物" if side == "reactants" else "生成物", item["formula"]),
                "value": "1", "min": "1", "max": "1000000", "unit": "",
                "marker": "data-chem-balance-coefficient-side", "marker_value": side,
                "extra_attrs": {"data-chem-balance-coefficient-index": index},
                "aria_label": "%s系数" % item["formula"],
            })
    controls = render_model_controls(control_specs)
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(
            req.get("学习目标") or ["理解化学方程式配平与原子守恒。", "用学生系数检验最简整数比。"]),
        "2": '<div class="balance-stage"><canvas id="balance-diagram" width="880" height="520" data-visual-type="%s" aria-label="%s"></canvas><p class="balance-caption">%s</p></div>' % (
            visual_type,
            "铁与硫酸铜置换反应装置示意图" if is_reaction_scene else "化学方程式配平示意图",
            "本页为虚拟仿真，展示铁钉置换硫酸铜的反应前后现象；方程式由求解器配平。" if is_reaction_scene
            else "本页为虚拟仿真，只配平给定物质，不推断反应产物。",
        ),
        "3": '<div class="balance-controls">%s%s</div>' % ("".join(controls), render_action_buttons(([('balance-start', '开始反应', True)] if is_reaction_scene else []) + [('balance-record', '记录当前数据', True), ('balance-reset', '重置', False)])),
        "4": '<div class="exp-formula"><div class="exp-reads">%s</div></div><div class="exp-alert" id="balance-alert" hidden></div>' % render_model_result_cards([
            {"id": "equation", "label": "配平后的方程式", "marker": "data-chem-balance-equation"},
            {"id": "counts", "label": "原子数与电荷守恒", "marker": "data-chem-balance-counts"},
            {"id": "student-check", "label": "学生系数检查", "marker": "data-chem-balance-student-check"},
        ]),
        "5": render_record_table(["序号", "方程式", "学生系数状态"], "balance-rows"),
        "6": '<h3>原理</h3><p>配平系数只改变各物质的数量比，不改变化学式；求解器同时核对每种元素的原子数和总电荷。</p><h3>易错点</h3><p>全部系数同时乘以 2 仍然守恒，但不是最简整数比；本页会单独显示 balanced 与 primitive。</p><h3>安全说明</h3><p>本页为虚拟仿真演示，不能替代真实实验。</p>',
        "css": '.balance-stage{width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}.balance-stage canvas{display:block;width:100%;height:clamp(300px,42vw,480px);max-width:100%}.balance-caption{line-height:1.6}.balance-controls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-width:0}.balance-controls input{width:100%;box-sizing:border-box}.balance-controls .exp-btns{grid-column:1/-1}.is-ok{color:#166534!important}.is-warn{color:#9a3412!important}@media(max-width:700px){.balance-controls{grid-template-columns:minmax(0,1fr)}.balance-stage{padding:8px}}',
        "js": _balance_js(config),
    }
    return sections


def _find_solid(req):
    for key in ("固体化学式", "solid_formula", "化学式"):
        direct = _normalized_text(req.get(key, "")).replace(" ", "")
        if direct:
            for entry in KSP_SOLIDS:
                if direct.casefold() == entry["formula"].casefold():
                    return entry
    text = _normalized_text(_request_text(req))
    candidates = []
    for entry in KSP_SOLIDS:
        for name in entry["names"]:
            normalized_name = _normalized_text(name)
            if normalized_name and normalized_name.casefold() in text.casefold():
                candidates.append((len(normalized_name), entry))
    return max(candidates, key=lambda pair: pair[0])[1] if candidates else None


def _read_positive_number(value):
    try:
        number = float(_normalized_text(value).strip())
        return number if 0 < number <= 1e6 else None
    except (TypeError, ValueError, OverflowError):
        return None


def _ksp_number(req, default=None):
    for key in ("Ksp", "ksp", "溶度积"):
        if req.get(key) is not None:
            value = _read_positive_number(req[key])
            if value is not None:
                return value
    text = _normalized_text(_request_text(req))
    number = r"(\d+(?:\.\d+)?(?:\s*e[+-]?\d+)?)"
    patterns = (
        r"(?:K\s*_?\s*sp|溶度积)[^\d]{0,24}" + number,
        r"K\s*_?\s*sp\s*[:=：]\s*" + number,
    )
    for pattern in patterns:
        match = re.search(pattern, text, re.I)
        if match:
            value = _read_positive_number(match.group(1).replace(" ", ""))
            if value is not None:
                return value
    return default


def _normalize_numeric_text(value):
    return (str("" if value is None else value).strip().translate(_SUPERSCRIPTS)
            .replace("×10", "e").replace("·10", "e").replace("×", "e"))


def _ion_value(req, ion, default=0.0):
    direct = req.get("离子初始浓度", req.get("initial_ion_concentrations", {}))
    if isinstance(direct, dict):
        for key in (ion["formula"], ion["display"], *ion["aliases"]):
            if key in direct:
                try:
                    value = float(_normalize_numeric_text(direct[key]).split()[0])
                    if 0 <= value <= 1e3:
                        return value
                except (TypeError, ValueError, OverflowError):
                    pass

    for variable in req.get("核心变量", []) or []:
        if not isinstance(variable, dict):
            continue
        variable_name = _normalized_text(variable.get("名称", ""))
        if any(re.search(alias, variable_name, re.I) for alias in ion["aliases"]):
            for key in ("初始值", "默认值", "重置值", "初值"):
                if variable.get(key) is not None:
                    try:
                        value = float(_normalize_numeric_text(variable[key]).split()[0])
                        if 0 <= value <= 1e3:
                            return value
                    except (TypeError, ValueError, OverflowError):
                        pass

    text = _normalize_numeric_text(_request_text(req))
    number = r"((?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)"
    for alias in ion["aliases"]:
        match = re.search(alias + r"[^\d]{0,24}" + number, text, re.I)
        if match:
            try:
                value = float(match.group(1))
                if 0 <= value <= 1e3:
                    return value
            except (TypeError, ValueError, OverflowError):
                pass
    return default


def _ion_max(req, ion, default=0.1):
    for variable in req.get("核心变量", []) or []:
        if not isinstance(variable, dict):
            continue
        variable_name = _normalized_text(variable.get("名称", ""))
        if not any(re.search(alias, variable_name, re.I) for alias in ion["aliases"]):
            continue
        values = re.findall(r"(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?",
                            _normalize_numeric_text(variable.get("范围", "")), re.I)
        try:
            maximum = max(float(value) for value in values)
            if maximum > 0:
                return min(maximum, 1e3)
        except (ValueError, TypeError):
            pass
    return default


def _requested_page_modules(req):
    raw = req.get("页面模块", []) or []
    if isinstance(raw, str):
        requested = [raw]
    elif isinstance(raw, (list, tuple, set)):
        requested = [str(item) for item in raw]
    else:
        requested = []
    interactions = req.get("交互要求", []) or []
    if isinstance(interactions, str):
        interactions = [interactions]
    source = " ".join(requested + [str(value) for value in interactions])
    compare = any(word in source for word in ("共同离子对比", "基准对比", "对照组", "对比纯水"))
    modules = ["实验示意图", "参数控制", "求解结果", "数据记录", "教学说明"]
    if compare:
        modules.append("共同离子对比")
    return modules


def resolve_ksp_config(req):
    """Convert a lesson request into validated, allowlisted Ksp page data."""
    req = req or {}
    solid = _find_solid(req)
    if solid is None:
        supported = "、".join(entry["display"] for entry in KSP_SOLIDS)
        raise KspConfigurationError("当前 Ksp 模板已登记的物质为：%s；此需求中的物质尚未登记。" % supported)
    ksp = _ksp_number(req, solid.get("default_ksp"))
    if ksp is None:
        raise KspConfigurationError("需求没有给出 %s 的 Ksp 数值；模板不会自行猜测。" % solid["display"])

    ions = []
    for ion in copy.deepcopy(solid["ions"]):
        initial = _ion_value(req, ion)
        maximum = max(_ion_max(req, ion), initial, 1e-6)
        ion.update({"initial_concentration_mol_L": initial,
                    "control_max_mol_L": maximum})
        ions.append(ion)
    return {
        "scene_id": "chemistry-solubility-ksp",
        "solid_formula": solid["formula"],
        "solid_display": solid["display"],
        "Ksp": ksp,
        "ions": ions,
        "assumptions": ["固定温度", "理想稀溶液", "过饱和只判断沉淀倾向"],
        "modules": _requested_page_modules(req),
    }


def ksp_template_values(req):
    config = resolve_ksp_config(req)
    return {"物质": config["solid_formula"], "Ksp": config["Ksp"],
            "初始离子浓度mol_L": [ion["initial_concentration_mol_L"] for ion in config["ions"]],
            "页面模块": config["modules"]}


def _q_expression(ions):
    terms = []
    for ion in ions:
        exponent = int(ion["coefficient"])
        suffix = str(exponent).translate(_SUPERSCRIPT_DIGITS) if exponent > 1 else ""
        terms.append("[%s]%s" % (ion["display"], suffix))
    return "Q=" + "".join(terms)


def _config_for_js(config):
    safe = {"solid_formula": config["solid_formula"], "Ksp": config["Ksp"],
            "ions": [{key: ion[key] for key in
                      ("formula", "display", "charge", "coefficient", "initial_concentration_mol_L")}
                     for ion in config["ions"]]}
    return (json.dumps(safe, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026"))


def _js_template(config):
    template = r'''(function(){
  var CFG=__KSP_CONFIG__;
  var canvas=document.getElementById('ksp-canvas');
  var kspInput=document.getElementById('ksp-value');
  var ionInputs=Array.from(document.querySelectorAll('[data-chem-ksp-ion-index]'))
    .sort(function(a,b){return Number(a.dataset.chemKspIonIndex)-Number(b.dataset.chemKspIonIndex);});
  var ionSliders=Array.from(document.querySelectorAll('[data-chem-ksp-ion-slider-index]'))
    .sort(function(a,b){return Number(a.dataset.chemKspIonSliderIndex)-Number(b.dataset.chemKspIonSliderIndex);});
  var equation=document.querySelector('[data-chem-ksp-equation]');
  var expression=document.querySelector('[data-chem-ksp-expression]');
  var qOut=document.querySelector('[data-chem-ksp-ion-product]');
  var stateOut=document.querySelector('[data-chem-ksp-state]');
  var solOut=document.querySelector('[data-chem-ksp-solubility]');
  var alertBox=document.getElementById('ksp-alert');
  var rows=document.getElementById('ksp-rows');
  var defaults=[kspInput.value].concat(ionInputs.map(function(input){return input.value;}));
  function exp(value){return Number(value).toExponential(4);}
  function render(){
    var request={solid_formula:CFG.solid_formula,Ksp:kspInput.valueAsNumber,ions:CFG.ions.map(function(ion,index){
      return {formula:ion.formula,charge:ion.charge,coefficient:ion.coefficient,
        initial_concentration_mol_L:ionInputs[index].valueAsNumber};
    })};
    window.__CHEM_KSP_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solveSolubilityEquilibrium(request);
      window.__CHEM_KSP_RESULT__=result;
      if(!result.checks||result.checks.ok!==true) throw new Error('求解器校验未通过');
      equation.textContent=result.dissolution_equation;
      expression.textContent='Q='+result.ions.map(function(ion,index){
        var power=ion.coefficient>1?String(ion.coefficient).replace(/[0-9]/g,function(d){return '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)];}):'';
        return '['+CFG.ions[index].display+']'+power;
      }).join('');
      qOut.textContent='Q='+exp(result.initial_ion_product)+'；Ksp='+exp(result.Ksp);
      stateOut.textContent=({unsaturated:'未饱和 · 可继续溶解',saturated:'饱和 · 动态平衡',
        supersaturated:'过饱和 · 有沉淀倾向'})[result.saturation_state]||'状态未知';
      solOut.textContent=result.molar_solubility_mol_L===null?'无定义（过饱和）':
        exp(result.molar_solubility_mol_L)+' mol/L';
      document.getElementById('ksp-value-label').textContent=exp(result.Ksp);
      ionInputs.forEach(function(input,index){
        document.getElementById('ksp-ion-'+index+'-label').textContent=String(request.ions[index].initial_concentration_mol_L);
      });
      document.getElementById('ksp-formula').textContent='Q / Ksp = '+exp(result.saturation_ratio);
      document.getElementById('ksp-hint').textContent=result.precipitation_expected?
        'Q 大于 Ksp：有沉淀倾向；页面不计算沉淀量或新的平衡。':
        '按固定温度、理想稀溶液模型计算；图示和读数使用同一求解结果。';
      alertBox.hidden=true;alertBox.textContent='';
      CHEM.solubility(canvas,result);
      var comparison=document.getElementById('ksp-common-ion-comparison');
      if(comparison){
        var baselineRequest={solid_formula:request.solid_formula,Ksp:request.Ksp,
          ions:request.ions.map(function(ion){return Object.assign({},ion,{initial_concentration_mol_L:0});})};
        var baselineResult=CHEMSOLVER.solveSolubilityEquilibrium(baselineRequest);
        if(!baselineResult.checks||baselineResult.checks.ok!==true) throw new Error('共同离子基准值求解失败');
        document.getElementById('ksp-baseline-solubility').textContent=
          baselineResult.molar_solubility_mol_L===null?'无定义':exp(baselineResult.molar_solubility_mol_L)+' mol/L';
        document.getElementById('ksp-current-solubility').textContent=
          result.molar_solubility_mol_L===null?'无定义（过饱和）':exp(result.molar_solubility_mol_L)+' mol/L';
      }
      window.__CHEM_KSP_CONTROLS__={Ksp:kspInput.valueAsNumber,
        ion_indices:ionInputs.map(function(input,index){return index;}),
        initial_concentrations_mol_L:request.ions.map(function(ion){return ion.initial_concentration_mol_L;})};
      window.__DATA__={params:{Ksp:request.Ksp,ions:request.ions},
        result:{Q:result.initial_ion_product,state:result.saturation_state,
          solubility:result.molar_solubility_mol_L},checks:result.checks};
    }catch(error){
      window.__CHEM_KSP_RESULT__=null;
      equation.textContent='—';qOut.textContent='—';stateOut.textContent='无法计算';solOut.textContent='—';
      alertBox.textContent='输入无效或求解失败：'+error.message;alertBox.hidden=false;
      /* 保留上一次有效画面，错误通过提示框反馈，避免越界输入导致白屏。 */
      window.__DATA__={params:{Ksp:request.Ksp,ions:request.ions},result:null,checks:{ok:false}};
    }
  }
  ionSliders.forEach(function(slider,index){slider.addEventListener('input',function(){
    ionInputs[index].value=slider.value;render();
  });});
  ionInputs.forEach(function(input,index){input.addEventListener('input',function(){
    ionSliders[index].value=input.value;render();
  });});
  kspInput.addEventListener('input',render);
  document.getElementById('btn-record').addEventListener('click',function(){
    if(!window.__CHEM_KSP_RESULT__)return;
    var result=window.__CHEM_KSP_RESULT__,tr=document.createElement('tr');
    var values=[rows.children.length+1,exp(kspInput.valueAsNumber)];
    ionInputs.forEach(function(input){values.push(String(input.valueAsNumber));});
    values.push(exp(result.initial_ion_product),stateOut.textContent,solOut.textContent);
    values.forEach(function(value){var td=document.createElement('td');td.textContent=String(value);tr.appendChild(td);});
    rows.appendChild(tr);
  });
  document.getElementById('btn-reset').addEventListener('click',function(){
    kspInput.value=defaults[0];ionInputs.forEach(function(input,index){
      input.value=defaults[index+1];ionSliders[index].value=defaults[index+1];
    });rows.innerHTML='';render();
  });
  render();
})();'''
    return template.replace("__KSP_CONFIG__", _config_for_js(config))


def render_ksp_template(req, config=None):
    """Compose a Ksp lesson from an allowlisted solid config and page parts."""
    config = config or resolve_ksp_config(req)
    title = html.escape(str(req.get("实验名称") or (config["solid_display"] + "溶解平衡")))
    goals = req.get("学习目标") or [
        "比较离子积 Q 与 Ksp，判断溶液状态。",
        "观察共同离子浓度对额外摩尔溶解度的影响。",
    ]
    ksp_text = format(config["Ksp"], ".12g")
    ion_specs = []
    for index, ion in enumerate(config["ions"]):
        ion_specs.append({"id": "ksp-ion-%d" % index, "label": "初始 %s 浓度" % ion["display"],
                         "kind": "slider_number", "value": format(ion["initial_concentration_mol_L"], ".12g"),
                         "max": format(ion["control_max_mol_L"], ".12g"), "index": index,
                         "aria_label": ion["display"] + "浓度", "unit": "mol/L"})
    table_headers = ["序号", "Ksp"] + ["[%s]初始" % ion["display"] for ion in config["ions"]] + [
        "Q", "状态", "s（mol/L）"]
    expression = _q_expression(config["ions"])
    equation_description = "%s(s) ⇌ %s" % (
        config["solid_display"], " + ".join(
            ((str(ion["coefficient"]) if ion["coefficient"] > 1 else "") + ion["display"] + "(aq)")
            for ion in config["ions"]))

    comparison_html = ""
    if "共同离子对比" in config["modules"]:
        comparison_html = render_comparison_panel(
            "ksp-common-ion-comparison", "共同离子影响对比",
            "无初始共同离子时的摩尔溶解度", "当前输入下的额外摩尔溶解度",
            "ksp-baseline-solubility", "ksp-current-solubility")

    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(goals),
        "2": (
            '<div class="ksp-scene-card"><canvas id="ksp-canvas" data-visual-type="particle" '
            'aria-label="%s 固体、溶液离子与溶解平衡示意图"></canvas>'
            '<p class="ksp-scene-caption">图示随当前求解结果更新；过饱和只表示有沉淀倾向。</p></div>'
            % html.escape(config["solid_display"])
        ),
        "3": (
            '<div class="ksp-controls">' +
            render_model_controls([{"id": "ksp-value", "label": "溶度积 Ksp", "value": ksp_text,
                                    "min": "1e-80", "max": "1e6", "marker": "data-chem-ksp-value",
                                    "aria_label": "溶度积 Ksp"}] + ion_specs) +
            render_action_buttons([("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)]) +
            "</div>"
        ),
        "4": (
            '<div class="exp-reads">' + render_model_result_cards([
                {"id": "equation", "label": "溶解方程", "marker": "data-chem-ksp-equation"},
                {"id": "expression", "label": "离子积表达式", "marker": "data-chem-ksp-expression", "initial": expression},
                {"id": "ion-product", "label": "当前离子积", "marker": "data-chem-ksp-ion-product"},
                {"id": "state", "label": "溶液状态", "marker": "data-chem-ksp-state"},
                {"id": "solubility", "label": "额外摩尔溶解度", "marker": "data-chem-ksp-solubility"},
            ]) + '</div>' + comparison_html + '<div class="exp-formula" id="ksp-formula"></div>'
            '<p class="exp-note" id="ksp-hint">本页为教学演示（虚拟仿真），按固定温度、理想稀溶液模型计算。</p>'
            '<div class="exp-alert" id="ksp-alert" hidden></div>'
        ),
        "5": render_record_table(table_headers, "ksp-rows"),
        "6": (
            '<h3>原理</h3><p>%s；离子积表达式为 %s。'
            '比较 Q 与 Ksp 可判断未饱和、饱和或过饱和状态；共同离子会降低额外溶解量。</p>'
            '<h3>易错点</h3><p>难溶固体不写入 Ksp 表达式；过饱和表示有沉淀倾向，本页面不计算沉淀后的新平衡。</p>'
            '<h3>结论</h3><p>数值读数和实验示意图由同一个学科求解结果驱动。</p>'
            '<h3>适用范围</h3><p>按给定 Ksp、固定温度和理想稀溶液近似计算；不推算活度系数、络合或温度依赖。</p>'
            % (html.escape(equation_description), html.escape(expression))
        ),
        "css": (
            '.ksp-scene-card{width:100%;min-width:0;padding:14px;box-sizing:border-box;'
            'border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}'
            '#ksp-canvas{display:block;width:100%;height:460px;max-width:100%}'
            '.ksp-scene-caption{margin:8px 4px 0;color:#536b80;font-size:14px}'
            '.ksp-controls{display:grid;gap:14px;min-width:0}'
            '.ksp-controls input{width:100%;max-width:100%;box-sizing:border-box}'
            '.ksp-controls input[type=range]{accent-color:#438bd2;margin:10px 0}'
            '.exp-comparison{margin:16px 0;padding:14px;border:1px solid #d8e7f5;border-radius:12px;'
            'background:#f7fbff}.exp-comparison-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
            '.exp-read .v{overflow-wrap:anywhere;min-width:0}'
            '@media(max-width:700px){#ksp-canvas{height:340px}.ksp-scene-card{padding:8px} '
            '.exp-comparison-grid{grid-template-columns:minmax(0,1fr)}}'
        ),
        "js": _js_template(config),
    }
    return sections


def _titration_config_for_js(config):
    safe = {
        "acid": {key: config["acid"][key] for key in
                 ("formula", "name", "concentration_mol_L", "volume", "volume_unit")},
        "base": {key: config["base"][key] for key in
                 ("formula", "name", "concentration_mol_L", "volume", "volume_unit")},
        "slider_max_ml": config["slider_max_ml"],
    }
    return (json.dumps(safe, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026"))


def _titration_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__TITRATION_CONFIG__;
  var $=function(selector){return document.querySelector(selector);};
  var acidC=$('[data-chem-titration-acid-concentration]');
  var acidV=$('[data-chem-titration-acid-volume]');
  var acidU=$('[data-chem-titration-acid-unit]');
  var baseC=$('[data-chem-titration-base-concentration]');
  var baseV=$('[data-chem-titration-base-volume]');
  var baseU=$('[data-chem-titration-base-unit]');
  var baseRange=document.getElementById('titration-base-volume-range');
  var stage=document.getElementById('titration-3d-stage');
  var apparatus=document.getElementById('titration-components');
  var legacyApparatus=document.getElementById('titration-apparatus-fallback');
  var componentView=null;
  var running=false;
  var curve=document.getElementById('titration-curve');
  var rows=document.getElementById('titration-rows');
  var alertBox=document.getElementById('titration-alert');
  var defaults={acidC:acidC.value,acidV:acidV.value,acidU:acidU.value,
    baseC:baseC.value,baseV:baseV.value,baseU:baseU.value};
  var titrationAssembly=[
    {id:'chem-lab-bench',at:[0,0,0],props:{width:7.4,depth:3.2}},
    {id:'chem-stand',at:[-1.25,0.32,0],props:{height:3.2,clampAt:2.05,arm:0.9}},
    {id:'burette',at:[-0.38,1.45,0.58],props:{reading:25,includeClamp:false}},
    {id:'conical-flask',at:[-0.38,0.72,0.05],props:{fill:0.34,color:'#d8b9f0'}},
    {id:'dropper-pipette',at:[1.18,0.5,0.34],rotation:[0,0,-0.55],scale:0.45},
    {id:'reagent-bottle',at:[1.72,0.62,0.25],props:{text:CFG.base.formula}}
  ];
  function volumeFactor(unit){return String(unit).toLowerCase()==='ml'?1:1000;}
  function formatNumber(value,digits){
    var number=Number(value);
    return Number.isFinite(number)?number.toPrecision(digits||4).replace(/(?:\.0+|(\.\d*?)0+)$/,'$1'):String(value);
  }
  function stateLabel(state){return ({acidic:'酸性（酸过量）',equivalence:'当量点（恰好中和）',basic:'碱性（碱过量）'})[state]||'状态未知';}
  function updateTitration3D(request,result){
    if(!componentView||!componentView.setProps||!result)return;
    var factor=volumeFactor(request.base.volume_unit);
    var volumeMl=Math.max(0,Number(request.base.volume)*factor);
    var equivalenceMl=Math.max(0.001,Number(result.equivalence_volume_ml)||1);
    var progress=Math.max(0,Math.min(1,volumeMl/Math.max(equivalenceMl*1.5,1)));
    var fill=Math.max(0.18,Math.min(0.82,0.28+progress*0.34));
    var color=result.state==='basic'?'#e3c2ed':result.state==='equivalence'?'#ead7ee':'#c7dfe5';
    try{componentView.setProps({time:0,volumeMl:volumeMl,pH:result.pH,state:result.state,
      componentProps:{
        'burette':{reading:Math.max(0,Math.min(50,50-volumeMl))},
        'conical-flask':{fill:fill,color:color},
        'reagent-bottle':{text:CFG.base.formula}
      }});}catch(ignore){}
  }
  function mountTitration3D(){
    if(!apparatus||!window.COMPONENTS3D||!window.COMPONENTS3D.mountForScene){
      if(legacyApparatus)legacyApparatus.style.display='block';
      return;
    }
    window.COMPONENTS3D.mountForScene(apparatus,'chemistry-acid-base-titration',{
      id:'chemistry-acid-base-titration',components:titrationAssembly,
      assembly:titrationAssembly,camera:[4.9,3.5,7.4],target:[0,1.25,0],autoFitCamera:false
    }).then(function(view){
      componentView=view;apparatus.dataset.components3dReady='true';
      if(stage){
        stage.dataset.components3dReady='true';
        stage.dataset.components3dMounted='true';
        stage.dataset.componentsReady='true';
        stage.dataset.components3dMode='independent-assembly';
        stage.dataset.components3dScene='chemistry-acid-base-titration';
        stage.dataset.components3dIds='chem-lab-bench,chem-stand,burette,conical-flask,dropper-pipette,reagent-bottle';
      }
      if(window.__DATA__){
        window.__DATA__.components3d=true;
        window.__DATA__.completeExperiment=true;
        window.__DATA__.sceneId='chemistry-acid-base-titration';
      }
      window.__GALLERY_RESULT__=Object.assign({},window.__GALLERY_RESULT__||{},
        {scene_id:'chemistry-acid-base-titration',components3d:true,completeExperiment:true});
      if(legacyApparatus)legacyApparatus.style.visibility='hidden';
      var result=window.__CHEM_TITRATION_RESULT__;
      if(result)updateTitration3D(window.__CHEM_TITRATION_REQUEST__,result);
    }).catch(function(error){
      apparatus.dataset.components3dError='true';
      if(stage)stage.dataset.components3dError='true';
      if(legacyApparatus){legacyApparatus.style.display='block';legacyApparatus.style.visibility='visible';}
      var hint=document.getElementById('titration-3d-error');
      if(hint)hint.textContent='3D装置加载失败，已切换为兼容绘图：'+(error&&error.message||error);
    });
  }
  function makeRequest(){
    return {acid:{formula:CFG.acid.formula,concentration_mol_L:acidC.valueAsNumber,
      volume:acidV.valueAsNumber,volume_unit:acidU.value},
      base:{formula:CFG.base.formula,concentration_mol_L:baseC.valueAsNumber,
        volume:baseV.valueAsNumber,volume_unit:baseU.value}};
  }
  function clearCanvas(canvas){
    if(!canvas)return;
    var ctx=canvas.getContext('2d');
    if(ctx)ctx.clearRect(0,0,canvas.width,canvas.height);
  }
  function solveCurve(request,result){
    var equivalenceMl=Number(result.equivalence_volume_ml);
    var factor=volumeFactor(request.base.volume_unit);
    var currentMl=Number(request.base.volume)*factor;
    var allowedMl=1000000*factor;
    var maxMl=Math.min(allowedMl,Math.max(equivalenceMl*1.5,currentMl*1.12,1));
    var values=[];
    for(var i=0;i<=48;i++)values.push(maxMl*i/48);
    values.push(Math.min(maxMl,currentMl));
    if(equivalenceMl<=maxMl){
      var delta=Math.max(equivalenceMl*0.004,0.001);
      values.push(Math.max(0,equivalenceMl-delta),equivalenceMl,Math.min(maxMl,equivalenceMl+delta));
    }
    values=Array.from(new Set(values.map(function(value){return Number(value.toPrecision(12));})))
      .sort(function(a,b){return a-b;});
    var samples=values.map(function(volumeMl){
      var sampleRequest={acid:Object.assign({},request.acid),
        base:Object.assign({},request.base,{volume:volumeMl/factor})};
      var sampleResult=CHEMSOLVER.solveAcidBaseTitration(sampleRequest);
      if(!sampleResult.checks||sampleResult.checks.ok!==true)throw new Error('滴定曲线样本未通过求解器守恒校验');
      return {volume_ml:volumeMl,pH:sampleResult.pH,state:sampleResult.state,
        request:sampleRequest,result:sampleResult};
    });
    return {max_ml:maxMl,equivalence_ml:equivalenceMl,current_ml:currentMl,samples:samples};
  }
    function syncBaseSlider(request,equivalenceMl){
    var ml=request.base.volume*volumeFactor(request.base.volume_unit);
      // 酸液浓度/体积改变后，当量体积也会改变；滑块上限必须跟着
      // 当前理论当量点更新，否则可能永远到不了碱过量区，酚酞不会变红。
      var targetMax=Math.max(Number(equivalenceMl)||0,1)*1.5;
      var max=Math.max(targetMax,ml*1.15,1);
    baseRange.max=String(Math.min(1000000,max));
    baseRange.value=String(Math.min(ml,Number(baseRange.max)));
    var unitLabel=document.getElementById('titration-base-volume-unit-label');
    if(unitLabel)unitLabel.textContent=request.base.volume_unit;
    var acidUnitLabel=document.getElementById('titration-acid-volume-unit-label');
    if(acidUnitLabel)acidUnitLabel.textContent=request.acid.volume_unit;
  }
  function render(){
    var request=makeRequest();
    window.__CHEM_TITRATION_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solveAcidBaseTitration(request);
      if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒校验未通过');
      var curveData=solveCurve(request,result);
      window.__CHEM_TITRATION_RESULT__=result;
      window.__CHEM_TITRATION_CURVE_SAMPLES__=curveData.samples;
      window.__CHEM_TITRATION_CURVE_DATA__=curveData;
      document.querySelector('[data-chem-titration-equation]').textContent=result.equation;
      document.querySelector('[data-chem-titration-ph]').textContent='pH = '+result.pH.toFixed(2);
      document.querySelector('[data-chem-titration-state]').textContent=stateLabel(result.state);
      document.querySelector('[data-chem-titration-equivalence]').textContent=formatNumber(result.equivalence_volume_ml,4)+' mL';
      document.querySelector('[data-chem-titration-acid-remaining]').textContent=formatNumber(result.acid_moles_remaining,4)+' mol';
      document.querySelector('[data-chem-titration-base-remaining]').textContent=formatNumber(result.base_moles_remaining,4)+' mol';
      document.getElementById('titration-formula').textContent=
        'n(酸) = '+formatNumber(result.acid_moles_initial,4)+' mol；n(碱) = '+formatNumber(result.base_moles_added,4)+
        ' mol；n(已中和) = '+formatNumber(result.neutralized_moles,4)+' mol。';
      document.getElementById('titration-acid-concentration-label').textContent=formatNumber(request.acid.concentration_mol_L,4);
      document.getElementById('titration-acid-volume-label').textContent=formatNumber(request.acid.volume,4);
      document.getElementById('titration-base-concentration-label').textContent=formatNumber(request.base.concentration_mol_L,4);
      document.getElementById('titration-base-volume-label').textContent=formatNumber(request.base.volume,4);
      document.getElementById('titration-chart-summary').textContent=
        '当前 pH '+result.pH.toFixed(2)+'；理论当量体积 '+formatNumber(result.equivalence_volume_ml,4)+' mL；图中数据点逐个由滴定求解器计算。';
      syncBaseSlider(request,result.equivalence_volume_ml);
      updateTitration3D(request,result);
      if(!componentView&&legacyApparatus)CHEM.titration(legacyApparatus,result);
      CHEM.titrationCurve(curve,curveData,result);
      alertBox.hidden=true;alertBox.textContent='';
      window.__DATA__={params:request,result:result,checks:result.checks,
        titrationCurveSamples:curveData.samples.length,
        components3d:!!componentView,completeExperiment:!!componentView,
        sceneId:'chemistry-acid-base-titration'};
      window.__GALLERY_REQUEST__={scene_id:'chemistry-acid-base-titration',params:request,running:running};
      window.__GALLERY_RESULT__={scene_id:'chemistry-acid-base-titration',params:request,
        result:result,components3d:!!componentView,completeExperiment:!!componentView};
    }catch(error){
      window.__CHEM_TITRATION_RESULT__=null;window.__CHEM_TITRATION_CURVE_SAMPLES__=[];
      window.__CHEM_TITRATION_CURVE_DATA__=null;
      document.querySelector('[data-chem-titration-equation]').textContent='—';
      document.querySelector('[data-chem-titration-ph]').textContent='pH = —';
      document.querySelector('[data-chem-titration-state]').textContent='无法计算';
      ['[data-chem-titration-equivalence]','[data-chem-titration-acid-remaining]','[data-chem-titration-base-remaining]']
        .forEach(function(selector){document.querySelector(selector).textContent='—';});
      document.getElementById('titration-formula').textContent='当前输入无法形成有效计算结果。';
      alertBox.textContent='输入无效或超出当前模型范围：'+error.message;alertBox.hidden=false;
      /* 保留上一次有效的装置图和曲线，错误通过提示框反馈，避免越界输入导致白屏。 */
      window.__DATA__={params:request,result:null,checks:{ok:false},
        components3d:!!componentView,completeExperiment:!!componentView,
        sceneId:'chemistry-acid-base-titration'};
    }
  }
  [acidC,acidV,acidU,baseC,baseV,baseU].forEach(function(control){
    control.addEventListener('input',render);control.addEventListener('change',render);
  });
  baseRange.addEventListener('input',function(){
    var value=Number(baseRange.value),factor=volumeFactor(baseU.value);
    baseV.value=String(value/factor);render();
  });
  document.getElementById('btn-record').addEventListener('click',function(){
    var result=window.__CHEM_TITRATION_RESULT__;if(!result)return;
    var values=[rows.children.length+1,formatNumber(result.base.volume_input,4)+' '+result.base.volume_unit,
      result.pH.toFixed(2),stateLabel(result.state),formatNumber(result.acid_moles_remaining,4),formatNumber(result.base_moles_remaining,4)];
    var row=document.createElement('tr');values.forEach(function(value){var cell=document.createElement('td');cell.textContent=String(value);row.appendChild(cell);});rows.appendChild(row);
  });
  document.getElementById('btn-reset').addEventListener('click',function(){
    acidC.value=defaults.acidC;acidV.value=defaults.acidV;acidU.value=defaults.acidU;
    baseC.value=defaults.baseC;baseV.value=defaults.baseV;baseU.value=defaults.baseU;
    rows.textContent='';running=false;render();
  });
  var startButton=document.getElementById('btn-start');
  if(startButton)startButton.addEventListener('click',function(){
    running=!running;startButton.textContent=running?'暂停演示':'开始演示';
    if(componentView&&componentView.setRunning)componentView.setRunning(running);
  });
  window.addEventListener('resize',function(){
    var result=window.__CHEM_TITRATION_RESULT__,data=window.__CHEM_TITRATION_CURVE_DATA__;
    if(result&&data){updateTitration3D(window.__CHEM_TITRATION_REQUEST__,result);if(!componentView&&legacyApparatus)CHEM.titration(legacyApparatus,result);CHEM.titrationCurve(curve,data,result);}
  });
  setTimeout(mountTitration3D,0);
  render();
})();'''
    return template.replace("__TITRATION_CONFIG__", _titration_config_for_js(config))


def render_acid_base_titration_template(req, config=None):
    """Compose a titration page from shared parts plus a dedicated curve and apparatus."""
    config = config or resolve_acid_base_titration_config(req)
    acid, base = config["acid"], config["base"]
    goals = req.get("学习目标") or [
        "理解酸碱中和反应和理论当量点。",
        "观察滴定液体积变化时溶液 pH 的变化。",
    ]
    title = html.escape(str(req.get("实验名称") or "酸碱中和滴定"))
    unit_options = [("mL", "mL（毫升）"), ("L", "L（升）")]
    acid_specs = [
        {"id": "titration-acid-concentration", "label": "酸液浓度", "value": format(acid["concentration_mol_L"], ".12g"),
         "min": "0.000001", "max": "1", "unit": "mol/L", "marker": "data-chem-titration-acid-concentration"},
        {"id": "titration-acid-volume", "label": "酸液体积", "value": format(acid["volume"], ".12g"),
         "min": "0.000001", "max": "1000000", "marker": "data-chem-titration-acid-volume"},
        {"id": "titration-acid-unit", "label": "酸液体积单位", "kind": "select", "value": acid["volume_unit"],
         "options": unit_options, "marker": "data-chem-titration-acid-unit"},
    ]
    base_specs = [
        {"id": "titration-base-concentration", "label": "滴定液浓度", "value": format(base["concentration_mol_L"], ".12g"),
         "min": "0.000001", "max": "1", "unit": "mol/L", "marker": "data-chem-titration-base-concentration"},
        {"id": "titration-base-volume", "label": "滴入体积", "kind": "dual", "value": format(base["volume"], ".12g"),
         "min": "0", "max": format(config["slider_max_ml"], ".12g"),
         "marker": "data-chem-titration-base-volume",
         "extra_attrs": {"data-gallery-param": "base-volume"}},
        {"id": "titration-base-unit", "label": "滴定液体积单位", "kind": "select", "value": base["volume_unit"],
         "options": unit_options, "marker": "data-chem-titration-base-unit"},
    ]
    controls = (
        '<section class="titration-control-group"><h3>待测酸液</h3>'
        + render_model_controls(acid_specs)
        + '</section><section class="titration-control-group"><h3>滴定液</h3>'
        + render_model_controls(base_specs)
        + '<span class="titration-unit-caption">当前数值单位：<b id="titration-base-volume-unit-label">%s</b></span>'
          % html.escape(base["volume_unit"])
        + '</section>'
    )
    table = render_record_table(
        ["序号", "滴入体积", "pH", "状态", "剩余酸量（mol）", "剩余碱量（mol）"],
        "titration-rows")
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(goals),
        "2": (
            '<div class="titration-stage"><div class="titration-apparatus-frame">'
            '<div id="titration-3d-stage" class="component3d-stage" data-components3d-stage="true" '
            'data-scene-engine="COMPONENTS3D" data-scene-id="chemistry-acid-base-titration" '
            'role="img" aria-label="%s滴定实验三维装置">'
            '<canvas id="titration-apparatus-fallback" width="880" height="700" data-visual-type="apparatus" '
            'aria-label="%s滴定实验兼容装置图"></canvas>'
            '<div id="titration-components" class="titration-component-host gallery-component-host" aria-label="Three.js滴定器材组装"></div>'
            '<div id="titration-3d-error" class="titration-3d-error" aria-live="polite"></div></div></div>'
            '<p class="titration-scene-caption">滴定管中的滴定液加入锥形瓶；装置状态随当前求解结果更新。'
            '本页为教学虚拟仿真，指示剂颜色仅作示意。</p></div>'
            % (html.escape(acid["name"] + "与" + base["name"]),
               html.escape(acid["name"] + "与" + base["name"]))
        ),
        "3": '<div class="titration-controls">%s</div>' % controls +
             render_action_buttons([("btn-start", "开始演示", True), ("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)]),
        "4": (
            '<div class="exp-reads">'
            + render_model_result_cards([
                {"id": "equation", "label": "中和方程式", "marker": "data-chem-titration-equation"},
                {"id": "ph", "label": "当前 pH", "marker": "data-chem-titration-ph"},
                {"id": "state", "label": "溶液状态", "marker": "data-chem-titration-state"},
                {"id": "equivalence", "label": "理论当量体积", "marker": "data-chem-titration-equivalence"},
                {"id": "acid-remaining", "label": "剩余酸的物质的量", "marker": "data-chem-titration-acid-remaining"},
                {"id": "base-remaining", "label": "剩余碱的物质的量", "marker": "data-chem-titration-base-remaining"},
            ]) + '</div><div class="exp-formula" id="titration-formula"></div>'
            '<section class="titration-chart-panel"><h3>pH—滴入体积曲线</h3>'
            '<canvas id="titration-curve" data-chem-titration-curve aria-label="滴定曲线"></canvas>'
            '<p id="titration-chart-summary" class="titration-chart-summary"></p></section>'
            '<div class="exp-alert" id="titration-alert" hidden></div>'
        ),
        "5": table,
        "6": (
            '<h3>反应方程式</h3><p>%s(aq) + %s(aq) → %s(aq) + H₂O(l)。'
            '当前模型按 1:1 反应计算。</p>'
            '<h3>当量点</h3><p>酸与碱恰好按反应比例完全反应时到达理论当量点。曲线上的每个采样点都由同一个滴定求解器重新计算，'
            '蓝色虚线标出理论当量体积，圆点表示当前输入。</p>'
            '<h3>变化规律</h3><p>随着强碱滴入体积增加，溶液中的酸逐渐被中和，pH 从酸性区域向中性并继续升高；'
            '越过理论当量点后，碱过量使 pH 继续升高。</p>'
            '<h3>模型范围</h3><p>当前仅支持强一元酸 HCl、HBr、HI、HNO₃、HClO₄ 与强一元碱 LiOH、NaOH、KOH；'
            '按 25°C、理想溶液和完全电离近似计算，并考虑水的自电离。弱酸弱碱、多元酸碱、活度效应和指示剂误差不在本模型范围内。</p>'
            % (html.escape(acid["formula"]), html.escape(base["formula"]),
               html.escape(base["formula"].replace("OH", "") + acid["formula"].replace("H", "")))
        ),
        "css": (
            '.titration-stage,.titration-chart-panel{width:100%;min-width:0;box-sizing:border-box;'
            'padding:14px;border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}'
            '.titration-apparatus-frame{width:100%;height:clamp(360px,52vw,560px);min-width:0;overflow:hidden;border-radius:10px}'
            '#titration-3d-stage{position:relative;width:100%;height:100%;min-height:0;overflow:hidden;background:linear-gradient(180deg,#edf7fc,#d9eaf3)}'
            '#titration-apparatus-fallback{position:absolute;inset:0;z-index:0;display:none;width:100%;height:100%;max-width:100%}'
            '.titration-component-host{position:absolute;inset:0;z-index:1;width:100%;height:100%;min-height:0;overflow:hidden}'
            '.titration-3d-error{position:absolute;left:12px;bottom:10px;z-index:3;color:#8a4b26;font-size:12px;pointer-events:none}'
            '.titration-scene-caption,.titration-chart-summary,.titration-unit-caption{color:#536b80;font-size:14px;line-height:1.6}'
            '.titration-controls{display:grid;gap:14px;min-width:0}.titration-control-group{display:grid;gap:10px;'
            'min-width:0;padding:16px;border:1px solid #d8e7f5;border-radius:12px;background:#f8fbfe}'
            '.titration-control-group h3,.titration-chart-panel h3{margin:0 0 4px;color:#245d91;font-size:18px}'
            '.titration-controls input,.titration-controls select{width:100%;max-width:100%;box-sizing:border-box}'
            '.titration-controls input[type=range]{accent-color:#438bd2;margin:8px 0}'
            '.titration-controls select{min-height:42px;padding:8px 12px;border:1px solid #c9d8e6;border-radius:8px;background:#fff;color:#20384d}'
            '.titration-controls .exp-field{min-width:0}.titration-controls .exp-label{gap:12px;flex-wrap:wrap}'
            '.titration-unit-caption{margin-top:-7px}.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
            '.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}'
            '.titration-chart-panel{margin-top:16px}.titration-chart-panel canvas{display:block;width:100%;height:320px;max-width:100%;margin-top:12px}'
            '@media(max-width:700px){.titration-apparatus-frame{height:390px}.exp-reads{grid-template-columns:minmax(0,1fr)}'
            '.titration-stage,.titration-chart-panel{padding:8px}.titration-chart-panel canvas{height:260px}}'
        ),
        "js": _titration_js_template(config),
    }
    return sections


def _precipitation_config_for_js(config):
    safe = {
        "reaction_id": config["reaction_id"],
        "solutions": [{key: item[key] for key in
                       ("formula", "concentration_mol_L", "volume", "volume_unit")}
                      for item in config["solutions"]],
        "progress": config["progress"],
    }
    return (json.dumps(safe, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026"))


def _precipitation_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__PRECIPITATION_CONFIG__, $=function(s){return document.querySelector(s);};
  var concentrations=Array.from(document.querySelectorAll('[data-chem-precip-concentration-index]'))
    .sort(function(a,b){return Number(a.dataset.chemPrecipConcentrationIndex)-Number(b.dataset.chemPrecipConcentrationIndex);});
  var volumes=Array.from(document.querySelectorAll('[data-chem-precip-volume-index]'))
    .sort(function(a,b){return Number(a.dataset.chemPrecipVolumeIndex)-Number(b.dataset.chemPrecipVolumeIndex);});
  var units=Array.from(document.querySelectorAll('[data-chem-precip-unit-index]'))
    .sort(function(a,b){return Number(a.dataset.chemPrecipUnitIndex)-Number(b.dataset.chemPrecipUnitIndex);});
  var progress=$('[data-chem-precip-progress]'), canvas=document.getElementById('precipitation-apparatus');
  var rows=document.getElementById('precipitation-rows'), alertBox=document.getElementById('precipitation-alert');
  var defaults={concentrations:concentrations.map(function(x){return x.value;}),volumes:volumes.map(function(x){return x.value;}),
    units:units.map(function(x){return x.value;}),progress:progress.value};
  function factor(unit){return String(unit).toLowerCase()==='ml'?0.001:1;}
  function fmt(value){var n=Number(value);return Number.isFinite(n)?n.toPrecision(5).replace(/(?:\.0+|(\.\d*?)0+)$/,'$1'):String(value);}
  function makeRequest(){return {solutions:CFG.solutions.map(function(item,index){return {formula:item.formula,
    concentration_mol_L:concentrations[index].valueAsNumber,volume:volumes[index].valueAsNumber,volume_unit:units[index].value};}),
    progress:progress.valueAsNumber};}
  function render(){
    var request=makeRequest();window.__CHEM_PRECIP_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solvePrecipitation(request);
      if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒校验未通过');
      window.__CHEM_PRECIP_RESULT__=result;
      $('[data-chem-precip-equation]').textContent=result.equation;
      $('[data-chem-precip-net-ionic]').textContent=result.net_ionic_equation;
      $('[data-chem-precip-mass]').textContent=fmt(result.precipitate_mass_g)+' g';
      $('[data-chem-precip-moles]').textContent=fmt(result.precipitate_moles)+' mol';
      $('[data-chem-precip-state]').textContent=result.precipitation_occurs?'已生成 '+result.precipitate_formula+' 沉淀':'当前未生成可见沉淀';
      $('[data-chem-precip-limiting]').textContent=(result.limiting_reactants||[]).join('、')||'无';
      document.getElementById('precipitation-progress-label').textContent=Math.round(request.progress*100)+'%';
      document.getElementById('precipitation-summary').textContent='沉淀质量 '+fmt(result.precipitate_mass_g)+' g；图示、方程式和读数使用同一个求解结果。';
      CHEM.precipitation(canvas,result);
      alertBox.hidden=true;alertBox.textContent='';
      window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){
      window.__CHEM_PRECIP_RESULT__=null;
      ['[data-chem-precip-equation]','[data-chem-precip-net-ionic]','[data-chem-precip-mass]',
       '[data-chem-precip-moles]','[data-chem-precip-state]','[data-chem-precip-limiting]']
        .forEach(function(selector){$(selector).textContent='—';});
      alertBox.textContent='输入无效或不支持该组合：'+error.message;alertBox.hidden=false;
      /* 保留上一次有效画面，错误通过提示框反馈，避免越界输入导致白屏。 */
      window.__DATA__={params:request,result:null,checks:{ok:false}};
    }
  }
  concentrations.concat(volumes,units,[progress]).forEach(function(input){input.addEventListener('input',render);input.addEventListener('change',render);});
  document.getElementById('btn-record').addEventListener('click',function(){var result=window.__CHEM_PRECIP_RESULT__;if(!result)return;
    var row=document.createElement('tr'),values=[rows.children.length+1,Math.round(progress.valueAsNumber*100)+'%',fmt(result.precipitate_moles),fmt(result.precipitate_mass_g)+' g',result.precipitation_occurs?'有':'无'];
    values.forEach(function(value){var td=document.createElement('td');td.textContent=String(value);row.appendChild(td);});rows.appendChild(row);});
  document.getElementById('btn-reset').addEventListener('click',function(){concentrations.forEach(function(x,i){x.value=defaults.concentrations[i];});
    volumes.forEach(function(x,i){x.value=defaults.volumes[i];});units.forEach(function(x,i){x.value=defaults.units[i];});progress.value=defaults.progress;rows.textContent='';render();});
  window.addEventListener('resize',function(){if(window.__CHEM_PRECIP_RESULT__)CHEM.precipitation(canvas,window.__CHEM_PRECIP_RESULT__);});
  render();
})();'''
    return template.replace("__PRECIPITATION_CONFIG__", _precipitation_config_for_js(config))


def render_precipitation_template(req, config=None):
    """Compose a precipitation page from shared controls/results and the precipitation solver."""
    config = config or resolve_precipitation_config(req)
    solutions = config["solutions"]
    unit_options = [("mL", "mL（毫升）"), ("L", "L（升）")]
    controls = []
    for index, item in enumerate(solutions):
        controls.append('<section class="precip-control-group"><h3>溶液 %d：%s</h3>%s</section>' %
                        (index + 1, html.escape(item["display"]), render_model_controls([
                            {"id": "precip-concentration-%d" % index, "label": "浓度",
                             "value": format(item["concentration_mol_L"], ".12g"), "min": "0.000001", "max": "1",
                             "unit": "mol/L", "marker": "data-chem-precip-concentration-index", "marker_value": index},
                            {"id": "precip-volume-%d" % index, "label": "体积",
                             "value": format(item["volume"], ".12g"), "min": "0.000001", "max": "1000000",
                             "marker": "data-chem-precip-volume-index", "marker_value": index},
                            {"id": "precip-unit-%d" % index, "label": "体积单位", "kind": "select",
                             "value": item["volume_unit"], "options": unit_options,
                             "marker": "data-chem-precip-unit-index", "marker_value": index},
                        ])))
    controls.append(render_model_controls([{
        "id": "precipitation-progress", "label": "反应进度", "kind": "range_only",
        "value": format(config["progress"], ".12g"), "min": "0", "max": "1", "step": "0.01",
        "marker": "data-chem-precip-progress", "aria_label": "反应进度",
    }]))
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(
            req.get("学习目标") or ["根据物质的量关系判断限量试剂。", "观察沉淀生成量随反应进度和溶液用量变化。"]),
        "2": ('<div class="precip-stage"><canvas id="precipitation-apparatus" width="880" height="700" '
               'data-visual-type="apparatus" aria-label="沉淀反应装置图"></canvas>'
               '<p class="precip-caption">左侧为混合前溶液，右侧显示沉淀生成状态；图示只展示求解器已经计算出的结果。</p></div>'),
        "3": ('<div class="precip-controls">%s</div>' % "".join(controls) +
               render_action_buttons([("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)])),
        "4": ('<div class="exp-reads">' + render_model_result_cards([
               {"id": "equation", "label": "分子方程式", "marker": "data-chem-precip-equation"},
               {"id": "net-ionic", "label": "净离子方程式", "marker": "data-chem-precip-net-ionic"},
               {"id": "state", "label": "沉淀状态", "marker": "data-chem-precip-state"},
               {"id": "moles", "label": "沉淀物质的量", "marker": "data-chem-precip-moles"},
               {"id": "mass", "label": "沉淀质量", "marker": "data-chem-precip-mass"},
               {"id": "limiting", "label": "限量试剂", "marker": "data-chem-precip-limiting"},
               ]) + '</div><div class="exp-formula" id="precipitation-summary"></div>'
               '<div class="exp-alert" id="precipitation-alert" hidden></div>'),
        "5": render_record_table(["序号", "反应进度", "沉淀物质的量（mol）", "沉淀质量", "是否生成"], "precipitation-rows"),
        "6": ('<h3>判定方法</h3><p>系统先按登记的反应目录识别反应物，再由物质的量和方程式系数计算反应进度、限量试剂和沉淀质量。'
               '页面中的方程式、净离子方程式、结果卡片和实验图都读取同一个求解器结果。</p>'
               '<h3>模型范围</h3><p>当前仅支持已审核的六组定性完全沉淀反应；不猜测未登记组合，也不模拟 Ksp、络合、沉淀纯度或副反应。</p>'),
        "css": ('.precip-stage,.precip-control-group{width:100%;min-width:0;box-sizing:border-box;padding:14px;'
                'border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}'
                '.precip-stage canvas{display:block;width:100%;height:clamp(360px,52vw,560px);max-width:100%}'
                '.precip-caption{color:#536b80;font-size:14px;line-height:1.6}.precip-controls{display:grid;gap:14px;min-width:0}'
                '.precip-control-group{display:grid;gap:10px;background:#f8fbfe}.precip-control-group h3{margin:0;color:#245d91;font-size:18px}'
                '.precip-controls input,.precip-controls select{width:100%;max-width:100%;box-sizing:border-box}'
                '.precip-controls input[type=range]{accent-color:#438bd2;margin:8px 0}.precip-controls select{min-height:42px;padding:8px 12px;'
                'border:1px solid #c9d8e6;border-radius:8px;background:#fff;color:#20384d}.exp-reads{display:grid;'
                'grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}'
                '@media(max-width:700px){.precip-stage{padding:8px}.precip-stage canvas{height:390px}.exp-reads{grid-template-columns:minmax(0,1fr)}}'),
        "js": _precipitation_js_template(config),
    }
    return sections


def _gas_config_for_js(config):
    safe = {"reactants": config["reactants"], "products": config["products"],
            "gas_formula": config["gas_formula"]}
    return (json.dumps(safe, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026"))


def _gas_collection_js_template(config):
    template = r'''(function(){
  'use strict';
  var CFG=__GAS_CONFIG__, $=function(s){return document.querySelector(s);};
  var amounts=Array.from(document.querySelectorAll('[data-chem-gas-amount-index]'))
    .sort(function(a,b){return Number(a.dataset.chemGasAmountIndex)-Number(b.dataset.chemGasAmountIndex);});
  var progress=$('[data-chem-gas-progress]'), temperature=$('[data-chem-gas-temperature]'),
      pressure=$('[data-chem-gas-pressure]'), method=$('[data-chem-gas-method]'),
      canvas=document.getElementById('gas-apparatus'), rows=document.getElementById('gas-rows'),
      alertBox=document.getElementById('gas-alert');
  var defaults={amounts:amounts.map(function(x){return x.value;}),progress:progress.value,
    temperature:temperature.value,pressure:pressure.value,method:method.value};
  function fmt(value){var n=Number(value);return Number.isFinite(n)?n.toPrecision(5).replace(/(?:\.0+|(\.\d*?)0+)$/,'$1'):String(value);}
  function makeRequest(){return {reactants:CFG.reactants,products:CFG.products,
    initial_amounts_mol:amounts.map(function(x){return x.valueAsNumber;}),progress:progress.valueAsNumber,
    gas_formula:CFG.gas_formula,temperature_c:temperature.valueAsNumber,
    total_pressure_kpa:pressure.valueAsNumber,collection_method:method.value};}
  function render(){
    var request=makeRequest();window.__CHEM_GAS_REQUEST__=request;
    try{
      var result=CHEMSOLVER.solveGasCollection(request);
      if(!result.checks||result.checks.ok!==true)throw new Error('求解器守恒或状态方程校验未通过');
      window.__CHEM_GAS_RESULT__=result;
      $('[data-chem-gas-equation]').textContent=result.equation;
      $('[data-chem-gas-volume]').textContent=fmt(result.gas_volume_l)+' L';
      $('[data-chem-gas-moles]').textContent=fmt(result.gas_moles)+' mol';
      $('[data-chem-gas-dry-pressure]').textContent=fmt(result.dry_gas_partial_pressure_kpa)+' kPa';
      $('[data-chem-gas-vapor-pressure]').textContent=fmt(result.water_vapor_pressure_kpa)+' kPa';
      $('[data-chem-gas-state]').textContent=result.collection_method==='over_water'?'排水集气（已扣除水蒸气压）':'干燥/排空气集气';
      $('[data-chem-gas-limiting]').textContent=(result.limiting_reactants||[]).join('、')||'无';
      document.getElementById('gas-progress-label').textContent=Math.round(request.progress*100)+'%';
      document.getElementById('gas-summary').textContent='目标气体 '+result.gas_formula+'，体积 '+fmt(result.gas_volume_l)+' L；气体体积由 PV=nRT 结果驱动。';
      CHEM.gasCollection(canvas,result);alertBox.hidden=true;alertBox.textContent='';
      window.__DATA__={params:request,result:result,checks:result.checks};
    }catch(error){
      window.__CHEM_GAS_RESULT__=null;
      ['[data-chem-gas-equation]','[data-chem-gas-volume]','[data-chem-gas-moles]','[data-chem-gas-pressure]',
       '[data-chem-gas-vapor-pressure]','[data-chem-gas-state]','[data-chem-gas-limiting]']
        .forEach(function(selector){$(selector).textContent='—';});
      alertBox.textContent='输入无效或气体模型求解失败：'+error.message;alertBox.hidden=false;
      /* 保留上一次有效画面，错误通过提示框反馈，避免越界输入导致白屏。 */
      window.__DATA__={params:request,result:null,checks:{ok:false}};
    }
  }
  amounts.concat([progress,temperature,pressure,method]).forEach(function(input){input.addEventListener('input',render);input.addEventListener('change',render);});
  document.getElementById('btn-record').addEventListener('click',function(){var result=window.__CHEM_GAS_RESULT__;if(!result)return;
    var row=document.createElement('tr'),values=[rows.children.length+1,Math.round(result.progress*100)+'%',fmt(result.gas_moles),fmt(result.gas_volume_l)+' L',result.collection_method==='over_water'?'排水':'干燥'];
    values.forEach(function(value){var td=document.createElement('td');td.textContent=String(value);row.appendChild(td);});rows.appendChild(row);});
  document.getElementById('btn-reset').addEventListener('click',function(){amounts.forEach(function(x,i){x.value=defaults.amounts[i];});
    progress.value=defaults.progress;temperature.value=defaults.temperature;pressure.value=defaults.pressure;method.value=defaults.method;rows.textContent='';render();});
  window.addEventListener('resize',function(){if(window.__CHEM_GAS_RESULT__)CHEM.gasCollection(canvas,window.__CHEM_GAS_RESULT__);});
  render();
})();'''
    return template.replace("__GAS_CONFIG__", _gas_config_for_js(config))


def render_gas_collection_template(req, config=None):
    """Compose a gas collection page from shared controls/results and the gas solver."""
    config = config or resolve_gas_collection_config(req)
    amount_specs = []
    for index, item in enumerate(config["reactants"]):
        amount_specs.append({"id": "gas-amount-%d" % index,
                             "label": "反应物 %s 的物质的量" % item["formula"],
                             "value": format(config["initial_amounts_mol"][index], ".12g"),
                             "min": "0", "max": "1000000", "unit": "mol",
                             "marker": "data-chem-gas-amount-index", "marker_value": index,
                             "aria_label": "反应物 %d 物质的量" % (index + 1)})
    method_options = [("over_water", "排水集气"), ("dry", "干燥/排空气集气")]
    controls_html = (
        '<div class="gas-controls">' + render_model_controls(amount_specs + [
            {"id": "gas-temperature", "label": "温度", "value": format(config["temperature_c"], ".12g"),
             "min": "-273.149", "max": "2000", "unit": "°C", "marker": "data-chem-gas-temperature"},
            {"id": "gas-pressure", "label": "总压强", "value": format(config["total_pressure_kpa"], ".12g"),
             "min": "0.000000001", "max": "100000", "unit": "kPa", "marker": "data-chem-gas-pressure"},
            {"id": "gas-method", "label": "集气方式", "kind": "select", "value": config["collection_method"],
             "options": method_options, "marker": "data-chem-gas-method"},
        ])
        + render_model_controls([{
            "id": "gas-progress", "label": "反应进度", "kind": "range_only",
            "value": format(config["progress"], ".12g"), "min": "0", "max": "1", "step": "0.01",
            "marker": "data-chem-gas-progress", "aria_label": "反应进度",
        }])
        + "</div>"
        + render_action_buttons([("btn-record", "记录当前数据", True), ("btn-reset", "重置", False)])
    )
    sections = {
        "1": render_subject_tags("化学", req.get("年级") or "高中") + render_learning_goals(
            req.get("学习目标") or ["用物质的量和化学计量关系计算目标气体的量。", "比较排水集气和干燥集气的气体体积修正。"]),
        "2": ('<div class="gas-stage"><canvas id="gas-apparatus" width="880" height="700" data-visual-type="apparatus" '
               'aria-label="气体制取与收集装置图"></canvas><p class="gas-caption">演示区只显示发生器、导气管和集气装置；气泡、液面和活塞状态由求解结果驱动。</p></div>'),
        "3": controls_html,
        "4": ('<div class="exp-reads">' + render_model_result_cards([
               {"id": "equation", "label": "化学方程式", "marker": "data-chem-gas-equation"},
               {"id": "volume", "label": "目标气体体积", "marker": "data-chem-gas-volume"},
               {"id": "moles", "label": "目标气体物质的量", "marker": "data-chem-gas-moles"},
               {"id": "dry-pressure", "label": "干燥气体压强", "marker": "data-chem-gas-dry-pressure"},
               {"id": "vapor-pressure", "label": "水蒸气压", "marker": "data-chem-gas-vapor-pressure"},
               {"id": "state", "label": "集气状态", "marker": "data-chem-gas-state"},
               {"id": "limiting", "label": "限量试剂", "marker": "data-chem-gas-limiting"},
               ]) + '</div><div class="exp-formula" id="gas-summary"></div><div class="exp-alert" id="gas-alert" hidden></div>'),
        "5": render_record_table(["序号", "反应进度", "气体物质的量（mol）", "气体体积", "集气方式"], "gas-rows"),
        "6": ('<h3>计算方法</h3><p>系统先用反应方程式和物质的量计算目标气体的生成量，再用 PV=nRT 计算体积。排水集气时扣除当前温度下水的饱和蒸气压。</p>'
               '<h3>模型范围</h3><p>本页只计算登记反应、指定目标气体和理想气体体积，不预测反应收率、气体溶解、泄漏、非理想气体行为或副反应。</p>'),
        "css": ('.gas-stage{width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;'
                'background:linear-gradient(160deg,#fbfdff,#eaf3fb)}.gas-stage canvas{display:block;width:100%;height:clamp(360px,52vw,560px);max-width:100%}'
                '.gas-caption{color:#536b80;font-size:14px;line-height:1.6}.gas-controls{display:grid;gap:14px;min-width:0}'
                '.gas-controls input,.gas-controls select{width:100%;max-width:100%;box-sizing:border-box}.gas-controls input[type=range]{accent-color:#438bd2;margin:8px 0}'
                '.gas-controls select{min-height:42px;padding:8px 12px;border:1px solid #c9d8e6;border-radius:8px;background:#fff;color:#20384d}'
                '.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere;min-width:0}'
                '@media(max-width:700px){.gas-stage{padding:8px}.gas-stage canvas{height:390px}.exp-reads{grid-template-columns:minmax(0,1fr)}}'),
        "js": _gas_collection_js_template(config),
    }
    return sections


def render_circuit_template(req, config=None):
    """Render the physics circuit page from one declarative netlist model."""
    config = config or {}
    defaults = {
        "U": float(config.get("U", (req or {}).get("电压", 6))),
        "R": float(config.get("R", (req or {}).get("电阻", 10))),
        "Rh": float(config.get("Rh", (req or {}).get("滑动变阻器", 20))),
        "closed": bool(config.get("closed", True)),
    }
    spec = {
        "schema": "edu-model.v1", "id": "physics.circuit-lab", "subject": "physics",
        "topic": "欧姆定律实验", "inputs": {"U": "电源电压", "R": "定值电阻", "Rh": "滑动变阻器接入", "closed": "开关状态"},
        "outputs": {"current": "电流表示数", "voltage": "定值电阻电压", "resistance": "复算电阻", "total": "串联总电阻"},
        "solver": "CIRCUIT.solve", "visual": {"type": "apparatus", "renderer": "CIRCUIT.draw"},
        "constraints": [{"type": "max", "field": "U", "value": 12}, {"type": "max", "field": "R", "value": 100}, {"type": "max", "field": "Rh", "value": 100}],
    }
    controls = render_model_controls([
        {"id": "circuit-U", "label": "电源电压 U", "kind": "range_only", "value": defaults["U"], "min": 1, "max": 12, "step": .5, "unit": "V", "marker": "data-circuit-input", "marker_value": "U"},
        {"id": "circuit-R", "label": "定值电阻 R", "kind": "range_only", "value": defaults["R"], "min": 1, "max": 100, "step": 1, "unit": "Ω", "marker": "data-circuit-input", "marker_value": "R"},
        {"id": "circuit-Rh", "label": "滑动变阻器接入 R滑", "kind": "range_only", "value": defaults["Rh"], "min": 0, "max": 100, "step": 1, "unit": "Ω", "marker": "data-circuit-input", "marker_value": "Rh"},
        {"id": "circuit-closed", "label": "开关", "kind": "select", "value": "true" if defaults["closed"] else "false", "options": [("true", "闭合"), ("false", "断开")], "marker": "data-circuit-input", "marker_value": "closed", "aria_label": "开关状态"},
    ])
    cards = render_model_result_cards([
        {"id": "current", "label": "电流表示数 I", "marker": "data-circuit-current-for", "marker_value": "ammeter1"},
        {"id": "voltage", "label": "电压表示数 U_R", "marker": "data-circuit-voltage-for", "marker_value": "r1"},
        {"id": "resistance", "label": "由 U_R / I 复算", "marker": "data-circuit-derived", "marker_value": "resistance"},
        {"id": "total", "label": "串联总电阻", "marker": "data-circuit-derived", "marker_value": "total"},
    ])
    initial_current = defaults["U"] / (defaults["R"] + defaults["Rh"]) if defaults["R"] + defaults["Rh"] else 0
    initial_voltage = initial_current * defaults["R"] if defaults["closed"] else 0
    formula_initial = ("I = U/(R+R滑) = %.1f V ÷ (%.1f Ω + %.1f Ω) = %.4f A；U_R = I·R = %.4f A × %.1f Ω = %.4f V；R = U_R / I = %.4f V ÷ %.4f A = %.1f Ω"
                       % (defaults["U"], defaults["R"], defaults["Rh"], initial_current,
                          initial_current, defaults["R"], initial_voltage, initial_voltage,
                          initial_current, initial_voltage / initial_current if initial_current else 0))
    js = r'''(function(){
  'use strict';
  var CFG=__CIRCUIT_CONFIG__, SPEC=__CIRCUIT_SPEC__, $=function(s){return document.querySelector(s);};
  var canvas=document.getElementById('circuit-scene'), rows=document.getElementById('circuit-rows'), alertBox=$('#circuit-alert');
  var controls=Array.from(document.querySelectorAll('[data-circuit-input]')), defaults={U:CFG.U,R:CFG.R,Rh:CFG.Rh,closed:CFG.closed};
  var eduModel=EDU_MODEL.define(SPEC); window.__EDU_MODEL__=eduModel;
  function read(){var out={};controls.forEach(function(el){var key=el.dataset.circuitInput;out[key]=el.tagName==='SELECT'?el.value==='true':el.valueAsNumber;});return out;}
  function net(state){return {ground:'0',layout:{nodes:{'0':{x:.1,y:.8},n1:{x:.1,y:.22},n2:{x:.32,y:.22},n3:{x:.56,y:.22},n4:{x:.8,y:.22},n5:{x:.9,y:.8}}},components:[{id:'src1',type:'voltage_source',positive:'n1',negative:'0',volts:state.U},{id:'sw1',type:'switch',from:'n1',to:'n2',closed:state.closed},{id:'ammeter1',type:'ammeter',from:'n2',to:'n3'},{id:'r1',type:'resistor',from:'n3',to:'n4',ohms:state.R},{id:'rh1',type:'resistor',from:'n4',to:'n5',ohms:state.Rh},{id:'wire1',type:'resistor',from:'n5',to:'0',ohms:1e-4},{id:'voltmeter1',type:'voltmeter',from:'n3',to:'n4',inputOhms:1e7}]};}
  function card(sel,v){var n=$(sel);if(n)n.textContent=v;}
  function render(){var state=EDU_MODEL.normalize(eduModel,read()), model=net(state), result=null;window.__CIRCUIT_MODEL__=model;
    try{result=CIRCUIT.solve(model);if(!result||!result.checks||result.checks.ok===false)throw new Error('电路求解校验未通过');window.__CIRCUIT_RESULT__=result;
      var I=state.closed?CIRCUIT.meter(result,'ammeter1','current'):0, U=state.closed?CIRCUIT.meter(result,'r1','voltage'):0, R=I>1e-9?U/I:0, total=state.R+state.Rh;
      card('[data-circuit-current-for="ammeter1"]',Number(I).toFixed(4)+' A');card('[data-circuit-voltage-for="r1"]',Number(U).toFixed(4)+' V');card('[data-circuit-derived="resistance"]',Number(R).toFixed(3)+' Ω');card('[data-circuit-derived="total"]',Number(total).toFixed(3)+' Ω');
      $('#circuit-formula').textContent='I = U/(R+R滑) = '+state.U+' / ('+state.R+' + '+state.Rh+') = '+Number(I).toFixed(4)+' A；U_R = I·R = '+Number(I).toFixed(4)+' A × '+state.R+' Ω = '+Number(U).toFixed(4)+' V；R = U_R / I = '+Number(U).toFixed(4)+' V ÷ '+Number(I).toFixed(4)+' A = '+Number(R).toFixed(2)+' Ω';CIRCUIT.draw(canvas,model,result);CIRCUIT.bindMeters(result);alertBox.hidden=true;
      window.__DATA__=EDU_MODEL.expose(eduModel,state,{current:I,voltage:U,resistance:R,total:total,checks:result.checks},{formula:$('#circuit-formula').textContent,state:state.closed?'闭合':'断开'});
    }catch(error){window.__CIRCUIT_RESULT__=null;['[data-circuit-current-for="ammeter1"]','[data-circuit-voltage-for="r1"]','[data-circuit-derived="resistance"]','[data-circuit-derived="total"]'].forEach(function(x){card(x,'—');});alertBox.textContent='电路模型无法求解：'+error.message;alertBox.hidden=false;window.__DATA__=EDU_MODEL.expose(eduModel,state,null,{error:error.message});}}
  controls.forEach(function(el){el.addEventListener('input',render);el.addEventListener('change',render);});
  $('#circuit-record').addEventListener('click',function(){var d=window.__DATA__;if(!d||!d.result)return;var tr=document.createElement('tr');[rows.children.length+1,d.params.U,d.params.R,d.params.Rh,d.result.current,d.result.voltage,d.result.resistance].forEach(function(v){var td=document.createElement('td');td.textContent=String(v);tr.appendChild(td);});rows.appendChild(tr);});
  $('#circuit-reset').addEventListener('click',function(){controls.forEach(function(el){var k=el.dataset.circuitInput;el.value=k==='closed'?String(defaults.closed):defaults[k];});rows.textContent='';render();});render();
})();'''.replace('__CIRCUIT_CONFIG__', json.dumps(defaults, ensure_ascii=False, allow_nan=False)).replace('__CIRCUIT_SPEC__', json.dumps(spec, ensure_ascii=False, allow_nan=False))
    return {
        "1": render_subject_tags("物理", (req or {}).get("年级") or "初中", "课标必做实验") + render_learning_goals((req or {}).get("学习目标") or ["观察电压、电阻和电流之间的关系。", "使用同一电路模型复算欧姆定律。"]),
        "2": '<div class="circuit-stage"><canvas id="circuit-scene" width="880" height="560" data-visual-type="circuit" aria-label="欧姆定律电路图"></canvas><p class="circuit-caption">电路拓扑、图示和表计读数均来自同一个网表求解结果。</p></div>',
        "3": '<div class="circuit-controls">%s%s</div>' % (controls, render_action_buttons([("circuit-record", "记录当前数据", True), ("circuit-reset", "重置", False)])),
        "4": '<div class="exp-reads">%s</div><div class="exp-formula" id="circuit-formula">%s</div><div class="exp-alert" id="circuit-alert" hidden></div>' % (cards, html.escape(formula_initial)),
        "5": render_record_table(["序号", "U / V", "R / Ω", "R滑 / Ω", "I / A", "U_R / V", "U_R / I / Ω"], "circuit-rows"),
        "6": '<h3>原理</h3><p>电流表串联在主回路，电压表并联在定值电阻两端；页面每次变化都重新求解节点电压和支路电流。</p><h3>安全边界</h3><p>这是低压虚拟电路模型，不替代真实接线实验；求解失败时不显示正常读数。</p>',
        "css": '.circuit-stage{width:100%;min-width:0;box-sizing:border-box;padding:14px;border:1px solid #d8e7f5;border-radius:14px;background:linear-gradient(160deg,#fbfdff,#eaf3fb)}.circuit-stage canvas{display:block;width:100%;height:clamp(330px,46vw,520px);max-width:100%}.circuit-caption{color:#536b80;line-height:1.6}.circuit-controls{display:grid;gap:12px}.circuit-controls input,.circuit-controls select{width:100%;box-sizing:border-box}.exp-reads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.exp-read{min-width:0}.exp-read .v{overflow-wrap:anywhere}@media(max-width:700px){.circuit-stage{padding:8px}.circuit-stage canvas{height:360px}.exp-reads{grid-template-columns:minmax(0,1fr)}}',
        "js": js,
    }


def render_circuit_component_template(req, config=None):
    """装配 sgrz 电路器材组件；组件内部仍调用浏览器同款 CIRCUIT 求解器。"""
    from circuit_resources import choose_recipe, render_sections, resolve_plan
    if config is None:
        recipe = choose_recipe(req or {})
        config, _solution = resolve_plan({"recipe": recipe})
    return render_sections(config, provenance="电路器材组件（CIRCUIT_PAGE）")


def render_optics_component_template(req, config=None):
    """装配 sgrz 3D 光具座组件；OPTICS3D 内部统一调用 OPTICS.solve。"""
    from optics_resources import render_sections, resolve_model
    params = config if isinstance(config, dict) else {}
    if not params:
        # 需求 JSON 可能直接带出 f/u/h/s，也可能只给中文变量；缺省使用
        # 已核验的教材默认值，后续交互由组件控件实时改变。
        for key in ("f", "u", "h", "s"):
            if key in (req or {}):
                params[key] = req[key]
    return render_sections(resolve_model(params), provenance="3D 光学组件（OPTICS3D）")


def render_solver_template(req, skeleton, config=None):
    """Pick a deterministic template by selected scene."""
    scene_id = (skeleton or {}).get("id")
    # 酸碱滴定是“确定性求解器 + 独立 Three.js 器材组装”页面。
    # 它有 gallery_scene_id 作为装配契约，但不是 143 个完整实验目录中的
    # 已封装 scene.js；必须优先走滴定专用模板，不能被 catalog 模板接管。
    if scene_id == "chemistry-acid-base-titration":
        return render_acid_base_titration_template(req or {}, config=config)
    # A matched complete experiment is authoritative: its own manifest and
    # scene.js define the apparatus, layout, camera and interactions.  Do this
    # before legacy subject/solver branches so a gallery scene cannot silently
    # fall back to a 2D or hand-built page.
    if (skeleton or {}).get("gallery_scene_id"):
        from supplement_page_templates import render_catalog_template
        return render_catalog_template(req or {}, skeleton or {})
    if scene_id in {
        "biology-enzyme", "biology-respiration", "biology-ecosystem-foodweb",
        "geography-scale-distance", "geography-climate-reading", "geography-population-resources",
        "informatics-binary-representation", "informatics-data-visualization", "informatics-sensor-control",
    }:
        from supplement_page_templates import render_supplement_template
        return render_supplement_template(req or {}, scene_id)
    if (((skeleton or {}).get("mode") == "展示型" or not (skeleton or {}).get("solver_api"))
            and (skeleton or {}).get("subject") in ("数学", "物理", "化学", "生物", "地理", "信息科技")):
        from supplement_page_templates import render_catalog_template
        return render_catalog_template(req or {}, skeleton or {})
    if scene_id == "chemistry-reaction-compare":
        reaction_config = resolve_stoich_config({
            "reactants": (config or {}).get("reactants", [{"formula": "Fe", "phase": "s"}, {"formula": "CuSO4", "phase": "aq"}]),
            "products": (config or {}).get("products", [{"formula": "FeSO4", "phase": "aq"}, {"formula": "Cu", "phase": "s"}]),
            "initial_amounts_mol": [0.05, 0.04], "progress": 0,
        })
        reaction_config["_scene_id"] = scene_id
        return render_stoich_template(req or {}, config=reaction_config)
    if scene_id == "chemistry-equation-balance":
        balance_config = dict(config or {})
        balance_config.setdefault("_scene_id", scene_id)
        return render_equation_balance_template(req or {}, config=balance_config)
    if scene_id == "chemistry-solubility-ksp":
        return render_ksp_template(req or {}, config=config)
    if scene_id == "chemistry-precipitation-quantitative":
        return render_precipitation_template(req or {}, config=config)
    if scene_id == "chemistry-gas-collection":
        return render_gas_collection_template(req or {}, config=config)
    if scene_id == "chemistry-redox-electron-balance":
        return render_redox_template(req or {}, config=config)
    if scene_id == "chemistry-stoichiometry-limiting-reagent":
        return render_stoich_template(req or {}, config=config)
    if scene_id == "chemistry-solution-mixing-stoichiometry":
        return render_mix_template(req or {}, config=config)
    if scene_id == "physics-circuit-lab":
        if (skeleton or {}).get("component_engine") == "circuit_page":
            return render_circuit_component_template(req or {}, config=config)
        return render_circuit_template(req or {}, config=config)
    if scene_id == "physics-planeMirror":
        from physics_page_templates import render_plane_mirror
        return render_plane_mirror(req or {}, skeleton["lesson_model"])
    if scene_id == "physics-wavePropagation":
        from physics_page_templates import render_wave_propagation
        return render_wave_propagation(req or {}, skeleton["lesson_model"])
    if scene_id == "physics-pulleySystem":
        from physics_page_templates import render_pulley_system
        return render_pulley_system(req or {}, skeleton["lesson_model"])
    if scene_id == "physics-buoyancy":
        from physics_page_templates import render_buoyancy
        return render_buoyancy(req or {}, skeleton["lesson_model"])
    if scene_id == "physics-optics-3d":
        return render_optics_component_template(req or {}, config=config)
    if scene_id == "physics-thin-lens":
        if (skeleton or {}).get("component_engine") == "optics3d":
            return render_optics_component_template(req or {}, config=config)
        from physics_page_templates import render_thin_lens
        return render_thin_lens(req or {})
    if (skeleton or {}).get("subject") == "物理" and (skeleton or {}).get("lesson_model"):
        from physics_page_templates import render_generic_physics
        physics_components = tuple(
            item.get("component") if isinstance(item, dict) else item
            for item in (skeleton.get("component_assembly") or ())
        )
        return render_generic_physics(
            req or {}, skeleton["lesson_model"], scene_id.removeprefix("physics-"),
            skeleton.get("gallery_scene_id", ""), physics_components,
            skeleton.get("component_assembly", ()), skeleton.get("component_coordinate_frame", ())
        )
    if scene_id == "math-linearSystem":
        from linear_system_template import render_linear_system_template
        return render_linear_system_template(req or {})
    if (skeleton or {}).get("subject") == "数学":
        from math_page_templates import QUADRATIC, render_math_model
        model = QUADRATIC if scene_id == "math-quadratic" else skeleton.get("lesson_model")
        if model is None:
            from math_geometry_templates import GEOMETRY_MODELS, composite_volume_model
            if scene_id == "math-solid-volume" and req.get("组成部分") is not None:
                return render_math_model(req, "composite-volume", composite_volume_model(req),
                                         default_components=("observations",))[0]
            model = GEOMETRY_MODELS.get(scene_id.removeprefix("math-"))
        if model:
            return render_math_model(req or {}, scene_id.removeprefix("math-"), model,
                                     default_components=("observations",))[0]
    return None
