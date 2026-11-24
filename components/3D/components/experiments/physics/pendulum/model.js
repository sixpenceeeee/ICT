// 仿真模型与实验配置：探究单摆周期与摆长的关系 (pendulum)
import { Nf } from "../../../_shared/runtime.js";

export const experimentConfig = {
  id: "pendulum",
  defaults: {
    length: 1,
    angle: 8,
    gravity: 9.81
  },
  camera: [3.3, 2.8, 6.8],
  target: [-.3, 1.9, 0],
  model: "理想单摆 · 小角度近似",
  goal: "只改变摆长，测量 10 次全振动的时间，比较周期",
  fields: [{
    key: "length",
    label: "摆长（悬点到球心）",
    min: .4,
    max: 1.8,
    step: .05,
    unit: "m"
  }, {
    key: "angle",
    label: "释放角度",
    min: -12,
    max: 12,
    step: 1,
    unit: "°"
  }, {
    key: "gravity",
    label: "重力加速度",
    min: 1.62,
    max: 20,
    step: .01,
    unit: "m/s²"
  }],
  presets: [{
    label: "短摆 0.5 m",
    values: {
      length: .5,
      angle: 8,
      gravity: 9.81
    }
  }, {
    label: "长摆 1.5 m",
    values: {
      length: 1.5,
      angle: 8,
      gravity: 9.81
    }
  }],
  steps: ["调整摆长，摆长从悬点量到球心", "拖动摆球后松手，或点击释放摆球；小角度释放", "点击计时 10 次，让系统统计完整往复运动", "记录仿真计时结果，仅改变摆长后重复，比较 T²/L"],
  principle: "小角度时 T = 2π√(L/g)。一次全振动为从同一端点出发、往返后回到该端点。周期与摆球质量无关。",
  limitation: "无空气阻力、无支点摩擦，摆球视为质点。摆角限制在 ±12°；自动计时是理想模型的仿真读数，不是真实测量误差。",
  source: "https://openstax.org/books/college-physics-2e/pages/16-4-the-simple-pendulum",
  result: e => ({
    title: "理论周期",
    value: `${Nf(e.length, e.gravity).toFixed(3)} s`,
    details: [`T²/L = ${(4 * Math.PI * Math.PI / e.gravity).toFixed(3)} s²/m`, "拖动球体可改变释放角度"]
  }),
  headers: ["摆长/m", "重力/(m/s²)", "摆角/°", "10次仿真计时/s", "仿真周期/s", "理论周期/s"],
  record: (e, s) => [e.length.toFixed(2), e.gravity.toFixed(2), String(e.angle), s === null ? "未计时" : s.toFixed(3), s === null ? "未计时" : (s / 10).toFixed(3), Nf(e.length, e.gravity).toFixed(3)]
};
