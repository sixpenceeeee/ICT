// 仿真模型与实验配置：研究物体的动能跟哪些因素有关 (kinetic-energy)
import { Mu, Ya } from "../../../_shared/runtime.js";

function Pc(e, s, r = 1 / 0) {
  const i = .4 / s,
    l = e * s / (e + .25),
    c = .25 * .25 * Mu,
    d = c / (e + .25),
    u = l / d,
    h = .5 * e * s ** 2,
    m = .5 * (e + .25) * l ** 2,
    f = r >= i + u - 1e-10,
    x = m / c,
    p = f ? u : Math.max(0, Math.min(r - i, u)),
    g = l * p - .5 * d * p ** 2;
  return {
    initialEnergy: h,
    afterCollision: m,
    collisionLoss: h - m,
    distance: x,
    impactTime: i,
    stopTime: u,
    duration: i + u,
    travel: g,
    cartTravel: r < i ? Math.max(0, r) * s : .4 + g,
    speed: r < i ? s : Math.max(0, l - d * p),
    remaining: r < i ? h : .5 * (e + .25) * (l - d * p) ** 2,
    frictionWork: c * g,
    phase: r < i ? "碰撞前" : f ? "已停止" : "碰后共同滑行"
  };
}
const Yh = (e, s = 1 / 0) => Pc(e.mass / 1e3, e.speed, s);
const Df = (e, s = 1 / 0) => {
  const r = Yh(e, s);
  return {
    title: "动能与推移距离",
    value: `${(r.travel * 100).toFixed(2)} cm`,
    details: [`${r.phase} · 当前速度 ${r.speed.toFixed(3)} m/s`, `小车初动能 ${r.initialEnergy.toFixed(4)} J`, `预计碰撞损耗 ${r.collisionLoss.toFixed(4)} J · 停止距离 ${(r.distance * 100).toFixed(2)} cm`]
  };
};
const Gf = (e, s = 1 / 0) => {
  const r = Yh(e, s);
  return [String(e.mass), String(e.speed), r.initialEnergy.toFixed(5), r.afterCollision.toFixed(5), r.collisionLoss.toFixed(5), (r.travel * 100).toFixed(3), (r.distance * 100).toFixed(3), r.phase];
};
export const experimentConfig = {
  id: "kinetic-energy",
  defaults: {
    mass: 200,
    speed: 1
  },
  camera: [3.2, 4.2, 10],
  target: [-.4, 1.35, 0],
  model: "动能 · 碰撞与做功",
  goal: "比较小车质量、碰撞前速度对木块推移距离的影响",
  fields: [Ya("mass", "小车总质量", 100, 300, 50, "g"), Ya("speed", "碰撞前速度", .5, 1.5, .1, "m/s")],
  presets: [{
    label: "基准",
    values: {
      mass: 150,
      speed: .5
    }
  }, {
    label: "速度加倍",
    values: {
      mass: 150,
      speed: 1
    }
  }, {
    label: "质量加倍",
    values: {
      mass: 300,
      speed: .5
    }
  }],
  steps: ["设定小车总质量和碰撞前速度", "点击小车或释放小车，观察碰撞与停止", "保持质量不变，对比速度变化", "保持速度不变，对比质量变化，停止后记录"],
  principle: "小车初动能 Eₖ=mv²/2。完全非弹性碰撞后共同速度 v′=mv/(m+M)，再由木块滑动摩擦力做功停止；碰撞损失必须从可用于推移的能量中扣除。",
  limitation: "采用带黏接面的250g木块，碰撞后与小车一起运动。小车轮的转动惯量与滚阻忽略，只有木块受μ=0.25的滑动摩擦；并非理想弹性球碰撞，不声称全部初动能都转化成推移功。4场景单位对应1m。",
  source: "https://openstax.org/books/college-physics-2e/pages/7-2-kinetic-energy-and-the-work-energy-theorem",
  result: e => Df(e),
  headers: ["小车质量/g", "初速度/(m/s)", "初动能/J", "碰后动能/J", "碰撞损失/J", "当前推移/cm", "停止推移/cm", "阶段"],
  record: e => Gf(e),
  simulation: {
    label: "释放小车",
    duration: e => Yh(e).duration,
    result: Df,
    record: Gf
  }
};

export { Pc, Yh, Df, Gf };
