// 仿真模型与实验配置：测量提升物体所做的功 (lifting-work)
import { no, pn } from "../../../_shared/runtime.js";

function Cg(e, s) {
  const r = e * pn;
  return {
    force: r,
    work: r * s,
    height: s
  };
}
const Gn = e => Cg(e.mass / 1e3, e.height / 100);
export const experimentConfig = {
  id: "lifting-work",
  defaults: {
    mass: 500,
    height: 30
  },
  camera: [3.8, 4.5, 9.5],
  target: [-.35, 2.1, 0],
  model: "提升物体 · 恒力做功",
  goal: "竖直匀速提升物体，测出拉力与位移，比较做功随质量和高度的变化",
  fields: [no("mass", "物体质量", 100, 2e3, 50, "g"), no("height", "竖直提升高度", 0, 60, 1, "cm")],
  presets: [{
    label: "500 g 提升30 cm",
    values: {
      mass: 500,
      height: 30
    }
  }, {
    label: "质量加倍",
    values: {
      mass: 1e3,
      height: 30
    }
  }, {
    label: "高度加倍",
    values: {
      mass: 500,
      height: 60
    }
  }, {
    label: "零位移",
    values: {
      mass: 500,
      height: 0
    }
  }],
  steps: ["把物体置于零高度，读取竖直悬挂的测力计", "拖动物体或测力计向上，选择匀速提升的高度", "用测力计拉力乘竖直位移，计算 W=Fh", "保持高度或质量不变，比较另一条件变化时的功"],
  principle: "竖直匀速提升时合力为零、拉力 F=mg。向上拉力做正功 W=Fh=mgh，重力做负功 −mgh；物体重力势能增加 mgh。",
  limitation: "展示匀速提升过程的采样状态，吊绳/测力计质量及空气阻力忽略，不模拟启动和停止的加速度。上方提升机构为位移控制装置，不计算电机电耗。零高度时拉力仍用于悬挂物体，但该段位移和做功为零。",
  source: "https://openstax.org/books/college-physics-2e/pages/7-1-work-the-scientific-definition",
  result: e => ({
    title: "向上拉力做功",
    value: `${Gn(e).work.toFixed(3)} J`,
    details: [`拉力 ${Gn(e).force.toFixed(3)} N`, `上升 ${e.height} cm · 重力功 ${(-Gn(e).work).toFixed(3)} J`]
  }),
  headers: ["物体质量/g", "提升高度/cm", "拉力/N", "拉力做功/J", "重力做功/J"],
  record: e => [String(e.mass), String(e.height), Gn(e).force.toFixed(4), Gn(e).work.toFixed(4), (-Gn(e).work).toFixed(4)]
};

export { Cg, Gn };
