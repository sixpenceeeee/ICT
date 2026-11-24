// 仿真模型与实验配置：石蜡的熔化 (chem-wax-melting)
import { At, Cr, Ds, Ue, aa, ca, qs, so, ve } from "../../../_shared/runtime.js";

function Eh(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 ? At((e.bath - 54) / 2) : 0,
    a = e.cycle === 1 ? r < .55 ? At(r / .45) : 1 - At((r - .55) / .45) : At(r / .8),
    n = o * a,
    i = n < 1e-9 ? "固态" : n > 1 - 1e-9 ? "液态" : "固液共存（形态示意）";
  return {
    progress: r,
    liquid: n,
    phase: i,
    stage: r === 0 ? "初始固态石蜡" : e.heat !== 1 ? "不加热对照" : e.bath <= 54 ? "水浴温度未超过所选样品熔化区间下限" : e.cycle === 1 && r > .55 ? "冷却凝固 · 仍为原物质" : n >= 1 ? "所选样品熔化成液体" : "受热熔化 · 不作量热读数"
  };
}
const w7 = (e, s) => {
  const r = Eh(e, s);
  return {
    title: "所选石蜡样品的可见相态",
    value: r.phase,
    details: [r.stage, `水浴设定 ${e.bath}°C；不是实时样品温度`, "示例取54–56°C级石蜡；不同牌号区间不同", "形态过渡不作熔化质量分数、潜热或真实用时读数"]
  };
};
const S7 = (e, s) => {
  const r = Eh(e, s);
  return [String(e.bath), Cr(e.heat), e.cycle === 1 ? "加热后冷却" : "加热观察", ve(r.progress * 100, 0), r.phase, r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-wax-melting",
  model: "石蜡熔化 · 水浴与可逆相变",
  goal: "比较水浴设定和加热/冷却条件，识别固液变化与物质身份不变",
  defaults: {
    bath: 70,
    heat: 1,
    cycle: 0
  },
  fields: [Ds("bath", "水浴设定温度", 40, 80, 5, "°C"), qs("heat", "加热", "加热", "不加热"), ca("cycle", "过程", [[0, "加热观察"], [1, "加热后冷却"]])],
  presets: [{
    label: "热水浴",
    values: {
      bath: 70,
      heat: 1,
      cycle: 0
    }
  }, {
    label: "低温水浴",
    values: {
      bath: 50
    }
  }, {
    label: "熔化后凝固",
    values: {
      bath: 70,
      cycle: 1
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }],
  steps: ["本例选择54–56°C级石蜡，不把它推广到所有石蜡", "选择水浴温度并开始观察固态样品", "比较50°C与70°C水浴，观察固液形态", "切换加热后冷却，确认凝固后仍为石蜡"],
  principle: "石蜡通常为多种烃的混合物，不同牌号具有不同熔化区间。受热由固态转为液态、冷却重新凝固属于物理变化，不生成新物质。",
  limitation: "选取文献中54–56°C级石蜡作为具体样品示例，54–56°C之间仅显示固液共存。水浴设定不是样品温度；没有热传导/潜热模型，不输出真实升温曲线、熔化质量分数或实际用时。可见体积忽略热膨胀和密度差。",
  source: "https://bioresources.cnr.ncsu.edu/wp-content/uploads/2020/02/1993.1.499.pdf",
  headers: ["水浴设定/°C", "加热", "过程", "演示进度/%", "可见相态", "阶段"]
}, w7, S7);

export { Eh, w7, S7 };
