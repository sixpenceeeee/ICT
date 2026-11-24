// 仿真模型与实验配置：伽利略理想斜面实验 (galileo-incline)
import { Al, Fa, Jt, Mi, Th, ai, as, fs, he, o0 } from "../../../_shared/runtime.js";

const hn = .02;
function $2(e, s) {
  let r = 0,
    o = e.items.length - 1;
  for (; o - r > 1;) {
    const c = r + o >> 1;
    e.items[c].time < s ? r = c : o = c;
  }
  const a = e.items[r],
    n = e.items[o],
    i = n.time - a.time,
    l = Fa((s - a.time) / i, 0, 1);
  return (2 * l ** 3 - 3 * l * l + 1) * a.angle + (l ** 3 - 2 * l * l + l) * i * a.rate + (-2 * l ** 3 + 3 * l * l) * n.angle + (l ** 3 - l * l) * i * n.rate;
}
function B5(e, s, r, o) {
  const a = Th(e, s),
    n = Fa(o ?? a.duration, 0, a.duration),
    i = n >= a.duration - 1e-10;
  let l, c, d, u, h;
  if (n <= a.leftTime) {
    const v = .5 * a.leftAcceleration * n * n;
    l = a.start.x + v * Math.cos(as), c = e - v * Math.sin(as), d = -as, u = v, h = "左坡纯滚动下行";
  } else if (n <= a.bottomTime) d = $2(a.leftArc, n - a.leftTime), {
    x: l,
    y: c
  } = Mi(d), u = a.leftLength + o0 * (d + as), h = "沿圆滑过渡进入最低点";else if (n <= a.rightStraightTime && a.rightAngle > 0) d = $2(a.rightArc, n - a.bottomTime), {
    x: l,
    y: c
  } = Mi(d), u = a.leftLength + o0 * (as + d), h = "进入右侧圆滑过渡";else {
    const v = n - a.rightStraightTime,
      M = Fa(a.rightSpeed * v - .5 * a.rightAcceleration * v * v, 0, a.rightLength);
    d = a.rightAngle, l = a.right.x + M * Math.cos(d), c = a.right.y + M * Math.sin(d), u = a.leftLength + o0 * (as + d) + M, h = s === 0 ? "在水平轨道匀速滚动" : "沿右坡回升";
  }
  const m = i && s > 0 ? 0 : Math.sqrt(Math.max(0, 2 * ai * Jt * (e - c))),
    f = -m / hn,
    x = -u / hn,
    p = .5 * r * m ** 2,
    g = .2 * r * m ** 2,
    b = r * Jt * c;
  return i && (h = s === 0 ? "观察结束 · 仍在水平匀速滚动" : "首次回升最高点 · 瞬时静止"), {
    duration: a.duration,
    time: n,
    x: l,
    y: c,
    angle: d,
    distance: u,
    speed: m,
    omega: f,
    rotationAngle: x,
    translational: p,
    rotational: g,
    potential: b,
    energy: p + g + b,
    ended: i,
    stage: h,
    centerHeight: c + hn
  };
}
const Lh = (e, s) => B5(e.height / 100, e.angle, e.mass / 1e3, s);
const J2 = (e, s) => {
  const r = Lh(e, s);
  return {
    title: "球心相对最低点高度",
    value: `${he(r.y * 100, 1)} cm`,
    details: [r.stage, `平动速度 ${he(r.speed)} m/s · 累计路程 ${he(r.distance * 100, 1)} cm`, `平动能 ${he(r.translational, 4)} J · 转动能 ${he(r.rotational, 4)} J`, `机械能 ${he(r.energy, 4)} J`]
  };
};
const K2 = (e, s) => {
  const r = Lh(e, s);
  return [e.height, e.angle, e.mass, he(r.time), he(r.y * 100), he(r.distance * 100), he(r.speed), he(r.translational, 5), he(r.rotational, 5), r.stage].map(String);
};
export const experimentConfig = {
  id: "galileo-incline",
  defaults: {
    height: 12,
    angle: 20,
    mass: 50
  },
  camera: [4.7, 4.4, 11.2],
  target: [1, 1.3, 0],
  model: "实心球纯滚动 · 双斜面思想实验",
  goal: "从同一高度释放滚动球，逐渐降低右坡，观察回升高度和运动距离",
  fields: [fs("height", "球心释放高度", 8, 16, 1, "cm"), Al("angle", "右侧斜面倾角", [[30, "30°"], [20, "20°"], [10, "10°"], [0, "水平 0°"]]), fs("mass", "滚动球质量", 30, 100, 10, "g")],
  presets: [{
    label: "右坡20°",
    values: {
      height: 12,
      angle: 20,
      mass: 50
    }
  }, {
    label: "右坡30°",
    values: {
      height: 12,
      angle: 30,
      mass: 50
    }
  }, {
    label: "右坡10°",
    values: {
      height: 12,
      angle: 10,
      mass: 50
    }
  }, {
    label: "水平极限",
    values: {
      height: 12,
      angle: 0,
      mass: 50
    }
  }],
  steps: ["选择释放高度，点击球释放；观察球面标记的真实滚动", "保持初始高度不变，比较右坡30°、20°和10°", "核对球心回升到相同高度时的累计路程", "把右侧改成水平；观察球保持速度，不把有限轨道观察终点当作停止"],
  principle: "实心球 I=2mR²/5，纯滚动 v=R|ω|；能量守恒给出 mgh=½mv²+½Iω²=7mv²/10。无耗散时右侧最高球心高度等于释放高度；降低右坡需要更长路程才能达到该高度。水平段没有切向合力，继续匀速滚动。",
  limitation: "球半径2 cm、左坡25°、连接圆弧的球心轨迹半径25 cm。假设足够静摩擦维持纯滚动但不耗能，不把理想无耗散误称为无摩擦滑动。球心轨迹及轨道表面按法向偏移构建。仅观察首次回升最高点；水平时仅观察进入水平段后90 cm，尚未停止。",
  source: "https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion",
  result: e => J2(e),
  headers: ["释放高度/cm", "右坡角/°", "球质量/g", "仿真时刻/s", "当前球心高度/cm", "累计路程/cm", "速度/m·s⁻¹", "平动能/J", "转动能/J", "阶段"],
  record: e => K2(e),
  simulation: {
    duration: e => Lh(e).duration,
    label: "释放滚动球",
    endLabel: "观察结束",
    recordPendingLabel: "观察完成后记录",
    result: J2,
    record: K2
  }
};

export { hn, $2, B5, Lh, J2, K2 };
