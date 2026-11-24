// 仿真模型与实验配置：洋流成因 (geo-ocean-currents)
import { C0, P0, S1, k0, vt } from "../../../_shared/runtime.js";

function Ed(e, s) {
  const r = Math.sign(s),
    o = Math.abs(s) / 100,
    a = r > 0 ? "左" : "右";
  return {
    direction: r,
    strength: o,
    value: r === 0 ? "静水对照" : e === 0 ? r > 0 ? "表层向右流动" : "表层向左流动" : a + "侧较密水下沉"
  };
}
const w1 = ["风驱动", "密度差驱动"];
export const experimentConfig = {
  ...k0,
  id: "geo-ocean-currents",
  model: "海洋动力水槽 · 风驱表层与密度下沉",
  camera: [2.53, 5.28, 11.47],
  target: [0, 1.35, 0],
  defaults: {
    mode: 1,
    drive: 75
  },
  fields: [P0("mode", "驱动机制", w1), C0("drive", "驱动方向与强度", -100, 100, 5, "%")],
  presets: [{
    label: "静水对照",
    values: {
      drive: 0
    }
  }, {
    label: "向右吹风",
    values: {
      mode: 0,
      drive: 80
    }
  }, {
    label: "左侧较密",
    values: {
      mode: 1,
      drive: 85
    }
  }, {
    label: "右侧较密",
    values: {
      mode: 1,
      drive: -85
    }
  }],
  goal: "分别施加风驱动与密度差，对比表层水流、下沉位置和深层流向。",
  steps: ["先用静水对照，再加风，观察水面附近的示踪粒子。", "切换密度差驱动，观察较密水下沉后的底层移动。", "反转驱动或较密一侧，核对观察窗中的箭头。"],
  principle: "风通过应力驱动近表面水体，温度和盐度的差异可形成密度差。密度较大的水容易下沉，水槽中可出现与之对应的补偿流动。",
  limitation: "透明水槽显示理想驱动和闭槽补偿。百分比是模型控制量。开放海洋还受地转、边界和混合等影响。",
  headers: ["驱动机制", "方向与强度", "观察现象"],
  result: e => {
    const s = Ed(e.mode, e.drive);
    return {
      title: w1[e.mode] + " · 水槽实验",
      value: s.value,
      details: [e.mode === 0 ? "正值向右吹风，负值向左吹风。" : "正值左侧较密，负值右侧较密。", s.direction === 0 ? "示踪流线在静水对照中隐藏。" : e.mode === 0 ? "对照气流与靠近水面的流向。" : "观察较密一侧下沉，底层流向另一侧。"]
    };
  },
  record: e => [w1[e.mode], S1(e.drive), Ed(e.mode, e.drive).value],
  demonstration: vt({
    drive: 5
  }, [{
    seconds: 6,
    from: {
      mode: 0,
      drive: 0
    },
    to: {
      drive: 85
    },
    caption: "从静水逐渐加风，观察最先被驱动的是靠近水面的水。"
  }, {
    seconds: 6,
    from: {
      mode: 1,
      drive: 0
    },
    to: {
      drive: 85
    },
    caption: "切换密度差驱动。较密水从左侧下沉，再沿槽底向另一侧移动。"
  }, {
    seconds: 6,
    from: {
      mode: 1,
      drive: 0
    },
    to: {
      drive: -85
    },
    caption: "将较密水换到右侧。比较下沉位置和底层流向的反转。"
  }])
};

export { Ed, w1 };
