// 仿真模型与实验配置：过氧化钠吸收二氧化碳并放出氧气 (chem-peroxide-co2)
import { Cr, Ds, Jc, Ue, Zt, aa, ns, qs, so, ve } from "../../../_shared/runtime.js";

function Rh(e, s = 10) {
  const r = Ue(s),
    o = e.flow === 1 ? Jc(e.co2) * r : 0,
    a = e.mass / Zt.Na2O2,
    n = Math.min(a, o),
    i = n / 2,
    l = o - n;
  return {
    progress: r,
    delivered: o,
    extent: n,
    oxygen: i,
    co2Left: l,
    oxygenVolume: ns(i),
    co2Volume: ns(l),
    outletVolume: ns(i + l),
    remaining: (a - n) * Zt.Na2O2,
    carbonate: n * Zt.Na2CO3,
    pure: i > 0 && l < 1e-10,
    stage: r === 0 ? "等待通入干燥 CO₂" : e.flow !== 1 ? "未通气 · 不发生所示反应" : r < 1 ? "吸收 CO₂并释放 O₂ · 淡黄色固体逐渐变白" : l > 1e-10 ? "出口为 O₂ / CO₂ 混合气" : "所通 CO₂ 已消耗 · 出口为理想 O₂"
  };
}
const F7 = (e, s) => {
  const r = Rh(e, s);
  return {
    title: "吸收 CO₂ 与释放 O₂ · 理论干气",
    value: `O₂ ${ve(r.oxygenVolume, 1)} mL`,
    details: [r.stage, `出口共 ${ve(r.outletVolume, 1)} mL，其中未反应 CO₂ ${ve(r.co2Volume, 1)} mL`, `Na₂CO₃ ${ve(r.carbonate)} g · 剩余 Na₂O₂ ${ve(r.remaining)} g`, e.test === 0 ? "未进行余气取样检验" : r.progress < 1 ? "完成后取样检验" : r.pure ? "理想纯氧取样：带火星木条复燃" : "混合气：不据此保证木条复燃", "25°C、101.325kPa；已排初始空气，忽略副反应及气体溶解"]
  };
};
const I7 = (e, s) => {
  const r = Rh(e, s);
  return [ve(e.mass, 2), String(e.co2), Cr(e.flow), ve(r.progress * 100, 0), ve(r.oxygenVolume, 4), ve(r.co2Volume, 4), ve(r.outletVolume, 4), ve(r.carbonate, 5), ve(r.remaining, 5), e.test ? r.pure ? "理想纯氧可复燃" : "混合气或无氧，不保证复燃" : "未取样", r.stage];
};
export const experimentConfig = aa({
  ...so,
  camera: [4.6, 4.6, 13],
  id: "chem-peroxide-co2",
  model: "Na₂O₂ / CO₂ · 吸收与放氧的计量",
  goal: "改变固体和通入CO₂的量，区分生成氧气与出口混合气总体积",
  defaults: {
    mass: .5,
    co2: 100,
    flow: 1,
    test: 1
  },
  fields: [Ds("mass", "Na₂O₂ 初始质量", .25, 1, .25, "g"), Ds("co2", "通入干燥 CO₂ 总量", 25, 200, 25, "mL"), qs("flow", "CO₂ 供气", "通入", "停止"), qs("test", "完成后取样检验", "检验", "不检验")],
  presets: [{
    label: "CO₂ 完全消耗",
    values: {
      mass: .5,
      co2: 100,
      flow: 1,
      test: 1
    }
  }, {
    label: "CO₂ 过量",
    values: {
      mass: .25,
      co2: 200
    }
  }, {
    label: "固体增加",
    values: {
      mass: 1,
      co2: 100
    }
  }, {
    label: "不通气",
    values: {
      flow: 0
    }
  }],
  steps: ["确认干燥CO₂、Na₂O₂、干反应管和自由活塞收集器", "开始通气，观察淡黄色固体逐渐变白", "分别记录生成O₂、未反应CO₂和出口总体积", "比较CO₂过量条件，不把混合气直接当纯氧"],
  principle: "2Na₂O₂ + 2CO₂ → 2Na₂CO₃ + O₂。消耗1mol CO₂与1mol Na₂O₂可生成0.5mol O₂；CO₂过量时，出口同时含未反应CO₂与生成O₂。",
  limitation: "取干燥净反应及初始空气已排尽；忽略水参与、副反应、放热速率和管路死体积。气体按25°C、101.325kPa干气折算。纯氧支路的木条复燃仅定性，混合气没有氧浓度/复燃阈值模型，不承诺必然复燃。",
  source: "https://inldigitallibrary.inl.gov/sites/sti/sti/3693731.pdf",
  headers: ["Na2O2/g", "CO2输入/mL", "供气", "演示进度/%", "O2/mL", "出口CO2/mL", "出口总量/mL", "Na2CO3/g", "Na2O2剩/g", "取样检验", "阶段"]
}, F7, I7);

export { Rh, F7, I7 };
