// 仿真模型与实验配置：小车制动时载荷的惯性 (inertia-cart)
import { Al, H5, V2, fs, he } from "../../../_shared/runtime.js";

const Gh = (e, s) => H5(e.speed / 100, e.brake / 1e3, e.coefficient, e.mass / 1e3, e.strapped === 1, s);
const tf = (e, s) => {
  const r = Gh(e, s);
  return {
    title: "载荷相对小车前移",
    value: `${he(r.relative * 100, 2)} cm`,
    details: [r.stage, `车速 ${he(r.cartSpeed)} m/s · 载荷速度 ${he(r.loadSpeed)} m/s`, `制动减速度 ${he(r.brakeDeceleration, 2)} m/s²`, `接触面摩擦生热 ${he(r.frictionHeat, 4)} J`]
  };
};
const sf = (e, s) => {
  const r = Gh(e, s);
  return [e.speed, e.brake, e.coefficient, e.mass, e.strapped === 1 ? "固定" : "自由", he(r.time), he(r.cartDistance * 100), he(r.loadDistance * 100), he(r.relative * 100), he(r.cartSpeed), he(r.loadSpeed), he(r.frictionHeat, 5), r.stage].map(String);
};
export const experimentConfig = {
  id: "inertia-cart",
  defaults: {
    speed: 60,
    brake: 150,
    coefficient: .15,
    mass: 200,
    strapped: 0
  },
  camera: [4.5, 4.5, 11.4],
  target: [-.3, 1.3, 0],
  model: "制动小车 · 自由载荷与固定载荷",
  goal: "比较小车制动时载荷是否继续前移，理解惯性、摩擦与约束的作用",
  fields: [fs("speed", "小车初速度", 30, 70, 10, "cm/s"), fs("brake", "小车制动用时", 100, 400, 50, "ms"), fs("coefficient", "载荷与车面摩擦因数", .1, .3, .05, ""), fs("mass", "载荷质量", 100, 400, 100, "g"), Al("strapped", "载荷状态", [[0, "自由放置"], [1, "固定带约束"]])],
  presets: [{
    label: "急停 · 自由载荷",
    values: {
      speed: 60,
      brake: 150,
      coefficient: .15,
      mass: 200,
      strapped: 0
    }
  }, {
    label: "缓慢制动",
    values: {
      speed: 30,
      brake: 400,
      coefficient: .15,
      mass: 200,
      strapped: 0
    }
  }, {
    label: "固定载荷",
    values: {
      speed: 60,
      brake: 150,
      coefficient: .15,
      mass: 200,
      strapped: 1
    }
  }, {
    label: "更粗糙车面",
    values: {
      speed: 60,
      brake: 150,
      coefficient: .3,
      mass: 200,
      strapped: 0
    }
  }],
  steps: ["自由放置载荷，点击小车启动；车身中心前进15 cm后触发制动", "在制动过程中暂停，比较小车与载荷速度和相对位置", "增加制动用时或摩擦，观察是否还发生相对滑动", "使用固定带再次比较，说明改变载荷运动状态需要实际作用力"],
  principle: "小车按给定制动时间减速，b=v₀/T。自由载荷只有当 b>μg 时相对车面前滑，滑动时其减速度为 μg；否则静摩擦足够使其随车减速。固定带约束使载荷与车保持相对静止。滑动摩擦生热为 μmg×相对滑动距离。",
  limitation: "静、动摩擦因数取同一个教学值，车面水平，载荷只平移不倾倒，车轮惯量忽略。制动由外部机构控制，不计算小车质量和制动器功率；固定带承担所需约束力但不求弹性。车长60 cm，开放参数下载荷始终留在车面内，不演示跌落或碰撞。",
  source: V2,
  result: e => tf(e),
  headers: ["初速度/cm·s⁻¹", "制动时间/ms", "摩擦因数", "载荷质量/g", "固定状态", "仿真时刻/s", "小车位移/cm", "载荷位移/cm", "相对前移/cm", "车速/m·s⁻¹", "载荷速度/m·s⁻¹", "摩擦生热/J", "阶段"],
  record: e => sf(e),
  simulation: {
    duration: e => Gh(e).duration,
    label: "启动并制动",
    result: tf,
    record: sf
  }
};

export { Gh, tf, sf };
