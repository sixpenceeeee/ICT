// 仿真模型与实验配置：探究滑动摩擦力大小与哪些因素有关 (friction)
import { ft, h0, io, lo } from "../../../_shared/runtime.js";

function Z0(e, s, r) {
  const o = e * h0,
    a = s * o;
  return {
    normal: o,
    force: a,
    work: a * r
  };
}
export const experimentConfig = lo({
  id: "friction",
  defaults: {
    mass: 600,
    coefficient: .3,
    distance: 20
  },
  camera: [2.7, 4.2, 11.3],
  target: [-.1, 1.3, 0],
  model: "滑动摩擦力 · 匀速取样",
  goal: "分别改变压力与接触面，比较匀速拉动物体时的拉力",
  fields: [ft("mass", "木块与砝码总质量", 200, 1200, 200, "g"), ft("coefficient", "滑动摩擦因数", .1, .6, .05, ""), ft("distance", "拉动距离", 0, 80, 1, "cm")],
  presets: [{
    label: "光滑接触面",
    values: {
      mass: 600,
      coefficient: .2,
      distance: 20
    }
  }, {
    label: "粗糙接触面",
    values: {
      mass: 600,
      coefficient: .5,
      distance: 20
    }
  }, {
    label: "增大压力",
    values: {
      mass: 1200,
      coefficient: .2,
      distance: 20
    }
  }],
  steps: ["拖动木块沿木板移动，取样匀速滑动时的拉力", "保持接触面不变，增加总质量，比较读数", "保持总质量不变，更换接触面，比较读数", "记录参数与摩擦力，检验 f 与压力的关系"],
  principle: "水平匀速滑动时拉力与滑动摩擦力等大反向。模型中 f=μN=μmg；接触面相同，压力越大，滑动摩擦力越大。",
  limitation: "仅展示匀速滑动取样状态；拖动快慢不代表真实速度，距离为 0 也显示滑动状态理论读数。不模拟静摩擦、启动过程或加速度。顶上金属块为总载荷示意。",
  source: io("5-1-friction"),
  result: e => ({
    title: "匀速滑动读数",
    value: `${Z0(e.mass / 1e3, e.coefficient, e.distance / 100).force.toFixed(3)} N`,
    details: [`压力 ${(e.mass / 1e3 * 9.81).toFixed(3)} N`, `摩擦功大小 ${Z0(e.mass / 1e3, e.coefficient, e.distance / 100).work.toFixed(3)} J`]
  }),
  observations: [{
    label: "压力/N",
    read: e => (e.mass / 1e3 * 9.81).toFixed(3)
  }, {
    label: "滑动摩擦力/N",
    read: e => Z0(e.mass / 1e3, e.coefficient, e.distance / 100).force.toFixed(3)
  }, {
    label: "克服摩擦做功/J",
    read: e => Z0(e.mass / 1e3, e.coefficient, e.distance / 100).work.toFixed(3)
  }]
});

export { Z0 };
