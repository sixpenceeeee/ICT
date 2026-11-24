// 仿真模型与实验配置：验证动量守恒定律 (high-phys-momentum)
import { G0, Kr, Qr, Y, eo, nt, pl, vt, xl } from "../../../_shared/runtime.js";

const Ld = .6;
function Dd(e, s, r, o, a, n) {
  const i = e + s,
    l = e * r + s * o,
    c = a * (r - o),
    d = (l - s * c) / i,
    u = (l + e * c) / i,
    h = (n / 50 - 1) * Ld,
    m = h >= 0;
  return {
    time: h,
    hit: m,
    v1: d,
    v2: u,
    before: l,
    after: e * d + s * u,
    dx1: (m ? d : r) * h,
    dx2: (m ? u : o) * h,
    loss: Math.max(0, G0(e, r) + G0(s, o) - G0(e, d) - G0(s, u))
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-momentum",
  model: "低阻碰撞轨 · 有符号速度与系统动量",
  camera: [-.35, 4.13, 9.82],
  target: [0, 1.26, .1],
  defaults: {
    m1: .65,
    m2: .45,
    u1: 1,
    u2: -.25,
    restitution: 1,
    progress: 26
  },
  fields: [nt("m1", "左车质量", .35, .85, .05, "kg"), nt("m2", "右车质量", .35, .85, .05, "kg"), nt("u1", "左车初速度", .35, 1.05, .05, "m/s"), nt("u2", "右车初速度", -.45, .2, .05, "m/s"), nt("restitution", "恢复系数 e", 0, 1, .1, ""), xl],
  presets: [{
    label: "弹性碰撞",
    values: {
      restitution: 1,
      progress: 68
    }
  }, {
    label: "部分非弹性",
    values: {
      restitution: .5,
      progress: 68
    }
  }, {
    label: "粘连碰撞",
    values: {
      restitution: 0,
      progress: 68
    }
  }],
  goal: "同一条件下分别记录碰撞前后，比较系统的总动量及动能损失。",
  steps: ["设定两车质量、带正负号的初速度及恢复系数。向右为正。", "点击「按当前参数运行」，或拖动观察进度，记录碰撞前后总动量。", "只改变恢复系数再运行，比较碰撞后的速度和动能损失。"],
  principle: "外冲量可忽略时 m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂。恢复系数 e = (v₂ − v₁)/(u₁ − u₂)。e = 0 时两车共速，e = 1 时总动能守恒。",
  limitation: "一维理想瞬时碰撞，忽略轨道摩擦与转动。读数保留速度方向。所示动能损失属于两车平动动能差。",
  result: e => {
    const s = Dd(e.m1, e.m2, e.u1, e.u2, e.restitution, e.progress);
    return Qr(s.hit ? "碰撞后 · 系统总动量" : "碰撞前 · 系统总动量", Y(s.hit ? s.after : s.before) + " kg·m/s", `两车速度 ${Y(s.hit ? s.v1 : e.u1)} / ${Y(s.hit ? s.v2 : e.u2)} m/s`, s.hit ? `碰撞前 ${Y(s.before)} kg·m/s · 损失动能 ${Y(s.loss)} J` : "跨过碰撞点后再与此读数对照。");
  },
  headers: ["左车质量/kg", "右车质量/kg", "恢复系数", "阶段", "左车速度/(m/s)", "右车速度/(m/s)", "系统动量/(kg·m/s)", "碰撞动能损失/J"],
  record: e => {
    const s = Dd(e.m1, e.m2, e.u1, e.u2, e.restitution, e.progress);
    return [Y(e.m1, 2), Y(e.m2, 2), Y(e.restitution, 1), s.hit ? "碰撞后" : "碰撞前", Y(s.hit ? s.v1 : e.u1), Y(s.hit ? s.v2 : e.u2), Y(s.hit ? s.after : s.before), s.hit ? Y(s.loss) : "尚未碰撞"];
  },
  parameterRun: pl("按设定的质量、初速度和恢复系数播放碰撞。进度过半时两车相撞。"),
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 7,
    from: {
      m1: .65,
      m2: .45,
      u1: 1,
      u2: -.25,
      restitution: 1,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "弹性碰撞。关注碰撞瞬间两条单车动量曲线怎样变化。"
  }, {
    seconds: 7,
    from: {
      m1: .65,
      m2: .45,
      u1: 1,
      u2: -.25,
      restitution: 0,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "完全非弹性碰撞。两车共速，但系统总动量和弹性对照组相同。"
  }]),
  source: Kr + "1/pages/9-3-conservation-of-linear-momentum"
};

export { Ld, Dd };
