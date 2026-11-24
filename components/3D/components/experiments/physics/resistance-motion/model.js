// 仿真模型与实验配置：阻力对物体运动的影响 (resistance-motion)
import { Al, G5, V2, fs, he } from "../../../_shared/runtime.js";

const zh = (e, s) => G5(e.speed / 100, e.coefficient, e.mass / 1e3, s);
const Y2 = (e, s) => {
  const r = zh(e, s);
  return {
    title: r.stopped ? "实际停止距离" : "当前运动距离",
    value: `${he(r.distance * 100, 1)} cm`,
    details: [r.stage, `速度 ${he(r.velocity)} m/s · 阻力 ${he(r.force)} N`, `剩余动能 ${he(r.kinetic, 4)} J · 阻力耗能 ${he(r.loss, 4)} J`]
  };
};
const X2 = (e, s) => {
  const r = zh(e, s);
  return [e.speed, e.coefficient, e.mass, he(r.time), he(r.distance * 100), he(r.velocity), he(r.loss, 4), r.stage].map(String);
};
export const experimentConfig = {
  id: "resistance-motion",
  defaults: {
    speed: 60,
    coefficient: .1,
    mass: 400
  },
  camera: [4.2, 4.1, 10.5],
  target: [.2, 1.3, 0],
  model: "水平小车 · 恒定等效阻力",
  goal: "保持相同初速度，比较不同阻力条件下小车的减速和运动距离",
  fields: [fs("speed", "释放初速度", 30, 80, 10, "cm/s"), Al("coefficient", "阻力条件", [[0, "理想无阻力"], [.05, "较小阻力 c=0.05"], [.1, "中等阻力 c=0.10"], [.2, "较大阻力 c=0.20"]]), fs("mass", "小车总质量", 200, 800, 100, "g")],
  presets: [{
    label: "中等阻力",
    values: {
      speed: 60,
      coefficient: .1,
      mass: 400
    }
  }, {
    label: "较小阻力",
    values: {
      speed: 60,
      coefficient: .05,
      mass: 400
    }
  }, {
    label: "较大阻力",
    values: {
      speed: 60,
      coefficient: .2,
      mass: 400
    }
  }, {
    label: "理想无阻力",
    values: {
      speed: 60,
      coefficient: 0,
      mass: 400
    }
  }],
  steps: ["选定相同初速度，点击小车或释放按钮开始", "观察速度和位移，暂停时用车身中心对准标尺", "只更换阻力条件，再次释放并比较停止距离", "选择理想无阻力，注意观察结束时速度仍不为零"],
  principle: "运动时等效阻力 F=c·mg，减速度大小 a=cg，v=v₀−at，x=v₀t−at²/2；速度降至零后不反向。当 c=0 时合力为零，小车保持匀速直线运动。阻力做功等于动能减少。",
  limitation: "本实验从已经获得给定初速度的时刻开始，不模拟施加初速度的过程。质量集中在车身，车轮转动惯量忽略；c 为教学用恒定等效阻力系数，不是所画表面材料的实测值。零阻力仅观察前85 cm，观察终点不是停止位置。",
  source: V2,
  result: e => Y2(e),
  headers: ["初速度/cm·s⁻¹", "等效阻力系数", "总质量/g", "仿真时刻/s", "当前距离/cm", "当前速度/m·s⁻¹", "阻力耗能/J", "阶段"],
  record: e => X2(e),
  simulation: {
    duration: e => zh(e).duration,
    label: "释放小车",
    endLabel: "观察结束",
    recordPendingLabel: "观察完成后记录",
    result: Y2,
    record: X2
  }
};

export { zh, Y2, X2 };
