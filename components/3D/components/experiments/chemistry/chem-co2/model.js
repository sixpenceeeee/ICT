// 仿真模型与实验配置：二氧化碳的实验室制取与性质 (chem-co2)
import { Ds, Ue, Zt, aa, ca, ns, so, ve } from "../../../_shared/runtime.js";

function Ph(e, s = 10) {
  const r = Ue(s),
    o = Math.min(e.mass / Zt.CaCO3, e.acid / 2e3) * r,
    a = .003,
    n = e.route === 1 ? Math.max(0, Math.min(o, a) - Math.max(0, o - a)) : 0;
  return {
    progress: r,
    extent: o,
    volume: ns(o),
    massCO2: o * Zt.CO2,
    solidLeft: e.mass - o * Zt.CaCO3,
    acidLeft: e.acid / 1e3 - 2 * o,
    carbonate: n,
    limeCapacity: a,
    stage: r === 0 ? "等待加入稀盐酸" : r < 1 ? "碳酸钙溶解 · 无色气体逸出" : e.route === 0 ? "理论产气完成 · 体积按干气折算" : n < 1e-10 ? "过量 CO₂，白色沉淀已再溶解" : "石灰水中出现白色沉淀"
  };
}
const m7 = (e, s) => {
  const r = Ph(e, s);
  return {
    title: "理论生成 CO₂ · 25°C 干气",
    value: `${ve(r.volume, 1)} mL`,
    details: [r.stage, `CaCO₃ 剩 ${ve(r.solidLeft)} g · HCl 剩 ${ve(r.acidLeft * 1e3)} mmol`, e.route === 0 ? "自由活塞收集；初始空气已排尽近似" : `检验瓶 CaCO₃ ${ve(r.carbonate * 1e3)} mmol；Ca(OH)₂ 初始 3 mmol`, "忽略水蒸气、气体溶解及管路死体积"]
  };
};
const f7 = (e, s) => {
  const r = Ph(e, s);
  return [ve(e.mass, 2), String(e.acid), e.route === 0 ? "气体注射器" : "石灰水检验", ve(r.progress * 100, 0), ve(r.volume), ve(r.solidLeft, 5), ve(r.acidLeft * 1e3, 4), e.route === 1 ? ve(r.carbonate * 1e3, 4) : "未检验", r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-co2",
  model: "CO₂ 制取 · 限量试剂与石灰水检验",
  goal: "改变碳酸钙和酸的量，比较产气，并观察石灰水沉淀与过量气体再溶解",
  defaults: {
    mass: .5,
    acid: 15,
    route: 0
  },
  fields: [Ds("mass", "CaCO₃ 初始质量", .25, 1, .25, "g"), Ds("acid", "HCl 初始物质的量", 5, 25, 5, "mmol"), ca("route", "气体去向", [[0, "注射器收集"], [1, "石灰水检验"]])],
  presets: [{
    label: "收集气体",
    values: {
      mass: .5,
      acid: 15,
      route: 0
    }
  }, {
    label: "盐酸不足",
    values: {
      mass: 1,
      acid: 5
    }
  }, {
    label: "石灰水检验",
    values: {
      mass: .25,
      acid: 15,
      route: 1
    }
  }, {
    label: "过量 CO₂",
    values: {
      mass: 1,
      acid: 25,
      route: 1
    }
  }],
  steps: ["辨认发生瓶、加酸入口和气体导出管", "选择注射器收集，改变CaCO₃或HCl初始量", "播放后记录理论产气和剩余试剂", "切换石灰水检验，比较少量与过量CO₂"],
  principle: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑。CO₂与Ca(OH)₂生成CaCO₃沉淀；过量CO₂可使沉淀转化为可溶性碳酸氢盐。",
  limitation: "仅给理想完全反应计量，10s不是实际速率。干气按25°C、101.325kPa折算，初始空气已排尽；忽略溶解、水蒸气和管路体积。检验瓶200mL含3mmol Ca(OH)₂，按先沉淀后再溶解的理想计量次序，不解平衡。",
  source: "https://daten.didaktikchemie.uni-bayreuth.de/experimente/exkursion/carbon_dioxide.htm",
  headers: ["CaCO3/g", "HCl/mmol", "去向", "演示进度/%", "生成CO2/mL", "CaCO3剩/g", "HCl剩/mmol", "检验沉淀/mmol", "阶段"]
}, m7, f7);

export { Ph, m7, f7 };
