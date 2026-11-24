// 仿真模型与实验配置：探究施力角度对杠杆平衡的影响 (lever-equilibrium)
import { Js, xu } from "../../../_shared/runtime.js";

function cg(e, s, r, o, a) {
  const n = o * Math.PI / 180,
    i = r * Math.sin(n),
    l = e * xu * s,
    c = a * i,
    d = l - c,
    u = l / i,
    h = [-a * Math.cos(n), e * xu + a * Math.sin(n)],
    m = -d;
  return {
    arm: i,
    loadTorque: l,
    effortTorque: c,
    difference: d,
    required: u,
    pivotForce: h,
    holdingTorque: m,
    balanced: Math.abs(a - u) <= 500001e-9,
    foot: [r * Math.sin(n) ** 2, r * Math.sin(n) * Math.cos(n)],
    direction: [Math.cos(n), -Math.sin(n)]
  };
}
const vf = e => cg(e.mass / 1e3, e.loadArm / 100, e.effortArm / 100, e.angle, e.force);
export const experimentConfig = {
  id: "lever-equilibrium",
  defaults: {
    mass: 300,
    loadArm: 10,
    effortArm: 30,
    angle: 90,
    force: .981
  },
  camera: [4.2, 4.1, 10.7],
  target: [.25, 1.95, 0],
  model: "杠杆 · 施力角与垂直力臂",
  goal: "区别支点到挂点的距离和真正力臂，比较不同施力角所需拉力",
  fields: [Js("mass", "悬挂负载", 100, 500, 50, "g"), Js("loadArm", "负载力臂", 5, 20, 1, "cm"), Js("effortArm", "支点到施力点", 15, 30, 1, "cm"), Js("angle", "拉力与水平杆夹角", 20, 90, 1, "°"), Js("force", "设定拉力", 0, 20, .001, "N")],
  presets: [{
    label: "垂直施力",
    values: {
      mass: 300,
      loadArm: 10,
      effortArm: 30,
      angle: 90,
      force: .981
    }
  }, {
    label: "30°平衡",
    values: {
      mass: 300,
      loadArm: 10,
      effortArm: 30,
      angle: 30,
      force: 1.962
    }
  }, {
    label: "拉力不变、角度变小",
    values: {
      mass: 300,
      loadArm: 10,
      effortArm: 30,
      angle: 30,
      force: .981
    }
  }, {
    label: "较短挂点",
    values: {
      mass: 300,
      loadArm: 10,
      effortArm: 15,
      angle: 90,
      force: 1.962
    }
  }],
  steps: ["水平定位杠杆，读取左负载及两侧挂点位置", "拖动红色握柄改变施力方向，观察支点到作用线的垂线", "保持拉力不变，比较夹角减小时两侧力矩", "调整拉力使力矩匹配；比较90°与30°的平衡所需拉力"],
  principle: "拉力力臂d=r sinθ，而不是沿杆距离r。水平平衡需要F·r sinθ=mg·l。负载和挂点不变时，垂直施力的力臂最大、所需拉力最小；θ=30°时所需力是θ=90°的两倍。",
  limitation: "定位夹保持杠杆水平，支点反力抵消两外力的合力，定位夹力矩抵消未匹配力矩；只有定位夹力矩为零才无须该约束。不模拟释放后的转动，忽略杆、钩和测力计自重与摩擦。拉力设定分辨率0.001N、匹配容差半格，不是实物测量精度。测力计刻度和箭头仅示读数趋势及方向，精确理论值在右侧。1m=8场景单位。",
  source: "https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium",
  result: e => {
    const s = vf(e);
    return {
      title: "水平平衡所需拉力",
      value: `${s.required.toFixed(3)} N`,
      details: [`实际力臂 ${(s.arm * 100).toFixed(2)} cm；挂点距离 ${e.effortArm} cm`, `负载矩 ${s.loadTorque.toFixed(4)} / 拉力矩 ${s.effortTorque.toFixed(4)} N·m`, `支点反力：向左 ${(-s.pivotForce[0]).toFixed(3)}、向上 ${s.pivotForce[1].toFixed(3)} N`, `定位夹力矩 ${s.holdingTorque.toFixed(4)} N·m（逆时针为正）`, s.balanced ? "在0.001N设定分度内匹配" : s.difference > 0 ? "解除定位后左侧先下沉" : "解除定位后右侧先下沉"]
    };
  },
  headers: ["负载/g", "负载力臂/cm", "施力点距/cm", "夹角/°", "拉力/N", "垂直力臂/cm", "负载矩/Nm", "拉力矩/Nm", "理论平衡拉力/N", "支点水平反力/N", "支点竖直反力/N", "定位夹矩/Nm", "匹配"],
  record: e => {
    const s = vf(e);
    return [e.mass, e.loadArm, e.effortArm, e.angle, e.force, (s.arm * 100).toFixed(3), s.loadTorque.toFixed(5), s.effortTorque.toFixed(5), s.required.toFixed(5), s.pivotForce[0].toFixed(5), s.pivotForce[1].toFixed(5), s.holdingTorque.toFixed(5), s.balanced ? "分度内匹配" : "未匹配"].map(String);
  }
};

export { cg, vf };
