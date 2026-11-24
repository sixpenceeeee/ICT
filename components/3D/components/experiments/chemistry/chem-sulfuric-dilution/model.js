// 仿真模型与实验配置：浓硫酸的稀释 (chem-sulfuric-dilution)
import { At, Ue, __createChemConfigV2, lt, ms } from "../../../_shared/runtime.js";

function A5(e, s = 10) {
  const r = Ue(s),
    o = e.order === 0 && e.stir === 1 && e.slow === 1;
  return {
    progress: r,
    correct: o,
    transfer: At(r / .8),
    mix: r * (e.stir === 1 ? 1 : .3),
    value: r === 0 ? "先辨认烧杯中是水还是酸" : e.order === 1 ? "错误顺序：局部过热、飞溅风险" : e.slow ? e.stir ? "酸缓慢入水并搅拌，分散放热" : "未搅拌，局部积热" : "加入过快，热量来不及散去",
    details: ["将浓硫酸沿器壁缓慢加入水中，不把水倒入浓硫酸", "稀释放热，搅拌并待冷却后再进行定容等操作", "只展示热分布趋势，不输出温度峰值、焓或体积简单相加的读数"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-sulfuric-dilution",
  title: "浓硫酸稀释 · 顺序与搅拌",
  goal: "比较加液顺序、速度和搅拌，观察局部积热与分散",
  controls: [ms("order", "加入顺序", ["酸加入水", "水加入酸"], 0), lt("slow", "缓慢加入"), lt("stir", "玻璃棒搅拌")],
  trial: A5,
  steps: ["确认烧杯初装液体，选择酸入水或错误的水入酸对照", "选择缓慢加入和搅拌条件", "演示加液与热区分布；错误顺序仅示意风险，不提供真实操作配方", "待冷却后再作后续操作，记录正确顺序与原因"],
  principle: "浓硫酸与水混合强烈放热。应将酸缓慢加入较多的水中并持续搅拌，使热量分散；反向加水可导致局部水层过热、沸腾及飞溅。",
  limitation: "热区颜色仅是定性示意，不代表溶液染色或真实温度。未解混合焓、浓度、热传导和体积收缩，不提供虚构的温度峰值或配制计算。",
  source: "https://www.lp.uni-goettingen.de/get/text/2575",
  presets: [{
    label: "酸入水并搅拌",
    values: {
      order: 0,
      slow: 1,
      stir: 1
    }
  }, {
    label: "错误顺序",
    values: {
      order: 1
    }
  }, {
    label: "加入过快",
    values: {
      order: 0,
      slow: 0
    }
  }, {
    label: "未搅拌",
    values: {
      order: 0,
      slow: 1,
      stir: 0
    }
  }]
});

export { A5 };
