// 仿真模型与实验配置：用托盘天平测量物体的质量 (balance)
import { ft, io, lo } from "../../../_shared/runtime.js";

function Cu(e, s, r) {
  const o = e - s - r;
  return {
    difference: o,
    balanced: Math.abs(o) < 5e-5,
    measuredMass: s + r,
    tilt: Math.max(-.14, Math.min(.14, o * 4))
  };
}
export const experimentConfig = lo({
  id: "balance",
  defaults: {
    mass: 137,
    weights: 100,
    rider: 0
  },
  camera: [3.2, 3.5, 7.5],
  target: [-.4, 1.7, 0],
  model: "托盘天平 · 等臂平衡",
  goal: "调整砝码和游码，使天平平衡，读出物体质量",
  fields: [ft("mass", "待测物体质量", 50, 300, 1, "g"), ft("weights", "右盘砝码总质量", 0, 300, 5, "g"), ft("rider", "游码示值", 0, 5, .1, "g")],
  presets: [{
    label: "测量 137 g",
    values: {
      mass: 137,
      weights: 100,
      rider: 0
    }
  }, {
    label: "平衡示例",
    values: {
      mass: 137,
      weights: 135,
      rider: 2
    }
  }, {
    label: "测量 253 g",
    values: {
      mass: 253,
      weights: 200,
      rider: 0
    }
  }],
  steps: ["天平已调零，物体放左盘，砝码放右盘", "点击砝码加减按钮，先使两侧接近水平", "拖动金色游码作精细调整，或输入示值", "平衡时读出砝码总质量加游码示值并记录"],
  principle: "等臂天平平衡时，待测质量等于右盘砝码总质量与游码示值之和。游码刻度已换算为对右盘等效的质量。",
  limitation: "自动调零、理想等臂；砝码以总质量组合展示，未实现逐个自由取放。游码在整段横标尺上移动，零位力矩已由调零补偿；0–5 g，每小格 0.1 g。下部平行梁保持托盘水平。梁倾角仅表示失衡方向，不是刚体动态或仪器误差仿真。",
  source: io("9-2-the-second-condition-for-equilibrium"),
  result: e => ({
    title: "天平状态",
    value: Cu(e.mass / 1e3, e.weights / 1e3, e.rider / 1e3).balanced ? `平衡 · ${(e.weights + e.rider).toFixed(1)} g` : e.mass > e.weights + e.rider ? "左盘偏重" : "右盘偏重",
    details: [`砝码 + 游码 = ${(e.weights + e.rider).toFixed(1)} g`, "失衡时不能据此报告测量质量"]
  }),
  observations: [{
    label: "砝码加游码/g",
    read: e => (e.weights + e.rider).toFixed(1)
  }, {
    label: "是否平衡",
    read: e => Cu(e.mass / 1e3, e.weights / 1e3, e.rider / 1e3).balanced ? "是" : "否"
  }]
});

export { Cu };
