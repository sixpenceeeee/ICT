// 仿真模型与实验配置：检验粗盐溶液中的硫酸根离子 (chem-sulfate-test)
import { C5, E0, __createChemConfigV2, lt, ms } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-sulfate-test",
  title: "粗盐硫酸根 · 酸化排除干扰",
  goal: "对比硫酸盐、碳酸盐和NaCl样品，明确盐酸酸化的作用",
  controls: [ms("sample", "已知对照样品", ["NaCl + Na₂SO₄", "NaCl + Na₂CO₃", "纯NaCl"], 0), lt("acid", "先用稀HCl酸化"), lt("barium", "再加BaCl₂")],
  trial: C5,
  steps: ["将粗盐溶解得到待检液，选择已知对照组成", "先加足量稀盐酸，若有碳酸根则排气", "再加BaCl₂，观察酸性条件下是否出现白色沉淀", "与未酸化的碳酸盐样品比较，记录假阳性原因"],
  principle: "Ba²⁺ + SO₄²⁻ → BaSO₄↓。BaCO₃也为白色沉淀，但遇酸可溶并放出CO₂；先用盐酸酸化可排除这一干扰。",
  limitation: "仅包含列出的硫酸盐/碳酸盐/NaCl对照，不能据此排除所有未知离子。未解沉淀平衡和检出限，不给硫酸根浓度；不以硫酸酸化。",
  source: E0 + "experiments/what-are-the-dissolved-solids-in-seawater/1785.article",
  presets: [{
    label: "硫酸根阳性",
    values: {
      sample: 0,
      acid: 1,
      barium: 1
    }
  }, {
    label: "干扰已排除",
    values: {
      sample: 1,
      acid: 1
    }
  }, {
    label: "未排干扰",
    values: {
      sample: 1,
      acid: 0
    }
  }, {
    label: "NaCl空白",
    values: {
      sample: 2
    }
  }]
});
