// 仿真模型与实验配置：硫酸与氢氧化钡反应中的中和与沉淀 (chem-barium-neutralization)
import { E0, Tr, Ue, __createChemConfigV2 } from "../../../_shared/runtime.js";

const G2 = 1e-9;
function iu(e, s = 10) {
  const r = Ue(s),
    o = e.acid * r,
    a = Math.min(o, e.base),
    n = e.base - a,
    i = o - a,
    l = 2 * i,
    c = 2 * n;
  return {
    progress: r,
    extent: a,
    ba: n,
    so4: i,
    h: l,
    oh: c,
    precipitate: a * .233383,
    water: 2 * a,
    value: r === 0 ? "等待滴入稀硫酸" : o < e.base - G2 ? "碱过量" : o > e.base + G2 ? "酸过量" : "恰好反应（理想计量）",
    details: [`BaSO₄沉淀 ${(a * .233383).toFixed(4)} g · 生成水 ${(2 * a).toFixed(3)} mmol`, `液相 Ba²⁺ ${n.toFixed(3)}、SO₄²⁻ ${i.toFixed(3)}、H⁺ ${l.toFixed(3)}、OH⁻ ${c.toFixed(3)} mmol`, "等当点附近导电性最低，过量酸或碱时回升；不标假电导率", "忽略溶解平衡、水自解离及硫酸第二步电离修正"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-barium-neutralization",
  title: "Ba(OH)₂ / H₂SO₄ · 离子去向",
  goal: "沿滴加进程观察沉淀、中和以及等当点前后的剩余离子",
  controls: [Tr("base", "初始Ba(OH)₂", .5, 2, .5, 1, "mmol"), Tr("acid", "总滴入H₂SO₄", 0, 4, .5, 1, "mmol")],
  trial: iu,
  steps: ["烧杯中先装已知量Ba(OH)₂溶液，辨认滴定管和电极", "设定总加酸量并开始滴加演示", "观察白色BaSO₄沉淀，查看液相离子数目示意", "比较碱过量、恰好反应和酸过量三种状态"],
  principle: "Ba²⁺ + SO₄²⁻ → BaSO₄↓；2H⁺ + 2OH⁻ → 2H₂O。两种离子对同时从溶液中去除。过量酸或碱留下可移动离子，使导电性回升。",
  limitation: "取完全电离、中和和沉淀的理想计量；忽略BaSO₄微溶、硫酸氢根和水自解离，不声称等当点真实电导率为零。不虚构电导率、pH和灯亮度数值。球组只展示离子去向，不按实际粒子数量缩放。",
  source: E0 + "exhibition-chemistry/shocking-revelations-a-conductometric-titration/4014797.article",
  presets: [{
    label: "碱过量",
    values: {
      base: 1,
      acid: .5
    }
  }, {
    label: "等当点",
    values: {
      base: 1,
      acid: 1
    }
  }, {
    label: "酸过量",
    values: {
      base: 1,
      acid: 2
    }
  }],
  metrics: [["precipitate", "BaSO4/g", 5], ["ba", "Ba2+/mmol", 4], ["so4", "SO4/mmol", 4], ["h", "H+/mmol", 4], ["oh", "OH-/mmol", 4], ["water", "生成水/mmol", 4]]
});

export { G2, iu };
