// 仿真模型与实验配置：测量滑轮组的机械效率 (pulley-efficiency)
import { Ol, no, pn } from "../../../_shared/runtime.js";

function Sg(e, s, r, o) {
  const a = 2 * o,
    n = (e + s) * pn / 2 + r,
    i = e * pn * o,
    l = s * pn * o,
    c = r * a,
    d = l + c,
    u = n * a;
  return {
    distance: a,
    force: n,
    useful: i,
    movingWork: l,
    frictionWork: c,
    extra: d,
    input: u,
    efficiency: u > 0 ? i / u : null
  };
}
const zf = e => Sg(e.mass / 1e3, e.pulleyMass / 1e3, e.loss, e.height / 100);
const Tw = "https://openstax.org/books/physics/pages/9-3-simple-machines";
export const experimentConfig = {
  id: "pulley-efficiency",
  defaults: {
    mass: 500,
    pulleyMass: 150,
    loss: .2,
    height: 20
  },
  camera: [3.8, 4.5, 9.6],
  target: [-.35, 2, 0],
  model: "滑轮组 · 两段绳承重",
  goal: "计入动滑轮重量和等效摩擦，测量两段绳承重滑轮组的机械效率",
  fields: [no("mass", "被提升物体质量", 200, 1500, 50, "g"), no("pulleyMass", "动滑轮组件质量", 50, 300, 10, "g"), no("loss", "自由端等效摩擦拉力", 0, 1, .05, "N"), no("height", "物体提升高度", 0, 40, 1, "cm")],
  presets: [{
    label: "标准滑轮组",
    values: {
      mass: 500,
      pulleyMass: 150,
      loss: .2,
      height: 20
    }
  }, {
    label: "增加负载",
    values: {
      mass: 1e3,
      pulleyMass: 150,
      loss: .2,
      height: 20
    }
  }, {
    label: "忽略轴摩擦",
    values: {
      mass: 500,
      pulleyMass: 150,
      loss: 0,
      height: 20
    }
  }, {
    label: "较轻动滑轮",
    values: {
      mass: 500,
      pulleyMass: 50,
      loss: .2,
      height: 20
    }
  }],
  steps: ["辨认固定端、定滑轮、动滑轮及两段承重绳", "向下拖动自由端测力计，缓慢提升物体", "读取 F、自由端距离 s 与物体升高 h，检查 s=2h", "计算 η=mgh/(Fs)，分别改变负载、动滑轮组件质量或摩擦比较"],
  principle: "两段绳承重时 s=2h。此模型 F=(m物+m动)g/2+F损，输入功 Fs=m物gh+m动gh+F损s。有用功只计被提升物体；提升动滑轮的功与摩擦耗能计为额外功。",
  limitation: "准静态、不可伸长轻绳；动滑轮组件质量包含随动叉架，定滑轮不升高。F损是自由端折算的恒定摩擦阻力，不是每段绳张力都相同的假设。未模拟轴承温升、绳重、变形或启动惯性。零位移时效率不报告。",
  source: Tw,
  result: e => {
    const s = zf(e);
    return {
      title: "滑轮组机械效率",
      value: Ol(s.efficiency),
      details: [`拉力 ${s.force.toFixed(3)} N · 自由端移动 ${(s.distance * 100).toFixed(0)} cm`, `有用功 ${s.useful.toFixed(3)} J · 额外功 ${s.extra.toFixed(3)} J`, `提升动滑轮 ${s.movingWork.toFixed(3)} J · 摩擦耗能 ${s.frictionWork.toFixed(3)} J`]
    };
  },
  headers: ["物体质量/g", "动滑轮质量/g", "等效摩擦/N", "提升高度/cm", "自由端距离/cm", "拉力/N", "有用功/J", "动滑轮重力功/J", "摩擦耗能/J", "总功/J", "机械效率"],
  record: e => {
    const s = zf(e);
    return [e.mass, e.pulleyMass, e.loss, e.height, (s.distance * 100).toFixed(2), s.force.toFixed(4), s.useful.toFixed(4), s.movingWork.toFixed(4), s.frictionWork.toFixed(4), s.input.toFixed(4), Ol(s.efficiency)].map(String);
  }
};

export { Sg, zf, Tw };
