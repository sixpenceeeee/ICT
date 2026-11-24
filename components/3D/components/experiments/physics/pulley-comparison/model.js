// 仿真模型与实验配置：用定滑轮和动滑轮提升相同重物的对照 (pulley-comparison)
import { Js, xu } from "../../../_shared/runtime.js";

function dg(e, s) {
  const r = e * xu;
  return {
    weight: r,
    height: s,
    fixed: {
      force: r,
      distance: s,
      work: r * s
    },
    moving: {
      force: r / 2,
      distance: s * 2,
      work: r * s
    }
  };
}
const yf = e => dg(e.mass / 1e3, e.height / 100);
export const experimentConfig = {
  id: "pulley-comparison",
  defaults: {
    mass: 500,
    height: 20
  },
  camera: [3.8, 4.3, 11.3],
  target: [-.1, 2.25, 0],
  model: "滑轮比较 · 同负载同提升高度",
  goal: "让定滑轮和动滑轮提升相同负载到相同高度，比较拉力、自由端位移和功",
  fields: [Js("mass", "每组负载质量", 100, 1e3, 50, "g"), Js("height", "两组共同提升高度", 0, 30, 1, "cm")],
  presets: [{
    label: "同高20cm",
    values: {
      mass: 500,
      height: 20
    }
  }, {
    label: "提升到30cm",
    values: {
      mass: 500,
      height: 30
    }
  }, {
    label: "负载加倍",
    values: {
      mass: 1e3,
      height: 20
    }
  }, {
    label: "零位移",
    values: {
      mass: 500,
      height: 0
    }
  }],
  steps: ["左右装置悬挂相同负载；左定滑轮、右动滑轮", "向下拖左测力计或向上提右测力计，两组保持同一提升高度", "分别读取F与自由端位移s，比较动滑轮是否省力", "计算两组Fs，并与同一mgh比较，理解省力不省功"],
  principle: "理想定滑轮改变施力方向，F=mg、s=h；理想动滑轮由两段绳承重，F=mg/2、s=2h。相同质量提升同一高度，两组输入功均为Fs=mgh。",
  limitation: "准静态取样，忽略滑轮、绳和测力计质量及摩擦，绳不可伸长；测力计为固定外接点的静态读数器。右组没有额外定滑轮，因此自由端向上提；不能将它说成向下拉也能提升。无真实手臂、加速度、刚体接触或耗散，1m=2场景单位。",
  source: "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines",
  result: e => {
    const s = yf(e);
    return {
      title: "两组输入功相等",
      value: `${s.fixed.work.toFixed(3)} J`,
      details: [`定：${s.fixed.force.toFixed(3)} N × ${(s.fixed.distance * 100).toFixed(0)} cm`, `动：${s.moving.force.toFixed(3)} N × ${(s.moving.distance * 100).toFixed(0)} cm`, `均提升 ${e.height} cm；定滑轮下拉，动滑轮上提`]
    };
  },
  headers: ["负载/g", "共同提升高度/cm", "定滑轮拉力/N", "定自由端/cm", "动滑轮拉力/N", "动自由端/cm", "定输入功/J", "动输入功/J"],
  record: e => {
    const s = yf(e);
    return [e.mass, e.height, s.fixed.force.toFixed(4), (s.fixed.distance * 100).toFixed(2), s.moving.force.toFixed(4), (s.moving.distance * 100).toFixed(2), s.fixed.work.toFixed(4), s.moving.work.toFixed(4)].map(String);
  }
};

export { dg, yf };
