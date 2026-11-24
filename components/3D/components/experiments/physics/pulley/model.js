// 仿真模型与实验配置：研究定滑轮和动滑轮的特点 (pulley)
import { Xa, ft, h0, io, lo } from "../../../_shared/runtime.js";

function X0(e, s, r) {
  const o = s ? 2 : 1,
    a = e * h0 / o,
    n = r / o;
  return {
    strands: o,
    force: a,
    height: n,
    inputWork: a * r,
    outputWork: e * h0 * n
  };
}
export const experimentConfig = lo({
  id: "pulley",
  defaults: {
    mass: 500,
    distance: 20,
    mode: 0
  },
  camera: [4, 4, 9.7],
  target: [-.35, 1.9, 0],
  model: "定滑轮与动滑轮 · 功的比较",
  goal: "拉动同样长度的绳，比较两种滑轮的拉力和提升高度",
  fields: [ft("mass", "物体质量", 100, 1e3, 50, "g"), ft("distance", "自由端移动距离", 0, 70, 1, "cm"), Xa("mode", "记录对象", ["定滑轮", "动滑轮"])],
  presets: [{
    label: "定滑轮",
    values: {
      mass: 500,
      distance: 40,
      mode: 0
    }
  }, {
    label: "动滑轮",
    values: {
      mass: 500,
      distance: 40,
      mode: 1
    }
  }, {
    label: "加重物体",
    values: {
      mass: 1e3,
      distance: 40,
      mode: 1
    }
  }],
  steps: ["左右分别是定滑轮和动滑轮，悬挂相同质量", "向下拖动左侧自由绳端，两组同步拉动同样绳长", "点击滑轮或下方按钮选择记录对象", "记录拉力、绳端距离和提升高度，比较输入功与有用功"],
  principle: "理想定滑轮 F=G，s=h；理想动滑轮有两段绳承重，F=G/2，s=2h。两者均满足 Fs=Gh，省力不省功。",
  limitation: "忽略滑轮、绳的质量与摩擦，绳不可伸长，运动准静态。右组自由端向上提，不含额外改变方向的定滑轮；不模拟加速度和机械效率损失。",
  source: io("9-5-simple-machines"),
  result: e => {
    const s = X0(e.mass / 1e3, !!e.mode, e.distance / 100);
    return {
      title: e.mode ? "动滑轮" : "定滑轮",
      value: `拉力 ${s.force.toFixed(3)} N`,
      details: [`提升 ${(s.height * 100).toFixed(1)} cm · 承重绳 ${s.strands} 段`, `输入功 = 有用功 = ${s.inputWork.toFixed(3)} J`]
    };
  },
  observations: [{
    label: "拉力/N",
    read: e => X0(e.mass / 1e3, !!e.mode, e.distance / 100).force.toFixed(3)
  }, {
    label: "提升高度/cm",
    read: e => (X0(e.mass / 1e3, !!e.mode, e.distance / 100).height * 100).toFixed(1)
  }, {
    label: "输入功/J",
    read: e => X0(e.mass / 1e3, !!e.mode, e.distance / 100).inputWork.toFixed(3)
  }]
});

export { X0 };
