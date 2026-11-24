// 仿真模型与实验配置：长颈漏斗制取二氧化碳的液封条件 (chem-co2-funnel)
import { E0, Ue, __createChemConfigV2, lt, ms } from "../../../_shared/runtime.js";

function E5(e, s = 10) {
  const r = Ue(s),
    o = e.acid === 1,
    a = e.depth === 1,
    n = o && a && e.sealed === 1;
  return {
    progress: r,
    gas: o,
    works: n,
    value: r === 0 ? "检查漏斗下端与液面的关系" : o ? e.sealed ? a ? "液封有效，CO₂经导气管进入接收瓶" : "漏斗下端露出液面，气体由漏斗逸出" : "塞口漏气" : "未加酸，无所示产气",
    details: ["CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑", "长颈漏斗下口必须浸入液面以下；导气管进口在液面以上", "本项研究液封与收集路径，不预测泄漏分流比例或CO₂检验含量"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-co2-funnel",
  title: "CO₂长颈漏斗 · 液封条件",
  goal: "调整漏斗管口与液面的关系，比较正确导气和漏气路径",
  controls: [ms("depth", "漏斗下端位置", ["露出液面", "浸入液面"]), lt("sealed", "塞口密封"), lt("acid", "稀盐酸")],
  trial: E5,
  steps: ["辨认发生瓶内CaCO₃、盐酸液面和长颈漏斗下口", "点击漏斗切换下端浸入或露出液面", "开始产气，观察导管与漏斗两条可能路径", "对比塞口漏气，说明液封与密封的作用不同"],
  principle: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑。漏斗下口浸液构成液封，导气管进口在液面以上，使生成气体沿导管收集。",
  limitation: "定性比较通路，未求解漏气比例、液封压差和气体纯度；短管接收瓶取向上排空气，出口接尾气收集，不把无色CO₂画成有色烟。",
  source: E0 + "experiments/generating-collecting-and-testing-gases/693.article",
  presets: [{
    label: "液封正确",
    values: {
      depth: 1,
      sealed: 1,
      acid: 1
    }
  }, {
    label: "漏斗露口",
    values: {
      depth: 0
    }
  }, {
    label: "塞口漏气",
    values: {
      sealed: 0
    }
  }, {
    label: "无酸",
    values: {
      acid: 0
    }
  }]
});

export { E5 };
