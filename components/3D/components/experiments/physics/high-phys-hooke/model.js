// 仿真模型与实验配置：探究弹簧弹力与形变量的关系 (high-phys-hooke)
import { $n, Kr, Qr, Y, eo, go, nt, vt } from "../../../_shared/runtime.js";

function Td(e, s) {
  const r = e / 1e3 * go;
  return {
    force: r,
    extension: r / s,
    measured: r ? s : null
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-hooke",
  model: "弹簧测量架 · 挂载、零点与读数指针",
  camera: [2.15, 4.35, 8],
  target: [-.15, 2.03, 0],
  defaults: {
    mass: 175,
    stiffness: 25
  },
  fields: [nt("mass", "挂载质量", 0, 350, 25, "g"), nt("stiffness", "弹簧劲度系数", 20, 55, 5, "N/m")],
  presets: [{
    label: "空载对零",
    values: {
      mass: 0
    }
  }, {
    label: "100 g",
    values: {
      mass: 100
    }
  }, {
    label: "200 g",
    values: {
      mass: 200
    }
  }],
  goal: "逐次加重，测量相对空载零点的伸长，比较同一弹簧的 F/x。",
  steps: ["卸下负载，以空载指针位置作为零点。", "上下拖动挂件或调整质量，记录每次平衡时的伸长。", "固定弹簧做至少三组记录，再换用劲度不同的弹簧。"],
  principle: "平衡时弹簧弹力大小 F = mg。在弹性限度内 F = kx，x 是相对于原长的伸长。",
  limitation: "忽略弹簧自重和悬挂附件质量。画面显示各负载下的静止平衡，未模拟加挂瞬间的振动或塑性形变。",
  result: e => {
    const s = Td(e.mass, e.stiffness);
    return Qr("平衡时的弹力与伸长", Y(s.extension * 100, 2) + " cm", `F = mg = ${Y(s.force)} N`, s.measured === null ? "空载可定零点，无法用 0/0 求劲度。" : `F/x = ${Y(s.force / s.extension, 1)} N/m`);
  },
  headers: ["质量/g", "弹力/N", "伸长/cm", "F/x/(N/m)"],
  record: e => {
    const s = Td(e.mass, e.stiffness);
    return [String(e.mass), Y(s.force), Y(s.extension * 100, 2), s.measured === null ? "空载" : Y(s.force / s.extension, 1)];
  },
  parameterRun: {
    create: e => $n(e, "mass", 0, e.mass, 25, `从空载开始逐步加至 ${e.mass} g，观察每次平衡时的伸长。`)
  },
  demonstration: vt({
    mass: 25
  }, [{
    seconds: 7,
    from: {
      mass: 0,
      stiffness: 25
    },
    to: {
      mass: 300
    },
    caption: "从空载零点逐步加重，比较每次加挂后指针所在的刻度。"
  }, {
    seconds: 7,
    from: {
      mass: 0,
      stiffness: 50
    },
    to: {
      mass: 300
    },
    caption: "换用更硬的弹簧，给它相同的负载。比较两次伸长量。"
  }]),
  source: Kr + "1/pages/8-1-potential-energy-of-a-system"
};

export { Td };
