// 仿真模型与实验配置：碘化铅的溶解与冷却结晶 (chem-golden-rain)
import { At, Ks, Lo, Ue, Vl, bo, ro, ue } from "../../../_shared/runtime.js";

function vh(e, s = 10) {
  const r = Ue(s),
    o = .044 * e.volume / 100,
    a = .41 * e.volume / 100;
  let n = 0;
  e.cycle === 1 && (n = At(r * 2)), e.cycle === 2 && (n = r < .45 ? At((r - .1) / .35) : 1 - At((r - .55) / .45)), n < 1e-10 ? n = 0 : 1 - n < 1e-10 && (n = 1);
  const i = Math.max(0, e.mass - o),
    l = Math.max(0, e.mass - a),
    c = i + (l - i) * n,
    d = e.mass - c;
  return {
    progress: r,
    hot: n,
    solid: c,
    dissolved: d,
    coldCapacity: o,
    hotCapacity: a,
    total: e.mass,
    nLead: e.mass / bo.PbI2,
    nIodide: 2 * e.mass / bo.PbI2,
    quantitative: n === 0 || n === 1,
    stage: e.cycle === 0 ? "冷水端点 · 黄色沉淀" : n === 1 ? "热水参考端点 · 晶体溶解" : n === 0 ? "冷水参考端点 · 金黄色晶片" : e.cycle === 2 && r > .55 ? "冷却结晶 · 过渡为示意" : "水浴加热 · 过渡为示意"
  };
}
const K7 = (e, s) => {
  const r = vh(e, s);
  return {
    title: r.quantitative ? "参考端点的固体 PbI₂" : "温变 / 结晶过渡",
    value: r.quantitative ? `${ue(r.solid, 3)} g` : "过程示意",
    details: [r.stage, `总 PbI₂ 当量 ${ue(e.mass, 3)} g · 总液体 ${e.volume} mL`, r.quantitative ? `溶于水 ${ue(r.dissolved, 3)} g` : "中间温度不作定量溶解度读数", "参考溶解度：冷水 0.044 / 热水 0.41 g·(100mL)⁻¹"]
  };
};
const Q7 = (e, s) => {
  const r = vh(e, s);
  return [ue(e.mass, 3), String(e.volume), ["冷水混合", "加热至热水端点", "加热后冷却"][e.cycle], ue(r.progress * 100, 0), r.quantitative ? ue(r.solid, 5) : "过渡示意", r.quantitative ? ue(r.dissolved, 5) : "过渡示意", r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-golden-rain",
  model: "碘化铅 · 热溶冷析",
  goal: "比较冷水沉淀、热水溶解和冷却结晶，区分物质总量与固体量",
  defaults: {
    mass: .2,
    volume: 100,
    cycle: 2
  },
  fields: [Ks("mass", "混合后 PbI₂ 总当量", .1, .3, .05, "g"), Ks("volume", "混合后液体总体积", 100, 200, 50, "mL"), Vl("cycle", "观察过程", [[0, "冷水混合"], [1, "加热溶解"], [2, "加热后冷却"]])],
  presets: [{
    label: "热溶冷析",
    values: {
      mass: .2,
      volume: 100,
      cycle: 2
    }
  }, {
    label: "只看沉淀",
    values: {
      cycle: 0
    }
  }, {
    label: "热水溶解",
    values: {
      cycle: 1
    }
  }, {
    label: "加倍用水",
    values: {
      volume: 200,
      cycle: 2
    }
  }],
  steps: ["观察两种溶液混合后的黄色 PbI₂ 固体", "选择加热过程，观察晶体溶入水形成无色溶液", "选择加热后冷却，观察金黄色片状晶体析出、沉降", "记录冷 / 热参考端点的固体和溶解量，核对总量不变"],
  principle: "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃。PbI₂ 在热水中比冷水中更易溶解；热溶液冷却时可析出金黄色片状晶体。沉淀形成与随后重结晶的观察阶段不同。",
  limitation: "按恰好化学计量混合，总当量包含固体与溶解态。采用UCSD示教资料冷/热水参考溶解度0.044/0.41g每100mL，不擅自给未标定端点指定精确温度；中间过程只示意，不报告定量溶解度。忽略离子强度、络合、蒸发和晶粒生长动力学。",
  source: "https://www-chem.ucsd.edu/undergraduate/teaching-labs/demos/demo35",
  headers: ["PbI2总当量/g", "总液量/mL", "过程", "演示进度/%", "固体PbI2/g", "溶解PbI2当量/g", "阶段"]
}, K7, Q7);

export { vh, K7, Q7 };
