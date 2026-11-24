// 仿真模型与实验配置：探究杠杆的平衡条件 (lever)
function bu(e, s, r, o) {
  const a = e * 9.81 * s,
    n = r * 9.81 * o;
  return {
    left: a,
    right: n,
    balanced: Math.abs(a - n) < 1e-4,
    tilt: Math.abs(a - n) < 1e-4 ? 0 : Math.sign(a - n) * .16
  };
}
export const experimentConfig = {
  id: "lever",
  defaults: {
    leftCount: 2,
    rightCount: 2,
    leftHook: 3,
    rightHook: 3
  },
  camera: [3.5, 3.1, 7.5],
  target: [0, 1.65, 0],
  model: "理想杠杆 · 静力平衡",
  goal: "改变挂点与钩码数量，找出使杠杆水平平衡的组合",
  fields: [{
    key: "leftCount",
    label: "左侧钩码",
    min: 1,
    max: 6,
    step: 1,
    unit: "个 × 50 g"
  }, {
    key: "leftHook",
    label: "左挂点",
    min: 1,
    max: 6,
    step: 1,
    unit: "格 × 5 cm"
  }, {
    key: "rightCount",
    label: "右侧钩码",
    min: 1,
    max: 6,
    step: 1,
    unit: "个 × 50 g"
  }, {
    key: "rightHook",
    label: "右挂点",
    min: 1,
    max: 6,
    step: 1,
    unit: "格 × 5 cm"
  }],
  presets: [{
    label: "等臂平衡",
    values: {
      leftCount: 2,
      rightCount: 2,
      leftHook: 3,
      rightHook: 3
    }
  }, {
    label: "不等臂平衡",
    values: {
      leftCount: 3,
      rightCount: 2,
      leftHook: 2,
      rightHook: 3
    }
  }, {
    label: "观察失衡",
    values: {
      leftCount: 3,
      rightCount: 2,
      leftHook: 4,
      rightHook: 3
    }
  }],
  steps: ["初始杠杆水平，两侧各挂两个 50 g 钩码", "点击梁上的挂点数字移动钩码，或使用右侧参数", "改变一侧钩码数量，再调整另一侧挂点使杠杆平衡", "记录至少三组平衡组合，比较左右 F×l"],
  principle: "水平平衡时 F₁l₁ = F₂l₂。每个钩码质量为 50 g，每格为 5 cm。力臂是支点到力的作用线的垂直距离。",
  limitation: "忽略杠杆自重、挂钩质量和摩擦。所列力矩按水平状态计算；倾斜仅表示失衡方向，不是刚体运动解。此版采用点击挂点和参数调整，未实现自由拖放钩码。",
  source: "https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium",
  result: e => {
    const s = bu(e.leftCount * .05, e.leftHook * .05, e.rightCount * .05, e.rightHook * .05);
    return {
      title: "平衡状态",
      value: s.balanced ? "杠杆平衡" : s.left > s.right ? "左侧下沉" : "右侧下沉",
      details: [`左 F·l = ${s.left.toFixed(4)} N·m`, `右 F·l = ${s.right.toFixed(4)} N·m`, `水平力臂：左 ${e.leftHook * 5} cm · 右 ${e.rightHook * 5} cm`]
    };
  },
  headers: ["左质量/g", "左力臂/cm", "右质量/g", "右力臂/cm", "左力矩/Nm", "右力矩/Nm", "状态"],
  record: e => {
    const s = bu(e.leftCount * .05, e.leftHook * .05, e.rightCount * .05, e.rightHook * .05);
    return [String(e.leftCount * 50), String(e.leftHook * 5), String(e.rightCount * 50), String(e.rightHook * 5), s.left.toFixed(4), s.right.toFixed(4), s.balanced ? "平衡" : "失衡"];
  }
};

export { bu };
