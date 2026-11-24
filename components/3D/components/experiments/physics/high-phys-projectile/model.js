// 仿真模型与实验配置：探究平抛运动的特点 (high-phys-projectile)
import { $c, Kr, Qr, Y, eo, go, nt, pl, vt, xl } from "../../../_shared/runtime.js";

function ti(e, s, r) {
  const o = Math.sqrt(2 * e / go),
    a = o * r / 100;
  return {
    time: a,
    landingTime: o,
    x: s * a,
    y: Math.max(0, e - $c(go, a)),
    vx: s,
    vy: -go * a
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-projectile",
  model: "双球同步释放台 · 平抛与竖直下落",
  camera: [2.65, 4.12, 10.15],
  target: [0, 1.7, .12],
  defaults: {
    height: 1.15,
    speed: 4.2,
    progress: 68
  },
  fields: [nt("height", "释放高度", .5, 1.3, .05, "m"), nt("speed", "水平初速度", 1, 5.7, .1, "m/s"), xl],
  presets: [{
    label: "释放瞬间",
    values: {
      progress: 0
    }
  }, {
    label: "飞行中",
    values: {
      progress: 60
    }
  }, {
    label: "落地对比",
    values: {
      progress: 100
    }
  }],
  goal: "同高度同时释放两个球，比较同一时刻的高度和水平位移。",
  steps: ["点击「释放瞬间」，观察两球的球心由同一条水平虚线相连。", "点击「按当前参数运行」，金球向右平抛，蓝球同时自由下落。", "提高水平初速度后再测，比较触垫时间与射程。"],
  principle: "忽略空气阻力，平抛的水平分运动为 x = v₀t，竖直分运动与同高度的自由落体一致。落地时 t = √(2h/g)。",
  limitation: "两球按质点计算，释放和触垫都按球心基准。点迹在当前观察区间内等时采样。触垫后的运动不在演示范围。",
  result: e => {
    const s = ti(e.height, e.speed, e.progress);
    return Qr(e.progress === 100 ? "两球同时触垫" : e.progress === 0 ? "释放瞬间 · 两球等高" : "同一时刻 · 两球等高", Y(s.y) + " m", `t = ${Y(s.time)} s · 水平位移 ${Y(s.x)} m`, `平抛球 vₓ = ${Y(s.vx, 2)} m/s · vᵧ = ${Y(s.vy, 2)} m/s`);
  },
  headers: ["释放高度/m", "水平初速度/(m/s)", "时刻/s", "水平位移/m", "两球高度/m", "竖直速度/(m/s)", "触垫时间/s"],
  record: e => {
    const s = ti(e.height, e.speed, e.progress);
    return [Y(e.height, 2), Y(e.speed, 2), Y(s.time), Y(s.x), Y(s.y), Y(s.vy), Y(s.landingTime)];
  },
  parameterRun: pl("按设定高度和水平初速度释放两球，比较两球的高度与触垫时刻。"),
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 7,
    from: {
      height: 1.1,
      speed: 2.4,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "同时释放。用水平参考线对照两球在任意时刻的高度。"
  }, {
    seconds: 7,
    from: {
      height: 1.1,
      speed: 5.4,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "只提高水平初速度。比较两次射程和触垫时刻。"
  }]),
  source: Kr + "1/pages/4-3-projectile-motion"
};

export { ti };
