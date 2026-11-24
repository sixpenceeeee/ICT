// 仿真模型与实验配置：滑轮组的绕绳方式与承重段数 (pulley-block)
import { a0, ug, xg } from "../../../_shared/runtime.js";

function hg(e, s, r) {
  const o = e * ug,
    a = o / s,
    n = s * r;
  return {
    strands: s,
    weight: o,
    force: a,
    height: r,
    distance: n,
    inputWork: a * n,
    usefulWork: o * r
  };
}
const wf = e => hg(e.mass / 1e3, e.strands === 0 ? 2 : 3, e.height / 100);
export const experimentConfig = {
  id: "pulley-block",
  defaults: {
    mass: 600,
    strands: 0,
    height: 10
  },
  camera: [3.6, 4.6, 10.7],
  target: [-.25, 2.35, 0],
  model: "滑轮组 · 固定绳端与承重段数",
  goal: "改变固定绳端的位置，比较两段和三段承重时的拉力、拉绳方向与位移",
  fields: [a0("mass", "被提升物体质量", 200, 1200, 100, "g"), {
    ...a0("strands", "穿绳方式", 0, 1, 1, ""),
    options: [{
      value: 0,
      label: "2段承重 · 固定端在上架"
    }, {
      value: 1,
      label: "3段承重 · 固定端在随动架"
    }]
  }, a0("height", "物体提升高度", 0, 25, 1, "cm")],
  presets: [{
    label: "两段承重",
    values: {
      mass: 600,
      strands: 0,
      height: 10
    }
  }, {
    label: "三段承重",
    values: {
      mass: 600,
      strands: 1,
      height: 10
    }
  }, {
    label: "同样重物升高",
    values: {
      mass: 600,
      strands: 1,
      height: 20
    }
  }, {
    label: "负载加倍",
    values: {
      mass: 1200,
      strands: 1,
      height: 10
    }
  }],
  steps: ["先选两段承重，沿绳路找到上架固定端、动滑轮与定滑轮", "向下拖动测力计，记录提升高度和拉绳距离", "切换三段承重，确认绳头改接到随动架；此时向上提自由端", "比较 F=G/n 与 s=nh，记录两种穿绳方式的输入功"],
  principle: "轻绳、无摩擦滑轮中各处张力相等。随动组件受到 n 段绳的向上拉力，匀速提升时 nF=mg。绳长不变要求自由端移动 s=nh，因此 Fs=mgh，省力不省功。承重段数由绳路和固定端位置决定，不能仅数滑轮数量。",
  limitation: "两种可选的完整穿绳结构，并非任意自由接线。忽略轮/架质量、绳重、轴阻与加速度；切换方式代表重新组装。三段结构将负载挂在三个向上拉力的合力作用线下，避免额外翻转力矩。定/动轮的外观尺寸相同，不等于承重段数相同。",
  source: xg,
  result: e => {
    const s = wf(e);
    return {
      title: `${s.strands} 段承重`,
      value: `拉力 ${s.force.toFixed(3)} N`,
      details: [`负载重力 ${s.weight.toFixed(3)} N · 机械利益 ${s.strands}`, `提升 ${e.height} cm · 自由端 ${(s.distance * 100).toFixed(0)} cm`, `输入功 = 有用功 = ${s.inputWork.toFixed(4)} J`]
    };
  },
  headers: ["物体质量/g", "穿绳方式", "承重绳段数", "提升高度/cm", "自由端拉力/N", "自由端位移/cm", "输入功/J", "有用功/J"],
  record: e => {
    const s = wf(e);
    return [String(e.mass), e.strands ? "固定端在随动架" : "固定端在上架", String(s.strands), String(e.height), s.force.toFixed(4), (s.distance * 100).toFixed(2), s.inputWork.toFixed(5), s.usefulWork.toFixed(5)];
  }
};

export { hg, wf };
