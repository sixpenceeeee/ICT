// 仿真模型与实验配置：用双缝干涉实验测量光的波长 (high-phys-interference)
import { $n, Gl, Kr, Qr, Y, eo, nt, vt } from "../../../_shared/runtime.js";

const uc = [{
  name: "红光",
  nm: 633,
  color: "#ff4e45"
}, {
  name: "绿光",
  nm: 532,
  color: "#7ef761"
}, {
  name: "蓝光",
  nm: 450,
  color: "#6ea0ff"
}];
function Gd(e, s, r, o, a) {
  const n = uc[e].nm * .001 * r / s,
    i = a * s / (r * o) * 1e3;
  return {
    spacing: n,
    measured: i,
    aligned: Math.abs(a - o * n) <= .06
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-interference",
  model: "双缝光具座 · 有限缝宽条纹与测量游标",
  camera: [-4.1, 4.14, 9.37],
  target: [.05, 1.36, .08],
  defaults: {
    color: 0,
    separation: .32,
    length: 1.1,
    order: 1,
    reading: 2.18
  },
  fields: [Gl("color", "激光颜色", uc.map(e => e.name)), nt("separation", "双缝间距 d", .28, .58, .02, "mm"), nt("length", "双缝到光屏 L", .6, 1.4, .05, "m"), nt("order", "目标亮纹级次 n", 1, 3, 1, "级"), nt("reading", "游标距中央亮纹", 0, 10, .01, "mm")],
  presets: [{
    label: "第一级 · 待对准",
    values: {
      order: 1,
      reading: 1.6
    }
  }, {
    label: "第三级 · 待对准",
    values: {
      order: 3,
      reading: 5.8
    }
  }, {
    label: "拉远光屏",
    values: {
      length: 1.4
    }
  }],
  goal: "把游标对准已知级次的亮纹，用多级距离反求激光波长。",
  steps: ["观察中央亮纹作为零点。选定目标级次后，在右上方放大条纹图。", "调游标对准右侧第 n 级亮纹中心，读取与中央的距离。", "用 λ ≈ xd/(nL) 求波长，改变屏距或测量级次复测。"],
  principle: "远场近轴条件下第 n 级亮纹位置 xₙ ≈ nλL/d。条纹相对光强用两相干狭缝叠加并乘单缝包络显示。",
  limitation: "采用平面单色相干波与近轴近似。双缝宽度、观察屏及条纹在三维场景中放大绘制。游标离理论条纹中心 0.06 mm 以内视为对准。",
  result: e => {
    const s = Gd(e.color, e.separation, e.length, e.order, e.reading);
    return Qr("游标反求波长", s.aligned ? Y(s.measured, 0) + " nm" : "待对准亮纹", `目标第 ${e.order} 级 · 游标 ${Y(e.reading, 2)} mm`, s.aligned ? "可换用另一级条纹复测。" : `按当前游标换算 ${Y(s.measured, 0)} nm，移动到目标亮纹后再读数。`);
  },
  headers: ["颜色", "缝距/mm", "屏距/m", "目标级次", "游标读数/mm", "反求波长/nm", "对准状态"],
  record: e => {
    const s = Gd(e.color, e.separation, e.length, e.order, e.reading);
    return [uc[e.color].name, Y(e.separation, 2), Y(e.length, 2), String(e.order), Y(e.reading, 2), s.aligned ? Y(s.measured, 1) : "—", s.aligned ? "已对准" : "待对准"];
  },
  parameterRun: {
    create: e => $n(e, "reading", 0, e.reading, .01, `保持选定的光色、缝距和屏距，将游标移至 ${Y(e.reading, 2)} mm，核对是否对准第 ${e.order} 级亮纹。`)
  },
  demonstration: vt({
    reading: .01,
    length: .05
  }, [{
    seconds: 6,
    from: {
      color: 0,
      separation: .32,
      length: 1.1,
      order: 1,
      reading: 0
    },
    to: {
      reading: 2.18
    },
    caption: "将游标从中央亮纹移到右侧第一级，读取距离并反求波长。"
  }, {
    seconds: 6,
    from: {
      color: 0,
      separation: .32,
      length: 1.1,
      order: 3,
      reading: 2.18
    },
    to: {
      reading: 6.53
    },
    caption: "再找第三级。总距离增大，除以级次后核对波长。"
  }, {
    seconds: 6,
    from: {
      color: 0,
      separation: .32,
      length: 1.1,
      order: 3,
      reading: 6.53
    },
    to: {
      length: 1.4,
      reading: 8.31
    },
    caption: "拉远光屏，条纹变宽。对准第三级后比较反求的波长。"
  }]),
  source: Kr + "3/pages/3-2-mathematics-of-interference"
};

export { uc, Gd };
