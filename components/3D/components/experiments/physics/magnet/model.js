// 仿真模型与实验配置：用小磁针观察条形磁铁周围的磁场方向 (magnet)
import { Xa, ft, io, lo } from "../../../_shared/runtime.js";

function di(e, s, r = 1) {
  let o = 0,
    a = 0;
  for (const [n, i] of [[-.8, r], [.8, -r]]) {
    const l = e - n,
      c = Math.max(.08, Math.hypot(l, s));
    o += i * l / c ** 3, a += i * s / c ** 3;
  }
  return {
    x: o,
    z: a,
    angle: Math.atan2(a, o)
  };
}
export const experimentConfig = lo({
  id: "magnet",
  defaults: {
    x: 1.5,
    z: 1.2,
    polarity: 0
  },
  camera: [3.5, 6.8, 7],
  target: [-.5, .95, 0],
  model: "条形磁铁 · 外部磁场方向",
  goal: "移动指南针观察不同位置的磁场方向，交换磁极验证方向反转",
  fields: [ft("x", "指南针横向坐标", -2.5, 2.5, .1, "示意单位"), ft("z", "指南针前后坐标", .65, 1.8, .05, "示意单位"), Xa("polarity", "磁铁方向", ["左 N 右 S", "左 S 右 N"])],
  presets: [{
    label: "N 极外侧",
    values: {
      x: -1.8,
      z: .65,
      polarity: 0
    }
  }, {
    label: "磁铁侧面",
    values: {
      x: 0,
      z: 1.2,
      polarity: 0
    }
  }, {
    label: "S 极外侧",
    values: {
      x: 1.8,
      z: .65,
      polarity: 0
    }
  }],
  steps: ["认出磁铁的 N、S 极，指南针红端是 N 极", "在实验台上拖动指南针，观察稳定指向", "点击磁铁交换磁极，观察同一位置的指向变化", "记录坐标与角度，概括磁铁外部磁场方向"],
  principle: "小磁针 N 极稳定时指向该点磁场方向。条形磁铁外部的磁感线从 N 极出发指向 S 极，磁感线不相交。",
  limitation: "使用等效两极近似绘制外部场，不计算内部场或绝对磁感应强度。坐标为示意单位；忽略地磁、摩擦和指南针扰动。指针阻尼过渡不代表真实动力学。",
  source: io("22-3-magnetic-fields-and-magnetic-field-lines"),
  result: e => ({
    title: "指南针 N 极方向",
    value: `${(di(e.x, e.z, e.polarity ? -1 : 1).angle * 180 / Math.PI).toFixed(1)}°`,
    details: ["以台面 +x 方向为 0°，朝 +z 转动为正", "红端所指即该点磁场方向"]
  }),
  observations: [{
    label: "N 极角度/°",
    read: e => (di(e.x, e.z, e.polarity ? -1 : 1).angle * 180 / Math.PI).toFixed(2)
  }]
});

export { di };
