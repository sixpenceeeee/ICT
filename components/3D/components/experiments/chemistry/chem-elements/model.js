// 仿真模型与实验配置：比较原子与离子的组成 (chem-elements)
import { Ks, Vl, ro } from "../../../_shared/runtime.js";

const ru = [["H", "氢原子", 1, 0, 0], ["H⁺", "氢离子", 1, 0, 1], ["C", "碳原子", 6, 6, 0], ["O", "氧原子", 8, 8, 0], ["O²⁻", "氧离子", 8, 8, -2], ["Na", "钠原子", 11, 12, 0], ["Na⁺", "钠离子", 11, 12, 1], ["Cl", "氯原子", 17, 18, 0], ["Cl⁻", "氯离子", 17, 18, -1], ["Ar", "氩原子", 18, 22, 0]];
const yM = ru.map((e, s) => ({
  value: s,
  label: e[0] + " · " + e[1]
}));
function yh(e) {
  const [s, r, o, a, n] = ru[e.species] ?? ru[5];
  let i = o - n;
  const l = i,
    c = [];
  for (const d of [2, 8, 8]) {
    if (i <= 0) break;
    const u = Math.min(d, i);
    c.push(u), i -= u;
  }
  return {
    symbol: s,
    name: r,
    protons: o,
    neutrons: a,
    charge: n,
    electrons: l,
    shells: c,
    massNumber: o + a,
    stage: n === 0 ? "质子数 = 电子数 · 中性原子" : n > 0 ? "失去电子 · 阳离子" : "得到电子 · 阴离子"
  };
}
const e9 = e => {
  const s = yh(e);
  return {
    title: s.name,
    value: s.symbol,
    details: [s.stage, `质子 ${s.protons} · 中子 ${s.neutrons} · 电子 ${s.electrons}`, `质量数 ${s.massNumber} · 核电荷数 ${s.protons}`, `电子层排布：${s.shells.join(" / ") || "无电子"}`, "本例选定常见同位素，圆环为教学示意"]
  };
};
const t9 = e => {
  const s = yh(e);
  return [s.symbol, String(s.protons), String(s.neutrons), String(s.electrons), String(s.charge), String(s.massNumber), s.shells.join("/"), s.stage];
};
export const experimentConfig = {
  ...ro,
  camera: [4, 4.1, 11.5],
  target: [0, 2.7, 0],
  id: "chem-elements",
  model: "元素探索 · 原子与离子的组成",
  goal: "切换粒子并比较质子、中子、电子，观察得失电子时元素身份保持不变",
  defaults: {
    species: 5,
    view: 0
  },
  fields: [{
    ...Ks("species", "粒子选择", 0, 9, 1),
    options: yM
  }, Vl("view", "观察层次", [[0, "核与电子层"], [1, "聚焦原子核"]])],
  presets: [{
    label: "Na 原子",
    values: {
      species: 5,
      view: 0
    }
  }, {
    label: "Na⁺ 离子",
    values: {
      species: 6,
      view: 0
    }
  }, {
    label: "Cl 原子",
    values: {
      species: 7,
      view: 0
    }
  }, {
    label: "Cl⁻ 离子",
    values: {
      species: 8,
      view: 0
    }
  }],
  steps: ["选择一种原子，读出核电荷数和电子层排布", "点击原子核切换整体 / 原子核观察", "对比 Na 与 Na⁺、Cl 与 Cl⁻ 的质子数和电子数", "记录粒子组成，说明决定元素种类的是质子数"],
  principle: "原子核含质子和中子；中性原子的质子数等于电子数，离子的电荷数等于质子数减电子数。得失电子不会改变原子核中的质子数，因此不改变元素种类。质量数是质子数与中子数之和。",
  limitation: "把“元素大作战”条目实现为粒子组成探索，不推断竞品的游戏规则。选用H-1、C-12、O-16、Na-23、Cl-35、Ar-40，质量数不是相对原子质量。粒子尺寸及电子层圆环非真实比例和运动轨迹，不渲染量子概率云。",
  source: "https://openstax.org/books/chemistry-2e/pages/2-3-atomic-structure-and-symbolism",
  result: e9,
  headers: ["粒子", "质子", "中子", "电子", "电荷数", "质量数", "电子层", "性质"],
  record: t9
};

export { ru, yM, yh, e9, t9 };
