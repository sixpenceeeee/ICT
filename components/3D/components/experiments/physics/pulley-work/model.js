// 仿真模型与实验配置：研究使用动滑轮是否省功 (pulley-work)
import { Rt, mn } from "../../../_shared/runtime.js";

function X5(e, s, r, o) {
  const a = e * mn,
    n = (e + s) * mn,
    i = (n - r) / 2,
    l = (n + r) / 2,
    c = a * o,
    d = s * mn * o,
    u = r * o,
    h = l * 2 * o,
    m = r * .08;
  return {
    loadWeight: a,
    totalWeight: n,
    fixedTension: i,
    pull: l,
    directWork: c,
    wheelPotential: d,
    frictionWork: u,
    inputWork: h,
    extraWork: h - c,
    freeTravel: 2 * o,
    axleTorque: m,
    guideTorque: -m
  };
}
const lf = e => X5(e.mass / 1e3, e.pulleyMass / 1e3, e.resistance, e.height / 100);
export const experimentConfig = {
  id: "pulley-work",
  defaults: {
    mass: 500,
    pulleyMass: 0,
    resistance: 0,
    height: 20
  },
  camera: [4.1, 4.6, 13.1],
  target: [.3, 2.55, 0],
  model: "动滑轮是否省功 · 与直接提升对照",
  goal: "提升同一负载到同一高度，核对牵引功，并逐项解释轮重和轴摩擦消耗的功",
  fields: [Rt("mass", "两组负载质量", 200, 1e3, 100, "g"), Rt("pulleyMass", "动轮与随动架质量", 0, 200, 50, "g"), Rt("resistance", "轴摩擦等效绳差 ΔT", 0, .8, .1, "N"), Rt("height", "共同提升高度", 0, 30, 1, "cm")],
  presets: [{
    label: "理想轻轮",
    values: {
      mass: 500,
      pulleyMass: 0,
      resistance: 0,
      height: 20
    }
  }, {
    label: "计入轮重",
    values: {
      mass: 500,
      pulleyMass: 200,
      resistance: 0,
      height: 20
    }
  }, {
    label: "再计轴摩擦",
    values: {
      mass: 500,
      pulleyMass: 200,
      resistance: .6,
      height: 20
    }
  }, {
    label: "提升到30cm",
    values: {
      mass: 500,
      pulleyMass: 0,
      resistance: 0,
      height: 30
    }
  }],
  steps: ["两组负载质量相同；左侧直接提升，右侧使用动滑轮", "拖负载或右侧测力计，读取共同高度h与右自由端位移2h", "先取轻轮无摩擦，比较mg×h与F×2h", "加入轮重与轴摩擦，分别核对增加的势能和耗散，不把省力说成省功"],
  principle: "理想动滑轮F=mg/2、s=2h，所以输入功Fs=mgh，与直接提升相同。计入随动质量mp和轴摩擦时，拉端张力T右与固定端T左满足T右+T左=(m+mp)g、T右−T左=ΔT。输入功=负载势能mgh+随动架势能mpgh+摩擦功ΔT·h。",
  limitation: "准静态提升、轻绳不可伸长，忽略测力计质量及加速度。ΔT=轴阻力矩/8cm轮槽半径；计摩擦后两段张力不同。动轮叉架的竖直导轨提供防转力偶，导向摩擦忽略，不额外做提升功。0g是理想无质量轮架。仅比较提升功，不模拟放手下降；零高度功为0但仍需支承力。1m=3场景单位。",
  source: "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines",
  result: e => {
    const s = lf(e);
    return {
      title: "动滑轮输入功",
      value: `${s.inputWork.toFixed(4)} J`,
      details: [`直接提升 ${s.directWork.toFixed(4)} J；自由端行程 ${2 * e.height} cm`, `轮架势能 ${s.wheelPotential.toFixed(4)} J + 轴摩擦耗散 ${s.frictionWork.toFixed(4)} J`, s.extraWork < 1e-9 ? "当前理想条件：省力，不省功" : `比直接提升多 ${s.extraWork.toFixed(4)} J`]
    };
  },
  headers: ["负载/g", "轮架/g", "ΔT/N", "高度/cm", "自由端行程/cm", "固定段/N", "牵引/N", "直接功/J", "轮架势能/J", "轴摩擦功/J", "输入功/J"],
  record: e => {
    const s = lf(e);
    return [e.mass, e.pulleyMass, e.resistance, e.height, 2 * e.height, s.fixedTension.toFixed(4), s.pull.toFixed(4), s.directWork.toFixed(5), s.wheelPotential.toFixed(5), s.frictionWork.toFixed(5), s.inputWork.toFixed(5)].map(String);
  }
};

export { X5, lf };
