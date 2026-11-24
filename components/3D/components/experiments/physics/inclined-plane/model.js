// 仿真模型与实验配置：测量斜面的机械效率 (inclined-plane)
import { Ol, no, pn } from "../../../_shared/runtime.js";

function wg(e, s, r, o) {
  const a = s * Math.PI / 180,
    n = e * pn * Math.cos(a),
    i = r * n,
    l = o * Math.sin(a),
    c = e * pn * Math.sin(a) + i,
    d = e * pn * l,
    u = i * o,
    h = c * o;
  return {
    normal: n,
    friction: i,
    height: l,
    force: c,
    useful: d,
    extra: u,
    input: h,
    efficiency: h > 0 ? d / h : null
  };
}
const Tf = e => wg(e.mass / 1e3, e.angle, e.coefficient, e.distance / 100);
export const experimentConfig = {
  id: "inclined-plane",
  defaults: {
    mass: 600,
    angle: 30,
    coefficient: .2,
    distance: 30
  },
  camera: [3.5, 3.9, 8.8],
  target: [-.3, 1.8, 0],
  model: "斜面 · 有用功与额外功",
  goal: "沿斜面匀速上拉物体，比较重力势能增加、摩擦耗能与输入功",
  fields: [no("mass", "物体质量", 200, 1500, 50, "g"), no("angle", "斜面倾角", 15, 45, 1, "°"), no("coefficient", "滑动摩擦因数", 0, .4, .05, ""), no("distance", "沿斜面移动距离", 0, 50, 1, "cm")],
  presets: [{
    label: "有摩擦斜面",
    values: {
      mass: 600,
      angle: 30,
      coefficient: .2,
      distance: 30
    }
  }, {
    label: "无摩擦对照",
    values: {
      mass: 600,
      angle: 30,
      coefficient: 0,
      distance: 30
    }
  }, {
    label: "斜面更陡",
    values: {
      mass: 600,
      angle: 45,
      coefficient: .2,
      distance: 30
    }
  }, {
    label: "起点",
    values: {
      distance: 0
    }
  }],
  steps: ["在同一接触面上选择倾角，记录物体质量", "拖动木块或测力计，选取沿斜面匀速上拉的位移", "读取沿斜面拉力 F、距离 s 及竖直升高 h", "计算有用功 mgh、总功 Fs 与效率；改变摩擦因数或倾角比较"],
  principle: "匀速向上滑动时 F=mg sinθ+μmg cosθ，h=s sinθ。有用功 W有=mgh，额外功 W额=μmg cosθ·s，总功 Fs=W有+W额，η=W有/Fs。",
  limitation: "准静态匀速滑动取样，不模拟启动、停止和静摩擦。拉力沿斜面，滑动摩擦因数恒定；读数是理想理论值，拖动速度不是实验速度。零位移时功为零，0/0 的效率不报告。测力计质量忽略。",
  source: "https://openstax.org/books/physics/pages/5-4-inclined-planes",
  result: e => {
    const s = Tf(e);
    return {
      title: "斜面机械效率",
      value: Ol(s.efficiency),
      details: [`拉力 ${s.force.toFixed(3)} N · 上升 ${(s.height * 100).toFixed(2)} cm`, `有用功 ${s.useful.toFixed(3)} J · 额外功 ${s.extra.toFixed(3)} J`, `总功 ${s.input.toFixed(3)} J`]
    };
  },
  headers: ["质量/g", "倾角/°", "摩擦因数", "沿斜面距离/cm", "竖直升高/cm", "拉力/N", "有用功/J", "额外功/J", "总功/J", "机械效率"],
  record: e => {
    const s = Tf(e);
    return [e.mass, e.angle, e.coefficient, e.distance, (s.height * 100).toFixed(3), s.force.toFixed(4), s.useful.toFixed(4), s.extra.toFixed(4), s.input.toFixed(4), Ol(s.efficiency)].map(String);
  }
};

export { wg, Tf };
