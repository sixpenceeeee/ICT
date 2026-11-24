"""Build the delivery-time experiment -> apparatus assembly catalog.

This file is intentionally generated from local delivery assets only:
the 143 complete experiments, the 343-apparatus catalog, the registered
scene skeletons, the curriculum assembly seed, and the retrieval knowledge
topics.  It never reads the teammate's desktop gallery HTML.
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[2]
GENERATOR = ROOT / "03_generator_agent"
CATALOG = GENERATOR / "scene_catalog" / "gallery_catalog.json"
CURRICULUM = GENERATOR / "scene_catalog" / "curriculum_experiment_assemblies.json"
OUT = GENERATOR / "scene_catalog" / "experiment_assemblies.json"


GALLERY_SCENE_BY_ID = {
    "physics-optics-3d": "lens",
    "physics-thin-lens": "lens",
    "physics-optics-bench": "lens",
    "physics-circuit-lab": "lamp-power",
    "physics-ohms-law": "lamp-power",
    "physics-buoyancy": "buoyancy",
    "physics-springElasticity": "high-phys-hooke",
    "physics-projectile": "high-phys-projectile",
    "physics-mechanicalEnergy": "high-phys-energy",
    "physics-inclinedPlane": "inclined-plane",
    "chemistry-electrolysis": "chem-electrolysis",
    "physics-pulleySystem": "pulley",
    "physics-planeMirror": "mirror",
    "physics-lever": "lever",
    "physics-pressure": "pressure",
    "physics-horizontalForce": "friction-measure",
    "physics-workPower": "lifting-work",
    "physics-refraction": "prism",
    "physics-motion": "resistance-motion",
    "physics-wavePropagation": "high-phys-interference",
    "biology-microscope": "bio-plant-cell",
}


TOPIC_SCENE_ALIASES = {
    "二次函数": "math-quadratic",
    "平面截正方体": "math-cube-cut-3d",
    "正方体展开": "math-cube-net-folding",
    "三角函数图像": "math-sinusoid",
    "一次函数与二元一次方程组": "math-linearSystem",
    "凸透镜成像": "physics-thin-lens",
    "欧姆定律": "physics-ohm-law",
    "伏安法测电阻": "physics-ohm-law",
    "弹簧弹力与形变量": "physics-springElasticity",
    "铁与硫酸铜": "chemistry-reaction-compare",
    "金属活动性": "chemistry-reaction-compare",
    "电解水": "chemistry-electrolysis",
    "酸碱中和滴定": "chemistry-acid-base-titration",
    "气体制取与集气定量": "chemistry-gas-collection",
    "粗盐提纯": "chemistry-separation-stages",
    "显微镜使用": "biology-microscope",
    "光合作用": "biology-photosynthesis-leaf",
    "滑动摩擦力": "physics-horizontalForce",
    "浮力": "physics-buoyancy",
    "杠杆平衡": "physics-lever",
    "平面镜成像": "physics-planeMirror",
    "匀变速直线运动": "physics-motion",
    "平抛运动": "physics-projectile",
    "机械能及其转化": "physics-mechanicalEnergy",
    "滑轮组机械效率": "physics-pulleySystem",
}


def _load(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


def _slug(text: str) -> str:
    digest = hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]
    clean = re.sub(r"[^a-zA-Z0-9_-]+", "-", text).strip("-")[:36]
    return (clean or "topic") + "-" + digest


def _subject_for_topic(title: str) -> str:
    if re.search(r"函数|方程|几何|三角|概率|统计|数列|不等式|向量|导数|分数|勾股|椭圆|圆|多边形|尺规|截面|展开|体积|最短路径|抽样|回归|行程问题", title):
        return "数学"
    if re.search(r"细胞|生物|呼吸|光合作用|孟德尔|种子|生态|心脏|血液|神经|种群|酶|基因|传染病|蒸腾|发酵|消化|稳态|分类|多样性", title):
        return "生物"
    if re.search(r"地图|地理|气候|地球|降水|海陆风|等高线|人口|城市|农业|工业|板块|河流|洋流|时区|经纬|区域|灾害|大气环流|比例尺|地形|地貌|公转|太阳高度", title):
        return "地理"
    if re.search(r"算法|二进制|网络|数据|数据库|编程|排序|查找|汉诺塔|密码|传感器|机器人|流程图|变量|列表|复杂度|人工智能|协议|系统建模|图像文件", title):
        return "信息科技"
    if re.search(r"化学|溶液|酸碱|沉淀|氧化|还原|方程式|物质的量|反应|燃烧|粗盐|电解水|气体制取|分子|同分异构|金属活动|溶解|滴定|配制", title):
        return "化学"
    return "物理"


ROLE_NAMES = {
    "lab-bench": "实验台", "physics-lab-bench": "物理实验台", "chem-lab-bench": "化学实验台",
    "power-supply": "电源", "dc-source-box": "直流电源", "knife-switch": "开关",
    "ammeter": "串联电流表", "voltmeter": "并联电压表", "fixed-resistor": "定值电阻",
    "sliding-rheostat": "滑动变阻器", "copper-wire": "导线", "circuit-terminal": "接线柱",
    "terminal-block": "接线板", "light-bulb": "小灯泡", "spring-dynamometer": "弹簧测力计",
    "dynamometer-hook": "测力计挂钩", "scale-ruler": "刻度尺", "metric-rail-scale": "轨道刻度尺",
    "dynamics-cart": "小车", "wheeled-cart": "滚动小车", "brass-weight": "黄铜砝码",
    "hooked-weights": "钩码", "stacked-weight": "叠放砝码", "retort-stand": "铁架台",
    "glass-tank": "玻璃水槽", "glass-vessel": "玻璃容器", "graduated-cylinder": "量筒",
    "liquid-fill": "液体与液面", "thermometer": "温度计", "alcohol-lamp": "酒精灯",
    "flame": "火焰", "tripod": "三脚架", "wire-gauze-ring": "石棉网",
    "burette": "滴定管", "conical-flask": "锥形瓶", "reaction-beaker": "反应烧杯",
    "test-tube": "试管", "test-tube-rack": "试管架", "dropper-pipette": "滴管",
    "reagent-bottle": "试剂瓶", "glass-rod": "玻璃棒", "funnel": "漏斗",
    "filter-paper": "滤纸", "evaporating-dish": "蒸发皿", "electronic-balance": "电子天平",
    "volumetric-flask": "容量瓶", "wash-bottle": "洗瓶", "watch-glass": "表面皿",
    "spatula": "药匙", "solid-heap": "固体颗粒", "particle-cloud": "粒子云",
    "optical-bench": "光具座", "optical-candle": "光源蜡烛", "convex-lens": "凸透镜",
    "optical-screen": "光屏", "plane-mirror": "平面镜", "triangular-prism": "三棱镜",
    "laser-source-box": "激光光源", "magnetic-compass": "小磁针", "bar-magnet": "条形磁铁",
    "solenoid-coil": "螺线管", "electromagnet": "电磁铁", "overlay-plot": "结果图层",
    "line-arrow-2d": "方向箭头", "polyline-3d": "三维轨迹", "label-badge": "标注牌",
    "action-button": "操作提示", "draggable-handle": "拖动手柄", "optical-microscope": "显微镜",
    "glass-slide": "载玻片", "stained-leaf-specimen": "植物切片", "bio-specimen-bench": "生物实验台",
    "bio-leaf-structure-model": "叶片模型", "bio-heart-model": "心脏模型", "bio-vessel-mesh": "血管模型",
    "lung-bell-jar-model": "肺呼吸模型", "animal-cell-model": "动物细胞模型",
    "earth-globe": "地球仪", "graticule-globe": "经纬网地球仪", "geo-pin-marker": "地理定位标记",
    "contour-topography-model": "等高线地形模型", "landform-terrain-mesh": "地貌模型",
    "coastal-water-plane": "海陆剖面", "wind-flow-arrows": "风向箭头", "sun-sphere": "太阳模型",
    "moon-sphere": "月球模型", "plate-tectonics-model": "板块模型", "terrain-block": "地形方块",
    "molecule-ball-cluster": "分子球棍模型", "metal-block": "金属块", "metal-sphere": "金属球",
}


def _template_components(subject: str, key: str, title: str) -> list[str]:
    text = f"{key} {title}"
    if subject == "数学":
        if re.search(r"截面|展开|立体|体积|球|棱柱|棱锥|圆柱|圆锥|长方体|正方体", text):
            return ["lab-bench", "metal-block", "polyline-3d", "draggable-handle", "label-badge"]
        return ["lab-bench", "overlay-plot", "line-arrow-2d", "polyline-3d", "label-badge"]
    if subject == "化学":
        if re.search(r"滴定|中和", text):
            return ["chem-lab-bench", "chem-stand", "burette", "conical-flask", "liquid-fill", "label-badge"]
        if re.search(r"气体|制取|氧气|二氧化碳", text):
            return ["chem-lab-bench", "reaction-beaker", "glass-tube", "gas-jar", "liquid-fill", "label-badge"]
        if re.search(r"过滤|粗盐|分离|结晶", text):
            return ["chem-lab-bench", "glass-vessel", "glass-rod", "funnel", "filter-paper", "evaporating-dish", "label-badge"]
        if re.search(r"电解水|水的组成", text):
            return ["chem-lab-bench", "chem-stand", "glass-vessel", "glass-tube", "graduated-cylinder", "dc-source-box", "label-badge"]
        if re.search(r"分子|结构|同分异构", text):
            return ["chem-lab-bench", "molecule-ball-cluster", "label-badge", "draggable-handle"]
        return ["chem-lab-bench", "glass-vessel", "liquid-fill", "reagent-bottle", "dropper-pipette", "label-badge"]
    if subject == "生物":
        if re.search(r"显微镜|细胞|分裂|染色", text):
            return ["bio-specimen-bench", "optical-microscope", "glass-slide", "stained-leaf-specimen", "label-badge"]
        if re.search(r"心脏|血液|循环", text):
            return ["bio-specimen-bench", "bio-heart-model", "bio-vessel-mesh", "label-badge"]
        if re.search(r"呼吸|肺", text):
            return ["bio-specimen-bench", "lung-bell-jar-model", "bio-vessel-mesh", "label-badge"]
        if re.search(r"光合作用|蒸腾|叶", text):
            return ["bio-specimen-bench", "bio-leaf-structure-model", "glass-vessel", "liquid-fill", "label-badge"]
        return ["bio-specimen-bench", "animal-cell-model", "label-badge", "overlay-plot"]
    if subject == "地理":
        if re.search(r"气候|大气|海陆风|洋流|降水", text):
            return ["lab-bench", "earth-globe", "coastal-water-plane", "wind-flow-arrows", "label-badge"]
        if re.search(r"地震|板块", text):
            return ["lab-bench", "plate-tectonics-model", "terrain-block", "label-badge"]
        if re.search(r"等高线|地形|河流|地貌", text):
            return ["lab-bench", "contour-topography-model", "landform-terrain-mesh", "geo-pin-marker", "label-badge"]
        if re.search(r"太阳|公转|时区|经纬|地图", text):
            return ["lab-bench", "earth-globe", "sun-sphere", "geo-pin-marker", "label-badge"]
        return ["lab-bench", "earth-globe", "geo-pin-marker", "overlay-plot", "label-badge"]
    if subject == "信息科技":
        return ["lab-bench", "overlay-plot", "polyline-3d", "draggable-handle", "label-badge", "action-button"]
    # 物理
    if re.search(r"电路|欧姆|伏安|电流|电压|电阻|电磁|电动机|发电", text):
        return ["lab-bench", "dc-source-box", "knife-switch", "ammeter", "voltmeter", "fixed-resistor", "sliding-rheostat", "copper-wire", "label-badge"]
    if re.search(r"透镜|光学|反射|折射|色散|平面镜", text):
        return ["lab-bench", "optical-bench", "optical-candle", "convex-lens", "optical-screen", "label-badge"]
    if re.search(r"热|温度|沸腾|比热|物态", text):
        return ["lab-bench", "tripod", "wire-gauze-ring", "glass-vessel", "liquid-fill", "thermometer", "alcohol-lamp", "flame", "label-badge"]
    if re.search(r"压强|浮力|液体|密度|沉与浮", text):
        return ["lab-bench", "glass-tank", "graduated-cylinder", "liquid-fill", "metal-block", "spring-dynamometer", "label-badge"]
    if re.search(r"力|摩擦|斜面|滑轮|机械|杠杆|功|运动|动量|加速度|单摆|平抛", text):
        return ["lab-bench", "scale-ruler", "dynamics-cart", "spring-dynamometer", "brass-weight", "support-base", "label-badge"]
    if re.search(r"声音|波", text):
        return ["lab-bench", "overlay-plot", "line-arrow-2d", "label-badge"]
    return ["lab-bench", "metal-block", "scale-ruler", "label-badge"]


def _assembly(components: list[str], subject: str) -> list[dict[str, Any]]:
    steps = []
    for index, component in enumerate(components, 1):
        if index == 1:
            links = []
        elif component in {"label-badge", "action-button", "overlay-plot", "draggable-handle"}:
            links = [components[0]]
        else:
            links = [components[index - 2]]
        steps.append({
            "step": index,
            "component": component,
            "role": ROLE_NAMES.get(component, component),
            "connectsTo": links,
            "assemblyAction": "放置并对齐" if index == 1 else "连接到前一器材并校准相对位置",
        })
    return steps


SUBJECT_DISPLAY = {
    "physics": "物理", "chemistry": "化学", "mathematics": "数学",
    "math": "数学", "biology": "生物", "geography": "地理",
    "informatics": "信息科技", "information": "信息科技",
}


def _display_subject(value: str) -> str:
    text = str(value or "通用").strip()
    return SUBJECT_DISPLAY.get(text.lower(), text)


def _scene_family(subject: str, title: str, components: list[str]) -> str:
    text = "%s %s %s" % (subject, title, " ".join(components))
    if re.search(r"电路|欧姆|伏安|电流|电压|电阻|电磁|发电|电动机|power|ammeter|voltmeter|resistor", text, re.I):
        return "circuit"
    if re.search(r"透镜|光学|反射|折射|色散|平面镜|optical|lens|mirror", text, re.I):
        return "optics"
    if re.search(r"沸腾|热|温度|比热|物态|boil|therm|heat|flame", text, re.I):
        return "thermal"
    if re.search(r"滴定|中和|酸碱|气体|制取|电解|粗盐|过滤|分离|结晶|化学|titr|electro|gas|filter", text, re.I):
        return "chemistry"
    if re.search(r"显微镜|细胞|叶片|光合作用|呼吸|心脏|血液|生物|microscope|cell|leaf", text, re.I):
        return "biology"
    if re.search(r"地理|地图|气候|地球|降水|海陆风|等高线|地形|洋流|globe|climate|map", text, re.I):
        return "geography"
    if re.search(r"截面|展开|立体|体积|正方体|长方体|棱柱|棱锥|圆柱|圆锥|球|geometry|solid", text, re.I):
        return "math-solid"
    if _display_subject(subject) == "数学":
        return "math-graph"
    if re.search(r"力|摩擦|斜面|滑轮|杠杆|机械|运动|动量|加速度|单摆|平抛|弹簧|质量|密度|浮力|压强|force|motion|spring", text, re.I):
        return "mechanics"
    return "generic"


def _position_for(component: str, index: int, family: str) -> list[float]:
    """Return a stable textbook-like local position for a component.

    These are deliberately conservative positions in the shared lab-bench
    coordinate frame. They are a deterministic fallback for non-143 scenes;
    a curriculum record may still override them with its own anchor.
    """
    component = str(component or "")
    if component in {"lab-bench", "physics-lab-bench", "chem-lab-bench", "bio-specimen-bench"}:
        return [0, 0, 0]
    layouts = {
        "circuit": {
            "dc-source-box": [-1.8, .72, .15], "dry-cell": [-1.8, .72, .15],
            "power-supply": [-1.8, .72, .15], "knife-switch": [-.95, .72, .15],
            "sliding-rheostat": [-.1, .72, .15], "fixed-resistor": [.75, .72, .15],
            "light-bulb": [.75, 1.0, .15], "ammeter": [1.55, .72, .15],
            "voltmeter": [.75, 1.35, -.35], "copper-wire": [0, .72, -.55],
            "circuit-terminal": [0, .76, -.35], "terminal-block": [0, .76, -.35],
            "electromagnet": [.65, .9, .15], "magnetic-compass": [1.5, .82, -.25],
        },
        "optics": {
            "optical-bench": [0, .64, 0], "optical-candle": [-1.35, .95, 0],
            "convex-lens": [0, .95, 0], "optical-screen": [1.4, .95, 0],
            "plane-mirror": [0, .98, 0], "triangular-prism": [.35, .95, 0],
            "laser-source-box": [-1.4, .95, 0], "scale-ruler": [0, .72, .55],
        },
        "thermal": {
            "tripod": [0, .45, 0], "wire-gauze-ring": [0, .92, 0],
            "glass-vessel": [0, 1.02, 0], "reaction-beaker": [0, 1.02, 0],
            "liquid-fill": [0, 1.12, 0], "particle-cloud": [0, 1.12, 0],
            "thermometer": [.18, 1.1, 0], "alcohol-lamp": [0, .34, 0],
            "flame": [0, .34, 0], "stopwatch": [1.45, .42, .25],
            "vapor-stream": [0, 1.85, 0],
        },
        "chemistry": {
            "chem-stand": [-1.25, .32, 0], "retort-stand": [-1.25, .32, 0],
            "burette": [-.38, 1.45, .58], "conical-flask": [-.38, .72, .05],
            "dropper-pipette": [1.18, .5, .34], "reagent-bottle": [1.72, .62, .25],
            "reaction-beaker": [-.35, .82, .18], "glass-vessel": [-.35, .82, .18],
            "test-tube": [-.35, .9, .18], "test-tube-rack": [-1.1, .72, .2],
            "glass-tube": [.35, 1.15, .05], "gas-jar": [1.05, .92, .2],
            "graduated-cylinder": [.85, .9, .22], "liquid-fill": [.85, 1.0, .22],
            "funnel": [.25, 1.12, .22], "filter-paper": [.25, 1.1, .22],
            "evaporating-dish": [.95, .82, .22], "alcohol-lamp": [.95, .38, .22],
            "flame": [.95, .38, .22], "dc-source-box": [1.7, .55, -.25],
            "molecule-ball-cluster": [0, .95, 0],
        },
        "biology": {
            "optical-microscope": [0, .82, 0], "glass-slide": [.2, .98, .42],
            "stained-leaf-specimen": [.2, 1.02, .42], "bio-leaf-structure-model": [0, .95, 0],
            "bio-heart-model": [0, .95, 0], "bio-vessel-mesh": [0, .98, .1],
            "lung-bell-jar-model": [0, .9, 0], "animal-cell-model": [0, .95, 0],
            "petri-dish": [.85, .75, .2], "incubator": [1.0, .8, .2],
        },
        "geography": {
            "earth-globe": [0, .95, 0], "graticule-globe": [0, .95, 0],
            "sun-sphere": [1.6, 1.6, -.4], "moon-sphere": [1.0, 1.2, -.3],
            "geo-pin-marker": [.45, 1.02, .1], "contour-topography-model": [0, .82, 0],
            "landform-terrain-mesh": [0, .82, 0], "terrain-block": [0, .82, 0],
            "wind-flow-arrows": [0, 1.4, -.2], "coastal-water-plane": [0, .7, 0],
        },
        "math-solid": {
            "metal-block": [0, .92, 0], "polyline-3d": [0, 1.05, 0],
            "draggable-handle": [.8, 1.1, .15], "label-badge": [0, 1.9, 0],
            "overlay-plot": [0, 1.1, 0],
        },
        "math-graph": {
            "overlay-plot": [0, .72, 0], "polyline-3d": [0, .95, .05],
            "line-arrow-2d": [0, 1.1, .1], "draggable-handle": [.8, 1.0, .1],
            "label-badge": [0, 1.9, 0],
        },
        "mechanics": {
            "retort-stand": [-1.1, .45, 0], "spring-dynamometer": [-.25, 1.05, 0],
            "dynamometer-hook": [-.25, .72, 0], "spring-oscillator": [-.25, 1.05, 0],
            "hooked-weights": [-.25, .28, 0], "brass-weight": [.1, .72, 0],
            "metal-block": [.35, .78, 0], "dynamics-cart": [-.9, .88, 0],
            "wheeled-cart": [-.9, .88, 0], "scale-ruler": [0, .72, .45],
            "metric-rail-scale": [0, .72, .45], "support-base": [-1.1, .15, 0],
            "tilted-ramp": [0, .5, 0], "inclined-board": [0, .5, 0],
            "stopwatch": [1.45, .75, -.35], "pulley": [.65, 1.05, 0],
        },
    }
    position = layouts.get(family, {}).get(component)
    if position is not None:
        return list(position)
    col, row = index % 4, index // 4
    return [-1.5 + col * 1.0, .78, .55 - row * .85]


def _camera_for(family: str) -> tuple[list[float], list[float]]:
    return {
        "circuit": ([4.8, 3.6, 8.5], [0, .8, 0]),
        "optics": ([4.4, 3.2, 7.6], [0, .85, 0]),
        "thermal": ([4.2, 3.8, 7.2], [0, 1.0, 0]),
        "chemistry": ([4.9, 3.5, 7.4], [0, .9, 0]),
        "biology": ([4.2, 3.4, 7.3], [0, .9, 0]),
        "geography": ([4.6, 3.6, 7.8], [0, .9, 0]),
        "math-solid": ([4.6, 3.8, 7.8], [0, .9, 0]),
        "math-graph": ([3.8, 3.2, 7.2], [0, .8, 0]),
        "mechanics": ([4.6, 3.6, 7.8], [0, .9, 0]),
    }.get(family, ([4.2, 3.6, 7.8], [0, 1.0, 0]))


def _field_targets(field_key: str, title: str, components: list[str]) -> list[str]:
    text = "%s %s" % (field_key, title)
    if re.search(r"弹簧|形变量|胡克", text):
        if field_key in {"mass", "mass_g", "weight", "load"}:
            return [component for component in components if component in {"hooked-weights", "brass-weight", "stacked-weight"}] or components[:1]
        if field_key in {"stiffness", "naturalLength_cm", "spring_length", "extension"}:
            return [component for component in components if component in {"spring-oscillator", "scale-ruler"}] or components[:1]
    patterns = {
        "mass": r"质量|砝码|mass|weight|钩码",
        "temperature": r"温度|加热|气压|temperature|heat|pressure",
        "voltage": r"电压|电流|电阻|voltage|current|resistance",
        "distance": r"路程|位移|行程|距离|distance|position",
        "angle": r"角|倾角|angle|坡",
        "time": r"时间|计时|秒|time|second",
    }
    selected = []
    for hint, pattern in patterns.items():
        if re.search(pattern, text, re.I):
            selected.extend(component for component in components if (
                (hint == "mass" and component in {"hooked-weights", "brass-weight", "metal-block", "electronic-balance"}) or
                (hint == "temperature" and component in {"thermometer", "liquid-fill", "flame", "alcohol-lamp", "particle-cloud"}) or
                (hint == "voltage" and component in {"dc-source-box", "ammeter", "voltmeter", "fixed-resistor", "sliding-rheostat"}) or
                (hint == "distance" and component in {"scale-ruler", "metric-rail-scale", "dynamics-cart", "wheeled-cart", "optical-screen"}) or
                (hint == "angle" and component in {"tilted-ramp", "inclined-board", "draggable-handle"}) or
                (hint == "time" and component in {"stopwatch", "timer", "particle-cloud", "vapor-stream"})
            ))
    return list(dict.fromkeys(selected or components[:1]))


def _complete_scene_contract(record: dict[str, Any]) -> dict[str, Any]:
    """Upgrade every record, including 143 references, to one executable contract.

    The 143 catalog remains reference data, but it is no longer a separate
    runtime mode. Its apparatus list, camera and title are retained while the
    same explicit-anchor assembly contract used by newer scenes is added.
    """
    subject = _display_subject(record.get("subject"))
    title = str(record.get("title") or record.get("sceneId") or "实验场景")
    components = list(dict.fromkeys(record.get("components") or ()))
    family = _scene_family(subject, title, components)
    frame = dict(record.get("coordinateFrame") or {})
    anchors = dict(frame.get("anchors") or {})
    assembly = []
    used_anchor_names: set[str] = set()
    for index, raw in enumerate(record.get("assembly") or (), 1):
        item = dict(raw) if isinstance(raw, dict) else {"component": raw}
        component = str(item.get("component") or item.get("id") or "").strip()
        if not component:
            continue
        item["component"] = component
        item.setdefault("role", ROLE_NAMES.get(component, component))
        item.setdefault("step", index)
        item.setdefault("connectsTo", [assembly[-1]["component"]] if assembly else [])
        item.setdefault("assemblyAction", "放置并校准到教材实验位置")
        anchor = str(item.get("anchor") or "").strip()
        if not anchor and not isinstance(item.get("at"), list):
            base = component if component not in used_anchor_names else "%s_%d" % (component, index)
            anchor = base
            while anchor in anchors:
                anchor = "%s_%d" % (base, index)
            item["anchor"] = anchor
        if anchor:
            used_anchor_names.add(anchor)
            if anchor not in anchors:
                anchors[anchor] = _position_for(component, index - 1, family)
        item.setdefault("placementMode", "explicit")
        assembly.append(item)
    represented = {item["component"] for item in assembly}
    for component in components:
        if component in represented:
            continue
        index = len(assembly) + 1
        anchor = component if component not in anchors else "%s_%d" % (component, index)
        while anchor in anchors:
            anchor = "%s_%d" % (component, index)
        anchors[anchor] = _position_for(component, index - 1, family)
        assembly.append({
            "step": index, "component": component, "role": ROLE_NAMES.get(component, component),
            "connectsTo": [assembly[-1]["component"]] if assembly else [],
            "assemblyAction": "补充安装并校准到教材实验位置", "anchor": anchor,
            "placementMode": "explicit",
        })
    camera, target = _camera_for(family)
    frame["unit"] = frame.get("unit") or "scene-unit"
    frame["origin"] = frame.get("origin") or "lab-bench-top"
    frame["originAt"] = frame.get("originAt") or [0, 0, 0]
    frame["anchors"] = anchors
    record["subject"] = subject
    record["components"] = components
    record["assembly"] = assembly
    record["coordinateFrame"] = frame
    record["camera"] = list(record.get("camera") or camera)
    record["target"] = list(record.get("target") or target)
    fields = [item for item in (record.get("fields") or ()) if isinstance(item, dict) and item.get("key")]
    bindings = []
    for field in fields:
        key = str(field["key"])
        bindings.append({
            "field": key,
            "components": _field_targets(key, title, components),
            "prop": "runtime.%s" % key,
            "update": "controller.setProps",
            "timing": "input",
        })
    record["parameterBindings"] = bindings
    if not record.get("model"):
        record["model"] = "%s：通过控制变量观察关键器材、过程和结果之间的关系。" % title
    if not record.get("goal"):
        record["goal"] = "识别%s中的关键器材和变量，按教材步骤操作并记录可观察现象。" % title
    if not record.get("steps"):
        record["steps"] = [
            "按场景契约检查器材，并将器材放置到标定锚点。",
            "调节参数或推进实验阶段，观察器材状态和现象变化。",
            "记录关键读数，比较变量关系并归纳实验结论。",
        ]
    record["teachingContract"] = {
        "source": record.get("curriculumBasis") or "教材知识主题与课表需求",
        "subject": subject,
        "title": title,
        "objective": record.get("goal"),
        "procedure": list(record.get("steps") or ()),
        "evidence": list(record.get("headers") or ()),
        "safety": "本场景为虚拟仿真；真实实验须遵守教材安全要求并在教师指导下进行。",
    }
    record["runtimeMode"] = "assembly-controller"
    record["sceneContractVersion"] = 3
    record["placementPolicy"] = "explicit-anchors"
    # Port-aware assembly is the preferred runtime path. Legacy records may
    # still contain only anchors; the browser bridge will then keep the
    # explicit-anchor fallback instead of inventing a connection.
    record["portConnectionPolicy"] = record.get("portConnectionPolicy") or "prefer-ports"
    record["runtimeContract"] = {
        "mount": "COMPONENTS3D.mountByNeed",
        "controller": "COMPONENTS3D.setProps",
        "controllerId": record.get("controllerId"),
        "assemblyField": "assembly",
        "coordinateField": "coordinateFrame",
        "cameraField": "camera",
        "targetField": "target",
        "portConnectionField": "parentPort/childPort/portConnections",
        "portConnectionPolicy": record["portConnectionPolicy"],
        "parameterFields": [str(item["key"]) for item in fields],
        "parameterBindings": bindings,
        "customThreeFallback": True,
        "noInferredPlacement": True,
        "strictComponents": True,
    }
    record["qualityGate"] = {
        "requiresExplicitAnchors": True,
        "requiresCameraAndTarget": True,
        "requiresCatalogComponents": True,
        "requiresParameterSync": bool(fields),
        "allowsDeclarativeEffects": True,
        "strictComponentWhitelist": bool(record.get("requiredComponents") or record.get("forbiddenComponents")),
    }
    record["uniformAssemblyMode"] = True
    record["assemblyStatus"] = (
        "完整场景契约（143参考转换）"
        if str(record.get("source")) == "gallery143"
        else "完整场景契约（教材/课表扩展）"
    )
    record["runtimeContract"]["controller"] = "COMPONENT_CONTROLLERS.create + controller.setProps"
    return record


def _custom_effects(record: dict[str, Any], key: str) -> list[dict[str, Any]]:
    """Return declarative Three.js effects that are part of a scene contract.

    These are deliberately stored in the delivery catalog instead of being
    inferred from a generated page. The normal apparatus comes from the
    343-component library. Boiling bubbles and rising vapor are registered
    apparatus modules, so they must be placed in the normal assembly instead
    of going through the custom renderer.
    """
    if record.get("custom"):
        return list(record["custom"])
    return []


def _normalize_record(record: dict[str, Any], source: str, key: str) -> dict[str, Any]:
    components = list(dict.fromkeys(record.get("components") or ()))
    raw_assembly = record.get("assembly")
    runtime_assembly = raw_assembly if isinstance(raw_assembly, dict) else None
    assembly = raw_assembly if isinstance(raw_assembly, list) else _assembly(components, str(record.get("subject") or ""))
    represented = {str(item.get("component")) for item in assembly if isinstance(item, dict)}
    for component in components:
        if component not in represented:
            assembly.append({
                "step": len(assembly) + 1,
                "component": component,
                "role": ROLE_NAMES.get(component, component),
                "connectsTo": [components[0]] if components else [],
                "assemblyAction": "补充安装并与主装置对齐",
            })
            represented.add(component)
    result = {
        "sceneId": record.get("sceneId") or key,
        "canonicalId": record.get("canonicalId") or record.get("sceneId") or key,
        "title": record.get("title") or key,
        "subject": record.get("subject") or "通用",
        "components": components,
        "assembly": assembly,
        "camera": record.get("camera") or [4.2, 3.6, 7.8],
        "target": record.get("target") or [0, 1.0, 0],
        "coordinateFrame": record.get("coordinateFrame") or {},
        "referenceSceneId": record.get("referenceSceneId") or record.get("sceneId"),
        "assemblyStatus": record.get("assemblyStatus") or ("完整实验场景" if source == "gallery143" else "预注册组合"),
        "source": source,
        "curriculumBasis": record.get("curriculumBasis") or "系统场景库主题装配契约",
        "needsProcessButton": bool(record.get("needsProcessButton", True)),
    }
    # Keep the textbook-facing parts of a curriculum seed in the delivery
    # catalog.  Without this pass, a scene could have excellent 3D placement
    # but lose its controls, defaults, result headers and procedure when the
    # unified record is generated.
    for key_name in ("stage", "model", "goal", "defaults", "fields", "headers", "steps", "aliases",
                     "controllerId", "requiredComponents", "optionalComponents", "forbiddenComponents",
                     "canonicalId"):
        if key_name in record:
            result[key_name] = record[key_name]
    if runtime_assembly:
        result["runtimeAssembly"] = runtime_assembly
    custom = _custom_effects(record, key)
    if custom:
        result["custom"] = custom
    return result


def main() -> None:
    gallery = _load(CATALOG)
    curriculum = _load(CURRICULUM).get("plans", {})
    apparatus_ids = {item.get("id") for item in _load(ROOT / "components/3D/components/catalog.json").get("apparatus", [])}
    gallery_plans = gallery.get("plans", {})

    sys.path.insert(0, str(GENERATOR))
    import scene_registry  # noqa: WPS433 - build-time local registry

    scenes: dict[str, dict[str, Any]] = {}
    for skeleton in scene_registry.SCENE_SKELETONS:
        scene_id = str(skeleton["id"])
        ref_id = GALLERY_SCENE_BY_ID.get(scene_id)
        if not ref_id and scene_id in gallery_plans:
            ref_id = scene_id
        curriculum_key = scene_id
        if scene_id == "physics-inclinedPlane" and "physics-galileo-incline" in curriculum:
            curriculum_key = "physics-galileo-incline"
        if curriculum_key in curriculum:
            rec = dict(curriculum[curriculum_key])
            rec["sceneId"] = scene_id
            scenes[scene_id] = _normalize_record(rec, "curriculum", scene_id)
        elif ref_id and ref_id in gallery_plans:
            rec = dict(gallery_plans[ref_id])
            rec["referenceSceneId"] = ref_id
            scenes[scene_id] = _normalize_record(rec, "gallery143", scene_id)
        else:
            subject = str(skeleton.get("subject") or "通用")
            title = str((skeleton.get("lesson_model") or {}).get("title") or scene_id)
            components = _template_components(subject, scene_id, title)
            scenes[scene_id] = _normalize_record({"title": title, "subject": subject, "components": components}, "scene-template", scene_id)

    # Curriculum seeds are delivery contracts even when a topic has not yet
    # received a dedicated page skeleton.  Keep them addressable by their
    # curriculum scene id, and expose the spelling used by the request router
    # for the Ohm-law experiment as an alias record as well.
    for scene_id, record in curriculum.items():
        if scene_id not in scenes:
            rec = dict(record)
            rec["sceneId"] = scene_id
            scenes[scene_id] = _normalize_record(rec, "curriculum", scene_id)
    if "physics-ohm-law" in scenes and "physics-ohms-law" not in scenes:
        alias = dict(scenes["physics-ohm-law"])
        alias["title"] = "欧姆定律探究"
        alias["referenceSceneId"] = alias.get("referenceSceneId") or "physics-ohm-law"
        alias["source"] = "curriculum-alias"
        scenes["physics-ohms-law"] = alias

    knowledge_topics: dict[str, dict[str, Any]] = {}
    topic_files = sorted((ROOT / "02_retrieval_agent/knowledge").glob("*.md"))
    for path in topic_files:
        text = path.read_text(encoding="utf-8", errors="ignore")
        match = re.search(r"^主题:\s*(.+)$", text, re.M)
        if not match:
            continue
        title = match.group(1).strip()
        subject = _subject_for_topic(title)
        scene_ref = TOPIC_SCENE_ALIASES.get(title)
        base = scenes.get(scene_ref) if scene_ref else None
        if base:
            rec = dict(base)
            rec["title"] = title
            rec["source"] = "knowledge-topic+scene"
            rec["knowledgeFiles"] = []
        else:
            components = _template_components(subject, _slug(title), title)
            rec = _normalize_record({"title": title, "subject": subject, "components": components}, "knowledge-topic-template", title)
            rec["knowledgeFiles"] = []
        key = "knowledge:" + title
        rec["knowledgeFiles"].append(path.name)
        knowledge_topics.setdefault(key, rec)

    # Add all 143 complete experiments explicitly, even when no current
    # skeleton points to them yet.  This makes the delivery catalog complete.
    complete_experiments = {
        scene_id: _normalize_record(dict(record, referenceSceneId=scene_id), "gallery143", scene_id)
        for scene_id, record in gallery_plans.items()
    }

    # 把每个知识库主题提升为可独立生成的完整实验场景。若主题已经
    # 明确对应 143 个完整实验中的某一项，则只建立映射并复用原场景；
    # 其余主题生成独立的 knowledge-* 场景，避免重复但保证全覆盖。
    gallery_title_to_id = {
        str(record.get("title") or "").strip(): scene_id
        for scene_id, record in complete_experiments.items()
        if str(record.get("title") or "").strip()
    }
    expanded_experiments = dict(complete_experiments)
    knowledge_scene_map: dict[str, str] = {}
    for knowledge_key, topic_record in knowledge_topics.items():
        title = knowledge_key.split(":", 1)[1]
        overlap_id = gallery_title_to_id.get(title)
        scene_ref = TOPIC_SCENE_ALIASES.get(title)
        base = scenes.get(scene_ref) if scene_ref else None
        if not overlap_id and base:
            candidate = str(base.get("referenceSceneId") or "")
            if base.get("source") == "gallery143" and candidate in complete_experiments:
                overlap_id = candidate
            elif scene_ref in complete_experiments:
                overlap_id = scene_ref
        if overlap_id:
            knowledge_scene_map[knowledge_key] = overlap_id
            continue

        expanded_id = "knowledge-" + _slug(title)
        expanded = dict(topic_record)
        expanded["sceneId"] = expanded_id
        expanded["referenceSceneId"] = expanded_id
        expanded["source"] = "knowledge-topic-complete"
        expanded["assemblyStatus"] = "完整实验场景（知识库扩展）"
        expanded["curriculumBasis"] = "知识库主题扩展后的器材与组装契约"
        expanded["isCompleteScene"] = True
        expanded_experiments[expanded_id] = expanded
        knowledge_scene_map[knowledge_key] = expanded_id

    all_records = (list(scenes.values()) + list(knowledge_topics.values())
                   + list(complete_experiments.values()) + list(expanded_experiments.values()))
    for record in all_records:
        _complete_scene_contract(record)
        unknown = [component for component in record["components"] if component not in apparatus_ids]
        if unknown:
            raise SystemExit("组件不在343器材目录中：" + ", ".join(sorted(set(unknown))))
        required = set(record.get("requiredComponents") or ())
        forbidden = set(record.get("forbiddenComponents") or ())
        if not required.issubset(set(record["components"])):
            raise SystemExit("实验必需器材未纳入components：" + str(record.get("sceneId")))
        if forbidden.intersection(record["components"]):
            raise SystemExit("实验禁用器材混入components：" + str(record.get("sceneId")))
        record["components"] = list(dict.fromkeys(record["components"]))
        anchors = (record.get("coordinateFrame") or {}).get("anchors") or {}
        if (record.get("runtimeMode") != "assembly-controller" or
                record.get("placementPolicy") != "explicit-anchors" or
                not record.get("camera") or not record.get("target") or
                not record.get("assembly") or
                any(not isinstance(item, dict) or
                    (not item.get("anchor") and not isinstance(item.get("at"), list)) or
                    (item.get("anchor") and item.get("anchor") not in anchors)
                    for item in record.get("assembly") or ())):
            raise SystemExit("统一场景契约不完整：" + str(record.get("sceneId")))

    output = {
        "schemaVersion": 3,
        "description": "系统交付用统一实验场景器材与组装目录；143参考场景和知识库主题均转换为独立器材、显式锚点与控制器契约，不依赖外部 gallery HTML。",
        "apparatusCatalog": {"total": len(apparatus_ids), "source": "components/3D/components/catalog.json"},
        "counts": {
            "completeExperiments143": len(complete_experiments),
            "expandedCompleteScenes": len(expanded_experiments),
            "registeredScenes": len(scenes),
            "knowledgeTopics": len(knowledge_topics),
            "knowledgeTopicSceneMappings": len(knowledge_scene_map),
        },
        "scenes": scenes,
        "knowledgeTopics": knowledge_topics,
        "completeExperiments": complete_experiments,
        "expandedCompleteExperiments": expanded_experiments,
        "knowledgeSceneMap": knowledge_scene_map,
    }
    OUT.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(output["counts"], ensure_ascii=False))


if __name__ == "__main__":
    main()
