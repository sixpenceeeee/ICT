// 仿真模型与实验配置：碱液吸收二氧化碳形成喷泉 (chem-co2-fountain)
import { U2, __createChemConfigV2, lt, ms, nu } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-co2-fountain",
  title: "CO₂喷泉 · 足量碱吸收版本",
  goal: "对比清水与足量NaOH吸收，认识耗气减压喷泉",
  controls: [ms("absorbent", "吸收液", ["清水对照", "足量NaOH溶液"]), lt("sealed", "密封"), lt("trigger", "起始注液")],
  trial: (e, s) => nu(e, s, "co2"),
  steps: U2,
  principle: "CO₂被足量NaOH溶液吸收，瓶内气体减少，外界大气压推动供液进入，形成喷泉。碱足量时CO₂ + 2NaOH → Na₂CO₃ + H₂O。",
  limitation: "明确选择NaOH吸收版本。清水溶解CO₂较有限，不保证明显喷泉；未解亨利定律、酸碱平衡或流体动力学。液位为守恒的形态演示，不作为实际吸收量和压力读数。足量碱条件下酚酞保持红色，不把吸收一部分CO₂等同于酸碱滴定终点。",
  source: "https://www.chem.indiana.edu/outreach/chemistry-demos/",
  presets: [{
    label: "碱液吸收",
    values: {
      absorbent: 1,
      sealed: 1,
      trigger: 1
    }
  }, {
    label: "清水对照",
    values: {
      absorbent: 0
    }
  }, {
    label: "漏气对照",
    values: {
      sealed: 0
    }
  }, {
    label: "未引发",
    values: {
      trigger: 0
    }
  }]
});
