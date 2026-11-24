// 仿真模型与实验配置：滚摆 (maxwell-wheel)
import { U5, fs, he } from "../../../_shared/runtime.js";

const Nh = (e, s) => U5(e.mass / 1e3, e.radius / 100, e.axle / 1e3, e.drop / 100, s);
const Z2 = (e, s) => {
  const r = Nh(e, s);
  return {
    title: "滚摆能量转换",
    value: `${he(r.energy, 4)} J`,
    details: [r.stage, `下降 ${he(r.descent * 100, 1)} cm · 角速度 ${he(Math.abs(r.omega), 2)} rad/s`, `势能 ${he(r.potential, 4)} J · 平动 ${he(r.translation, 4)} J · 转动 ${he(r.rotation, 4)} J`, `每股绳张力 ${he(r.tension)} N`]
  };
};
const q2 = (e, s) => {
  const r = Nh(e, s);
  return [e.mass, e.radius, e.axle, e.drop, he(r.time), he(r.descent * 100), he(r.downwardVelocity), he(r.omega), he(r.potential, 5), he(r.translation, 5), he(r.rotation, 5), r.stage].map(String);
};
export const experimentConfig = {
  id: "maxwell-wheel",
  defaults: {
    mass: 500,
    radius: 8,
    axle: 6,
    drop: 35
  },
  camera: [4.1, 4.1, 10.2],
  target: [.1, 2.7, 0],
  model: "竖直导向双绳滚摆 · 平动与转动",
  goal: "观察滚摆放绳下降、重新绕绳回升，比较势能、平动能和转动能",
  fields: [fs("mass", "飞轮质量", 300, 900, 100, "g"), fs("radius", "飞轮半径 R", 6, 10, 1, "cm"), fs("axle", "绕线轴半径 r", 4, 8, 1, "mm"), fs("drop", "下降行程", 20, 45, 5, "cm")],
  presets: [{
    label: "标准滚摆",
    values: {
      mass: 500,
      radius: 8,
      axle: 6,
      drop: 35
    }
  }, {
    label: "较细绕线轴",
    values: {
      mass: 500,
      radius: 8,
      axle: 4,
      drop: 35
    }
  }, {
    label: "较大飞轮",
    values: {
      mass: 500,
      radius: 10,
      axle: 6,
      drop: 35
    }
  }, {
    label: "质量加大",
    values: {
      mass: 900,
      radius: 8,
      axle: 6,
      drop: 35
    }
  }],
  steps: ["分清飞轮半径 R 与绕线轴半径 r，确认双绳等长", "点击飞轮释放，观察下降同时转动加快", "在最低点前后暂停，观察回升时转向没有倒转", "比较三种能量之和，再仅改变轴半径或飞轮半径重做"],
  principle: "均匀实心飞轮的中心轴转动惯量 I=½mR²，细轴近竖直绳近似下 a=g/(1+I/(mr²))。本场景对有限轴径采用固定悬点到轮轴的真实切线约束，计算相应角速度与有效惯量；总能量为 mgh+½mv²+½Iω²。",
  limitation: "轻质不伸长双绳、轴及夹具质量忽略；飞轮按均匀实心圆盘处理。轴端的无摩擦竖直导向提供横向约束，不做功。最低点以理想无损瞬时冲量改变平动方向、保持角速度方向，省略真实解绕、绳伸长和反弹耗能；这不是精确回弹模型。绕线层厚、排线螺距忽略，绕线环显示剩余绕线量。回到顶端由保持销锁定，只演示一次升降。",
  source: "https://phywe-itemservice.s3.eu-central-1.amazonaws.com/sites/DMS-Phywe/PROD/de-DE/item/phy_itemtestinstruction/P2/P2131880/P2131880_en.pdf",
  result: e => Z2(e),
  headers: ["飞轮质量/g", "飞轮半径/cm", "轴半径/mm", "行程/cm", "仿真时刻/s", "下降距离/cm", "竖直向下速度/m·s⁻¹", "角速度/rad·s⁻¹", "势能/J", "平动能/J", "转动能/J", "阶段"],
  record: e => q2(e),
  simulation: {
    duration: e => Nh(e).duration,
    label: "释放滚摆",
    result: Z2,
    record: q2
  }
};

export { Nh, Z2, q2 };
