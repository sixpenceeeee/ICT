// 仿真模型与实验配置：探究二力平衡的条件 (two-forces)
import { Ya } from "../../../_shared/runtime.js";

function wu(e, s, r, o = !1) {
  const a = o ? e : -e,
    n = a + s,
    i = r * (s - a) / 2;
  return {
    net: n,
    torque: i,
    balanced: Math.abs(n) < 1e-9 && Math.abs(i) < 1e-9
  };
}
export const experimentConfig = {
  id: "two-forces",
  defaults: {
    left: 2,
    right: 2,
    separation: 0
  },
  camera: [3.1, 5.5, 8.8],
  target: [-.5, 1.35, 0],
  model: "二力平衡 · 水平受力分析",
  goal: "比较两力大小与作用线，判断物体能否保持平衡",
  fields: [Ya("left", "左向拉力", 1, 5, .1, "N"), Ya("right", "右向拉力", 1, 5, .1, "N"), Ya("separation", "作用线间距", 0, 15, 1, "cm")],
  presets: [{
    label: "等大反向共线",
    values: {
      left: 2,
      right: 2,
      separation: 0
    }
  }, {
    label: "大小不同",
    values: {
      left: 2,
      right: 4,
      separation: 0
    }
  }, {
    label: "等大但不共线",
    values: {
      left: 3,
      right: 3,
      separation: 15
    }
  }],
  steps: ["观察同一个物体受到的水平相反拉力", "改变一侧拉力，比较合力", "点击切换共线按钮，观察作用线间距", "记录合力与力矩，检查两个条件是否同时为零"],
  principle: "同一物体受到大小相等、方向相反、作用在同一直线上的两个力时，二力平衡。仅合力为零仍可能存在使物体转动的力偶。",
  limitation: "显示释放前瞬间的水平受力分析，重力与台面支持力竖直平衡，忽略滚珠摩擦。拉力源理想可调，未模拟释放后的平移或转动，不把失衡物体固定画面解释为静止平衡。",
  source: "https://openstax.org/books/college-physics-2e/pages/9-2-the-second-condition-for-equilibrium",
  result: e => {
    const s = wu(e.left, e.right, e.separation / 100);
    return {
      title: "二力平衡判断",
      value: s.balanced ? "二力平衡" : Math.abs(s.net) < 1e-9 ? "合力为零，但会转动" : "二力不平衡",
      details: [`水平合力 ${s.net.toFixed(2)} N（向右为正）`, `合力矩 ${s.torque.toFixed(3)} N·m`]
    };
  },
  headers: ["左向拉力/N", "右向拉力/N", "作用线间距/cm", "合力/N", "合力矩/Nm", "平衡"],
  record: e => {
    const s = wu(e.left, e.right, e.separation / 100);
    return [String(e.left), String(e.right), String(e.separation), s.net.toFixed(3), s.torque.toFixed(4), s.balanced ? "是" : "否"];
  }
};

export { wu };
