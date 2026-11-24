// 仿真模型与实验配置：氯化氢的溶解与溶液酸性 (chem-hcl-fountain)
import { U2, __createChemConfigV2, lt, nu } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-hcl-fountain",
  title: "HCl喷泉 · 溶解与酸性",
  goal: "用石蕊变色与液位转移观察HCl溶解造成的减压",
  controls: [lt("sealed", "密封"), lt("trigger", "起始注水")],
  trial: (e, s) => nu(e, s, "hcl"),
  steps: U2,
  principle: "HCl极易溶于水，形成酸性溶液。瓶内气体减少，外界气压推动水进入倒置瓶；石蕊由紫色变红。",
  limitation: "预装气体为HCl，演示前已完成制备。本项不模拟制气配方、溶解热、解离活度、喷高或实际压力；水量在演示容器间守恒。",
  source: "https://edu.rsc.org/solubility/the-properties-of-hydrogen-chloride/834.article",
  presets: [{
    label: "完整条件",
    values: {
      sealed: 1,
      trigger: 1
    }
  }, {
    label: "漏气",
    values: {
      sealed: 0
    }
  }, {
    label: "不注水",
    values: {
      trigger: 0
    }
  }]
});
