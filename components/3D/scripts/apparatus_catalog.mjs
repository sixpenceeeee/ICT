/**
 * apparatus_catalog.mjs — 独立可复用 3D 仪器/组件清单与封装代码生成模板
 *
 * 将原本分散在 _shared/runtime.js 共享原语层及各个单实验 scene.js 内部的具体仪器
 * （如直流电压表 Voltmeter、直流电流表 Ammeter、滑动变阻器 SlidingRheostat、定值电阻 FixedResistor、
 * 托盘天平 PanBalance、电子天平 ElectronicBalance、条形磁铁 BarMagnet、小磁针 MagneticCompass、
 * 凸透镜 ConvexLens、平面镜 PlaneMirror、三棱镜 TriangularPrism、螺旋测微器 Micrometer、
 * 螺线管 SolenoidCoil、电磁打点计时器 TickerTimer、冷凝管 LiebigCondenser、温度计 Thermometer 等）
 * 统一拆分成「一仪器一文件夹」的标准 React Three Fiber 模块（component.js + index.js + manifest.json + README.md）。
 */

import { EXTRA_APPARATUS } from "./apparatus_extra.mjs";

export const CATEGORY_ZH = {
  electricity: "电学与磁学",
  mechanics: "力学与测量",
  optics: "光学仪器",
  chemistry: "化学器皿与加热",
  biology: "生物解剖与显微模型",
  geography: "地理天体与地形模型",
  common: "实验台、标注与通用原语",
};

// 需要固定钉入 _shared/runtime.js 并对外导出的 AST 符号（含单场景子组件与共享基础原语）
export const PINNED_APPARATUS_SYMBOLS = [
  // 原 34 个共享原语
  "Bs", "Hu", "Me", "Co", "Vu", "Le", "Mo", "Ge", "ws", "fm", "jn", "Pe", "tt", "ye", "dt", "Dj",
  "f0", "Ar", "Mt", "zx", "Nt", "wt", "gu", "vn", "de", "Po", "$r", "yx", "R", "Ve", "k", "y", "U", "q",
  // 新增暴露的共享电学/力学/光学/化学组件
  "Hh", "Wh", "Mg", "or", "qt", "an", "wo", "Sa", "Cc", "Ts", "mc", "vp", "yp",
  "q4", "J4", "mm", "hm", "hc", "W5", "$d", "Ls", "rh", "oh", "t1", "Cn", "Vo", "wi", "J", "kt", "xn", "Ac",
  "Dt", "Oa", "Li", "Xo", "Nx", "bn", "x0", "Pn", "Jl", "Nc", "Qc", "g5", "su", "D5",
  // 从单实验 scene.js 抽离到共享层以便独立封装的仪器子组件（物理/化学）
  "wb", "Cb", "s2", "Ab", "Of", "bM", "vM", "Uj", "Gj", "$f", "yu", "Ww", "Vw", "Yw", "mb", "kw",
  "V9", "Tn", "f9", "vb", "_b", "Ob", "k1", "p9", "D9", "Jw", "Af", "jf", "Mf", "Wj", "SM", "$j",
  // 生物与地理独立共享模型原语
  "_p", "x5", "zc", "me", "Gc", "m8", "f8", "$x", "Vm", "bi", "ep", "kn", "hp",
  // 复合单独封装组件依赖的 Three / R3F / Helper 原语
  "I", "B", "Ms", "ys", "Mr", "es", "zt", "ae", "Iu", "ui", "Yu", "oe", "Bt", "Gi", "j", "t",
];

function simpleWrap({ internal, extraDefaultProps = {}, mapPropsExpr, extraPropsInit = "" }) {
  return (spec) => {
    const paramNames = Object.keys(spec.defaults);
    const hasRotation = paramNames.includes("rotation");
    const hasScale = paramNames.includes("scale");
    const hasAt = paramNames.includes("at");
    const wrapperParams = [];
    if (!hasAt) wrapperParams.push("at = [0, 0, 0]");
    if (!hasRotation) wrapperParams.push("rotation = [0, 0, 0]");
    if (!hasScale) wrapperParams.push("scale = 1");
    for (const k of paramNames) {
      wrapperParams.push(`${k} = ${JSON.stringify(spec.defaults[k])}`);
    }
    wrapperParams.push("...rest");
    const groupProps = [
      hasAt ? "position: [0, 0, 0]" : "position: at",
      ...(hasRotation ? [] : ["rotation"]),
      ...(hasScale ? [] : ["scale"]),
    ].join(", ");
    return `import { ${internal}, j } from "../../_shared/runtime.js";

export function ${spec.exportName}({ ${wrapperParams.join(", ")} }) {${extraPropsInit ? "\n  " + extraPropsInit : ""}
  const innerProps = ${mapPropsExpr || `{ ...rest, ${paramNames.join(", ")} }`};
  return j.createElement(
    "group",
    { ${groupProps} },
    j.createElement(${internal}, innerProps)
  );
}

export const Component = ${spec.exportName};
export default ${spec.exportName};
`;
  };
}

function expSceneWrap({ subject, sceneId, offset = [0, 0, 0] }) {
  return (spec) => `import { j } from "../../_shared/runtime.js";
import { experimentConfig } from "../../experiments/${subject}/${sceneId}/model.js";
import { Scene } from "../../experiments/${subject}/${sceneId}/scene.js";

export function ${spec.exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, guides = false, onChange, p: pOverride, ...rest }) {
  const localTime = j.useRef(0);
  const [localState, setLocalState] = j.useState(() => ({ ...(experimentConfig.defaults || {}) }));
  const mergedParams = { ...localState, ...(pOverride || {}), ...rest };
  const handleChange = (k, v) => {
    setLocalState((prev) => ({ ...prev, [k]: v }));
    onChange?.(k, v);
  };
  return j.createElement(
    "group",
    { position: [at[0] + ${offset[0]}, at[1] + ${offset[1]}, at[2] + ${offset[2]}], rotation, scale },
    j.createElement(Scene, {
      p: mergedParams,
      time: time ?? localTime,
      guides,
      change: handleChange,
      drag: () => {},
      release: () => {},
    })
  );
}

export const Component = ${spec.exportName};
export default ${spec.exportName};
`;
}

/**
 * 全量独立 3D 仪器/组件目录（一组件一文件夹）
 */
const EXTRACTED_APPARATUS = [
  // =========================================================================
  // 一、电学与磁学 (electricity)
  // =========================================================================
  {
    id: "voltmeter",
    exportName: "Voltmeter",
    zhName: "直流电压表",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["ohm", "lamp-power", "series-parallel"],
    internal: "Hu",
    defaults: { value: 1.8, max: 3, title: "直流电压表", size: 1.1, terminals: true },
    propsSchema: [
      { key: "value", type: "number", default: 1.8, desc: "表盘读数 (V)" },
      { key: "max", type: "number", default: 3, desc: "量程上限，常见 3 或 15 (V)" },
      { key: "title", type: "string", default: "直流电压表", desc: "表盘标题" },
      { key: "size", type: "number", default: 1.1, desc: "表头宽度尺寸" },
      { key: "terminals", type: "boolean", default: true, desc: "是否显示红黑接线柱" },
      { key: "at", type: "vec3", default: [0, 0, 0], desc: "世界坐标位置" },
    ],
    description: "独立封装的直流电压表组件（含 0~3V / 0~15V 动态刻度表盘、偏转指针与红黑接线柱）",
    camera: [1.9, 2.2, 3.9],
    target: [0, 1.15, 0],
    customCode: ({ exportName }) => `import { Hu, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1.8, max = 3, title = "直流电压表", size = 1.1, terminals = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hu, { ...rest, at: [0, 0.55, 0], value, max, unit: "V", title, size, terminals })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "ammeter",
    exportName: "Ammeter",
    zhName: "直流电流表",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["ammeter", "ohm", "lamp-power"],
    internal: "Hu",
    defaults: { value: 0.36, max: 0.6, title: "直流电流表", size: 1.1, terminals: true },
    propsSchema: [
      { key: "value", type: "number", default: 0.36, desc: "表盘电流读数 (A)" },
      { key: "max", type: "number", default: 0.6, desc: "量程上限，常见 0.6 或 3 (A)" },
      { key: "title", type: "string", default: "直流电流表", desc: "表盘标题" },
      { key: "size", type: "number", default: 1.1, desc: "表头宽度尺寸" },
      { key: "terminals", type: "boolean", default: true, desc: "是否显示红黑接线柱" },
      { key: "at", type: "vec3", default: [0, 0, 0], desc: "世界坐标位置" },
    ],
    description: "独立封装的直流电流表组件（含 0~0.6A / 0~3A 动态刻度表盘、偏转指针与红黑接线柱）",
    camera: [1.9, 2.2, 3.9],
    target: [0, 1.15, 0],
    customCode: ({ exportName }) => `import { Hu, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 0.36, max = 0.6, title = "直流电流表", size = 1.1, terminals = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hu, { ...rest, at: [0, 0.55, 0], value, max, unit: "A", title, size, terminals })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "dc-meter",
    exportName: "DCMeter",
    zhName: "通用直流电流/电压表",
    category: "electricity",
    discipline: "physics",
    internal: "Hu",
    defaults: { value: 0.45, max: 1, unit: "A", title: "直流电表", size: 1.1, terminals: true },
    propsSchema: [
      { key: "value", type: "number", default: 0.45, desc: "表盘示数" },
      { key: "max", type: "number", default: 1, desc: "满量程" },
      { key: "unit", type: "string", default: "A", desc: "单位 'A' 或 'V'" },
      { key: "title", type: "string", default: "直流电表", desc: "表盘名称" },
      { key: "size", type: "number", default: 1.1, desc: "尺寸缩放" },
      { key: "terminals", type: "boolean", default: true, desc: "显示接线柱" },
    ],
    description: "通用直流电表原语（Hu），支持切换 A / V 单位与任意满量程",
    camera: [1.9, 2.2, 3.9],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "Hu", mapPropsExpr: `{ ...rest, at: [0, 0.55, 0], value, max, unit, title, size, terminals }` }),
  },
  {
    id: "compact-voltmeter",
    exportName: "CompactVoltmeter",
    zhName: "高中紧凑型电压表",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-emf", "high-phys-resistivity"],
    internal: "mc",
    defaults: { name: "VOLTMETER · V", value: "2.45 V", polarity: true },
    propsSchema: [
      { key: "name", type: "string", default: "VOLTMETER · V", desc: "表头标题" },
      { key: "value", type: "string", default: "2.45 V", desc: "数显文本" },
      { key: "polarity", type: "boolean", default: true, desc: "是否显示极性符号" },
    ],
    description: "高中电学实验专用的斜面数显紧凑电压表模块",
    camera: [2.1, 2.2, 3.8],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "mc", mapPropsExpr: `{ ...rest, x: 0, z: 0, name, value, polarity }` }),
  },
  {
    id: "compact-ammeter",
    exportName: "CompactAmmeter",
    zhName: "高中紧凑型电流表",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-emf", "high-phys-resistivity"],
    internal: "mc",
    defaults: { name: "AMMETER · A", value: "0.42 A", polarity: true },
    propsSchema: [
      { key: "name", type: "string", default: "AMMETER · A", desc: "表头标题" },
      { key: "value", type: "string", default: "0.42 A", desc: "数显文本" },
      { key: "polarity", type: "boolean", default: true, desc: "是否显示极性符号" },
    ],
    description: "高中电学实验专用的斜面数显紧凑电流表模块",
    camera: [2.1, 2.2, 3.8],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "mc", mapPropsExpr: `{ ...rest, x: 0, z: 0, name, value, polarity }` }),
  },
  {
    id: "pedestal-meter",
    exportName: "PedestalMeter",
    zhName: "立柱台座直流表",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["lamp-power"],
    internal: "Of",
    defaults: { value: 2.5, max: 3, unit: "V", title: "直流电压表" },
    propsSchema: [
      { key: "value", type: "number", default: 2.5, desc: "测量读数" },
      { key: "max", type: "number", default: 3, desc: "量程上限" },
      { key: "unit", type: "string", default: "V", desc: "单位 'A' / 'V'" },
      { key: "title", type: "string", default: "直流电压表", desc: "标签标题" },
    ],
    description: "自带底座、立柱支架与底座接线柱的台式直流电表（源自电功率实验）",
    camera: [2.2, 2.5, 4.2],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "Of", mapPropsExpr: `{ ...rest, at: [0, 0, 0], value, max, unit, title }` }),
  },
  {
    id: "power-supply",
    exportName: "PowerSupply",
    zhName: "可调直流学生电源",
    category: "electricity",
    discipline: "physics",
    internal: "Hh",
    defaults: { voltage: 6, currentMode: false },
    propsSchema: [
      { key: "voltage", type: "number", default: 6, desc: "输出电压(V)或电流(A)" },
      { key: "currentMode", type: "boolean", default: false, desc: "是否为恒流电源模式" },
    ],
    description: "带数显窗口与红黑可接端子柱的学生用直流电源 / 恒流电源",
    camera: [2.2, 2.2, 3.8],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "Hh", mapPropsExpr: `{ ...rest, at: [0, 0, 0], voltage, currentMode }` }),
  },
  {
    id: "dc-source-box",
    exportName: "DCSourceBox",
    zhName: "高中直流电池盒电源",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-emf", "high-phys-resistivity"],
    internal: "vp",
    defaults: { title: "DC CELL", value: "3.0 V" },
    propsSchema: [
      { key: "title", type: "string", default: "DC CELL", desc: "电源盒铭牌" },
      { key: "value", type: "string", default: "3.0 V", desc: "标称电动势/电压" },
    ],
    description: "高中电学实验专用的密封电池盒直流电源模块",
    camera: [2.1, 2.2, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "vp", mapPropsExpr: `{ ...rest, x: 0, z: 0, title, value }` }),
  },
  {
    id: "knife-switch",
    exportName: "KnifeSwitch",
    zhName: "单刀开关",
    category: "electricity",
    discipline: "physics",
    internal: "Wh",
    defaults: { closed: 0 },
    interactiveToggle: "closed",
    propsSchema: [
      { key: "closed", type: "number", default: 0, desc: "开合状态：1 闭合 / 0 断开" },
      { key: "onClick", type: "function", default: null, desc: "点击切换回调" },
    ],
    description: "金属刀片 + 绝缘手柄的单刀单掷电路开关（支持直接点击开合）",
    camera: [1.8, 2.1, 3.8],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "Wh", mapPropsExpr: `{ ...rest, at: [0, 0, 0], closed, onClick: rest.onClick || (() => {}) }` }),
  },
  {
    id: "compact-switch",
    exportName: "CompactSwitch",
    zhName: "高中紧凑型单刀开关",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-emf", "high-phys-induction"],
    internal: "yp",
    defaults: { closed: 1 },
    propsSchema: [
      { key: "closed", type: "number", default: 1, desc: "是否闭合（1/0）" },
    ],
    description: "用于高中电磁学面板电路的紧凑单刀开关",
    camera: [1.8, 2.0, 3.8],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "yp", mapPropsExpr: `{ ...rest, x: 0, z: 0, closed }` }),
  },
  {
    id: "light-bulb",
    exportName: "LightBulb",
    zhName: "小灯泡（2.5V 0.3A）",
    category: "electricity",
    discipline: "physics",
    internal: "Mg",
    defaults: { brightness: 0.85 },
    propsSchema: [
      { key: "brightness", type: "number", default: 0.85, desc: "亮度因子 0~1.5" },
    ],
    description: "带螺纹灯座、玻璃泡壳、动态发热灯丝与发光点光源的小灯泡",
    camera: [1.9, 2.3, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "Mg", mapPropsExpr: `{ ...rest, at: [0, 0, 0], brightness }` }),
  },
  {
    id: "fixed-resistor",
    exportName: "FixedResistor",
    zhName: "定值绕线电阻",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["ammeter", "ohm"],
    internal: "R",
    defaults: { ohms: 10 },
    propsSchema: [
      { key: "ohms", type: "number", default: 10, desc: "标称阻值 (Ω)" },
      { key: "at", type: "vec3", default: [0, 0, 0], desc: "世界坐标位置" },
    ],
    description: "由底座、瓷管骨架、铜丝线圈、双接线柱与欧姆铭牌构成的独立定值电阻器（源自 ammeter 场景）",
    camera: [2.2, 2.2, 3.9],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { Cc, R, k, t, wo } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ohms = 10 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.13, 0], size: [0.72, 0.25, 1.48], color: "#3b4f59" }),
      t.jsx(k, { from: [0, 0.4, 0.45], to: [0, 0.4, -0.45], radius: 0.13, color: "#c5c4ad" }),
      [0.45, -0.45].map((z) => t.jsx(k, { from: [0, 0.25, z], to: [0, 0.4, z], radius: 0.065, color: "#a5b1b3" }, z)),
      Array.from({ length: 24 }, (_, idx) => t.jsxs("mesh", {
        position: [0, 0.4, -0.4 + idx * 0.034],
        rotation: [Math.PI / 2, 0, 0],
        children: [
          t.jsx("torusGeometry", { args: [0.14, 0.009, 6, 20] }),
          t.jsx("meshStandardMaterial", { color: "#9f7851", metalness: 0.6, roughness: 0.4 }),
        ],
      }, idx)),
      t.jsx(wo, { at: [0, 0.25, 0.66], positive: true }),
      t.jsx(wo, { at: [0, 0.25, -0.66], positive: false }),
      t.jsx(k, { from: [0, 0.4, 0.45], to: [0, 0.3, 0.64], radius: 0.025, color: "#c6af78" }),
      t.jsx(k, { from: [0, 0.4, -0.45], to: [0, 0.3, -0.64], radius: 0.025, color: "#c6af78" }),
      t.jsx(Cc, { text: ohms + " Ω", at: [0, 0.14, 0.76], width: 0.56, height: 0.16 }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "sliding-rheostat",
    exportName: "SlidingRheostat",
    zhName: "滑动变阻器",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-emf", "lamp-power", "ohm"],
    internal: "wb",
    defaults: { load: 8 },
    propsSchema: [
      { key: "load", type: "number", default: 8, desc: "滑片电阻值（约 2~18 Ω，控制滑片位置）" },
    ],
    description: "含绝缘瓷筒、金属丝密绕线圈、金属导杆、可滑动滑片与双接线柱的滑动变阻器（已归心）",
    camera: [2.4, 2.3, 4.1],
    target: [0, 1.1, 0],
    customCode: ({ exportName }) => `import { wb, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, load = 8, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-2.1, 0, 0.94] }, j.createElement(wb, { ...rest, load }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "solenoid-coil",
    exportName: "SolenoidCoil",
    zhName: "电磁螺线管线圈",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-induction", "solenoid"],
    internal: "Ab",
    defaults: { turns: 360 },
    propsSchema: [
      { key: "turns", type: "number", default: 360, desc: "绕组匝数（90~450）" },
    ],
    description: "带绝缘骨架、多匝铜线绕组、底座支架与双接线柱的可调匝数螺线管线圈（已归心）",
    camera: [2.3, 2.4, 4.2],
    target: [0, 1.35, 0],
    customCode: ({ exportName }) => `import { Ab, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, turns = 360, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-0.6, 0, 0] }, j.createElement(Ab, { ...rest, turns }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "micrometer",
    exportName: "Micrometer",
    zhName: "螺旋测微器（千分尺）",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-resistivity"],
    internal: "Cb",
    defaults: { diameter: 0.45 },
    propsSchema: [
      { key: "diameter", type: "number", default: 0.45, desc: "被测金属丝直径 (mm)" },
    ],
    description: "含底座、U 形弓架、测砧、测微螺杆、主尺与可读微分筒刻度的螺旋测微器（已归心）",
    camera: [2.1, 2.2, 3.8],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { Cb, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, diameter = 0.45, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-2.72, 0, -1.05] }, j.createElement(Cb, { ...rest, diameter }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "resistance-wire-post",
    exportName: "ResistanceWirePost",
    zhName: "电阻丝固定接线立柱",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-resistivity"],
    internal: "s2",
    defaults: { color: "#b79c72" },
    propsSchema: [
      { key: "color", type: "string", default: "#b79c72", desc: "压线块金属色" },
    ],
    description: "带旋钮压线卡头与正极接线柱的金属丝导轨立柱（已归心）",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "s2", mapPropsExpr: `{ ...rest, x: 0, z: 0, color }` }),
  },
  {
    id: "bar-magnet",
    exportName: "BarMagnet",
    zhName: "条形磁铁（N / S 极）",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["magnet", "high-phys-induction"],
    internal: "R",
    defaults: { polarity: 0, showLabels: true },
    interactiveToggle: "polarity",
    propsSchema: [
      { key: "polarity", type: "number", default: 0, desc: "0 为左N右S，1 为左S右N" },
      { key: "showLabels", type: "boolean", default: true, desc: "是否显示 N / S 极字样" },
    ],
    description: "红蓝分色、带防滚底座与 N/S 极性标识的条形永磁铁（支持点击翻转极性）",
    camera: [2.2, 2.2, 3.9],
    target: [0, 1.05, 0],
    customCode: ({ exportName }) => `import { R, t, y } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, polarity = 0, showLabels = true, onClick }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    onClick: onClick ? (ev) => { ev.stopPropagation(); onClick(); } : undefined,
    children: [
      [-0.75, 0.75].map((x) => t.jsx(R, { at: [x, 0.075, 0], size: [0.25, 0.15, 0.5], color: "#333d41" }, x)),
      t.jsx(R, { at: [-0.5, 0.3, 0], size: [1, 0.3, 0.45], color: polarity ? "#447cb1" : "#ba4e46" }),
      t.jsx(R, { at: [0.5, 0.3, 0], size: [1, 0.3, 0.45], color: polarity ? "#ba4e46" : "#447cb1" }),
      showLabels && t.jsx(y, { at: [-0.7, 0.58, 0], children: polarity ? "S" : "N" }),
      showLabels && t.jsx(y, { at: [0.7, 0.58, 0], children: polarity ? "N" : "S" }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "magnetic-compass",
    exportName: "MagneticCompass",
    zhName: "小磁针（指南针）",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["magnet", "solenoid"],
    internal: "k",
    defaults: { angle: 0.4 },
    propsSchema: [
      { key: "angle", type: "number", default: 0.4, desc: "磁针偏转角（弧度）" },
    ],
    description: "含黄铜表圈、0°/90°/180°/270° 刻度盘、透明玻璃罩与红 N/蓝 S 菱形磁针的小磁针组件",
    camera: [1.6, 2.3, 3.6],
    target: [0, 0.95, 0],
    customCode: ({ exportName }) => `import { es, j, k, oe, t, zt } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4 }) {
  const needleRef = j.useRef(null);
  const dialMap = j.useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#ece9d9";
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = "#4b5a60";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "24px Arial";
    [["0°", 440, 256], ["90°", 256, 440], ["180°", 72, 256], ["270°", 256, 72]].forEach(([txt, x, y]) =>
      ctx.fillText(String(txt), x, y)
    );
    const tex = new es(c);
    tex.colorSpace = zt;
    return tex;
  }, []);
  j.useEffect(() => () => dialMap.dispose(), [dialMap]);
  oe((_, dt) => {
    if (needleRef.current) {
      const diff = Math.atan2(Math.sin(-angle - needleRef.current.rotation.y), Math.cos(-angle - needleRef.current.rotation.y));
      needleRef.current.rotation.y += diff * (1 - Math.exp(-dt * 8));
    }
  });
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("mesh", { position: [0, 0.07, 0], castShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.32, 0.35, 0.14, 48] }), t.jsx("meshStandardMaterial", { color: "#303b40", roughness: 0.8 })] }),
      t.jsxs("mesh", { position: [0, 0.2, 0], castShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.4, 0.4, 0.13, 48] }), t.jsx("meshStandardMaterial", { color: "#c9af74", metalness: 0.8, roughness: 0.25 })] }),
      t.jsxs("mesh", { position: [0, 0.276, 0], rotation: [-Math.PI / 2, 0, 0], children: [t.jsx("circleGeometry", { args: [0.35, 64] }), t.jsx("meshBasicMaterial", { map: dialMap, toneMapped: false })] }),
      Array.from({ length: 36 }, (_, idx) =>
        t.jsx("group", {
          rotation: [0, (idx / 36) * Math.PI * 2, 0],
          children: t.jsx(k, { from: [0.29, 0.28, 0], to: [0.34, 0.28, 0], radius: idx % 9 ? 0.004 : 0.01, color: "#465960" }),
        }, idx)
      ),
      t.jsx("group", {
        ref: needleRef,
        position: [0, 0.3, 0],
        children: [-1, 1].map((dir) =>
          t.jsxs("mesh", {
            position: [dir * 0.13, 0, 0],
            rotation: [0, 0, (-dir * Math.PI) / 2],
            children: [t.jsx("coneGeometry", { args: [0.055, 0.32, 4] }), t.jsx("meshStandardMaterial", { color: dir > 0 ? "#c64d42" : "#567b9e", metalness: 0.3, roughness: 0.3 })],
          }, dir)
        ),
      }),
      t.jsxs("mesh", { position: [0, 0.33, 0], children: [t.jsx("sphereGeometry", { args: [0.035, 16, 12] }), t.jsx("meshStandardMaterial", { color: "#b2a37b" })] }),
      t.jsxs("mesh", { position: [0, 0.38, 0], children: [t.jsx("cylinderGeometry", { args: [0.36, 0.36, 0.012, 64] }), t.jsx("meshPhysicalMaterial", { color: "#d4e6e8", transmission: 0.65, transparent: true, opacity: 0.18, roughness: 0.05, depthWrite: false })] }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "copper-wire",
    exportName: "CopperWire",
    zhName: "3D 裸铜连接导线",
    category: "electricity",
    discipline: "physics",
    internal: "or",
    defaults: { points: [[-0.9, 0.15, 0.2], [-0.3, 0.35, -0.1], [0.4, 0.28, 0.25], [0.95, 0.15, 0]], color: "#b34837", radius: 0.025 },
    propsSchema: [
      { key: "points", type: "vec3[]", default: [[-0.9, 0.15, 0.2], [0.95, 0.15, 0]], desc: "三维控制点序列" },
      { key: "color", type: "string", default: "#b34837", desc: "铜线颜色" },
      { key: "radius", type: "number", default: 0.025, desc: "导线半径" },
    ],
    description: "沿空间样条控制点平滑弯折的三维铜质电路导线",
    camera: [2.0, 2.1, 3.8],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "or", mapPropsExpr: `{ ...rest, points, color, radius }` }),
  },
  {
    id: "insulated-wire",
    exportName: "InsulatedWire",
    zhName: "3D 绝缘外皮导线",
    category: "electricity",
    discipline: "physics",
    internal: "qt",
    defaults: { points: [[-0.9, 0.12, 0.2], [-0.2, 0.32, -0.2], [0.4, 0.22, 0.25], [0.95, 0.12, 0]], color: "#263642", radius: 0.027 },
    propsSchema: [
      { key: "points", type: "vec3[]", default: [[-0.9, 0.12, 0.2], [0.95, 0.12, 0]], desc: "三维控制点序列" },
      { key: "color", type: "string", default: "#263642", desc: "绝缘皮颜色" },
      { key: "radius", type: "number", default: 0.027, desc: "线径" },
    ],
    description: "带哑光绝缘外皮的平滑弯折样条电路导线",
    camera: [2.0, 2.1, 3.8],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "qt", mapPropsExpr: `{ ...rest, points, color, radius }` }),
  },
  {
    id: "circuit-terminal",
    exportName: "CircuitTerminal",
    zhName: "可点击正负接线柱",
    category: "electricity",
    discipline: "physics",
    internal: "an",
    defaults: { positive: true, selected: false },
    interactiveToggle: "selected",
    propsSchema: [
      { key: "positive", type: "boolean", default: true, desc: "true 为红色正极，false 为黑色负极" },
      { key: "selected", type: "boolean", default: false, desc: "是否处于连线选中高亮状态" },
    ],
    description: "支持点击选中高亮光环的交互式正/负极端子柱",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "an", mapPropsExpr: `{ ...rest, at: [0, 0.15, 0], positive, selected }` }),
  },
  {
    id: "binding-post",
    exportName: "BindingPost",
    zhName: "面板红黑接线柱",
    category: "electricity",
    discipline: "physics",
    internal: "wo",
    defaults: { positive: true, front: false },
    propsSchema: [
      { key: "positive", type: "boolean", default: true, desc: "true 红正 / false 黑负" },
      { key: "front", type: "boolean", default: false, desc: "是否朝前水平安装" },
    ],
    description: "紧凑金属红/黑面板接线柱",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "wo", mapPropsExpr: `{ ...rest, at: [0, 0.15, 0], positive, front }` }),
  },
  {
    id: "terminal-block",
    exportName: "TerminalBlock",
    zhName: "元器件绝缘接线座",
    category: "electricity",
    discipline: "physics",
    internal: "Sa",
    defaults: { width: 0.45, depth: 0.55 },
    propsSchema: [
      { key: "width", type: "number", default: 0.45, desc: "宽度" },
      { key: "depth", type: "number", default: 0.55, desc: "深度" },
    ],
    description: "深灰圆角绝缘电学器件安装底座",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Sa", mapPropsExpr: `{ ...rest, at: [0, 0.05, 0], width, depth }` }),
  },

  // =========================================================================
  // 二、力学与测量 (mechanics)
  // =========================================================================
  {
    id: "spring-dynamometer",
    exportName: "SpringDynamometer",
    zhName: "弹簧测力计",
    category: "mechanics",
    discipline: "physics",
    internal: "Bs",
    defaults: { value: 4.5, max: 10 },
    propsSchema: [
      { key: "value", type: "number", default: 4.5, desc: "受力示数 (N)" },
      { key: "max", type: "number", default: 10, desc: "最大量程 (N)" },
    ],
    description: "带牛顿刻度面板、动态拉伸螺旋弹簧、红色指示游标、吊环与下挂钩的 3D 弹簧测力计",
    camera: [2.2, 2.6, 4.4],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "Bs", mapPropsExpr: `{ ...rest, at: [0, 1.3, 0], value, max }` }),
  },
  {
    id: "dynamometer-hook",
    exportName: "DynamometerHook",
    zhName: "水平拉力测力计挂钩头",
    category: "mechanics",
    discipline: "physics",
    internal: "Cn",
    defaults: { value: 4.2, max: 10, direction: 1 },
    propsSchema: [
      { key: "value", type: "number", default: 4.2, desc: "拉力示数 (N)" },
      { key: "max", type: "number", default: 10, desc: "最大量程 (N)" },
      { key: "direction", type: "number", default: 1, desc: "水平拉伸方向（1 或 -1）" },
    ],
    description: "用于水平木块/滑轮匀速拉动实验的卧式弹簧测力计组件",
    camera: [2.4, 2.2, 4.0],
    target: [0.5, 1.0, 0],
    customCode: simpleWrap({ internal: "Cn", mapPropsExpr: `{ ...rest, hook: [0, 0.25, 0], value, max, direction }` }),
  },
  {
    id: "scale-ruler",
    exportName: "ScaleRuler",
    zhName: "毫米/厘米刻度直尺",
    category: "mechanics",
    discipline: "physics",
    internal: "Le",
    defaults: { length: 3.4, max: 50, unit: "cm", vertical: false, reverse: false },
    propsSchema: [
      { key: "length", type: "number", default: 3.4, desc: "几何长度" },
      { key: "max", type: "number", default: 50, desc: "最大刻度数值" },
      { key: "unit", type: "string", default: "cm", desc: "刻度单位" },
      { key: "vertical", type: "boolean", default: false, desc: "是否竖直放置" },
      { key: "reverse", type: "boolean", default: false, desc: "是否反向标注" },
    ],
    description: "CanvasTexture 高清毫米/厘米分度直尺",
    camera: [2.3, 2.4, 4.1],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Le", mapPropsExpr: `{ ...rest, at: [0, vertical ? length / 2 : 0.04, 0], length, max, unit, vertical, reverse }` }),
  },
  {
    id: "metric-rail-scale",
    exportName: "MetricRailScale",
    zhName: "导轨游标标尺",
    category: "mechanics",
    discipline: "physics",
    internal: "t1",
    defaults: { zero: -1.4, length: 2.8, max: 100, y: 0.04, z: 0, pointer: 0.2 },
    propsSchema: [
      { key: "zero", type: "number", default: -1.4, desc: "零刻度 X 坐标" },
      { key: "length", type: "number", default: 2.8, desc: "标尺长度" },
      { key: "max", type: "number", default: 100, desc: "满刻度值 (cm)" },
      { key: "pointer", type: "number", default: 0.2, desc: "当前红色指针位置" },
    ],
    description: "带红色位置指示针的水平导轨标尺组件",
    camera: [2.2, 2.2, 4.0],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "t1", mapPropsExpr: `{ ...rest, zero, length, max, y, z, pointer }` }),
  },
  {
    id: "pan-balance",
    exportName: "PanBalance",
    zhName: "托盘天平",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["balance"],
    internal: "$f",
    defaults: { mass: 120, weights: 120, rider: 0 },
    propsSchema: [
      { key: "mass", type: "number", default: 120, desc: "左盘被测物质量 (g)" },
      { key: "weights", type: "number", default: 120, desc: "右盘砝码总质量 (g)" },
      { key: "rider", type: "number", default: 0, desc: "游码示数 0~5 (g)" },
    ],
    description: "完整独立托盘天平：底座、立柱、分度盘指针、横梁平衡螺母、游码标尺与左右金属托盘砝码",
    camera: [2.8, 3.0, 5.2],
    target: [0, 1.55, 0],
    customCode: ({ exportName }) => `import { $f, R, Ve, k, t, ws } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, mass = 120, weights = 120, rider = 0 }) {
  const diff = (weights + rider - mass) / 25;
  const tilt = Math.max(-0.14, Math.min(0.14, diff * 0.08));
  const arm = 1.4;
  const pivotY = 1.5;
  const lowerPivotY = 0.94;
  const riderX = -1.2 + (rider / 5) * 2.4;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.16, 0], size: [1.5, 0.3, 0.92], color: "#214e4a" }),
      [-0.55, 0.55].map((x) =>
        t.jsxs("mesh", { position: [x, 0.035, 0.26], children: [t.jsx("cylinderGeometry", { args: [0.095, 0.105, 0.08, 24] }), t.jsx("meshStandardMaterial", { color: "#151c1c", roughness: 0.8 })] }, x)
      ),
      t.jsx(R, { at: [0, 0.86, -0.13], size: [0.28, 1.2, 0.26], color: "#33645b" }),
      [pivotY, lowerPivotY].map((yPos) =>
        t.jsxs("mesh", { position: [0, yPos, 0.13], rotation: [Math.PI / 2, 0, 0], children: [t.jsx("cylinderGeometry", { args: [0.1, 0.1, 0.28, 40] }), t.jsx("meshStandardMaterial", { color: "#c3a572", metalness: 0.82, roughness: 0.24 })] }, yPos)
      ),
      t.jsx("group", {
        position: [0, lowerPivotY, 0],
        rotation: [0, 0, -tilt],
        children: t.jsx(R, { size: [2 * arm, 0.06, 0.1], color: "#78948b" }),
      }),
      t.jsxs("group", {
        position: [0, pivotY, 0],
        rotation: [0, 0, -tilt],
        children: [
          t.jsx(R, { size: [2 * arm + 0.1, 0.12, 0.17], color: "#bcc5c4" }),
          t.jsx(R, { at: [0, -0.22, 0.22], size: [2.48, 0.3, 0.075], color: "#b6b9ac" }),
          t.jsx("group", { position: [0, -0.22, 0.261], children: t.jsx($f, {}) }),
          t.jsx(k, { from: [-1.2, -0.03, 0.2], to: [1.2, -0.03, 0.2], radius: 0.022, color: "#bdc6c4" }),
          t.jsxs("group", {
            position: [riderX, -0.025, 0.31],
            children: [
              t.jsx(R, { size: [0.09, 0.2, 0.13], color: "#c5a264" }),
              t.jsx(Ve, { position: [0, -0.13, 0.085], size: [0.012, 0.16, 0.012], color: "#982f22" }),
            ],
          }),
          t.jsx(k, { from: [0, 0.035, 0.34], to: [0, 0.84, 0.34], radius: 0.012, color: "#a62f2b" }),
        ],
      }),
      [-1, 1].map((side) =>
        t.jsxs("group", {
          position: [side * arm * Math.cos(tilt), pivotY - side * arm * Math.sin(tilt), 0],
          children: [
            t.jsx(k, { from: [0, lowerPivotY - pivotY, 0], to: [0, 0.25, 0], radius: 0.034, color: "#abb8b5" }),
            t.jsxs("mesh", { position: [0, 0.27, 0], castShadow: true, receiveShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.63, 0.54, 0.075, 64] }), t.jsx("meshStandardMaterial", { color: "#b8c3bf", metalness: 0.86, roughness: 0.29 })] }),
            side < 0
              ? t.jsx(R, { at: [0, 0.54, 0], size: [0.48, 0.44, 0.48], color: "#607c86" })
              : Array.from({ length: Math.max(0, Math.ceil(weights / 50)) }, (_, idx) =>
                  t.jsx(ws, { at: [(idx % 3 - 1) * 0.32, 0.31, Math.floor(idx / 3) * 0.33 - 0.15], grams: Math.min(50, weights - idx * 50), scale: 0.68 }, idx)
                ),
          ],
        }, side)
      ),
      t.jsx(k, { from: [0, 1.45, -0.16], to: [0, 2.3, -0.16], radius: 0.025 }),
      t.jsx(R, { at: [0, 2.29, 0.14], size: [0.68, 0.32, 0.045], color: "#597066" }),
      t.jsx("group", { position: [0, 2.29, 0.166], children: t.jsx($f, { dial: true }) }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "balance-dial-scale",
    exportName: "BalanceDialScale",
    zhName: "天平分度盘/游码标尺板",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["balance"],
    internal: "$f",
    defaults: { dial: false },
    propsSchema: [
      { key: "dial", type: "boolean", default: false, desc: "true 为指针分度盘，false 为 0~5g 游码标尺" },
    ],
    description: "天平横梁上的高精度标尺刻度牌",
    camera: [2.0, 2.1, 3.8],
    target: [0, 1.2, 0],
    customCode: ({ exportName }) => `import { $f, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, dial = false, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, 0.45, 0] }, j.createElement($f, { ...rest, dial }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "brass-weight",
    exportName: "BrassWeight",
    zhName: "金属砝码",
    category: "mechanics",
    discipline: "physics",
    internal: "ws",
    defaults: { grams: 100, scale: 1.5 },
    propsSchema: [
      { key: "grams", type: "number", default: 100, desc: "砝码质量标注 (g)" },
      { key: "scale", type: "number", default: 1.5, desc: "模型比例缩放" },
    ],
    description: "带顶盖提钮与克数激光雕刻标签的黄铜实验砝码",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "ws", mapPropsExpr: `{ ...rest, at: [0, 0, 0], grams, scale }` }),
  },
  {
    id: "hooked-weights",
    exportName: "HookedWeights",
    zhName: "金属钩码串",
    category: "mechanics",
    discipline: "physics",
    internal: "fm",
    defaults: { count: 3 },
    propsSchema: [
      { key: "count", type: "number", default: 3, desc: "串联钩码个数" },
    ],
    description: "可串联悬挂多个 50g 钩码的竖直挂钩组合件",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.2, 0],
    customCode: simpleWrap({ internal: "fm", mapPropsExpr: `{ ...rest, at: [0, 1.35, 0], count }` }),
  },
  {
    id: "stacked-weight",
    exportName: "StackedWeight",
    zhName: "方形/叠放配重砝码块",
    category: "mechanics",
    discipline: "physics",
    internal: "wi",
    defaults: { top: 0.0, grams: 200 },
    propsSchema: [
      { key: "top", type: "number", default: 0, desc: "叠加高度偏移" },
      { key: "grams", type: "number", default: 200, desc: "配重克数 (g)" },
    ],
    description: "用于力学小车或木块加压配重的金属砝码块",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "wi", mapPropsExpr: `{ ...rest, x: 0, z: 0, top, grams }` }),
  },
  {
    id: "pulley",
    exportName: "Pulley",
    zhName: "滑轮组件（定/动滑轮）",
    category: "mechanics",
    discipline: "physics",
    internal: "gu",
    defaults: { angle: 0.4, horizontal: false, moving: false },
    propsSchema: [
      { key: "angle", type: "number", default: 0.4, desc: "轮盘转动角" },
      { key: "horizontal", type: "boolean", default: false, desc: "是否水平放置" },
      { key: "moving", type: "boolean", default: false, desc: "动滑轮双挂钩模式" },
    ],
    description: "带金属轮槽与框架轴孔的 3D 滑轮组件",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "gu", mapPropsExpr: `{ ...rest, at: [0, 0.55, 0], angle, horizontal, moving }` }),
  },
  {
    id: "pendulum-bob-assembly",
    exportName: "PendulumBobAssembly",
    zhName: "单摆摆球与摆线组件",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["pendulum"],
    internal: "q4",
    defaults: { length: 1, angle: 0.25, guide: true, showBob: true },
    propsSchema: [
      { key: "length", type: "number", default: 1, desc: "等效摆长比例" },
      { key: "angle", type: "number", default: 0.25, desc: "摆角（弧度）" },
      { key: "guide", type: "boolean", default: true, desc: "显示摆动轨迹弧线" },
      { key: "showBob", type: "boolean", default: true, desc: "显示金属摆球" },
    ],
    description: "包含悬点、摆线、金属摆球与摆弧参考线的单摆摆锤组件",
    camera: [2.5, 2.6, 4.5],
    target: [0, 1.4, 0],
    customCode: simpleWrap({ internal: "q4", mapPropsExpr: `{ ...rest, length, angle, guide, showBob }` }),
  },
  {
    id: "lever-beam",
    exportName: "LeverBeam",
    zhName: "带刻度杠杆横梁",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["lever"],
    internal: "J4",
    defaults: { leftMass: 2, rightMass: 2, leftArm: 0.6, rightArm: 0.6, tilt: 0 },
    propsSchema: [
      { key: "leftMass", type: "number", default: 2, desc: "左侧钩码数" },
      { key: "rightMass", type: "number", default: 2, desc: "右侧钩码数" },
      { key: "leftArm", type: "number", default: 0.6, desc: "左侧力臂" },
      { key: "rightArm", type: "number", default: 0.6, desc: "右侧力臂" },
      { key: "tilt", type: "number", default: 0, desc: "横梁倾角（弧度）" },
    ],
    description: "含等分刻线、左右平衡螺母与挂载挂钩的杠杆横梁组件",
    camera: [2.5, 2.8, 4.8],
    target: [0, 1.7, 0],
    customCode: simpleWrap({ internal: "J4", mapPropsExpr: `{ ...rest, leftMass, rightMass, leftArm, rightArm, tilt }` }),
  },
  {
    id: "dynamics-cart",
    exportName: "DynamicsCart",
    zhName: "力学滑轨小车",
    category: "mechanics",
    discipline: "physics",
    internal: "hc",
    defaults: { fan: false, angle: 0, weights: 2, flag: true, travel: 0 },
    propsSchema: [
      { key: "fan", type: "boolean", default: false, desc: "是否安装反冲风扇组件" },
      { key: "weights", type: "number", default: 2, desc: "车上配重块数量" },
      { key: "flag", type: "boolean", default: true, desc: "是否安装光电门挡光片" },
      { key: "travel", type: "number", default: 0, desc: "位移距离（控制车轮转动）" },
    ],
    description: "高精度金属导轨小车，可叠加配重、遮光片与风帆模块",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "hc", mapPropsExpr: `{ ...rest, x: 0, fan, angle, weights, flag, travel }` }),
  },
  {
    id: "wheeled-cart",
    exportName: "WheeledCart",
    zhName: "四轮摩擦实验小车",
    category: "mechanics",
    discipline: "physics",
    internal: "W5",
    defaults: { length: 0.45, width: 0.28, wheelRadius: 0.055, deck: 0.16 },
    propsSchema: [
      { key: "length", type: "number", default: 0.45, desc: "车身长度" },
      { key: "width", type: "number", default: 0.28, desc: "车身宽度" },
      { key: "wheelRadius", type: "number", default: 0.055, desc: "车轮半径" },
      { key: "deck", type: "number", default: 0.16, desc: "载物平台高度" },
    ],
    description: "可用于斜面滑动、牛顿第一定律惯性演示的四轮小车",
    camera: [1.9, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: ({ exportName }) => `import { W5, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, wheels, length = 0.45, width = 0.28, wheelRadius = 0.055, deck = 0.16, children, ...rest }) {
  const localRef = j.useRef([]);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(W5, { ...rest, wheels: wheels || localRef, length, width, wheelRadius, deck }, children)
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "tilted-ramp",
    exportName: "TiltedRamp",
    zhName: "可倾角斜面轨道",
    category: "mechanics",
    discipline: "physics",
    internal: "oh",
    defaults: { angle: 0.14 },
    propsSchema: [
      { key: "angle", type: "number", default: 0.14, desc: "斜面倾角（弧度）" },
    ],
    description: "力学铝合金导轨与卡槽滑道",
    camera: [2.8, 2.6, 5.2],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "oh", mapPropsExpr: `{ ...rest, at: [0, 0.45, 0], angle }` }),
  },
  {
    id: "ticker-timer",
    exportName: "TickerTimer",
    zhName: "电磁打点计时器与纸带",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-ticker"],
    internal: "mb",
    defaults: { points: [0.05, 0.12, 0.22, 0.35, 0.51, 0.7] },
    propsSchema: [
      { key: "points", type: "number[]", default: [0.05, 0.12, 0.22, 0.35, 0.51, 0.7], desc: "打点序列归一化位置" },
    ],
    description: "包含电磁打点计时器机身、限位框、铭牌及纸带点迹的完整计时组件（源自 high-phys-ticker）",
    camera: [2.6, 2.3, 4.4],
    target: [0, 0.95, 0],
    customCode: ({ exportName }) => `import { Gi, J, Ls, Ts, mb, t } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [0.05, 0.12, 0.22, 0.35, 0.51, 0.7] }) {
  const end = -2.7 + (points.length ? points[points.length - 1] : 0) * 4;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [1.4, -0.2, -0.48],
        children: [
          t.jsx(mb, { points, end }),
          t.jsx(J, { at: [-2.96, 0.326, 0.48], size: [0.3, 0.25, 0.38], color: "#314e59" }),
          t.jsx(J, { at: [-2.83, 0.253, 0.48], size: [0.15, 0.04, 0.25], color: "#a68352" }),
          t.jsx(Ls, { at: [-2.96, 0.462, 0.48] }),
        ],
      }),
      t.jsx(Ts, { at: [0, 0.02, 0.46], size: [1.8, 0.32], rotation: Gi, lines: ["TICKER TIMER  /  10 Hz", "Δt = 0.100 s"] }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "paper-tape",
    exportName: "PaperTape",
    zhName: "打点计时器纸带点迹",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-ticker"],
    internal: "mb",
    defaults: { points: [0.1, 0.22, 0.38, 0.58, 0.82], end: 0.58 },
    propsSchema: [
      { key: "points", type: "number[]", default: [0.1, 0.22, 0.38, 0.58, 0.82], desc: "各点位置比例" },
      { key: "end", type: "number", default: 0.58, desc: "纸带末端横坐标" },
    ],
    description: "带连续黑色点与红色最新计数点的测量纸带",
    camera: [2.4, 2.2, 4.2],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "mb", mapPropsExpr: `{ ...rest, points, end }` }),
  },
  {
    id: "barometer-tube",
    exportName: "BarometerTube",
    zhName: "托里拆利水银柱液柱管",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["atmosphere"],
    internal: "kw",
    defaults: { length: 1.8, angle: 0.0 },
    propsSchema: [
      { key: "length", type: "number", default: 1.8, desc: "液柱高度" },
      { key: "angle", type: "number", default: 0.0, desc: "玻璃管倾斜角（弧度）" },
    ],
    description: "支持倾斜变形贴合倾斜气压管斜面的液态金属水银柱模型",
    camera: [2.2, 2.6, 4.2],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "kw", mapPropsExpr: `{ ...rest, length, angle }` }),
  },
  {
    id: "retort-stand",
    exportName: "RetortStand",
    zhName: "物理通用铁架台",
    category: "mechanics",
    discipline: "physics",
    internal: "Mo",
    defaults: { height: 2.6, arm: 0.9 },
    propsSchema: [
      { key: "height", type: "number", default: 2.6, desc: "竖直立柱高度" },
      { key: "arm", type: "number", default: 0.9, desc: "横臂长度" },
    ],
    description: "物理机械与悬挂实验用铸铁底座+不锈钢立柱横臂铁架台",
    camera: [2.4, 2.8, 4.8],
    target: [0.3, 1.45, 0],
    customCode: simpleWrap({ internal: "Mo", mapPropsExpr: `{ ...rest, x: 0, z: 0, height, arm }` }),
  },
  {
    id: "support-base",
    exportName: "SupportBase",
    zhName: "器材防滑支座",
    category: "mechanics",
    discipline: "physics",
    internal: "yx",
    defaults: { width: 1.0 },
    propsSchema: [
      { key: "width", type: "number", default: 1.0, desc: "底座宽度" },
    ],
    description: "黑色垫脚绝缘防滑滑台支座",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "yx", mapPropsExpr: `{ ...rest, at: [0, 0, 0], width }` }),
  },
  {
    id: "support-bracket",
    exportName: "SupportBracket",
    zhName: "导轨立柱卡扣架",
    category: "mechanics",
    discipline: "physics",
    internal: "Ls",
    defaults: { front: false },
    propsSchema: [
      { key: "front", type: "boolean", default: false, desc: "卡槽朝向" },
    ],
    description: "金属小卡扣与微调固定支架",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Ls", mapPropsExpr: `{ ...rest, at: [0, 0.08, 0], front }` }),
  },
  {
    id: "knob-wheel",
    exportName: "KnobWheel",
    zhName: "滚花刻度旋钮",
    category: "mechanics",
    discipline: "physics",
    internal: "rh",
    defaults: { color: "#2b3a43", radius: 0.24, axis: "y", index: 0 },
    propsSchema: [
      { key: "color", type: "string", default: "#2b3a43", desc: "旋钮外观颜色" },
      { key: "radius", type: "number", default: 0.24, desc: "旋钮半径" },
      { key: "axis", type: "string", default: "y", desc: "轴向 'y' / 'z'" },
      { key: "index", type: "number", default: 0, desc: "刻线索引" },
    ],
    description: "带白色指针刻线的实验调节旋钮",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "rh", mapPropsExpr: `{ ...rest, at: [0, 0.14, 0], color, radius, axis, index }` }),
  },

  // =========================================================================
  // 三、光学仪器 (optics)
  // =========================================================================
  {
    id: "convex-lens",
    exportName: "ConvexLens",
    zhName: "双凸玻璃透镜与镜架",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["lens"],
    internal: "yu",
    defaults: {},
    propsSchema: [
      { key: "at", type: "vec3", default: [0, 0, 0], desc: "空间坐标位置" },
    ],
    description: "光学折射玻璃双凸透镜 + 黄铜双环形镜框 + 可升降滑块立柱支架（源自 lens 场景）",
    camera: [2.4, 2.7, 4.5],
    target: [0, 1.5, 0],
    customCode: ({ exportName }) => `import { Ca, q, t, yu } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const centerY = 1.6;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [0, -0.55, 0],
        children: [
          t.jsx(yu, { top: centerY - 0.85 }),
          t.jsx(Ca, { at: [0, centerY - 0.86, 0], radius: 0.095, height: 0.1 }),
          [-0.045, 0.045].map((dx) =>
            t.jsxs("mesh", {
              position: [dx, centerY, 0],
              rotation: [0, Math.PI / 2, 0],
              castShadow: true,
              children: [
                t.jsx("torusGeometry", { args: [0.83, 0.032, 24, 128] }),
                t.jsx("meshStandardMaterial", { color: "#e8bd6c", metalness: 0.92, roughness: 0.19 }),
              ],
            }, dx)
          ),
          t.jsxs("mesh", {
            position: [0, centerY, 0],
            scale: [0.145, 0.805, 0.805],
            children: [
              t.jsx("sphereGeometry", { args: [1, 80, 64] }),
              t.jsx("meshPhysicalMaterial", {
                color: "#b2e4ff",
                transmission: 0.85,
                thickness: 0.3,
                ior: 1.5,
                roughness: 0.045,
                metalness: 0,
                clearcoat: 1,
                attenuationColor: "#58b4e8",
                attenuationDistance: 4,
              }),
            ],
          }),
          t.jsx(q, {
            points: Array.from({ length: 30 }, (_, idx) => {
              const theta = -0.75 + (idx / 29) * 1.8;
              return [-0.11, centerY + Math.sin(theta) * 0.65, Math.cos(theta) * 0.65];
            }),
            color: "#d3f3ff",
            transparent: true,
            opacity: 0.65,
            lineWidth: 2,
          }),
        ],
      }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "optical-bench",
    exportName: "OpticalBench",
    zhName: "光学光具座导轨",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["lens"],
    internal: "Ww",
    defaults: {},
    showBench: false,
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置偏移" }],
    description: "含双平行金属导轨、120cm 高精度黄铜刻度尺与两端调平底座的光学实验光具座",
    camera: [0, 2.2, 7.6],
    target: [0, 0.35, 0],
    customCode: simpleWrap({ internal: "Ww", mapPropsExpr: `{ ...rest }` }),
  },
  {
    id: "optical-candle",
    exportName: "OpticalCandle",
    zhName: "光学实验烛台与蜡烛",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["lens"],
    internal: "Yw",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置偏移" }],
    description: "自带黄铜滑块立柱支架、融蜡泪滴蜡柱与摇曳烛焰光源的光学物像实验蜡烛",
    camera: [2.2, 2.6, 4.3],
    target: [0, 1.5, 0],
    customCode: ({ exportName }) => `import { Yw, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.55, 0] }, j.createElement(Yw, {}))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "optical-flame",
    exportName: "OpticalFlame",
    zhName: "光学动态烛焰与光晕",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["lens"],
    internal: "Vw",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置偏移" }],
    description: "带发光精灵、径向光晕与点光源的实时摇曳烛焰组件",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.35, 0],
    customCode: ({ exportName }) => `import { Vw, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -1.35, 0] }, j.createElement(Vw, {}))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "brass-optical-stand",
    exportName: "BrassOpticalStand",
    zhName: "黄铜光学立柱滑块支架",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["lens"],
    internal: "yu",
    defaults: { top: 1.4 },
    propsSchema: [{ key: "top", type: "number", default: 1.4, desc: "支杆顶部高度" }],
    description: "配滚花锁紧手轮与指示指针的光具座黄铜滑块底座",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: ({ exportName }) => `import { j, yu } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, top = 1.4 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.5, 0] }, j.createElement(yu, { top }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "point-light-candle",
    exportName: "PointLightCandle",
    zhName: "针孔/折射点光源蜡烛",
    category: "optics",
    discipline: "physics",
    internal: "mm",
    defaults: { height: 1.1 },
    propsSchema: [{ key: "height", type: "number", default: 1.1, desc: "光源中心高度" }],
    description: "紧凑桌面蜡烛光源体，含底座与点光源发光焰尖",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.25, 0],
    customCode: simpleWrap({ internal: "mm", mapPropsExpr: `{ ...rest, x: 0, height }` }),
  },
  {
    id: "plane-mirror",
    exportName: "PlaneMirror",
    zhName: "半透平面玻璃镜",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["mirror", "mirror-3d"],
    internal: "R",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置偏移" }],
    description: "光学成像实验专用半透明镀膜玻璃板与木质立柱固定架（源自 mirror 场景）",
    camera: [2.8, 2.9, 4.8],
    target: [0, 1.5, 0],
    customCode: ({ exportName }) => `import { R, ae, k, t, ui } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.12, 0], size: [0.45, 0.24, 2.2], color: "#a58b60" }),
      t.jsx(k, { from: [0, 0.2, -0.9], to: [0, 2.65, -0.9], radius: 0.03 }),
      t.jsx(k, { from: [0, 0.2, 0.9], to: [0, 2.65, 0.9], radius: 0.03 }),
      [0.45, 2.65].map((yPos) => t.jsx(k, { from: [0, yPos, -0.9], to: [0, yPos, 0.9], radius: 0.022, color: "#adbdc2" }, yPos)),
      [-0.9, 0.9].map((zPos) => t.jsx(R, { at: [0, 0.42, zPos], size: [0.11, 0.14, 0.14], color: "#adbdc2" }, zPos)),
      t.jsxs("mesh", {
        position: [0, 1.55, 0],
        rotation: [0, -Math.PI / 2, 0],
        children: [
          t.jsx("planeGeometry", { args: [1.8, 2.2] }),
          t.jsx("meshPhysicalMaterial", { color: "#afd8e1", transparent: true, opacity: 0.24, metalness: 0.5, roughness: 0.13, side: ae, depthWrite: false }),
          t.jsx(ui, { color: "#cbd5cf" }),
        ],
      }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "triangular-prism",
    exportName: "TriangularPrism",
    zhName: "光学等边三棱镜与载物台",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["prism"],
    internal: "R",
    defaults: { ior: 1.52 },
    propsSchema: [{ key: "ior", type: "number", default: 1.52, desc: "玻璃折射率（默认冕牌玻璃 1.52）" }],
    description: "色散折射透明等边三角形玻璃三棱镜与精密旋台底座（源自 prism 场景）",
    camera: [2.7, 2.8, 4.9],
    target: [0, 1.55, 0],
    customCode: ({ exportName }) => `import { Mr, R, j, k, t, ui } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ior = 1.52 }) {
  const shape = j.useMemo(() => {
    const s = new Mr();
    s.moveTo(0, 1.2);
    s.lineTo(-1.0392, -0.6);
    s.lineTo(1.0392, -0.6);
    s.closePath();
    return s;
  }, []);
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.12, 0], size: [2.3, 0.24, 1.3], color: "#263b4e" }),
      t.jsx(k, { from: [0, 0.24, 0], to: [0, 1.06, 0], radius: 0.055 }),
      t.jsx(R, { at: [0, 1.07, 0], size: [2.18, 0.06, 0.9], color: "#71828b" }),
      [-0.98, 0.98].map((x) => t.jsx(R, { at: [x, 1.11, 0], size: [0.07, 0.12, 0.94], color: "#b09b6e" }, x)),
      t.jsxs("mesh", {
        position: [0, 1.7, -0.4],
        castShadow: true,
        children: [
          t.jsx("extrudeGeometry", { args: [shape, { depth: 0.8, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, steps: 1 }] }),
          t.jsx("meshPhysicalMaterial", { color: "#b7e3ef", transmission: 0.8, thickness: 0.8, roughness: 0.07, ior, transparent: true, opacity: 0.65, depthWrite: false }),
          t.jsx(ui, { color: "#b0d5dd" }),
        ],
      }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },

  // =========================================================================
  // 四、化学器皿、加热与测量 (chemistry)
  // =========================================================================
  {
    id: "alcohol-lamp",
    exportName: "AlcoholLamp",
    zhName: "酒精灯",
    category: "chemistry",
    discipline: "chemistry",
    internal: "f0",
    defaults: { on: true },
    needsTime: true,
    interactiveToggle: "on",
    propsSchema: [
      { key: "on", type: "boolean", default: true, desc: "是否点燃（false 显示玻璃灯帽）" },
      { key: "time", type: "object|number", default: null, desc: "用于驱使火焰摇曳的时钟引用" },
    ],
    description: "含灯体玻璃、酒精液面、灯芯、玻璃灯帽及三层实时摇曳火焰的酒精灯（点击可开关点燃）",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: ({ exportName }) => `import { f0, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, on = true, onClick, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(f0, { ...rest, at: [0, 0, 0], time: time ?? localTime, on, onClick })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "flame",
    exportName: "Flame",
    zhName: "三层发光动态火焰",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Ar",
    defaults: { on: true, size: 1.5 },
    needsTime: true,
    propsSchema: [
      { key: "on", type: "boolean", default: true, desc: "是否点亮" },
      { key: "size", type: "number", default: 1.5, desc: "火焰尺寸缩放" },
    ],
    description: "实时呼吸闪烁的焰心、内焰、外焰与橙黄色点光源照明组件",
    camera: [1.6, 2.0, 3.6],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { Ar, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, on = true, size = 1.5, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ar, { ...rest, at: [0, 0.25, 0], time: time ?? localTime, on, size })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "hot-plate-heater",
    exportName: "HotPlateHeater",
    zhName: "控温电热板加热台",
    category: "chemistry",
    discipline: "chemistry",
    internal: "x0",
    defaults: { on: true },
    interactiveToggle: "on",
    propsSchema: [{ key: "on", type: "boolean", default: true, desc: "是否通电红热加热" }],
    description: "实验室台式加热板，开启时加热盘面发红光热辐射效应（可点击切换）",
    camera: [2.0, 2.2, 3.8],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "x0", mapPropsExpr: `{ ...rest, at: [0, 0, 0], on }` }),
  },
  {
    id: "glass-vessel",
    exportName: "GlassVessel",
    zhName: "玻璃反应容器 / 烧杯",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Pe",
    defaults: { radius: 0.65, height: 1.7, closedTop: false },
    propsSchema: [
      { key: "radius", type: "number", default: 0.65, desc: "容器半径" },
      { key: "height", type: "number", default: 1.7, desc: "容器高度" },
      { key: "closedTop", type: "boolean", default: false, desc: "是否封闭顶面" },
    ],
    description: "高透物理材质玻璃圆筒/反应烧杯，支持嵌套液体、固体粒子与气泡效果",
    camera: [2.0, 2.3, 4.0],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "Pe", mapPropsExpr: `{ ...rest, at: [0, height / 2, 0], radius, height, closedTop }` }),
  },
  {
    id: "conical-flask",
    exportName: "ConicalFlask",
    zhName: "锥形瓶",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Xo",
    defaults: { fill: 0.55, color: "#9cc4d1" },
    propsSchema: [
      { key: "fill", type: "number", default: 0.55, desc: "溶液填充比例 0~1" },
      { key: "color", type: "string", default: "#9cc4d1", desc: "溶液颜色" },
    ],
    description: "标准埃伦迈耶锥形瓶，带窄瓶颈磨砂口与液面显示",
    camera: [2.0, 2.3, 4.0],
    target: [0, 1.3, 0],
    customCode: simpleWrap({ internal: "Xo", mapPropsExpr: `{ ...rest, at: [0, 0, 0], fill, color }` }),
  },
  {
    id: "distillation-flask",
    exportName: "DistillationFlask",
    zhName: "圆底蒸馏烧瓶",
    category: "chemistry",
    discipline: "chemistry",
    internal: "g5",
    defaults: { fill: 0.55 },
    propsSchema: [{ key: "fill", type: "number", default: 0.55, desc: "液体充盈度 0~1" }],
    description: "含沸石与溶液的球底长颈蒸馏烧瓶",
    camera: [2.1, 2.4, 4.2],
    target: [0, 1.4, 0],
    customCode: simpleWrap({ internal: "g5", mapPropsExpr: `{ ...rest, at: [0, 0.25, 0], fill }` }),
  },
  {
    id: "gas-jar",
    exportName: "GasJar",
    zhName: "集气瓶与毛玻璃片",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Nx",
    defaults: { radius: 0.75, fill: 0.5, color: "#9ebfca" },
    propsSchema: [
      { key: "radius", type: "number", default: 0.75, desc: "集气瓶半径" },
      { key: "fill", type: "number", default: 0.5, desc: "气体或水位填充比例" },
      { key: "color", type: "string", default: "#9ebfca", desc: "气体/液体染色" },
    ],
    description: "磨砂瓶口配玻璃盖片与液封效果的标准集气瓶",
    camera: [2.1, 2.4, 4.1],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "Nx", mapPropsExpr: `{ ...rest, at: [0, 0, 0], radius, fill, color }` }),
  },
  {
    id: "reaction-beaker",
    exportName: "ReactionBeaker",
    zhName: "敞口实验烧杯",
    category: "chemistry",
    discipline: "chemistry",
    internal: "bn",
    defaults: { fill: 0.55, color: "#9abec7" },
    propsSchema: [
      { key: "fill", type: "number", default: 0.55, desc: "盛液量" },
      { key: "color", type: "string", default: "#9abec7", desc: "溶液颜色" },
    ],
    description: "化学反应常用敞口定量烧杯，支持包嵌其它玻璃器皿",
    camera: [2.0, 2.3, 4.0],
    target: [0, 1.25, 0],
    customCode: simpleWrap({ internal: "bn", mapPropsExpr: `{ ...rest, x: 0, fill, color }` }),
  },
  {
    id: "glass-tank",
    exportName: "GlassTank",
    zhName: "透明玻璃水槽",
    category: "chemistry",
    discipline: "chemistry",
    internal: "jn",
    defaults: { width: 1.8, height: 1.6, depth: 1.3, level: 1.1 },
    propsSchema: [
      { key: "width", type: "number", default: 1.8, desc: "宽度" },
      { key: "height", type: "number", default: 1.6, desc: "槽体总高" },
      { key: "depth", type: "number", default: 1.3, desc: "前后深度" },
      { key: "level", type: "number", default: 1.1, desc: "内部液位高度" },
    ],
    description: "菲涅尔玻璃材质方形水槽，常用于浮力、排水集气与阿基米德实验",
    camera: [2.4, 2.4, 4.2],
    target: [0, 1.25, 0],
    customCode: simpleWrap({ internal: "jn", mapPropsExpr: `{ ...rest, at: [0, 0, 0], width, height, depth, level }` }),
  },
  {
    id: "graduated-cylinder",
    exportName: "GraduatedCylinder",
    zhName: "带刻度量筒 / 集气筒",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Oa",
    defaults: { radius: 0.55, height: 2.0, capacity: 200, inverted: false },
    propsSchema: [
      { key: "radius", type: "number", default: 0.55, desc: "圆柱筒半径" },
      { key: "height", type: "number", default: 2.0, desc: "总高" },
      { key: "capacity", type: "number", default: 200, desc: "满刻度 mL" },
      { key: "inverted", type: "boolean", default: false, desc: "是否倒置（排水集气刻度方向）" },
    ],
    description: "带高清 mL 刻度贴图量筒/集气定量玻璃筒",
    camera: [2.0, 2.5, 4.2],
    target: [0, 1.45, 0],
    customCode: simpleWrap({ internal: "Oa", mapPropsExpr: `{ ...rest, at: [0, height / 2, 0], radius, height, capacity, inverted }` }),
  },
  {
    id: "graduated-syringe",
    exportName: "GraduatedSyringe",
    zhName: "定量注射器（300 mL）",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Li",
    defaults: { volume: 120, capacity: 300 },
    propsSchema: [
      { key: "volume", type: "number", default: 120, desc: "活塞当前推拉刻度 (mL)" },
      { key: "capacity", type: "number", default: 300, desc: "最大容量 (mL)" },
    ],
    description: "含针筒刻度贴图、可变行程推杆与橡胶活塞的大容量测量注射器",
    camera: [2.4, 2.4, 4.3],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "Li", mapPropsExpr: `{ ...rest, at: [0, 0.7, 0], volume, capacity }` }),
  },
  {
    id: "liebig-condenser",
    exportName: "LiebigCondenser",
    zhName: "直形玻璃冷凝管",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-distillation-apparatus"],
    internal: "bM",
    defaults: { from: [-1.1, 1.25, 0], to: [1.1, 0.55, 0], cooling: true },
    propsSchema: [
      { key: "from", type: "vec3", default: [-1.1, 1.25, 0], desc: "蒸气入口坐标" },
      { key: "to", type: "vec3", default: [1.1, 0.55, 0], desc: "馏分出口坐标" },
      { key: "cooling", type: "boolean", default: true, desc: "是否通入冷凝循环水" },
    ],
    description: "双层夹套玻璃冷凝管，含进出水支管、磨口接头与内部冷凝液冷却水着色",
    camera: [2.4, 2.4, 4.3],
    target: [0, 1.3, 0],
    customCode: simpleWrap({ internal: "bM", mapPropsExpr: `{ ...rest, from, to, cooling }` }),
  },
  {
    id: "thermometer",
    exportName: "Thermometer",
    zhName: "玻璃水银温度计",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-distillation-apparatus"],
    internal: "vM",
    defaults: { sensor: 0.5, top: 2.6 },
    propsSchema: [
      { key: "sensor", type: "number", default: 0.5, desc: "感温水银球端底端高度" },
      { key: "top", type: "number", default: 2.6, desc: "温度计顶端总高" },
    ],
    description: "用于测定沸点或反应温度的实验室毛细管温度计",
    camera: [1.8, 2.6, 4.2],
    target: [0, 1.55, 0],
    customCode: simpleWrap({ internal: "vM", mapPropsExpr: `{ ...rest, x: 0, sensor, top }` }),
  },
  {
    id: "dropper-pipette",
    exportName: "DropperPipette",
    zhName: "胶头滴管",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Pn",
    defaults: {},
    propsSchema: [{ key: "onClick", type: "function", default: null, desc: "点击滴加回调" }],
    description: "硅胶吸囊配细长玻璃尖嘴的可交互滴定滴管",
    camera: [1.6, 2.2, 3.6],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "Pn", mapPropsExpr: `{ ...rest, at: [0, 0.55, 0] }` }),
  },
  {
    id: "glass-tube",
    exportName: "GlassTube",
    zhName: "弯曲玻璃导气管",
    category: "chemistry",
    discipline: "chemistry",
    internal: "ye",
    defaults: { points: [[-0.8, 0.9, 0], [-0.4, 1.4, 0], [0.4, 1.4, 0], [0.8, 0.4, 0]], radius: 0.045, color: "#afc9cd" },
    propsSchema: [
      { key: "points", type: "vec3[]", default: [[-0.8, 0.9, 0], [0.8, 0.4, 0]], desc: "样条弯曲路径点" },
      { key: "radius", type: "number", default: 0.045, desc: "导管管径" },
      { key: "color", type: "string", default: "#afc9cd", desc: "半透玻璃色" },
    ],
    description: "支持任意 CatmullRom 空间路径的化学弯折导气管",
    camera: [2.0, 2.3, 4.0],
    target: [0, 1.35, 0],
    customCode: simpleWrap({ internal: "ye", mapPropsExpr: `{ ...rest, points, radius, color }` }),
  },
  {
    id: "glass-siphon-tube",
    exportName: "GlassSiphonTube",
    zhName: "玻璃/注水虹吸弯管",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Ac",
    defaults: { points: [[-0.7, 0.5, 0], [-0.3, 1.3, 0], [0.3, 1.3, 0], [0.7, 0.2, 0]], radius: 0.045, glass: true, water: true },
    propsSchema: [
      { key: "glass", type: "boolean", default: true, desc: "半透玻璃外管质感" },
      { key: "water", type: "boolean", default: true, desc: "蓝色充水导通状态" },
    ],
    description: "支持流体压力演示与玻璃管导流双态切换的透明虹吸管",
    camera: [2.0, 2.2, 3.9],
    target: [0, 1.3, 0],
    customCode: simpleWrap({ internal: "Ac", mapPropsExpr: `{ ...rest, points, radius, glass, water }` }),
  },
  {
    id: "rubber-stopper",
    exportName: "RubberStopper",
    zhName: "梯形单/双孔橡胶塞",
    category: "chemistry",
    discipline: "chemistry",
    internal: "dt",
    defaults: { radius: 0.35, height: 0.2 },
    propsSchema: [
      { key: "radius", type: "number", default: 0.35, desc: "下底半径" },
      { key: "height", type: "number", default: 0.2, desc: "胶塞高度" },
    ],
    description: "可点击插拔的密封梯形黑灰橡胶塞",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "dt", mapPropsExpr: `{ ...rest, at: [0, 0.1, 0], radius, height }` }),
  },
  {
    id: "reagent-bottle",
    exportName: "ReagentBottle",
    zhName: "磨口试剂瓶",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Mt",
    defaults: { text: "HCl", color: "#715b39" },
    propsSchema: [
      { key: "text", type: "string", default: "HCl", desc: "试剂标签名称" },
      { key: "color", type: "string", default: "#715b39", desc: "试剂瓶身棕色/无色玻璃色" },
    ],
    description: "带磨口塞与贴纸标牌的化学标准玻璃试剂瓶",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "Mt", mapPropsExpr: `{ ...rest, at: [0, 0, 0], text, color }` }),
  },
  {
    id: "chem-stand",
    exportName: "ChemStand",
    zhName: "化学铁架台与铁夹",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Ge",
    defaults: { height: 3.2, clampAt: 1.8, arm: 0.8 },
    propsSchema: [
      { key: "height", type: "number", default: 3.2, desc: "立柱总高" },
      { key: "clampAt", type: "number", default: 1.8, desc: "铁夹夹持高度" },
      { key: "arm", type: "number", default: 0.8, desc: "悬臂延伸距离" },
    ],
    description: "带可上下定高十字铁夹与重型底座的化学铁架台",
    camera: [2.6, 3.0, 5.0],
    target: [0.3, 1.6, 0],
    customCode: simpleWrap({ internal: "Ge", mapPropsExpr: `{ ...rest, x: 0, z: 0, height, clampAt, arm }` }),
  },
  {
    id: "test-tube-clamp",
    exportName: "TestTubeClamp",
    zhName: "金属试管夹 / 十字夹",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Dj",
    defaults: { width: 0.8 },
    propsSchema: [{ key: "width", type: "number", default: 0.8, desc: "夹具延伸宽度" }],
    description: "金属实验架紧固夹",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.95, 0],
    customCode: simpleWrap({ internal: "Dj", mapPropsExpr: `{ ...rest, at: [0, 0.15, 0], width }` }),
  },
  {
    id: "wire-gauze-ring",
    exportName: "WireGauzeRing",
    zhName: "石棉网与加热金属垫圈",
    category: "chemistry",
    discipline: "chemistry",
    internal: "D5",
    defaults: { radius: 0.7 },
    propsSchema: [{ key: "radius", type: "number", default: 0.7, desc: "石棉网圆盘半径" }],
    description: "使烧瓶/烧杯底部受热均匀的耐热衬垫圈",
    camera: [1.8, 2.1, 3.8],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "D5", mapPropsExpr: `{ ...rest, at: [0, 0, 0], radius }` }),
  },
  {
    id: "sublimation-dish",
    exportName: "SublimationDish",
    zhName: "冰水冷凝皿（蒸发皿盖）",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-iodine-sublimation"],
    internal: "Uj",
    defaults: { ice: true },
    interactiveToggle: "ice",
    propsSchema: [{ key: "ice", type: "boolean", default: true, desc: "皿内是否放置冷敷冰块（点击切换）" }],
    description: "覆于烧杯上方冷却凝华的半球透明玻璃蒸发皿（支持冰块显隐开关）",
    camera: [1.9, 2.2, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Uj", mapPropsExpr: `{ ...rest, at: [0, 0.25, 0], ice }` }),
  },
  {
    id: "electronic-balance",
    exportName: "ElectronicBalance",
    zhName: "精密电子天平",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-copper-mass"],
    internal: "Gj",
    defaults: { grams: 108.5 },
    propsSchema: [
      { key: "grams", type: "number|string", default: 108.5, desc: "液晶读数克数（传字符串可直接显示自定义字符）" },
    ],
    description: "带金属秤盘与 LCD 绿屏数显窗的精密实验电子天平（源自 chem-copper-mass）",
    camera: [2.2, 2.3, 4.0],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { Gj, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grams = 108.5, text, onClick, ...rest }) {
  const displayText = text ?? (typeof grams === "number" ? grams.toFixed(3) + " g" : String(grams));
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Gj, { ...rest, at: [0, 0, 0], text: displayText, onClick })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "liquid-fill",
    exportName: "LiquidFill",
    zhName: "动态变化溶液柱",
    category: "chemistry",
    discipline: "chemistry",
    internal: "tt",
    defaults: { radius: 0.55, height: 1.4, fill: 0.7, color: "#78b5c5" },
    propsSchema: [
      { key: "radius", type: "number", default: 0.55, desc: "液柱半径" },
      { key: "height", type: "number", default: 1.4, desc: "最大高度" },
      { key: "fill", type: "number|function", default: 0.7, desc: "充盈比 0~1" },
      { key: "color", type: "string", default: "#78b5c5", desc: "液体主色" },
    ],
    description: "可在每帧动画平滑插值液位的容器内流体柱与表面高光膜",
    camera: [1.9, 2.2, 3.8],
    target: [0, 1.2, 0],
    customCode: simpleWrap({ internal: "tt", mapPropsExpr: `{ ...rest, radius, height, fill, color }` }),
  },
  {
    id: "solid-heap",
    exportName: "SolidHeap",
    zhName: "固体粉末 / 晶体颗粒堆",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Nt",
    defaults: { radius: 0.45, color: "#69324f", amount: 1 },
    propsSchema: [
      { key: "radius", type: "number", default: 0.45, desc: "铺展半径" },
      { key: "color", type: "string", default: "#69324f", desc: "粉末颜色" },
      { key: "amount", type: "number", default: 1, desc: "堆积余量 0~1" },
    ],
    description: "多面体聚簇形成的化学固体反应物粉末堆积模型",
    camera: [1.7, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Nt", mapPropsExpr: `{ ...rest, at: [0, 0.05, 0], radius, color, amount }` }),
  },
  {
    id: "solid-reagent-sample",
    exportName: "SolidReagentSample",
    zhName: "块状固体药品（锌粒/碳/硫）",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Qc",
    defaults: { kind: "zinc", visible: true, scale: 1.4 },
    propsSchema: [
      { key: "kind", type: "string", default: "zinc", desc: "'zinc' | 'carbon' | 'sulfur'" },
      { key: "visible", type: "boolean", default: true, desc: "显隐" },
    ],
    description: "金属锌粒、木炭块或黄色硫磺块的结晶多面体样品",
    camera: [1.6, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Qc", mapPropsExpr: `{ ...rest, at: [0, 0.18, 0], kind, visible, scale: 1.4 }` }),
  },
  {
    id: "particle-cloud",
    exportName: "ParticleCloud",
    zhName: "气泡 / 烟雾 / 火星动态粒子",
    category: "chemistry",
    discipline: "chemistry",
    internal: "wt",
    defaults: { count: 36, color: "#9ee5f5", height: 1.6, radius: 0.35, kind: "bubbles" },
    needsTime: true,
    propsSchema: [
      { key: "count", type: "number", default: 36, desc: "粒子数目" },
      { key: "color", type: "string", default: "#9ee5f5", desc: "粒子颜色" },
      { key: "kind", type: "string", default: "bubbles", desc: "'bubbles' | 'sparks' | 'dust' | 'crystals'" },
    ],
    description: "基于 InstancedMesh 的轻量高频化学反应粒子喷涌组件",
    camera: [2.0, 2.4, 4.0],
    target: [0, 1.35, 0],
    customCode: ({ exportName }) => `import { j, wt } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, count = 36, color = "#9ee5f5", height = 1.6, radius = 0.35, kind = "bubbles", active = true, density = 1, ...rest }) {
  const localTime = j.useRef(0);
  const tRef = time ?? localTime;
  const activeFn = typeof active === "function" ? active : () => Boolean(active);
  const densityFn = typeof density === "function" ? density : () => Number(density);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(wt, { ...rest, base: [0, 0.1, 0], time: tRef, count, color, height, radius, kind, active: activeFn, density: densityFn })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "gas-diffusion-cloud",
    exportName: "GasDiffusionCloud",
    zhName: "有色气体扩散粒子云",
    category: "chemistry",
    discipline: "chemistry",
    internal: "Jl",
    defaults: { amount: 1.5, color: "#a16fbe", height: 1.9, radius: 0.45 },
    needsTime: true,
    propsSchema: [
      { key: "amount", type: "number|function", default: 1.5, desc: "气体浓度与散射密度" },
      { key: "color", type: "string", default: "#a16fbe", desc: "气体特征色（如碘蒸气紫、NO₂棕红）" },
    ],
    description: "柔光广告牌粒子渲染的有色气溶胶 / 气体扩散云团",
    camera: [2.0, 2.4, 4.0],
    target: [0, 1.4, 0],
    customCode: ({ exportName }) => `import { Jl, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, amount = 1.5, color = "#a16fbe", height = 1.9, radius = 0.45, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Jl, { ...rest, at: [0, 0.2, 0], time: time ?? localTime, amount, color, height, radius })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "vapor-stream",
    exportName: "VaporStream",
    zhName: "蒸馏蒸气定向流动微粒",
    category: "chemistry",
    discipline: "chemistry",
    internal: "su",
    defaults: { from: [-1.0, 0.9, 0], to: [1.0, 0.9, 0], active: true, count: 10 },
    needsTime: true,
    propsSchema: [
      { key: "from", type: "vec3", default: [-1.0, 0.9, 0], desc: "起点" },
      { key: "to", type: "vec3", default: [1.0, 0.9, 0], desc: "终点" },
      { key: "active", type: "boolean", default: true, desc: "是否开启流动" },
    ],
    description: "表示蒸馏水蒸气或气体顺管路输送的白雾流场颗粒",
    camera: [2.1, 2.4, 4.1],
    target: [0, 1.35, 0],
    customCode: ({ exportName }) => `import { j, su } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, from = [-1.0, 0.9, 0], to = [1.0, 0.9, 0], active = true, count = 10, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(su, { ...rest, time: time ?? localTime, from, to, active, count })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },

  // =========================================================================
  // 五、实验台、标注、交互与通用原语 (common)
  // =========================================================================
  {
    id: "lab-bench",
    exportName: "LabBench",
    zhName: "标准实验台",
    category: "common",
    discipline: "common",
    internal: "Me",
    defaults: { width: 5.5, depth: 2.8 },
    showBench: false,
    propsSchema: [
      { key: "width", type: "number", default: 5.5, desc: "桌面宽度" },
      { key: "depth", type: "number", default: 2.8, desc: "桌面纵深" },
    ],
    description: "带包边防水台面与四支撑钢腿的标准科学实验桌",
    camera: [4.2, 3.2, 6.8],
    target: [0, 0.1, 0],
    customCode: simpleWrap({ internal: "Me", mapPropsExpr: `{ ...rest, width, depth }` }),
  },
  {
    id: "physics-lab-bench",
    exportName: "PhysicsLabBench",
    zhName: "物理实验台容器",
    category: "common",
    discipline: "common",
    internal: "Co",
    defaults: { width: 6.4, depth: 3.0 },
    showBench: false,
    propsSchema: [
      { key: "width", type: "number", default: 6.4, desc: "物理台宽度" },
      { key: "depth", type: "number", default: 3.0, desc: "物理台深度" },
    ],
    description: "自带桌面基准偏移坐标系的物理实验室工作台外壳",
    camera: [4.5, 3.4, 7.2],
    target: [0, 0.4, 0],
    customCode: simpleWrap({ internal: "Co", mapPropsExpr: `{ ...rest, width, depth }` }),
  },
  {
    id: "chem-lab-bench",
    exportName: "ChemLabBench",
    zhName: "化学长实验台",
    category: "common",
    discipline: "common",
    internal: "Dt",
    defaults: { width: 7.4, depth: 3.2 },
    showBench: false,
    propsSchema: [
      { key: "width", type: "number", default: 7.4, desc: "长实验台宽度" },
      { key: "depth", type: "number", default: 3.2, desc: "长实验台深度" },
    ],
    description: "宽敞的化学多机位玻璃仪器长实验桌",
    camera: [4.8, 3.5, 7.6],
    target: [0, 0.5, 0],
    customCode: simpleWrap({ internal: "Dt", mapPropsExpr: `{ ...rest, width, depth }` }),
  },
  {
    id: "bio-specimen-bench",
    exportName: "BioSpecimenBench",
    zhName: "生物解剖/标本台",
    category: "common",
    discipline: "common",
    internal: "Vu",
    defaults: { width: 5.8, depth: 3.0 },
    showBench: false,
    propsSchema: [
      { key: "width", type: "number", default: 5.8, desc: "标本台宽度" },
      { key: "depth", type: "number", default: 3.0, desc: "标本台深度" },
    ],
    description: "柔光浅色质感解剖与微观标本观察底台",
    camera: [4.2, 3.2, 6.8],
    target: [0, 0.2, 0],
    customCode: simpleWrap({ internal: "Vu", mapPropsExpr: `{ ...rest, at: [0, 0, 0], width, depth }` }),
  },
  {
    id: "bench-pad",
    exportName: "BenchPad",
    zhName: "实验防滑/绝缘衬垫",
    category: "common",
    discipline: "common",
    internal: "Vo",
    defaults: { size: [1.8, 1.0], dark: true },
    propsSchema: [
      { key: "size", type: "vec2", default: [1.8, 1.0], desc: "长宽尺寸" },
      { key: "dark", type: "boolean", default: true, desc: "深色橡胶纹理" },
    ],
    description: "铺于实验桌面放置木块或高压器件的防滑橡胶/木质垫板",
    camera: [2.0, 2.2, 3.8],
    target: [0, 0.85, 0],
    customCode: simpleWrap({ internal: "Vo", mapPropsExpr: `{ ...rest, at: [0, 0.02, 0], size, dark }` }),
  },
  {
    id: "porcelain-base",
    exportName: "PorcelainBase",
    zhName: "陶瓷槽座/耐高温底托",
    category: "common",
    discipline: "common",
    internal: "Nc",
    defaults: { size: [1.2, 0.22, 0.56], color: "#efede0" },
    propsSchema: [
      { key: "size", type: "vec3", default: [1.2, 0.22, 0.56], desc: "尺寸 [x,y,z]" },
      { key: "color", type: "string", default: "#efede0", desc: "陶瓷釉色" },
    ],
    description: "陶瓷蒸发槽与化学药品托盘",
    camera: [1.9, 2.1, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Nc", mapPropsExpr: `{ ...rest, at: [0, 0.11, 0], size, color }` }),
  },
  {
    id: "bottle-label",
    exportName: "BottleLabel",
    zhName: "试剂标签牌",
    category: "common",
    discipline: "common",
    internal: "zx",
    defaults: { text: "NaOH 溶液", width: 0.9 },
    propsSchema: [
      { key: "text", type: "string", default: "NaOH 溶液", desc: "显示文字" },
      { key: "width", type: "number", default: 0.9, desc: "标签宽度" },
    ],
    description: "基于 CanvasTexture 的高清晰度玻璃器材平面标签贴片",
    camera: [1.8, 2.0, 3.6],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "zx", mapPropsExpr: `{ ...rest, at: [0, 0.35, 0], text, width }` }),
  },
  {
    id: "circuit-label-plate",
    exportName: "CircuitLabelPlate",
    zhName: "电路器件铭牌标签",
    category: "common",
    discipline: "common",
    internal: "Cc",
    defaults: { text: "R = 10 Ω", width: 1.0, height: 0.24, color: "#dfdfce" },
    propsSchema: [
      { key: "text", type: "string", default: "R = 10 Ω", desc: "参数铭牌文字" },
      { key: "width", type: "number", default: 1.0, desc: "宽度" },
    ],
    description: "贴于电学仪器前壁或台面的规格参数标签牌",
    camera: [1.8, 2.0, 3.6],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Cc", mapPropsExpr: `{ ...rest, at: [0, 0.25, 0], text, width, height, color }` }),
  },
  {
    id: "instrument-sign-plate",
    exportName: "InstrumentSignPlate",
    zhName: "多行精密仪表铭牌",
    category: "common",
    discipline: "common",
    internal: "Ts",
    defaults: { size: [1.9, 0.42], lines: ["PRECISION INSTRUMENT", "CALIBRATED 1.0%"], rotation: [-Math.PI / 4, 0, 0] },
    propsSchema: [
      { key: "size", type: "vec2", default: [1.9, 0.42], desc: "牌面尺寸" },
      { key: "lines", type: "string[]", default: ["PRECISION INSTRUMENT", "CALIBRATED 1.0%"], desc: "多行说明内容" },
    ],
    description: "金属边框+等宽字体的多行高压/电磁仪表铭牌",
    camera: [2.2, 2.2, 4.0],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "Ts", mapPropsExpr: `{ ...rest, at: [0, 0.32, 0], size, lines, rotation: [-Math.PI / 4, 0, 0] }` }),
  },
  {
    id: "specimen-name-plate",
    exportName: "SpecimenNamePlate",
    zhName: "标本说明标牌",
    category: "common",
    discipline: "common",
    internal: "xn",
    defaults: { text: "生物显微切面", width: 1.5, height: 0.32, color: "#bfd8ce" },
    propsSchema: [
      { key: "text", type: "string", default: "生物显微切面", desc: "标本名" },
      { key: "width", type: "number", default: 1.5, desc: "牌面宽度" },
    ],
    description: "立于标本台前方用于命名实验对象的浅绿标牌",
    camera: [2.0, 2.1, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "xn", mapPropsExpr: `{ ...rest, at: [0, 0.25, 0], text, width, height, color }` }),
  },
  {
    id: "label-badge",
    exportName: "LabelBadge",
    zhName: "3D 空间浮动标注牌",
    category: "common",
    discipline: "common",
    internal: "y",
    defaults: { children: "3D 空间标注示例", tone: "neutral" },
    propsSchema: [
      { key: "children", type: "string", default: "3D 空间标注示例", desc: "标注文本内容" },
      { key: "tone", type: "string", default: "neutral", desc: "'neutral' | 'positive' | 'warn'" },
    ],
    description: "跟随三维锚点随场景投影移动的胶囊型半透明悬浮提示文字",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "y", mapPropsExpr: `{ ...rest, at: [0, 0.55, 0], children, tone }` }),
  },
  {
    id: "action-button",
    exportName: "ActionButton",
    zhName: "3D 场景内交互按钮",
    category: "common",
    discipline: "common",
    internal: "U",
    defaults: { label: "点击交互动作" },
    propsSchema: [
      { key: "label", type: "string", default: "点击交互动作", desc: "按钮文字" },
      { key: "onClick", type: "function", default: null, desc: "触发事件" },
    ],
    description: "直接锚定于 3D 仪器旁的可点击 DOM 叠加按钮",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "U", mapPropsExpr: `{ ...rest, at: [0, 0.4, 0], label, onClick: rest.onClick || (() => {}) }` }),
  },
  {
    id: "draggable-handle",
    exportName: "DraggableHandle",
    zhName: "3D 轴向可拖拽交互手柄",
    category: "common",
    discipline: "common",
    internal: "$r",
    defaults: { label: "左右拖动手柄", value: 0, min: -10, max: 10, step: 1, axis: "x" },
    propsSchema: [
      { key: "label", type: "string", default: "左右拖动手柄", desc: "悬浮提示" },
      { key: "value", type: "number", default: 0, desc: "当前受控值" },
      { key: "min", type: "number", default: -10, desc: "下限" },
      { key: "max", type: "number", default: 10, desc: "上限" },
    ],
    description: "支持按 X/Y 轴在三维视口内指针捕获拖动的绿色脉冲光环手柄",
    camera: [1.9, 2.2, 3.8],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "$r", mapPropsExpr: `{ ...rest, at: [0, 0.32, 0], label, value, min, max, step, axis, onChange: rest.onChange || (() => {}), drag: rest.drag || (() => {}) }` }),
  },
  {
    id: "overlay-plot",
    exportName: "OverlayPlot",
    zhName: "HUD 实时二维数据曲线窗",
    category: "common",
    discipline: "common",
    internal: "Po",
    defaults: {
      title: "U - I 伏安特性",
      axes: ["U / V", "I / A"],
      range: [0, 6, 0, 0.6],
      traces: [{ label: "实测曲线", color: "#7fd1ff", points: [[0, 0], [1.5, 0.15], [3, 0.3], [4.5, 0.45], [6, 0.6]] }],
    },
    propsSchema: [
      { key: "title", type: "string", default: "U - I 伏安特性", desc: "图表标题" },
      { key: "axes", type: "string[]", default: ["U / V", "I / A"], desc: "[横轴名称, 纵轴名称]" },
      { key: "range", type: "number[]", default: [0, 6, 0, 0.6], desc: "[xmin, xmax, ymin, ymax]" },
      { key: "traces", type: "object[]", default: [], desc: "SVG 曲线/散点序列" },
    ],
    description: "固定在 3D 视口右上角可折叠的 SVG 实时数据散点与折线面板",
    camera: [2.2, 2.4, 4.2],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Po", mapPropsExpr: `{ ...rest, title, axes, range, traces }` }),
  },
  {
    id: "arrow-vector",
    exportName: "ArrowVector",
    zhName: "3D 空间矢量箭头",
    category: "common",
    discipline: "common",
    internal: "vn",
    defaults: { from: [-0.7, 0.45, 0], to: [0.8, 0.45, 0], color: "#f4bf6e" },
    propsSchema: [
      { key: "from", type: "vec3", default: [-0.7, 0.45, 0], desc: "起点" },
      { key: "to", type: "vec3", default: [0.8, 0.45, 0], desc: "箭头指向终点" },
      { key: "color", type: "string", default: "#f4bf6e", desc: "颜色" },
    ],
    description: "由圆柱杆与圆锥箭镞组成的立体力学受力 / 气流 / 磁场矢量箭头",
    camera: [2.0, 2.2, 3.9],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "vn", mapPropsExpr: `{ ...rest, from, to, color }` }),
  },
  {
    id: "line-arrow-2d",
    exportName: "LineArrow2D",
    zhName: "细线几何/光线指示箭头",
    category: "common",
    discipline: "common",
    internal: "de",
    defaults: { from: [-0.8, 0.5, 0], to: [0.8, 0.5, 0], color: "#e6b965" },
    propsSchema: [
      { key: "from", type: "vec3", default: [-0.8, 0.5, 0], desc: "起点" },
      { key: "to", type: "vec3", default: [0.8, 0.5, 0], desc: "终点" },
      { key: "color", type: "string", default: "#e6b965", desc: "线条色" },
    ],
    description: "用于光学光线反射、折射路径标示的纤细箭头组件",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "de", mapPropsExpr: `{ ...rest, from, to, color }` }),
  },
  {
    id: "metal-block",
    exportName: "MetalBlock",
    zhName: "倒角金属块原语",
    category: "common",
    discipline: "common",
    internal: "R",
    defaults: { size: [0.9, 0.55, 0.65], color: "#65717c" },
    propsSchema: [
      { key: "size", type: "vec3", default: [0.9, 0.55, 0.65], desc: "长宽高" },
      { key: "color", type: "string", default: "#65717c", desc: "表面颜色" },
    ],
    description: "圆角 PBR 金属材质通用器材机壳/物块原语",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "R", mapPropsExpr: `{ ...rest, at: [0, (size?.[1] ?? 0.55) / 2, 0], size, color }` }),
  },
  {
    id: "box-block",
    exportName: "BoxBlock",
    zhName: "方柱 / 木块原语",
    category: "common",
    discipline: "common",
    internal: "Ve",
    defaults: { size: [0.8, 0.5, 0.6], color: "#9c7b56" },
    propsSchema: [
      { key: "size", type: "vec3", default: [0.8, 0.5, 0.6], desc: "长宽高" },
      { key: "color", type: "string", default: "#9c7b56", desc: "表面颜色" },
    ],
    description: "支持阴影投射与接收的直角标准立方体原语",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Ve", mapPropsExpr: `{ ...rest, position: [0, (size?.[1] ?? 0.5) / 2, 0], size, color }` }),
  },
  {
    id: "machined-block",
    exportName: "MachinedBlock",
    zhName: "精密机械加工金属块",
    category: "common",
    discipline: "common",
    internal: "J",
    defaults: { size: [0.95, 0.4, 0.7], color: "#6e7e86", metal: 0.72, rough: 0.29 },
    propsSchema: [
      { key: "size", type: "vec3", default: [0.95, 0.4, 0.7], desc: "尺寸" },
      { key: "color", type: "string", default: "#6e7e86", desc: "颜色" },
    ],
    description: "用于高中精密仪表外壳的带倒角微磨砂金属长方体",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "J", mapPropsExpr: `{ ...rest, at: [0, (size?.[1] ?? 0.4) / 2, 0], size, color, metal, rough }` }),
  },
  {
    id: "cylinder-rod",
    exportName: "CylinderRod",
    zhName: "两点间金属连接杆",
    category: "common",
    discipline: "common",
    internal: "k",
    defaults: { from: [-0.7, 0.25, 0], to: [0.7, 0.75, 0], radius: 0.04, color: "#b2b7c1" },
    propsSchema: [
      { key: "from", type: "vec3", default: [-0.7, 0.25, 0], desc: "起点" },
      { key: "to", type: "vec3", default: [0.7, 0.75, 0], desc: "终点" },
      { key: "radius", type: "number", default: 0.04, desc: "半径" },
    ],
    description: "自动求解两点间长度与空间四元数朝向的万能圆柱金属杆原语",
    camera: [2.0, 2.2, 3.9],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "k", mapPropsExpr: `{ ...rest, from, to, radius, color }` }),
  },
  {
    id: "metal-cylinder",
    exportName: "MetalCylinder",
    zhName: "精密金属圆柱轴",
    category: "common",
    discipline: "common",
    internal: "kt",
    defaults: { radius: 0.2, length: 0.9, color: "#909ea4" },
    propsSchema: [
      { key: "radius", type: "number", default: 0.2, desc: "半径" },
      { key: "length", type: "number", default: 0.9, desc: "轴长" },
    ],
    description: "高中设备用圆柱形金属机械构件",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.1, 0],
    customCode: simpleWrap({ internal: "kt", mapPropsExpr: `{ ...rest, at: [0, length / 2, 0], radius, length, color }` }),
  },
  {
    id: "metal-sphere",
    exportName: "MetalSphere",
    zhName: "实验金属小球",
    category: "common",
    discipline: "common",
    internal: "$d",
    defaults: { color: "#b7c4cc", r: 0.22, metalness: 0.87 },
    propsSchema: [
      { key: "r", type: "number", default: 0.22, desc: "球体半径" },
      { key: "color", type: "string", default: "#b7c4cc", desc: "金属颜色" },
      { key: "metalness", type: "number", default: 0.87, desc: "金属度" },
    ],
    description: "用于平抛、碰撞、自由落体或摆球测试的高反光钢球原语",
    camera: [1.6, 2.0, 3.6],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "$d", mapPropsExpr: `{ ...rest, at: [0, r, 0], color, r, metalness }` }),
  },
  {
    id: "polyline-3d",
    exportName: "Polyline3D",
    zhName: "3D 空间折线 / 悬绳",
    category: "common",
    discipline: "common",
    internal: "q",
    defaults: { points: [[-0.8, 0.2, 0.2], [-0.2, 0.65, -0.15], [0.4, 0.35, 0.15], [0.85, 0.75, 0]], color: "#ffcf65", lineWidth: 2.5 },
    propsSchema: [
      { key: "points", type: "vec3[]", default: [[-0.8, 0.2, 0], [0.85, 0.75, 0]], desc: "折线顶点序列" },
      { key: "color", type: "string", default: "#ffcf65", desc: "线条颜色" },
      { key: "lineWidth", type: "number", default: 2.5, desc: "线宽" },
    ],
    description: "用于光线路径、绳索、磁感线与参考虚线的三维折线组件",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.15, 0],
    customCode: simpleWrap({ internal: "q", mapPropsExpr: `{ ...rest, points, color, lineWidth }` }),
  },

  // =========================================================================
  // 六、家庭电路与扩展物理光学/力学/流体仪器（二期丰富扩展）
  // =========================================================================
  {
    id: "electric-heater",
    exportName: "ElectricHeater",
    zhName: "家庭大功率电热器",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["household-current"],
    internal: "V9",
    defaults: { powered: true },
    interactiveToggle: "powered",
    propsSchema: [{ key: "powered", type: "boolean", default: true, desc: "通电发红热状态" }],
    description: "带三根石英加热丝与保护网框的家庭大功率电暖器负载模型（源自 household-current）",
    camera: [2.1, 2.2, 3.9],
    target: [0, 0.95, 0],
    customCode: ({ exportName }) => `import { V9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, toggle, onClick }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.85, 0] }, j.createElement(V9, { kind: 0, x: 0, powered: Boolean(powered), toggle: toggle || onClick || (() => {}) }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "electric-kettle",
    exportName: "ElectricKettle",
    zhName: "家用不锈钢电水壶",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["household-current"],
    internal: "V9",
    defaults: { powered: true },
    interactiveToggle: "powered",
    propsSchema: [{ key: "powered", type: "boolean", default: true, desc: "通电烧水指示灯状态" }],
    description: "带底座、壶嘴、手柄与顶盖的家用电水壶电路负载模块（源自 household-current）",
    camera: [2.1, 2.2, 3.9],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { V9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, toggle, onClick }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.85, 0] }, j.createElement(V9, { kind: 1, x: 0, powered: Boolean(powered), toggle: toggle || onClick || (() => {}) }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "desk-lamp",
    exportName: "DeskLamp",
    zhName: "家用照明台灯",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["household-current"],
    internal: "V9",
    defaults: { powered: true },
    interactiveToggle: "powered",
    propsSchema: [{ key: "powered", type: "boolean", default: true, desc: "开灯发光状态" }],
    description: "含灯罩、球形泡壳与发光灯丝的家用台灯负载组件（源自 household-current）",
    camera: [2.0, 2.2, 3.8],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { V9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, toggle, onClick }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.85, 0] }, j.createElement(V9, { kind: 2, x: 0, powered: Boolean(powered), toggle: toggle || onClick || (() => {}) }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "electric-fan",
    exportName: "ElectricFan",
    zhName: "家用电风扇负载",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["household-current"],
    internal: "V9",
    defaults: { powered: true },
    interactiveToggle: "powered",
    propsSchema: [{ key: "powered", type: "boolean", default: true, desc: "运转供电状态" }],
    description: "带网罩支架与底座的家庭电路电动机风扇负载（源自 household-current）",
    camera: [2.1, 2.2, 3.9],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { V9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, toggle, onClick }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.85, 0] }, j.createElement(V9, { kind: 3, x: 0, powered: Boolean(powered), toggle: toggle || onClick || (() => {}) }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "wall-socket-unit",
    exportName: "WallSocketUnit",
    zhName: "墙面插座接线端子",
    category: "electricity",
    discipline: "physics",
    usedInAnchorScenes: ["household-current"],
    internal: "Tn",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置偏移" }],
    description: "带绝缘导线线槽与黄铜旋钮端子的家庭墙面插座节点",
    camera: [1.8, 2.0, 3.6],
    target: [0, 0.9, 0],
    customCode: simpleWrap({ internal: "Tn", mapPropsExpr: `{ ...rest, at: [0, 0.3, 0] }` }),
  },
  {
    id: "maxwell-flywheel",
    exportName: "MaxwellFlywheel",
    zhName: "滚摆金属飞轮转子",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["maxwell-wheel"],
    internal: "f9",
    defaults: { radius: 0.36, axle: 0.032 },
    propsSchema: [
      { key: "radius", type: "number", default: 0.36, desc: "铜轮半径" },
      { key: "axle", type: "number", default: 0.032, desc: "中心钢轴半径" },
    ],
    description: "含黄铜飞轮盘、轮缘金属圈、三根辐条与贯穿钢轴的滚摆旋转体组件",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.2, 0],
    customCode: ({ exportName }) => `import { f9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.36, axle = 0.032, rotor, ...rest }) {
  const localRotor = j.useRef(null);
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.45, at[2]], rotation, scale },
    j.createElement(f9, { ...rest, radius, axle, rotor: rotor || localRotor })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "projectile-launcher",
    exportName: "ProjectileLauncher",
    zhName: "平抛与自由落体电磁释放架",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-projectile"],
    internal: "vb",
    defaults: { height: 1.5, ready: true },
    propsSchema: [
      { key: "height", type: "number", default: 1.5, desc: "水平弹出管口离台面高度" },
      { key: "ready", type: "boolean", default: true, desc: "是否处于撞针待击发状态" },
    ],
    description: "带重型立柱、横梁及并排平抛枪管与自由落体电磁释放头的物理支架（已归心）",
    camera: [2.4, 2.7, 4.6],
    target: [0, 1.45, 0],
    customCode: ({ exportName }) => `import { j, vb } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 1.5, ready = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [2.85, 0, 0] }, j.createElement(vb, { ...rest, height, ready }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "galileo-ramp",
    exportName: "GalileoRamp",
    zhName: "伽利略光滑曲面斜面滑道",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["galileo-incline"],
    internal: "p9",
    defaults: { width: 0.3, thickness: 0.025 },
    propsSchema: [
      { key: "width", type: "number", default: 0.3, desc: "滑槽宽度" },
      { key: "thickness", type: "number", default: 0.025, desc: "轨壁厚度" },
    ],
    description: "V 形圆弧对接双斜面的金属曲面重力滚球轨道",
    camera: [2.4, 2.3, 4.2],
    target: [0, 1.1, 0],
    customCode: ({ exportName }) => `import { j, p9 } from "../../_shared/runtime.js";

const DEFAULT_RAMP_PTS = Array.from({ length: 37 }, (_, i) => {
  const t = -1.2 + (i / 36) * 2.4;
  const y = 0.1 + 0.32 * t * t;
  const angle = Math.atan(0.64 * t);
  return { surfaceX: t, surfaceY: y, angle };
});

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = DEFAULT_RAMP_PTS, width = 0.3, thickness = 0.025, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(p9, { ...rest, points, width, thickness })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "one-way-check-valve",
    exportName: "OneWayCheckValve",
    zhName: "抽水机铜制单向活门阀门",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["piston-pump"],
    internal: "Af",
    defaults: { radius: 0.55, flap: 0.35 },
    propsSchema: [
      { key: "radius", type: "number", default: 0.55, desc: "阀体套环半径" },
      { key: "flap", type: "number", default: 0.35, desc: "活门片向上冲开高度" },
    ],
    description: "由黄铜阀座圈与铰接开关阀瓣组成的往复抽水机单向阀芯",
    camera: [1.8, 2.1, 3.8],
    target: [0, 1.0, 0],
    customCode: ({ exportName }) => `import { Af, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.55, flap = 0.35, ...rest }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.15, at[2]], rotation, scale },
    j.createElement(Af, { ...rest, radius, flap })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "pulley-sheave-pair",
    exportName: "PulleySheavePair",
    zhName: "双框滚轮定/动滑轮",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["pulley-comparison"],
    internal: "jf",
    defaults: { angle: 0.4, moving: false },
    propsSchema: [
      { key: "angle", type: "number", default: 0.4, desc: "滑轮旋转角" },
      { key: "moving", type: "boolean", default: false, desc: "true 为下垂动滑轮 / false 为上挂定滑轮" },
    ],
    description: "带径向轮辐、保护框双吊杆与金属轴承轴的高细节定/动滑轮",
    camera: [1.8, 2.2, 3.8],
    target: [0, 1.25, 0],
    customCode: simpleWrap({ internal: "jf", mapPropsExpr: `{ ...rest, at: [0, 0.55, 0], angle, moving }` }),
  },
  {
    id: "pulley-yoke-frame",
    exportName: "PulleyYokeFrame",
    zhName: "滑轮组 U 形穿线挂架",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["pulley-block"],
    internal: "Mf",
    defaults: { up: true },
    propsSchema: [{ key: "up", type: "boolean", default: true, desc: "挂环朝上/朝下方向" }],
    description: "滑轮组上下连接双吊杆与挂轴的 U 形金属挂架",
    camera: [1.6, 2.0, 3.6],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Mf", mapPropsExpr: `{ ...rest, x: 0, y: 0.3, up }` }),
  },
  {
    id: "perforated-pressure-column",
    exportName: "PerforatedPressureColumn",
    zhName: "侧壁三孔液体压强实验圆筒",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["liquid-pressure-demo"],
    internal: "D9",
    defaults: { holes: [1.1, 2.4, 3.8] },
    propsSchema: [{ key: "holes", type: "number[]", default: [1.1, 2.4, 3.8], desc: "不同深度出水微孔高度配列" }],
    description: "在垂直透明壁板不同深度钻出微孔的帕斯卡液柱侧压射流圆筒挡板（已归心）",
    camera: [3.2, 3.2, 5.8],
    target: [0, 2.2, 0],
    customCode: ({ exportName }) => `import { D9, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.7, holes = [1.1, 2.4, 3.8], ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [1.75, -0.17, 0] }, j.createElement(D9, { ...rest, holes }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "deformable-pressure-sponge",
    exportName: "DeformablePressureSponge",
    zhName: "压强形变模拟海绵台",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["solid-pressure"],
    internal: "Jw",
    defaults: { depth: 0.25, footprint: [1.2, 0.8] },
    propsSchema: [
      { key: "depth", type: "number", default: 0.25, desc: "下陷深度" },
      { key: "footprint", type: "vec2", default: [1.2, 0.8], desc: "压块接触面积 [x,z]" },
    ],
    description: "随压块重量和受力面积实时生成真实网格凹陷坑的抗压海绵测试床",
    camera: [3.0, 2.9, 5.2],
    target: [0, 1.0, 0],
    customCode: simpleWrap({ internal: "Jw", mapPropsExpr: `{ ...rest, depth, footprint }` }),
  },
  {
    id: "u-tube-pressure-probe",
    exportName: "UTubePressureProbe",
    zhName: "液体压强金属膜盒探头",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["pressure"],
    internal: "Ac",
    defaults: { orientation: 0 },
    propsSchema: [
      { key: "orientation", type: "number", default: 0, desc: "橡皮膜探头朝向角（度）" },
    ],
    description: "含黄铜膜盒探头、密封橡皮膜与导压透明胶管的微小压强计探头组件（源自 pressure）",
    camera: [2.0, 2.2, 3.9],
    target: [0, 1.2, 0],
    customCode: ({ exportName }) => `import { Ac, k, t } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, orientation = 0 }) {
  const rad = (orientation * Math.PI) / 180;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [0, 0.45, 0],
        rotation: [0, rad, 0],
        children: [
          t.jsxs("mesh", {
            rotation: [Math.PI / 2, 0, 0],
            castShadow: true,
            children: [
              t.jsx("cylinderGeometry", { args: [0.26, 0.26, 0.1, 40] }),
              t.jsx("meshStandardMaterial", { color: "#9eafb3", metalness: 0.8, roughness: 0.25 }),
            ],
          }),
          t.jsxs("mesh", {
            position: [0, 0, 0.06],
            children: [
              t.jsx("circleGeometry", { args: [0.22, 40] }),
              t.jsx("meshStandardMaterial", { color: "#273f48" }),
            ],
          }),
          t.jsx(k, { from: [0, 0, -0.05], to: [0, 0, -0.15], radius: 0.04, color: "#ab9670" }),
        ],
      }),
      t.jsx(Ac, { points: [[-Math.sin(rad) * 0.15, 0.45, -Math.cos(rad) * 0.15], [0, 1.05, -0.25], [0.65, 1.25, -0.1], [1.0, 0.75, 0.1]], radius: 0.035, glass: true }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "overflow-cup",
    exportName: "OverflowCup",
    zhName: "阿基米德玻璃溢水杯",
    category: "mechanics",
    discipline: "physics",
    usedInAnchorScenes: ["buoyancy"],
    internal: "jn",
    defaults: { level: 1.4, width: 1.5, height: 1.9 },
    propsSchema: [
      { key: "level", type: "number", default: 1.4, desc: "溢流口水面高度" },
      { key: "width", type: "number", default: 1.5, desc: "方杯宽度" },
    ],
    description: "侧壁带金属出水套环与倾斜玻璃溢水导管的阿基米德浮力排水杯（源自 buoyancy）",
    camera: [2.6, 2.5, 4.6],
    target: [0.3, 1.3, 0],
    customCode: ({ exportName }) => `import { Ac, jn, t } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 1.4, width = 1.5, height = 1.9 }) {
  const half = width / 2;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(jn, { at: [0, 0, 0], width, height, depth: 1.3, level }),
      t.jsxs("mesh", {
        position: [half, level + 0.055, 0.1],
        rotation: [0, 0, Math.PI / 2],
        children: [
          t.jsx("cylinderGeometry", { args: [0.075, 0.075, 0.12, 24, 1, true] }),
          t.jsx("meshStandardMaterial", { color: "#9faeaa", metalness: 0.6, roughness: 0.25 }),
        ],
      }),
      t.jsx(Ac, { points: [[half, level + 0.055, 0.1], [half + 0.25, level + 0.055, 0.1], [half + 0.55, level - 0.12, 0.1], [half + 0.95, level - 0.35, 0.1]], radius: 0.055, glass: true }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },

  // Optics additions
  {
    id: "laser-source-box",
    exportName: "LaserSourceBox",
    zhName: "光学单色激光准直光源",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["prism"],
    internal: "R",
    defaults: { color: "#ff554b" },
    propsSchema: [{ key: "color", type: "string", default: "#ff554b", desc: "射出激光光束波长色" }],
    description: "金属底座立柱与带出光准直狭缝端口的可调色实验室光源盒（源自 prism）",
    camera: [1.9, 2.2, 3.8],
    target: [0, 1.25, 0],
    customCode: ({ exportName }) => `import { R, k, t } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#ff554b" }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.08, 0], size: [0.65, 0.16, 0.65], color: "#687c85" }),
      t.jsx(k, { from: [0, 0.16, 0], to: [0, 0.85, 0], radius: 0.035 }),
      t.jsxs("group", {
        position: [0, 0.85, 0],
        children: [
          t.jsx(R, { size: [0.48, 0.38, 0.48], color: "#a8b5ba" }),
          t.jsxs("mesh", {
            position: [0.26, 0, 0],
            rotation: [0, 0, Math.PI / 2],
            children: [
              t.jsx("cylinderGeometry", { args: [0.12, 0.12, 0.08, 24] }),
              t.jsx("meshStandardMaterial", { color: "#2f414c", metalness: 0.7, roughness: 0.25 }),
            ],
          }),
          t.jsxs("mesh", {
            position: [0.302, 0, 0],
            rotation: [0, Math.PI / 2, 0],
            children: [
              t.jsx("planeGeometry", { args: [0.025, 0.11] }),
              t.jsx("meshBasicMaterial", { color, toneMapped: false }),
            ],
          }),
        ],
      }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "optical-screen",
    exportName: "OpticalScreen",
    zhName: "光学白毛玻璃接收光屏",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["prism", "lens"],
    internal: "R",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置" }],
    description: "金属槽底座与白雾光屏面构成的成像与色散接收光屏组件",
    camera: [2.5, 2.7, 4.8],
    target: [0, 1.5, 0],
    customCode: ({ exportName }) => `import { R, ae, t, ui } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.1, 0], size: [0.55, 0.2, 1.6], color: "#b6bcb9" }),
      t.jsx(R, { at: [0.035, 1.5, 0], size: [0.06, 2.85, 1.35], color: "#9aa9ae" }),
      t.jsxs("mesh", {
        position: [0, 1.5, 0],
        rotation: [0, -Math.PI / 2, 0],
        children: [
          t.jsx("planeGeometry", { args: [1.3, 2.8] }),
          t.jsx("meshStandardMaterial", { color: "#e6e4d6", side: ae }),
          t.jsx(ui, { color: "#abb7bb" }),
        ],
      }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "double-slit-screen",
    exportName: "DoubleSlitScreen",
    zhName: "双缝干涉狭缝光阑",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-interference"],
    internal: "_b",
    defaults: { separation: 0.2 },
    propsSchema: [{ key: "separation", type: "number", default: 0.2, desc: "双缝间距 (mm)" }],
    description: "精密金属框架双狭缝光阑与参数铭牌（已归心）",
    camera: [2.2, 2.3, 4.0],
    target: [0, 1.25, 0],
    customCode: ({ exportName }) => `import { _b, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, separation = 0.2, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0.94, -0.35, 0], rotation: [0, Math.PI / 2, 0] }, j.createElement(_b, { ...rest, separation }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "interference-fringe-plate",
    exportName: "InterferenceFringePlate",
    zhName: "双缝干涉明暗条纹光屏",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-interference"],
    internal: "Ob",
    defaults: { spacing: 0.25, color: 1 },
    propsSchema: [
      { key: "spacing", type: "number", default: 0.25, desc: "明暗条纹间距密度" },
      { key: "color", type: "number", default: 1, desc: "颜色索引 0红 / 1绿 / 2紫蓝" },
    ],
    description: "基于双缝波动方程实算生成亮暗相间单色干涉图样的毛玻璃屏（含支架）",
    camera: [2.1, 2.2, 3.8],
    target: [0, 1.1, 0],
    customCode: ({ exportName }) => `import { J, Ob, t } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spacing = 0.25, color = 1, ...rest }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(J, { at: [0, 0.08, 0], size: [1.85, 0.16, 0.3], color: "#3d4c55" }),
      t.jsx(J, { at: [0, 0.56, -0.01], size: [1.82, 0.94, 0.11], color: "#2b3842" }),
      t.jsx("group", { position: [0, 0.56, 0], children: t.jsx(Ob, { ...rest, spacing, color }) }),
    ],
  });
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "optical-slide-holder",
    exportName: "OpticalSlideHolder",
    zhName: "光具座滚花滑块底座",
    category: "optics",
    discipline: "physics",
    usedInAnchorScenes: ["high-phys-interference"],
    internal: "k1",
    defaults: {},
    propsSchema: [{ key: "at", type: "vec3", default: [0, 0, 0], desc: "位置" }],
    description: "带滚花微调旋钮与双导轨卡扣的精密光学滑座立柱",
    camera: [1.9, 2.2, 3.8],
    target: [0, 1.1, 0],
    customCode: simpleWrap({ internal: "k1", mapPropsExpr: `{ ...rest, x: 0 }` }),
  },

  // Chemistry additions
  {
    id: "drainage-gas-collector",
    exportName: "DrainageGasCollector",
    zhName: "排水集气装置",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-hydrogen-water"],
    internal: "Wj",
    defaults: { volume: 90, active: true },
    needsTime: true,
    propsSchema: [
      { key: "volume", type: "number|function", default: 90, desc: "收集气体体积 (0~200 mL)" },
      { key: "active", type: "boolean|function", default: true, desc: "是否连续释放集气气泡" },
    ],
    description: "集成透明水槽、铁架台铁夹、倒置刻度集气量筒与连续逸出气泡的排水集气组合（源自 chem-hydrogen-water）",
    camera: [3.2, 3.4, 5.8],
    target: [0, 1.85, 0],
    customCode: ({ exportName }) => `import { Wj, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, volume = 90, active = true, ...rest }) {
  const localTime = j.useRef(0);
  const volFn = typeof volume === "function" ? volume : () => Number(volume);
  const actFn = typeof active === "function" ? active : () => Boolean(active);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Wj, { ...rest, x: 0, volume: volFn, time: time ?? localTime, active: actFn })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "soap-foam-column",
    exportName: "SoapFoamColumn",
    zhName: "软硬水鉴别皂液泡沫簇",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-water-hardness"],
    internal: "SM",
    defaults: { amount: 1.0 },
    propsSchema: [{ key: "amount", type: "number", default: 1.0, desc: "泡沫层厚比例 0~1" }],
    description: "60 颗半透乳白肥皂气泡叠加而成的试管泡沫柱（源自 chem-water-hardness）",
    camera: [1.6, 2.0, 3.6],
    target: [0, 1.05, 0],
    customCode: simpleWrap({ internal: "SM", mapPropsExpr: `{ ...rest, at: [0, 0.2, 0], amount }` }),
  },
  {
    id: "molecule-ball-cluster",
    exportName: "MoleculeBallCluster",
    zhName: "化学球棍分子原子簇",
    category: "chemistry",
    discipline: "chemistry",
    usedInAnchorScenes: ["chem-equation-balance"],
    internal: "$j",
    defaults: { atoms: { H: 2, O: 1 }, scale: 1.8 },
    propsSchema: [
      { key: "atoms", type: "object", default: { H: 2, O: 1 }, desc: "原子配比映射（支持 H/C/O/Fe/Na/Cl/Zn）" },
      { key: "scale", type: "number", default: 1.8, desc: "整体比例" },
    ],
    description: "按 CPK 色标编码自动排列成三维分子球簇的可配比分子模型",
    camera: [1.7, 2.1, 3.6],
    target: [0, 1.05, 0],
    customCode: ({ exportName }) => `import { $j, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], atoms = { H: 2, O: 1 }, scale = 1.8, ...rest }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.35, at[2]], rotation },
    j.createElement($j, { ...rest, atoms, at: [0, 0, 0], scale })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },

  // =========================================================================
  // 七、生物解剖与显微模型 (biology — 21 个)
  // =========================================================================
  {
    id: "plant-cell-model",
    exportName: "PlantCellModel",
    zhName: "植物细胞三维剖面模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-plant-cell"],
    internal: "_p",
    defaults: { spread: 45, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "spread", type: "number", default: 45, desc: "细胞器展开量 (0~100)" },
      { key: "part", type: "number", default: 0, desc: "观察结构高亮序号 0=全部" },
    ],
    description: "含细胞壁、细胞膜、中央大液泡、叶绿体与基粒、线粒体及细胞核的三维解剖模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: ({ exportName }) => `import { _p, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 45, part = 0, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(_p, { ...rest, plant: true, p: { spread, part }, guides, change: change || (() => {}) })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "animal-cell-model",
    exportName: "AnimalCellModel",
    zhName: "动物细胞三维剖面模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-animal-cell"],
    internal: "_p",
    defaults: { spread: 45, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "spread", type: "number", default: 45, desc: "细胞器展开量 (0~100)" },
      { key: "part", type: "number", default: 0, desc: "聚焦结构索引 0~5" },
    ],
    description: "含细胞膜、线粒体双膜嵴、细胞核核仁与内质网核糖体系统的高精动物细胞模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: ({ exportName }) => `import { _p, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 45, part = 0, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(_p, { ...rest, plant: false, p: { spread, part }, guides, change: change || (() => {}) })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "mitosis-chromosome-stage",
    exportName: "MitosisChromosomeStage",
    zhName: "有丝分裂染色体动态阶段模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-mitosis"],
    internal: "x5",
    defaults: { stage: 1 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "stage", type: "number", default: 1, desc: "分裂时期 0间期 1前期 2中期 3后末期" }],
    description: "包含中心体星射线、纺锤丝、赤道板排列及着丝粒分裂的有丝分裂立体染色体模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: ({ exportName }) => `import { j, x5 } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 1, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(x5, { ...rest, meiosis: false, p: { stage }, guides, change: change || (() => {}) })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "meiosis-chromosome-stage",
    exportName: "MeiosisChromosomeStage",
    zhName: "减数分裂四分体染色体模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-meiosis"],
    internal: "x5",
    defaults: { stage: 1 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "stage", type: "number", default: 1, desc: "减数分裂阶段 0~4（单细胞至四分体分离成四子细胞）" }],
    description: "展现同源染色体联会四分体与两次分裂细胞演化过程的立体显微模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: ({ exportName }) => `import { j, x5 } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stage = 1, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(x5, { ...rest, meiosis: true, p: { stage }, guides, change: change || (() => {}) })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "stained-leaf-specimen",
    exportName: "StainedLeafSpecimen",
    zhName: "光合作用淀粉碘染叶片样本",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-leaf-starch"],
    internal: "zc",
    defaults: { color: "#4c8b3d", covered: 0.45, stained: true, positive: true },
    environment: "biological",
    propsSchema: [
      { key: "color", type: "string", default: "#4c8b3d", desc: "叶绿素未脱色底色" },
      { key: "covered", type: "number", default: 0.45, desc: "铝箔遮光对照区域比例 0~1" },
      { key: "stained", type: "boolean", default: true, desc: "是否滴加碘液显色（见光部分变深蓝）" },
    ],
    description: "支持未遮光碘液变蓝 vs 遮光区黄褐色对照的三维立体叶片样本",
    camera: [2.0, 2.4, 4.5],
    target: [0, 1.35, 0],
    customCode: ({ exportName }) => `import { j, zc } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#4c8b3d", covered = 0.45, stained = true, positive = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, 1.4, 0] }, j.createElement(zc, { ...rest, color, covered, stained, positive }))
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "bio-vessel-mesh",
    exportName: "BioVesselMesh",
    zhName: "生物解剖组织着色单元",
    category: "biology",
    discipline: "biology",
    internal: "me",
    defaults: { kind: "vascular", transparent: false },
    environment: "biological",
    propsSchema: [{ key: "kind", type: "string", default: "vascular", desc: "材质分类 'vascular' | 'bone' | 'petal' | 'epidermis' | 'plastid'" }],
    description: "为自定义生物解剖 BufferGeometry 赋能次表面微光生物组织材质的通用容器",
    camera: [2.0, 2.2, 4.0],
    target: [0, 1.2, 0],
    customCode: ({ exportName }) => `import { j, me } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, geometry, kind = "vascular", transparent = false, onClick }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.55, at[2]], rotation, scale },
    geometry
      ? j.createElement(me, { geometry, kind, transparent, onClick })
      : j.createElement(
          "mesh",
          { castShadow: true },
          j.createElement("sphereGeometry", { args: [0.42, 32, 24] }),
          j.createElement("meshPhysicalMaterial", { color: kind === "bone" ? "#e5dec8" : "#88b679", roughness: 0.45, clearcoat: 0.15 })
        )
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "lung-bell-jar-model",
    exportName: "LungBellJarModel",
    zhName: "钟罩玻璃肺通气与膈肌运动装置",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-breathing"],
    internal: "LabBench",
    defaults: { pull: 40 },
    showBench: false,
    propsSchema: [{ key: "pull", type: "number", default: 40, desc: "膈肌橡皮膜下拉/上推行程 (-100~100)" }],
    description: "带钟罩玻璃瓶、Y形玻璃气管、左右肺泡气球及可伸缩膈肌橡皮膜的呼吸通气物理生物模拟器",
    camera: [2.9, 3.8, 8.2],
    target: [0, 2.5, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-breathing" }),
  },
  {
    id: "bio-heart-model",
    exportName: "BioHeartModel",
    zhName: "人类心脏四腔立体解剖模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-heart"],
    internal: "y",
    defaults: { spread: 35, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "spread", type: "number", default: 35, desc: "心房心室前壁展开观察量 (0~100)" },
      { key: "part", type: "number", default: 0, desc: "解剖结构焦点 0~6" },
    ],
    description: "包含左右心房心室、主动脉/肺动脉、瓣膜以及体/肺循环动脉血流粒子动画的心脏立体模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-heart" }),
  },
  {
    id: "bio-eye-model",
    exportName: "BioEyeModel",
    zhName: "人类眼球与晶状体成像模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-eye"],
    internal: "y",
    defaults: { spread: 40, part: 0, eyeNear: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "spread", type: "number", default: 40, desc: "巩膜脉络膜视网膜剖开展开度 (0~100)" },
      { key: "eyeNear", type: "number", default: 0, desc: "晶状体近视调节模式 0/1" },
    ],
    description: "高精度人眼解剖模型，含角膜、虹膜、变形晶状体、睫状体悬韧带与视神经",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-eye" }),
  },
  {
    id: "bio-ear-model",
    exportName: "BioEarModel",
    zhName: "人耳外/中/内耳与耳蜗模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-ear"],
    internal: "y",
    defaults: { spread: 35, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 35, desc: "耳部解剖结构展开量" }],
    description: "展现耳廓、外耳道、鼓膜、听小骨链、半规管与螺旋耳蜗的人体听觉解剖模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-ear" }),
  },
  {
    id: "bio-kidney-model",
    exportName: "BioKidneyModel",
    zhName: "肾脏与肾单位立体解剖模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-kidney"],
    internal: "y",
    defaults: { spread: 40, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 40, desc: "皮质髓质展开度" }],
    description: "带皮质、髓质肾锥体、肾盂、肾动静脉血管及显微肾小球单位的三维模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-kidney" }),
  },
  {
    id: "bio-joint-model",
    exportName: "BioJointModel",
    zhName: "膝关节软骨与韧带解剖模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-joint"],
    internal: "y",
    defaults: { spread: 25, angle: 15, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "angle", type: "number", default: 15, desc: "膝关节屈曲角度 (0~60°)" },
      { key: "spread", type: "number", default: 25, desc: "关节囊剖开展开度" },
    ],
    description: "含股骨头、关节窝、关节软骨面、关节囊及十字韧带的可屈曲骨关节解剖模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-joint" }),
  },
  {
    id: "bio-flower-model",
    exportName: "BioFlowerModel",
    zhName: "桃花完全花立体解剖模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-flower"],
    internal: "y",
    defaults: { spread: 45, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 45, desc: "花瓣与花蕊层次展开度 (0~100)" }],
    description: "带花萼、粉桃花瓣、25枚雄蕊花丝花药与中央雌蕊柱头子房胚珠剖面的被子植物花朵模型",
    camera: [3.4, 4.9, 7.3],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-flower" }),
  },
  {
    id: "bio-root-tip-model",
    exportName: "BioRootTipModel",
    zhName: "植物根尖四分区立体模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-root-tip"],
    internal: "y",
    defaults: { spread: 30, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 30, desc: "根冠至成熟区分段拉开间距" }],
    description: "包含根冠、分生区、伸长区、成熟区导管与立体根毛的显微植物根尖解剖模型",
    camera: [5.0, 5.7, 11.5],
    target: [0.3, 2.8, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-root-tip" }),
  },
  {
    id: "bio-leaf-structure-model",
    exportName: "BioLeafStructureModel",
    zhName: "叶片表皮气孔与叶肉剖面模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-leaf-structure"],
    internal: "y",
    defaults: { spread: 40, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 40, desc: "上下表皮、栅栏海绵组织展开度" }],
    description: "精细还原角质层、保卫细胞与气孔、栅栏叶肉、海绵组织与叶脉维管束的叶片切片模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-leaf-structure" }),
  },
  {
    id: "bio-prokaryote-model",
    exportName: "BioProkaryoteModel",
    zhName: "原核细菌细胞立体模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-prokaryote"],
    internal: "y",
    defaults: { spread: 40, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "spread", type: "number", default: 40, desc: "荚膜细胞壁与拟核展开量" }],
    description: "包含荚膜、细胞壁、菌毛、摆动鞭毛、核糖体颗粒与拟核环状 DNA 的原核微生物细胞模型",
    camera: [2.8, 5.2, 10.2],
    target: [0.4, 2.5, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-prokaryote" }),
  },
  {
    id: "bio-membrane-model",
    exportName: "BioMembraneModel",
    zhName: "细胞膜磷脂双分子层流动镶嵌模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-membrane"],
    internal: "y",
    defaults: { position: 0, part: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "position", type: "number", default: 0, desc: "通道载体膜蛋白在双分子层中的横向移动位置 (-80~80)" }],
    description: "包含 400 个磷脂分子疏水尾亲水头、糖链糖被与可横向滑动通道蛋白的生物膜流动模型",
    camera: [5.0, 5.7, 11.0],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-membrane" }),
  },
  {
    id: "bio-pcr-cycler",
    exportName: "BioPCRCycler",
    zhName: "PCR 热循环仪与 DNA 扩增模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-pcr"],
    internal: "y",
    defaults: { stage: 2, cycles: 3, primers: 1 },
    showBench: false,
    environment: "biological",
    propsSchema: [
      { key: "stage", type: "number", default: 2, desc: "温度阶段 0=95℃变性 1=55℃退火 2=72℃延伸" },
      { key: "cycles", type: "number", default: 3, desc: "PCR 循环次数 (0~15)" },
    ],
    description: "结合热循环仪 12 孔铝槽 PCR 管阵列与分子尺度引物延伸双链 DNA 的生科仪器模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-pcr" }),
  },
  {
    id: "bio-dna-model",
    exportName: "BioDNAModel",
    zhName: "DNA 双螺旋半保留复制分子模型",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-dna-replication"],
    internal: "y",
    defaults: { stage: 1 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "stage", type: "number", default: 1, desc: "解旋与配对阶段 0~3" }],
    description: "展示解旋酶开叉、碱基互补配对（A-T / C-G）与前导/后随链合成的 DNA 立体分子模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-dna-replication" }),
  },
  {
    id: "bio-ribosome-translation",
    exportName: "BioRibosomeTranslation",
    zhName: "核糖体 mRNA 蛋白质翻译复合体",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-protein"],
    internal: "y",
    defaults: { stage: 2, codon: 1 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "codon", type: "number", default: 1, desc: "读码位置 0=AUG 1=GCU 2=UUU 3=UAA" }],
    description: "呈现核糖体大小亚基、mRNA 密码子轨道、tRNA 搬运氨基酸脱水缩合肽链的三维模型",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-protein" }),
  },
  {
    id: "chromatography-jar-setup",
    exportName: "ChromatographyJarSetup",
    zhName: "绿叶色素纸层析分离缸装置",
    category: "biology",
    discipline: "biology",
    usedInAnchorScenes: ["bio-pigments"],
    internal: "GlassVessel",
    defaults: { stage: 2, submerged: 0 },
    showBench: false,
    environment: "biological",
    propsSchema: [{ key: "stage", type: "number", default: 2, desc: "层析分离过程阶段 0~2" }],
    description: "包含层析试剂瓶、滴管、玻璃层析缸与四色色素带清晰分离的滤纸条装置",
    camera: [2.8, 4.1, 10.2],
    target: [0.3, 2.45, 0],
    customCode: expSceneWrap({ subject: "biology", sceneId: "bio-pigments" }),
  },

  // =========================================================================
  // 八、地理天体、大气水文与地质地形模型 (geography — 13 个)
  // =========================================================================
  {
    id: "earth-globe",
    exportName: "EarthGlobe",
    zhName: "昼夜晨昏线 3D 地球仪球体",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-rotation", "geo-seasons", "geo-graticule"],
    internal: "Gc",
    defaults: { radius: 1.8, light: [0.85, 0.35, 0.42], daylit: true },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "radius", type: "number", default: 1.8, desc: "地球球体半径" },
      { key: "light", type: "vec3", default: [0.85, 0.35, 0.42], desc: "太阳平行光照方向向量" },
      { key: "daylit", type: "boolean", default: true, desc: "是否开启昼夜晨昏线真实明暗分割" },
    ],
    description: "使用真实地球高清纹理、海洋高光、程序云层与大气瑞利散射边缘光环着色器的 3D 地球仪",
    camera: [0, 1.8, 5.4],
    target: [0, 0, 0],
    customCode: simpleWrap({ internal: "Gc", mapPropsExpr: `{ ...rest, radius, light, daylit }` }),
  },
  {
    id: "graticule-globe",
    exportName: "GraticuleGlobe",
    zhName: "经纬网球壳框架（含赤道与南北回归线）",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-graticule", "geo-rotation"],
    internal: "m8",
    defaults: { radius: 1.85, full: true },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "radius", type: "number", default: 1.85, desc: "球壳经纬网半径" },
      { key: "full", type: "boolean", default: true, desc: "true 全经纬网格 / false 仅赤道与回归线" },
    ],
    description: "精确定位赤道（青色）、本初子午线（金色）及每隔 30° 经纬线的三维经纬球笼",
    camera: [0, 1.8, 5.4],
    target: [0, 0, 0],
    customCode: simpleWrap({ internal: "m8", mapPropsExpr: `{ ...rest, radius, full }` }),
  },
  {
    id: "geo-pin-marker",
    exportName: "GeoPinMarker",
    zhName: "地球表面经纬度追踪线圈",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-graticule"],
    internal: "f8",
    defaults: { lat: 39.9, lon: 116.4, radius: 1.82 },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "lat", type: "number", default: 39.9, desc: "纬度 (-90~90)" },
      { key: "lon", type: "number", default: 116.4, desc: "经度 (-180~180)" },
      { key: "radius", type: "number", default: 1.82, desc: "球面贴合半径" },
    ],
    description: "沿指定经度线与纬度圈生成高亮相交标记的地理空间定位线架",
    camera: [0, 1.8, 5.2],
    target: [0, 0, 0],
    customCode: simpleWrap({ internal: "f8", mapPropsExpr: `{ ...rest, lat, lon, radius }` }),
  },
  {
    id: "sun-sphere",
    exportName: "SunSphere",
    zhName: "米粒组织与日冕 3D 太阳模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-seasons", "geo-moon-phases"],
    internal: "$x",
    defaults: { size: 1.5 },
    showBench: false,
    environment: "geography",
    propsSchema: [{ key: "size", type: "number", default: 1.5, desc: "太阳光球半径" }],
    description: "程序化太阳对流米粒噪声着色器光球 + 加法混合日冕外晕体积光层",
    camera: [0, 1.6, 5.0],
    target: [0, 0, 0],
    customCode: simpleWrap({ internal: "$x", mapPropsExpr: `{ ...rest, at: [0, 0, 0], size }` }),
  },
  {
    id: "moon-sphere",
    exportName: "MoonSphere",
    zhName: "高分辨率月相 3D 月球模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-moon-phases"],
    internal: "Vm",
    defaults: { radius: 1.65, light: [0.85, 0.2, 0.5], observer: false },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "radius", type: "number", default: 1.65, desc: "月球半径" },
      { key: "light", type: "vec3", default: [0.85, 0.2, 0.5], desc: "日光照射方向向量（控制盈亏月相）" },
      { key: "observer", type: "boolean", default: false, desc: "是否为地球观测扁平圆盘模式" },
    ],
    description: "叠加真实月表全彩图与 LOLA 地形法线高程贴图呈现清晰环形山阴影与地球照灰光的 3D 月球",
    camera: [0, 1.6, 5.2],
    target: [0, 0, 0],
    customCode: simpleWrap({ internal: "Vm", mapPropsExpr: `{ ...rest, radius, light, observer }` }),
  },
  {
    id: "wind-flow-arrows",
    exportName: "WindFlowArrows",
    zhName: "立体大气环流 / 洋流动态箭头场",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-breezes", "geo-global-circulation", "geo-ocean-currents"],
    internal: "bi",
    defaults: {
      scale: 1.4,
      routes: [
        { points: [[-1.8, 0.35, 0.5], [-0.5, 0.95, 0.1], [0.9, 0.7, -0.3], [1.9, 0.2, -0.6]], color: "#79d8f0", speed: 0.25 },
        { points: [[1.9, 1.1, 0.4], [0.5, 0.4, 0.1], [-0.8, 0.65, -0.2], [-1.8, 1.2, -0.5]], color: "#ffab70", speed: 0.22 },
      ],
    },
    needsTime: true,
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "routes", type: "object[]", default: [], desc: "三维流线数组 [{ points, color, speed }]" },
      { key: "scale", type: "number", default: 1.4, desc: "箭矢放大系数" },
    ],
    description: "沿平滑空间曲线高速推进的 InstancedMesh 大气/热力环流与表深层洋流三维矢流场",
    camera: [2.4, 2.8, 5.2],
    target: [0, 0.6, 0],
    customCode: ({ exportName }) => `import { bi, j } from "../../_shared/runtime.js";

const DEFAULT_ROUTES = [
  { points: [[-1.8, 0.35, 0.5], [-0.5, 0.95, 0.1], [0.9, 0.7, -0.3], [1.9, 0.2, -0.6]], color: "#79d8f0", speed: 0.25 },
  { points: [[1.9, 1.1, 0.4], [0.5, 0.4, 0.1], [-0.8, 0.65, -0.2], [-1.8, 1.2, -0.5]], color: "#ffab70", speed: 0.22 },
];

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1.4, time, routes = DEFAULT_ROUTES, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation },
    j.createElement(bi, { ...rest, routes, time: time ?? localTime, scale })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "coastal-water-plane",
    exportName: "CoastalWaterPlane",
    zhName: "海岸地形与动态波浪海面模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-breezes"],
    internal: "ep",
    defaults: { coast: true, daylight: 1 },
    needsTime: true,
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "coast", type: "boolean", default: true, desc: "是否开启海岸波浪粒子与浪花拍岸着色器" },
      { key: "daylight", type: "number", default: 1, desc: "昼夜光照强度 0~1" },
    ],
    description: "结合陆地植被斜坡、海岸线粒子波形动画与折射水体的地理海岸地貌沙盘模块",
    camera: [5.5, 5.0, 9.2],
    target: [0, 0.6, 0],
    customCode: ({ exportName }) => `import { ep, j } from "../../_shared/runtime.js";

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.7, time, coast = true, daylight = 1, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(ep, { ...rest, time: time ?? localTime, coast, daylight })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "terrain-block",
    exportName: "TerrainBlock",
    zhName: "地质剖面底层方基座",
    category: "geography",
    discipline: "geography",
    internal: "kn",
    defaults: { width: 4.5, depth: 2.8, top: 0.4, thickness: 0.5, color: "#203745" },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "width", type: "number", default: 4.5, desc: "基座长度" },
      { key: "depth", type: "number", default: 2.8, desc: "基座纵深" },
      { key: "thickness", type: "number", default: 0.5, desc: "地质底座厚度" },
    ],
    description: "地貌与海底地形实验常用的深海蓝灰地质剖面基岩托座",
    camera: [3.2, 3.2, 5.8],
    target: [0, 0.2, 0],
    customCode: simpleWrap({ internal: "kn", mapPropsExpr: `{ ...rest, width, depth, top, thickness, color }` }),
  },
  {
    id: "landform-terrain-mesh",
    exportName: "LandformTerrainMesh",
    zhName: "连续函数山地地形地貌块",
    category: "geography",
    discipline: "geography",
    internal: "hp",
    defaults: { shade: 0.65 },
    showBench: false,
    environment: "geography",
    propsSchema: [{ key: "shade", type: "number", default: 0.65, desc: "植被绿化着色深浅因子" }],
    description: "按二维高程函数实时生山体剖面、地表法线凹凸纹理与基岩剖面的地形沙盘原语",
    camera: [5.5, 4.8, 9.0],
    target: [0, 0.8, 0],
    customCode: ({ exportName }) => `import { hp, j } from "../../_shared/runtime.js";

const DEFAULT_HEIGHT_FN = (x, z) => 0.4 + 1.35 * Math.exp(-(x * x * 0.25 + z * z * 0.4));

export function ${exportName}({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.65, height = DEFAULT_HEIGHT_FN, shade = 0.65, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(hp, { ...rest, height, shade })
  );
}

export const Component = ${exportName};
export default ${exportName};
`,
  },
  {
    id: "contour-topography-model",
    exportName: "ContourTopographyModel",
    zhName: "等高线山体与地形剖切模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-contours"],
    internal: "LabBench",
    defaults: { level: 500, transect: 0 },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "level", type: "number", default: 500, desc: "等高线高程水准切面 (150~850 m)" },
      { key: "transect", type: "number", default: 0, desc: "纵剖面切割坐标偏移 (-90~90)" },
    ],
    description: "含双峰马鞍部山体高程沙盘、立体金色等高线投影与动态剖面切片的综合地理模型",
    camera: [-0.3, 4.6, 12.2],
    target: [0, 1.1, 0],
    customCode: expSceneWrap({ subject: "geography", sceneId: "geo-contours" }),
  },
  {
    id: "plate-tectonics-model",
    exportName: "PlateTectonicsModel",
    zhName: "板块俯冲碰撞与地震火山带模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-plates"],
    internal: "LabBench",
    defaults: { mode: 0, amount: 60 },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "mode", type: "number", default: 0, desc: "边界类型 0=汇聚俯冲 1=张裂生长 2=转换断层" },
      { key: "amount", type: "number", default: 60, desc: "板块错动行程 0~100" },
    ],
    description: "呈现岩石圈洋陆板块俯冲消亡带、海沟弧后火山岩浆柱与裂谷生长边界的立体地质模型",
    camera: [-0.3, 4.6, 12.2],
    target: [0, 1.2, 0],
    customCode: expSceneWrap({ subject: "geography", sceneId: "geo-plates" }),
  },
  {
    id: "folds-faults-model",
    exportName: "FoldsFaultsModel",
    zhName: "褶皱背斜/向斜与断层地质模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-folds-faults"],
    internal: "LabBench",
    defaults: { mode: 0, intensity: 65 },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "mode", type: "number", default: 0, desc: "地质构造模式 0=背斜向斜褶皱 1=正逆断层地垒地堑" },
      { key: "intensity", type: "number", default: 65, desc: "地质挤压/错动形变程度 0~100" },
    ],
    description: "高清多色沉积岩层褶皱挤压弯折与上下盘正/逆断层滑移地质构造剖面模型",
    camera: [-0.3, 4.6, 12.2],
    target: [0, 1.2, 0],
    customCode: expSceneWrap({ subject: "geography", sceneId: "geo-folds-faults" }),
  },
  {
    id: "alluvial-fan-model",
    exportName: "AlluvialFanModel",
    zhName: "山前冲积扇河谷沉积地貌模型",
    category: "geography",
    discipline: "geography",
    usedInAnchorScenes: ["geo-alluvial-fan"],
    internal: "LabBench",
    defaults: { supply: 60, slope: 12 },
    showBench: false,
    environment: "geography",
    propsSchema: [
      { key: "supply", type: "number", default: 60, desc: "山区物源泥沙供输量" },
      { key: "slope", type: "number", default: 12, desc: "河谷山口坡降" },
    ],
    description: "含高耸分水岭峡谷、山麓扇顶散流分叉河道与扇缘沉积砾石粒序的三维冲积扇模型",
    camera: [-0.3, 4.6, 12.2],
    target: [0, 1.2, 0],
    customCode: expSceneWrap({ subject: "geography", sceneId: "geo-alluvial-fan" }),
  },
];

/**
 * 全量器材清单 = 从原站 143 个场景抽离的 162 件 + 手写的 181 件课标常规器材
 * （80 首轮 + 44 第二轮 + 57 第三轮课标缺口扩容）。
 * 手写件由 `apparatus_extra.mjs` 从 `apparatus_src/*.js` 读取源码与签名生成。
 */
export const APPARATUS_DEFINITIONS = [...EXTRACTED_APPARATUS, ...EXTRA_APPARATUS];

export function generateApparatusComponentCode(spec) {
  if (typeof spec.customCode === "function") {
    return spec.customCode(spec);
  }
  return simpleWrap({ internal: spec.internal })(spec);
}
