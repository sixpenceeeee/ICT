// 仿真模型与实验配置：铜与氧气反应前后质量的测定 (chem-copper-mass)
import { At, Cr, Ds, Jc, Ue, Zt, aa, ca, ns, qs, so, ve } from "../../../_shared/runtime.js";

function kh(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 ? At(r / .6) : 0,
    a = e.mass / Zt.Cu,
    n = Jc(e.oxygen),
    i = Math.min(a / 2, e.system === 1 ? n : 1 / 0) * o,
    l = 2 * i * Zt.O,
    c = 50 + e.mass + (e.system === 1 ? n * 2 * Zt.O : 0),
    d = c + (e.system === 1 ? 0 : l);
  return {
    progress: r,
    extent: i,
    gain: l,
    copperLeft: (a - 2 * i) * Zt.Cu,
    oxide: 2 * i * Zt.CuO,
    solidMass: e.mass + l,
    initialSystem: c,
    systemMass: d,
    oxygenLeft: e.system === 1 ? ns(n - i) : null,
    valid: r === 1,
    stage: r === 0 ? "等待加热与冷却称量" : e.heat !== 1 ? "未加热对照 · 铜未明显氧化" : r < .6 ? "铜逐渐氧化变黑 · 不称热样品" : r < 1 ? "移除热源 · 冷却后再称量" : e.system === 1 ? "密闭体系总质量不变" : "开放体系固体增重，来自空气中的氧"
  };
}
const x7 = (e, s) => {
  const r = kh(e, s);
  return {
    title: "含容器理论称量 · 皮重 50.000 g",
    value: r.valid ? `${ve(r.systemMass)} g` : "等待冷却称量",
    details: [r.stage, `模型固体 ${ve(r.solidMass)} g · 氧结合增重 ${ve(r.gain)} g`, `CuO ${ve(r.oxide)} g · 剩余铜 ${ve(r.copperLeft)} g`, e.system === 1 ? `密闭初始总质量 ${ve(r.initialSystem)} g · 余 O₂ ${ve(r.oxygenLeft, 1)} mL` : "开放体系由空气补充氧，称量对象不含外部空气"]
  };
};
const p7 = (e, s) => {
  const r = kh(e, s);
  return [ve(e.mass, 2), e.system === 1 ? "密闭纯氧" : "开放空气", e.system === 1 ? String(e.oxygen) : "开放足量", Cr(e.heat), ve(r.progress * 100, 0), ve(r.copperLeft, 5), ve(r.oxide, 5), ve(r.gain, 5), ve(r.solidMass, 5), ve(r.initialSystem, 5), r.valid ? ve(r.systemMass, 5) : "等待冷却", r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-copper-mass",
  model: "铜氧化 · 开放与密闭的称量边界",
  goal: "先加热后冷却，区分固体增重和密闭体系总质量守恒",
  defaults: {
    mass: 1,
    oxygen: 200,
    system: 0,
    heat: 1
  },
  fields: [Ds("mass", "铜初始质量", .5, 2, .5, "g"), ca("system", "体系边界", [[0, "开放空气"], [1, "密闭纯氧"]]), Ds("oxygen", "密闭时初始 O₂ 体积", 25, 400, 25, "mL"), qs("heat", "加热", "加热", "不加热")],
  presets: [{
    label: "开放空气",
    values: {
      mass: 1,
      oxygen: 200,
      system: 0,
      heat: 1
    }
  }, {
    label: "密闭氧不足",
    values: {
      system: 1,
      oxygen: 50
    }
  }, {
    label: "密闭氧足量",
    values: {
      system: 1,
      oxygen: 400
    }
  }, {
    label: "不加热对照",
    values: {
      heat: 0
    }
  }],
  steps: ["先确定称量边界，容器皮重统一50.000g", "开始加热，观察铜由红色逐渐变黑", "经过移除热源与冷却阶段后再读取天平", "比较固体增重与开放/密闭体系总质量"],
  principle: "2Cu + O₂ → 2CuO。固体增加的质量来自结合的氧。开放体系可从外界获得氧；密闭体系内部物质相互转化，但包含全部反应物和产物的总质量不变。",
  limitation: "取主产物CuO、开放时空气氧足量和密闭时初始纯氧；忽略Cu₂O、表面钝化、泄漏、容器吸附及热浮力。加热、移样和冷却时序是演示，不表示真实时间或加热到恒重的完整操作；称量只在演示完成后开放。",
  source: "https://edu.rsc.org/download?ac=500949",
  headers: ["Cu初始/g", "体系", "初始O2/mL", "加热", "演示进度/%", "Cu剩/g", "CuO/g", "结合氧/g", "固体/g", "体系初始/g", "冷却后体系/g", "阶段"]
}, x7, p7);

export { kh, x7, p7 };
