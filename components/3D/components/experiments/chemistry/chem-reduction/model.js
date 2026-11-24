// 仿真模型与实验配置：一氧化碳还原氧化铁 (chem-reduction)
import { Is, Ks, Lo, Ue, bo, ro, st, ue } from "../../../_shared/runtime.js";

function bh(e, s = 10) {
  const r = Ue(s),
    o = e.flow === 1 ? e.co / 1e3 * r : 0,
    a = e.heat === 1 ? Math.min(e.mass / bo.Fe2O3, o / 3) : 0,
    n = 3 * a,
    i = o - n,
    l = .02,
    c = Math.max(0, Math.min(n, l) - Math.max(0, n - l));
  return {
    progress: r,
    extent: a,
    delivered: o,
    co2: n,
    coLeft: i,
    iron: 2 * a * st.Fe,
    oxideLeft: e.mass - a * bo.Fe2O3,
    carbonate: c,
    limeCapacity: l,
    stage: e.flow !== 1 ? "未供入 CO" : e.heat !== 1 ? "气体流过，未达到还原加热条件" : r < 1 ? "氧化铁还原 · 产物气体进入检验瓶" : n > 2 * l ? "过量 CO₂ 使沉淀再溶解" : n > l ? "沉淀正在被过量 CO₂ 溶解" : "还原观察完成 · 石灰水出现浑浊"
  };
}
const q7 = (e, s) => {
  const r = bh(e, s);
  return {
    title: "理论生成铁",
    value: `${ue(r.iron, 3)} g`,
    details: [r.stage, `剩余 Fe₂O₃ ${ue(r.oxideLeft, 3)} g · 生成 CO₂ ${ue(r.co2 * 1e3, 2)} mmol`, `尾气剩余 CO ${ue(r.coLeft * 1e3, 2)} mmol，送燃烧口处理`, `检验瓶 CaCO₃ ${ue(r.carbonate * 1e3, 2)} mmol`, "检验瓶：1 L 澄清石灰水，Ca(OH)₂ 初始 20 mmol"]
  };
};
const J7 = (e, s) => {
  const r = bh(e, s);
  return [ue(e.mass, 1), String(e.co), e.flow ? "供气" : "关闭", e.heat ? "加热" : "未加热", ue(r.progress * 100, 0), ue(r.iron, 5), ue(r.oxideLeft, 5), ue(r.co2 * 1e3, 4), ue(r.coLeft * 1e3, 4), ue(r.carbonate * 1e3, 4), r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  camera: [4.3, 4.2, 11.7],
  id: "chem-reduction",
  model: "CO 还原 Fe₂O₃ · 产物检验与尾气路径",
  goal: "核对限量反应和质量守恒，并比较石灰水浑浊与过量 CO₂ 再溶解",
  defaults: {
    mass: 1,
    co: 20,
    flow: 1,
    heat: 1
  },
  fields: [Ks("mass", "氧化铁初始质量", 1, 5, 1, "g"), Ks("co", "本次 CO 总量", 10, 120, 10, "mmol"), Is("flow", "CO 供气", "开启", "关闭"), Is("heat", "反应管加热", "加热", "不加热")],
  presets: [{
    label: "还原与浑浊",
    values: {
      mass: 1,
      co: 20,
      flow: 1,
      heat: 1
    }
  }, {
    label: "CO 不足",
    values: {
      mass: 5,
      co: 10,
      flow: 1,
      heat: 1
    }
  }, {
    label: "过量 CO₂",
    values: {
      mass: 5,
      co: 120,
      flow: 1,
      heat: 1
    }
  }, {
    label: "未加热对照",
    values: {
      heat: 0
    }
  }],
  steps: ["沿导管确认供气、反应管、石灰水和尾气处理的完整路径", "点击供气瓶或加热器改变条件，播放反应", "观察红棕色原料转变及检验瓶浑浊", "比较过量 CO₂ 情况，记录铁、剩余 CO 与碳酸钙"],
  principle: "Fe₂O₃ + 3CO → 2Fe + 3CO₂（加热）。一氧化碳夺取氧化铁中的氧。CO₂ 可使石灰水生成 CaCO₃；继续过量通入时，CaCO₃ + CO₂ + H₂O → Ca(HCO₃)₂，浑浊可能再消失。",
  limitation: "假定反应管已经排除空气，并有持续有效的尾气处理。使用完全转化至铁的净反应，不求逐级氧化物平衡、反应温度场或真实速率；石灰水含20mmol Ca(OH)₂/1L，按理想计量顺序忽略溶解平衡。气流与加热控件用于条件对照，不是实际开停操作规程。",
  source: "https://openstax.org/books/chemistry-atoms-first/pages/19-1-occurrence-preparation-and-properties-of-transition-metals-and-their-compounds",
  headers: ["Fe2O3初始/g", "CO总量/mmol", "供气", "加热", "演示进度/%", "Fe/g", "Fe2O3剩余/g", "CO2/mmol", "CO剩余/mmol", "CaCO3/mmol", "阶段"]
}, q7, J7);

export { bh, q7, J7 };
