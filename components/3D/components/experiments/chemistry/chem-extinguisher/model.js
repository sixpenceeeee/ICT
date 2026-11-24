// 仿真模型与实验配置：简易灭火器的设计与制作 (chem-extinguisher)
import { Cr, Ue, aa, qs, so, ve } from "../../../_shared/runtime.js";

function Ah(e, s = 10) {
  const r = Ue(s),
    o = e.acid === 1 && e.bicarbonate === 1,
    a = o && e.aim === 1;
  return {
    progress: r,
    gas: o,
    works: a,
    flow: o && r > .12 && r < .82,
    extinguished: a && r >= .65,
    stage: r === 0 ? "等待混合并观察" : o ? e.aim !== 1 ? "已产气但未导向火焰 · 对照仍燃烧" : r < .65 ? "无色 CO₂ 导向烛焰 · 现象进程示意" : "烛焰熄灭 · 不代表真实灭火器性能" : "缺少酸或碳酸氢钠 · 无所示产气"
  };
}
const g7 = (e, s) => {
  const r = Ah(e, s);
  return {
    title: "小苏打 / 醋酸 · 产气灭烛",
    value: r.progress === 0 ? "等待开始演示" : r.extinguished ? "烛焰已熄灭" : "烛焰仍在燃烧",
    details: [r.stage, "CO₂ 无色，不把可见白雾当成二氧化碳", "灭烛过程定性示意，不推算灭火压力、流量或用量"]
  };
};
const j7 = (e, s) => {
  const r = Ah(e, s);
  return [Cr(e.acid), Cr(e.bicarbonate), Cr(e.aim), ve(r.progress * 100, 0), r.extinguished ? "熄灭" : "仍燃烧", r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-extinguisher",
  model: "简易灭火器 · 小苏打/醋酸产气灭烛",
  goal: "比较有无原料和导气方向，理解产气与灭烛现象的关系",
  defaults: {
    acid: 1,
    bicarbonate: 1,
    aim: 1
  },
  fields: [qs("acid", "醋酸溶液"), qs("bicarbonate", "碳酸氢钠"), qs("aim", "导向烛焰", "导向", "偏离")],
  presets: [{
    label: "完整演示",
    values: {
      acid: 1,
      bicarbonate: 1,
      aim: 1
    }
  }, {
    label: "缺少酸",
    values: {
      acid: 0
    }
  }, {
    label: "缺少小苏打",
    values: {
      bicarbonate: 0
    }
  }, {
    label: "导气偏离",
    values: {
      aim: 0
    }
  }],
  steps: ["本例为小苏打与醋酸的产气灭烛模型", "选择原料条件并将导气管朝向或偏离蜡烛", "播放产气过程，观察烛焰变化", "记录对照，不把定性动画当作灭火器性能测试"],
  principle: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑。CO₂一般不支持烛焰燃烧；导向烛焰可使其周围氧气供应不足，从而熄灭。",
  limitation: "本例仅针对烛焰，未涵盖金属火灾或真实消防器材。产气、输送和灭烛时刻是定性演示，没有求解CO₂浓度、流量、压力或实际灭火阈值；不提供压力容器制作方案。",
  source: "https://www.acs.org/education/whatischemistry/adventures-in-chemistry/experiments/flame-out.html",
  headers: ["醋酸", "NaHCO3", "导向烛焰", "演示进度/%", "烛焰", "阶段"]
}, g7, j7);

export { Ah, g7, j7 };
