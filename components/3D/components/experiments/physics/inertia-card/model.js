// 仿真模型与实验配置：抽卡片观察硬币的惯性 (inertia-card)
import { $5, Al, fs, he } from "../../../_shared/runtime.js";

const Dh = (e, s) => $5(e.speed, e.coefficient, e.mass / 1e3, e.height / 100, s);
const Q2 = (e, s) => {
  const r = Dh(e, s);
  return {
    title: "硬币横向位移",
    value: `${he(r.coinX * 100, 2)} cm`,
    details: [r.stage, `硬币横向速度 ${he(r.vx)} m/s · 卡片速度 ${he(r.cardVelocity)} m/s`, `卡片已移动 ${he(r.cardX * 100, 1)} cm`, `硬币底面离桌面 ${he((r.coinY - .001) * 100, 2)} cm`]
  };
};
const ef = (e, s) => {
  const r = Dh(e, s);
  return [e.speed, e.coefficient, e.mass, e.height, he(r.time), he(r.cardX * 100), he(r.coinX * 100), he(r.coinY * 100), he(r.vx), he(r.cardVelocity), r.stage].map(String);
};
export const experimentConfig = {
  id: "inertia-card",
  defaults: {
    speed: 1.5,
    coefficient: .2,
    mass: 10,
    height: 12
  },
  camera: [4.5, 4.3, 8.1],
  target: [.3, 1.7, 0],
  model: "硬币抽卡 · 摩擦冲量与失去支撑",
  goal: "比较快抽和慢抽卡片，理解硬币横向运动与下落的不同原因",
  fields: [Al("speed", "抽卡速度", [[.2, "慢抽 0.2 m/s"], [1.5, "快抽 1.5 m/s"], [2, "快抽 2.0 m/s"]]), fs("coefficient", "币与卡摩擦因数", .1, .3, .05, ""), fs("mass", "硬币质量", 5, 20, 5, "g"), fs("height", "杯内沿高度", 10, 16, 1, "cm")],
  presets: [{
    label: "快速抽卡",
    values: {
      speed: 1.5,
      coefficient: .2,
      mass: 10,
      height: 12
    }
  }, {
    label: "慢速抽卡",
    values: {
      speed: .2,
      coefficient: .2,
      mass: 10,
      height: 12
    }
  }, {
    label: "更快抽卡",
    values: {
      speed: 2,
      coefficient: .2,
      mass: 10,
      height: 12
    }
  }, {
    label: "增大摩擦",
    values: {
      speed: 1.5,
      coefficient: .3,
      mass: 10,
      height: 12
    }
  }],
  steps: ["将硬币置于杯口上方，选择快抽并点击卡片或抽卡按钮", "观察硬币仍有少量横向位移，失去支撑后在重力作用下下落", "改为慢抽，观察摩擦使硬币逐渐随卡移动", "保持速度不变，改变摩擦或质量比较，避免把惯性当成一种力"],
  principle: "接触滑动时硬币受水平摩擦 μmg，产生 a=μg；达到卡片速度后相对静止。卡片后沿经过硬币重心时，教学模型撤去竖直支撑，之后按水平匀速、竖直自由落体计算。快速抽卡作用时间短，横向冲量较小。",
  limitation: "恒速机构保持卡片水平，起动过程理想化；忽略薄硬币翻转，以重心越过后沿作为失支撑判据。杯内半径6 cm、币半径1.2 cm，开放参数已检查落点均在杯内；落地完全非弹性。慢抽在18 cm行程处结束观察，卡与币仍共同运动，未模拟随后制动。速度为离散选项，不开放可能撞杯沿的中间工况。",
  source: "https://lecdem.physics.umd.edu/highlight-tablecloth1.html",
  result: e => Q2(e),
  headers: ["抽卡速度/m·s⁻¹", "摩擦因数", "硬币质量/g", "杯沿高度/cm", "仿真时刻/s", "卡片位移/cm", "币横向位移/cm", "币心高度/cm", "币横向速度/m·s⁻¹", "卡片速度/m·s⁻¹", "阶段"],
  record: e => ef(e),
  simulation: {
    duration: e => Dh(e).duration,
    label: "抽出卡片",
    endLabel: "观察结束",
    recordPendingLabel: "观察完成后记录",
    result: Q2,
    record: ef
  }
};

export { Dh, Q2, ef };
