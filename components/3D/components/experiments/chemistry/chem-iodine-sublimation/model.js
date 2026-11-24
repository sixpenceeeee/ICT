// 仿真模型与实验配置：观察碘的升华与凝华 (chem-iodine-sublimation)
import { At, Cr, Ue, aa, ca, qs, so, ve } from "../../../_shared/runtime.js";

function Oh(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1,
    a = o ? .65 * At(r / .65) : 0,
    n = e.cold === 1 ? a * .72 : e.cycle === 1 ? a * At((r - .6) / .4) : 0;
  return {
    progress: r,
    solid: 1 - a,
    vapour: a - n,
    deposit: n,
    stage: r === 0 ? "紫黑色固体碘 · 等待观察" : o ? e.cycle === 1 && r > .6 ? "停止加热冷却 · 碘蒸气凝华" : e.cold === 1 ? "紫色碘蒸气遇冷，在冷面形成固体" : "水浴加热 · 紫色碘蒸气可见" : "常温挥发缓慢，本演示尺度内无显著变化"
  };
}
const k7 = (e, s) => {
  const r = Oh(e, s);
  return {
    title: "同一物质的升华与凝华",
    value: r.deposit > .001 ? "冷面有紫黑色晶体" : r.vapour > .001 ? "紫色碘蒸气" : "固体碘",
    details: [r.stage, "I₂(s) ⇌ I₂(g)，没有生成另一种物质", "本例80°C水浴，不把碘说成永远不会熔化", "蒸气与晶体分布为示意，不输出实际气相含量"]
  };
};
const A7 = (e, s) => {
  const r = Oh(e, s);
  return [Cr(e.heat), Cr(e.cold), e.cycle === 1 ? "加热后冷却" : "加热观察", ve(r.progress * 100, 0), r.deposit > .001 ? "有冷面晶体" : "未见明显沉积", r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-iodine-sublimation",
  model: "碘升华 · 紫色蒸气与冷面凝华",
  goal: "在低于熔点的水浴中观察蒸气及冷面晶体，比较加热/冷却条件",
  defaults: {
    heat: 1,
    cold: 1,
    cycle: 0
  },
  fields: [qs("heat", "80°C 水浴", "加热", "不加热"), qs("cold", "表面冷却", "冰冷面", "无冰对照"), ca("cycle", "观察过程", [[0, "加热观察"], [1, "加热后冷却"]])],
  presets: [{
    label: "升华与凝华",
    values: {
      heat: 1,
      cold: 1,
      cycle: 0
    }
  }, {
    label: "无冰对照",
    values: {
      cold: 0
    }
  }, {
    label: "加热后冷却",
    values: {
      cold: 0,
      cycle: 1
    }
  }, {
    label: "常温观察",
    values: {
      heat: 0
    }
  }],
  steps: ["观察紫黑色固体碘与覆盖观察面", "选择80°C水浴，观察紫色碘蒸气", "比较冰冷面与无冰对照的晶体沉积", "停止加热后冷却，识别凝华和物理变化"],
  principle: "I₂(s) ⇌ I₂(g)。固体碘可以升华，紫色碘蒸气在较冷表面可凝华为固体；前后都是I₂。碘也能熔化，本例水浴温度低于其熔点，不能据本演示断言碘永不熔化。",
  limitation: "相态分布和沉积速度是归一化形态示意，不是蒸气压、扩散或真实质量分数。常温也有挥发，只表示本观察尺度无显著变化；无冰时沉积不明显，不表示凝华绝对为零。10s不是真实实验用时。",
  source: "https://edu.rsc.org/exhibition-chemistry/sublimation-of-iodine/2000060.article",
  headers: ["加热", "冰冷面", "过程", "演示进度/%", "冷面观察", "阶段"]
}, k7, A7);

export { Oh, k7, A7 };
