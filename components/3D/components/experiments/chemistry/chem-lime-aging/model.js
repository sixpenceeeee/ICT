// 仿真模型与实验配置：氢氧化钙变质的探究 (chem-lime-aging)
import { Cr, Ds, Ue, Zt, aa, ns, qs, so, ve } from "../../../_shared/runtime.js";

function _h(e, s = 10) {
  const r = Ue(s),
    o = e.mass / Zt.CaOH2,
    a = e.carbonation / 100,
    n = o * a,
    i = o * (1 - a),
    l = e.acid === 1 ? r : 0,
    c = n * l;
  return {
    progress: r,
    nInitial: o,
    nCarbonate: n,
    nHydroxide: i,
    gas: c,
    volume: ns(c),
    carbonateMass: n * Zt.CaCO3,
    hydroxideMass: i * Zt.CaOH2,
    dryMass: n * Zt.CaCO3 + i * Zt.CaOH2,
    solidLeft: (n * Zt.CaCO3 + i * Zt.CaOH2) * (1 - l),
    acidConsumed: 2 * o * l,
    stage: r === 0 ? "干燥试样 · 比较新鲜对照" : e.acid !== 1 ? "未加稀盐酸 · 外观不能判定变质程度" : a === 0 ? "新鲜样品与酸中和 · 无 CO₂" : r < 1 ? "碳酸盐遇足量稀盐酸 · 产生 CO₂" : "检测结束 · 出气说明试样含碳酸盐"
  };
}
const C7 = (e, s) => {
  const r = _h(e, s);
  return {
    title: "与足量酸反应的理论 CO₂",
    value: `${ve(r.volume, 1)} mL`,
    details: [r.stage, `初始干样中 CaCO₃ ${ve(r.carbonateMass)} g · Ca(OH)₂ ${ve(r.hydroxideMass)} g`, `初始熟石灰当量 ${ve(e.mass, 2)} g · 预设碳酸化 ${e.carbonation}%`, "两份试样当量相同；无气泡不能凭外观确定变质程度"]
  };
};
const P7 = (e, s) => {
  const r = _h(e, s);
  return [ve(e.mass, 2), String(e.carbonation), Cr(e.acid), ve(r.progress * 100, 0), ve(r.carbonateMass, 5), ve(r.hydroxideMass, 5), ve(r.dryMass, 5), ve(r.volume, 4), r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-lime-aging",
  model: "熟石灰变质 · 新鲜对照与碳酸盐检验",
  goal: "对预设碳酸化组成的干样加足量酸，用产气检验碳酸盐",
  defaults: {
    mass: .2,
    carbonation: 50,
    acid: 1
  },
  fields: [Ds("mass", "各份初始 Ca(OH)₂ 当量", .1, .3, .1, "g"), Ds("carbonation", "待检样品预设碳酸化程度", 0, 100, 25, "%"), qs("acid", "足量稀盐酸", "加入", "不加")],
  presets: [{
    label: "部分碳酸化",
    values: {
      mass: .2,
      carbonation: 50,
      acid: 1
    }
  }, {
    label: "新鲜样品",
    values: {
      carbonation: 0
    }
  }, {
    label: "完全碳酸化",
    values: {
      carbonation: 100
    }
  }, {
    label: "仅看外观",
    values: {
      acid: 0
    }
  }],
  steps: ["新鲜对照与待检样品取相同初始熟石灰当量", "设定待检样品的组成，不把它当作已测老化时间", "选择足量稀盐酸并播放，观察有无气泡", "记录理论CO₂，说明为什么只看白色外观不够"],
  principle: "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O。变质生成碳酸钙；足量稀盐酸使其中的碳酸盐释放CO₂，而新鲜Ca(OH)₂与酸中和不产生CO₂。",
  limitation: "样品限定为Ca(OH)₂/CaCO₃两组分，按钙当量预设碳酸化比例；水已除去，初始当量不是碳酸化后干样总质量。加酸按足量处理，不建空气吸收速率、平衡或真实老化时间模型。无酚酞检验特异性的过度推断。",
  source: "https://daten.didaktikchemie.uni-bayreuth.de/experimente/exkursion/carbon_dioxide.htm",
  headers: ["初始熟石灰当量/g", "碳酸化/%", "足量酸", "演示进度/%", "CaCO3初始/g", "Ca(OH)2初始/g", "干样初始总质量/g", "CO2/mL", "阶段"]
}, C7, P7);

export { _h, C7, P7 };
