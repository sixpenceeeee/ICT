// 仿真模型与实验配置：原子的结构 (chem-atomic-structure)
import { ca, so } from "../../../_shared/runtime.js";

const du = Object.freeze([{
  symbol: "¹H",
  name: "氢-1",
  z: 1,
  n: 0
}, {
  symbol: "²H",
  name: "氢-2",
  z: 1,
  n: 1
}, {
  symbol: "¹²C",
  name: "碳-12",
  z: 6,
  n: 6
}, {
  symbol: "¹³C",
  name: "碳-13",
  z: 6,
  n: 7
}, {
  symbol: "¹⁴C",
  name: "碳-14",
  z: 6,
  n: 8,
  radioactive: !0
}, {
  symbol: "³⁵Cl",
  name: "氯-35",
  z: 17,
  n: 18
}, {
  symbol: "³⁷Cl",
  name: "氯-37",
  z: 17,
  n: 20
}]);
function Fh(e) {
  const s = du[e.isotope] ?? du[2],
    r = s.z === 1 ? [1] : s.z === 6 ? [2, 4] : [2, 8, 7];
  return {
    ...s,
    protons: s.z,
    neutrons: s.n,
    electrons: s.z,
    massNumber: s.z + s.n,
    shells: r,
    stage: s.radioactive ? "放射性同位素 · 此处不模拟衰变" : "稳定同位素 · 中性原子"
  };
}
const b7 = e => {
  const s = Fh(e);
  return {
    title: "核电荷数与同位素",
    value: `${s.symbol} · A = ${s.massNumber}`,
    details: [s.stage, `质子 ${s.z} · 中子 ${s.n} · 电子 ${s.z}`, `核电荷 +${s.z}e · 质量数 ${s.z}+${s.n}=${s.massNumber}`, "同位素的质子数相同，中子数不同", "中性原子；核放大与电子层均为教学示意"]
  };
};
const v7 = e => {
  const s = Fh(e);
  return [s.symbol, String(s.z), String(s.n), String(s.z), String(s.massNumber), s.stage];
};
export const experimentConfig = {
  ...so,
  id: "chem-atomic-structure",
  model: "原子的结构 · 核电荷与同位素",
  goal: "比较同位素的质子数和中子数，切换整体、核与核子拆分视图",
  defaults: {
    isotope: 2,
    view: 0
  },
  fields: [ca("isotope", "选定同位素", du.map((e, s) => [s, e.name])), ca("view", "观察层次", [[0, "原子整体"], [1, "核放大"], [2, "核子拆分"]])],
  presets: [{
    label: "碳-12",
    values: {
      isotope: 2,
      view: 0
    }
  }, {
    label: "碳-13",
    values: {
      isotope: 3,
      view: 2
    }
  }, {
    label: "碳-14",
    values: {
      isotope: 4,
      view: 2
    }
  }, {
    label: "氯-37",
    values: {
      isotope: 6,
      view: 1
    }
  }],
  steps: ["选择碳-12，辨认核内质子、中子和核外电子", "点击原子核，切换放大和拆分观察", "比较碳-12、碳-13，说明元素身份为何不变", "记录Z、A，区分质量数和相对原子质量"],
  principle: "原子核由质子和中子组成，Z等于质子数，A等于质子数加中子数。中性原子的电子数等于Z；同位素有相同Z而中子数不同。",
  limitation: "与上一批原子/离子比较不同，本项专注同位素与核组成。核尺寸被教学放大，电子层不是电子真实轨迹；不模拟量子概率云或衰变。碳-14明确为放射性同位素，A不等于平均相对原子质量。",
  source: "https://openstax.org/books/chemistry/pages/2-3-atomic-structure-and-symbolism",
  result: b7,
  headers: ["同位素", "质子Z", "中子N", "电子", "质量数A", "性质"],
  record: v7
};

export { du, Fh, b7, v7 };
