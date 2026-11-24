// 仿真模型与实验配置：月相观测 (geo-moon-phases)
import { C0, k0, vt } from "../../../_shared/runtime.js";

const b6 = Math.PI / 180;
const ji = ["新月", "娥眉月", "上弦月", "盈凸月", "满月", "亏凸月", "下弦月", "残月"];
function Fd(e) {
  const s = (e % 360 + 360) % 360,
    r = s * b6,
    o = s / 90,
    a = Number.isInteger(o) ? o * 2 : Math.floor(o) * 2 + 1;
  return {
    angle: s,
    fraction: (1 - Math.cos(r)) / 2,
    phase: a,
    lightX: Math.sin(r),
    lightZ: -Math.cos(r)
  };
}
export const experimentConfig = {
  ...k0,
  id: "geo-moon-phases",
  model: "日地月观测舱 · 轨道与地球视角",
  camera: [.28, 9.02, 11.32],
  target: [.02, 2.07, 0],
  defaults: {
    angle: 136
  },
  fields: [C0("angle", "月球轨道位置", 0, 360, 2, "°")],
  presets: [{
    label: "新月",
    values: {
      angle: 0
    }
  }, {
    label: "上弦月",
    values: {
      angle: 90
    }
  }, {
    label: "满月",
    values: {
      angle: 180
    }
  }, {
    label: "下弦月",
    values: {
      angle: 270
    }
  }],
  goal: "跟踪月球沿轨道移动，同时观察太阳照明、地球视线和地球所见的月相。",
  steps: ["拖动月球位置，分别观察新月、上弦、满月和下弦。", "比较轨道场景与地球视角里的亮面。", "放大月相图，观察盈月和亏月的亮面方向。"],
  principle: "太阳照亮月球的一半。月球绕地球公转时，从地球能看到的受光比例随日地月相对位置改变。观察图采用北向朝上的统一方向。",
  limitation: "光照用平行光，日地月距离、天体大小和演示速度经过缩放。亮面比例按理想相位角计算，场景用于月相观察。",
  headers: ["轨道位置", "月相类别", "可见亮面"],
  result: e => {
    const s = Fd(e.angle);
    return {
      title: "地球视角 · 北向朝上",
      value: ji[s.phase],
      details: [`可见亮面 ${(s.fraction * 100).toFixed(1)}%`, "右侧月盘和轨道月球共享同一照明方向。"]
    };
  },
  record: e => {
    const s = Fd(e.angle);
    return [e.angle + "°", ji[s.phase], (s.fraction * 100).toFixed(1) + "%"];
  },
  demonstration: vt({
    angle: 2
  }, [{
    seconds: 6,
    from: {
      angle: 0
    },
    to: {
      angle: 90
    },
    caption: "从新月到上弦，地球所见亮面由很细的月牙逐渐变为半圆。"
  }, {
    seconds: 6,
    from: {
      angle: 90
    },
    to: {
      angle: 180
    },
    caption: "上弦之后，地球所见受光面积继续增加，到达满月。"
  }, {
    seconds: 6,
    from: {
      angle: 180
    },
    to: {
      angle: 270
    },
    caption: "满月过后亮面逐渐减少。下弦的亮边与上弦相反。"
  }, {
    seconds: 6,
    from: {
      angle: 270
    },
    to: {
      angle: 360
    },
    caption: "残月继续变细，完成一轮月相变化。"
  }])
};

export { b6, ji, Fd };
