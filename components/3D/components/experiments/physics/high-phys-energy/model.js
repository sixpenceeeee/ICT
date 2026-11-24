// 仿真模型与实验配置：验证机械能守恒定律 (high-phys-energy)
import { $c, G0, Kr, Qr, Y, eo, go, nt, pl, vt, xl } from "../../../_shared/runtime.js";

function Nd(e, s, r) {
  const o = Math.sqrt(2 * s / go) * r / 100,
    a = Math.max(0, s - $c(go, o)),
    n = go * o;
  return {
    time: o,
    remaining: a,
    velocity: n,
    potential: e * go * a,
    kinetic: G0(e, n),
    initial: e * go * s
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-energy",
  model: "自由落体塔 · 速度取样与动能、势能对照",
  camera: [1.05, 4.25, 8.45],
  target: [-.18, 2.05, 0],
  defaults: {
    height: 1.15,
    mass: .25,
    progress: 56
  },
  fields: [nt("height", "球心释放高度", .35, 1.3, .05, "m"), nt("mass", "钢球质量", .1, .4, .05, "kg"), xl],
  presets: [{
    label: "释放瞬间",
    values: {
      progress: 0
    }
  }, {
    label: "动势能接近各半",
    values: {
      progress: 70
    }
  }, {
    label: "触垫前",
    values: {
      progress: 100
    }
  }],
  goal: "以钢球触垫前的球心位置为零点，比较同一时刻的势能、动能与机械能。",
  steps: ["设定释放高度和球质量，以接收垫处球心为势能零点。", "拖动球或运行演示，在不同高度读取球速。", "将 mgh 和 ½mv² 相加，与释放时的机械能对比。"],
  principle: "忽略非保守力做功时，重力势能 mgh 转化为动能 ½mv²。自由落体时由 y = h₀ − gt²/2、v = gt 得到同一时刻的能量。",
  limitation: "竖直标尺以触垫前球心为零。架上光电门展示测量位置，数显提供当前模拟时刻的瞬时速度。未模拟触垫后的碰撞及耗散。",
  result: e => {
    const s = Nd(e.mass, e.height, e.progress);
    return Qr("当前机械能", Y(s.potential + s.kinetic) + " J", `势能 ${Y(s.potential)} J · 动能 ${Y(s.kinetic)} J`, `球心高度 ${Y(s.remaining)} m · 速率 ${Y(s.velocity)} m/s`);
  },
  headers: ["球质量/kg", "释放高度/m", "时刻/s", "球心高度/m", "速度/(m/s)", "势能/J", "动能/J", "机械能/J"],
  record: e => {
    const s = Nd(e.mass, e.height, e.progress);
    return [Y(e.mass, 2), Y(e.height, 2), Y(s.time), Y(s.remaining), Y(s.velocity), Y(s.potential), Y(s.kinetic), Y(s.kinetic + s.potential)];
  },
  parameterRun: pl("从设定高度释放钢球，观察触垫前动能和势能的转换。"),
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 8,
    from: {
      mass: .25,
      height: 1.15,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "钢球由静止下落。蓝线代表势能，橙线代表动能，浅色线代表总机械能。"
  }, {
    seconds: 7,
    from: {
      mass: .4,
      height: 1.15,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "换用更重的球。同高度、同一时刻速度相同，各项能量随质量改变。"
  }]),
  source: Kr + "1/pages/8-3-conservation-of-energy"
};

export { Nd };
