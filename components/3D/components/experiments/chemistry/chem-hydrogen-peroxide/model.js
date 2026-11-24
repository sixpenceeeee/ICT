// 仿真模型与实验配置：探究二氧化锰对过氧化氢分解的催化作用 (chem-hydrogen-peroxide)
import { At, Qa, Ue, __createChemConfigV1, ns, r0, vr } from "../../../_shared/runtime.js";

const Wa = Object.freeze({
  H2O2: 34.014,
  H2O: 18.015,
  O2: 31.998
});
function ou(e, s = 10) {
  const r = Ue(s),
    o = e.solution * e.percent / 100,
    a = ns(o / Wa.H2O2 / 2),
    n = e.catalyst === 1 && e.contact === 1,
    i = n ? At((r - .15) / .75) : 0,
    l = o * i,
    c = l / Wa.H2O2 / 2;
  return {
    progress: r,
    modeled: n,
    reaction: i,
    initial: o,
    potential: a,
    consumed: l,
    remaining: o - l,
    oxygenMoles: c,
    volume: ns(c),
    oxygenMass: c * Wa.O2,
    waterMade: l / Wa.H2O2 * Wa.H2O,
    active: n && r > .15 && r < .9,
    value: r === 0 ? "准备演示分解 · 时钟尚未推进" : e.catalyst !== 1 ? "无催化剂：慢分解量不作预测" : e.contact !== 1 ? "催化剂未接触溶液" : `理论生成 O₂ ${ns(c).toFixed(1)} mL`,
    details: [`H₂O₂初始 ${o.toFixed(4)} g · 完全分解干气上限 ${a.toFixed(1)} mL`, "2H₂O₂ → 2H₂O + O₂↑；MnO₂催化，不作为化学计量消耗物", n ? `模型余H₂O₂ ${(o - l).toFixed(4)} g · 生成水 ${(l / Wa.H2O2 * Wa.H2O).toFixed(4)} g` : "过氧化氢无催化剂也会缓慢分解；不把无明显气泡称作绝不反应", "25°C、101.325kPa理论干气；10s是呈现进程，不比较真实速率"]
  };
}
export const experimentConfig = __createChemConfigV1({
  id: "chem-hydrogen-peroxide",
  model: "H₂O₂分解 · 催化接触与计量",
  goal: "改变溶液质量与质量分数，比较催化剂接触条件和完全分解的氧气上限",
  controls: [r0("solution", "H₂O₂溶液质量", 1, 5, 1, 3, "g"), r0("percent", "H₂O₂质量分数", 1, 6, 1, 3, "%"), Qa("catalyst", "MnO₂催化剂"), Qa("contact", "催化剂接触溶液")],
  trial: ou,
  steps: ["辨认过氧化氢溶液、可分离MnO₂小篮和250mL自由活塞注射器", "设定溶液质量和H₂O₂质量分数；点击小篮切换接触", "开始演示，观察气泡、活塞和催化剂仍保留", "记录模型气体量与完全分解上限，比较无催化或未接触条件"],
  principle: "2H₂O₂ → 2H₂O + O₂↑。MnO₂能加快分解，但不作为化学计量消耗物。H₂O₂质量=溶液质量×质量分数，n(O₂)=n(H₂O₂)/2。",
  limitation: "催化且接触时，按选定主反应完全转化作10s呈现；不提供真实速率、活化能、温升和诱导时间。无催化或未接触时只保留理论上限，不预测慢分解量，不称其绝不反应。25°C、101.325kPa理想干气，忽略溶解、死体积与泄漏；250mL量程覆盖当前上限。",
  source: "https://www.chem.indiana.edu/faculty-research/faculty-resources/chemistry-demos/demo/catalysis-of-the-decomposition-of-h2o2/",
  presets: [{
    label: "催化并接触",
    values: {
      solution: 3,
      percent: 3,
      catalyst: 1,
      contact: 1
    }
  }, {
    label: "无催化对照",
    values: {
      catalyst: 0
    }
  }, {
    label: "催化剂分离",
    values: {
      catalyst: 1,
      contact: 0
    }
  }, {
    label: "最大理论产气",
    values: {
      solution: 5,
      percent: 6,
      catalyst: 1,
      contact: 1
    }
  }],
  extraHeaders: ["初始H2O2/g", "完全分解O2上限/mL", "模型生成O2/mL", "模型剩H2O2/g", "模型生成水/g", "模型生成O2/g"],
  extra: (e, s) => {
    const r = ou(e, s);
    return [vr(r.initial), vr(r.potential), r.modeled ? vr(r.volume) : "不求解", r.modeled ? vr(r.remaining) : "不求解", r.modeled ? vr(r.waterMade) : "不求解", r.modeled ? vr(r.oxygenMass) : "不求解"];
  }
});

export { Wa, ou };
