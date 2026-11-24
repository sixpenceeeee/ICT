// 仿真模型与实验配置：探究加速度与物体受力、物体质量的关系 (high-phys-newton)
import { $c, Kr, Qr, Y, eo, nt, pl, vt, xl } from "../../../_shared/runtime.js";

function zd(e, s, r) {
  const o = r / 100,
    a = e / s;
  return {
    time: o,
    acceleration: a,
    displacement: $c(a, o),
    velocity: a * o
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-newton",
  model: "风扇小车 · 固定观测时段的控制变量实验",
  camera: [-.75, 4.72, 10.2],
  target: [-.05, 1.23, .06],
  defaults: {
    force: .8,
    mass: .75,
    progress: 74
  },
  fields: [nt("force", "水平合力", .2, 1.5, .05, "N"), nt("mass", "小车与配重总质量", .5, 1.5, .25, "kg"), xl],
  presets: [{
    label: "基准组",
    values: {
      force: .6,
      mass: .75,
      progress: 100
    }
  }, {
    label: "合力加倍",
    values: {
      force: 1.2,
      mass: .75,
      progress: 100
    }
  }, {
    label: "质量加倍",
    values: {
      force: .6,
      mass: 1.5,
      progress: 100
    }
  }],
  goal: "固定质量改变合力，再固定合力改变质量，比较速度—时间图线的斜率。",
  steps: ["选基准组，拖动小车或运行演示，查看 1 s 末的速度。", "保持质量不变，选合力加倍并比较加速度。", "固定合力，选质量加倍。记录三组 F、m、a。"],
  principle: "沿水平方向，合力与加速度满足 F = ma。从静止释放时 v = at，位移 s = at²/2。",
  limitation: "设定的是已校准的恒定水平合力，风扇转动仅示意动力来源。质量为整车含配重总质量，忽略滚阻与空气阻力。",
  result: e => {
    const s = zd(e.force, e.mass, e.progress);
    return Qr("v–t 斜率 · 加速度", Y(s.acceleration) + " m/s²", `t = ${Y(s.time, 2)} s · v = ${Y(s.velocity)} m/s`, `位移 ${Y(s.displacement)} m`);
  },
  headers: ["水平合力/N", "总质量/kg", "时刻/s", "速度/(m/s)", "位移/m", "加速度/(m/s²)"],
  record: e => {
    const s = zd(e.force, e.mass, e.progress);
    return [Y(e.force, 2), Y(e.mass, 2), Y(s.time, 2), Y(s.velocity), Y(s.displacement), Y(s.acceleration)];
  },
  parameterRun: pl("按设定的合力和质量释放小车，观察 1 秒内速度的变化。"),
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 5,
    from: {
      force: .6,
      mass: .75,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "基准组：0.60 N，0.75 kg。放大速度—时间图看斜率。"
  }, {
    seconds: 5,
    from: {
      force: 1.2,
      mass: .75,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "质量不变，将合力加倍。"
  }, {
    seconds: 5,
    from: {
      force: .6,
      mass: 1.5,
      progress: 0
    },
    to: {
      progress: 100
    },
    caption: "合力恢复基准值，将质量加倍。"
  }]),
  source: Kr + "1/pages/5-3-newtons-second-law"
};

export { zd };
