// 仿真模型与实验配置：探究产生感应电流的条件 (high-phys-induction)
import { $n, A1, Gl, Kr, Qr, Y, eo, nt, o2, vt } from "../../../_shared/runtime.js";

const Km = .15;
const Qm = 18e-5;
const ub = 20;
function dc(e, s, r, o, a) {
  const n = e / 100 / Km,
    i = o === 0 ? 1 : -1,
    l = 1 + n * n,
    c = i * Qm / l ** 1.5,
    d = 3 * r * i * Qm * n * (s / 100) / Km / l ** 2.5;
  return {
    flux: c,
    emf: d,
    current: a ? d / ub : 0
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-induction",
  model: "铜线圈与中心零位检流计 · 磁通变化与回路条件",
  camera: [-.37, 4.27, 9.37],
  target: [0, 1.36, .03],
  defaults: {
    distance: 18,
    speed: -60,
    turns: 360,
    pole: 0,
    closed: 1
  },
  fields: [nt("distance", "磁体与线圈中心距", 6, 40, 1, "cm"), nt("speed", "轴向速度（靠近为负）", -90, 90, 5, "cm/s"), nt("turns", "线圈匝数", 90, 450, 45, "匝"), Gl("pole", "朝向线圈的磁极", ["N 极", "S 极"]), o2],
  presets: [{
    label: "静止",
    values: {
      speed: 0,
      closed: 1
    }
  }, {
    label: "N 极靠近",
    values: {
      pole: 0,
      speed: -60,
      closed: 1
    }
  }, {
    label: "N 极远离",
    values: {
      pole: 0,
      speed: 60,
      closed: 1
    }
  }, {
    label: "靠近 · 开路",
    values: {
      pole: 0,
      speed: -60,
      closed: 0
    }
  }],
  goal: "分别改变磁体速度、磁极和开关状态，区分磁通、感应电动势与感应电流。",
  steps: ["拖动磁体选取位置，松手时速度为 0，观察检流计。", "设定靠近或远离速度，观察偏转；反转磁极再次对照。", "保持磁体运动并断开回路，对比感应电动势和电流。"],
  principle: "感应电动势 ε = −N dΦ/dt。磁通变化时存在感应电动势，闭合回路中才有感应电流。",
  limitation: "采用轴向磁通近似和固定的 20 Ω 总回路电阻。符号按设定绕向，匝数和磁场并非按器材实测标定。手动拖动选取位置，右侧速度指定该处瞬时条件；自动演示放慢呈现。",
  result: e => {
    const s = dc(e.distance, e.speed, e.turns, e.pole, !!e.closed);
    return Qr("检流计 · 感应电流", Y(s.current * 1e3, 2) + " mA", `ε = ${Y(s.emf * 1e3, 2)} mV · 单匝磁通 ${Y(s.flux * 1e3, 3)} mWb`, e.closed ? e.speed === 0 ? "磁体静止，磁通不随时间变化。" : s.current > 0 ? "指针向正端偏转。" : "指针向负端偏转。" : "回路断开，电流为零。");
  },
  headers: ["中心距/cm", "速度/(cm/s)", "匝数", "磁极", "回路", "单匝磁通/mWb", "电动势/mV", "感应电流/mA"],
  record: e => {
    const s = dc(e.distance, e.speed, e.turns, e.pole, !!e.closed);
    return [String(e.distance), String(e.speed), String(e.turns), e.pole === 0 ? "N" : "S", A1(e.closed), Y(s.flux * 1e3), Y(s.emf * 1e3, 2), Y(s.current * 1e3, 2)];
  },
  parameterRun: {
    create: e => {
      const s = e.speed === 0 ? e.distance : e.speed < 0 ? 6 : 40,
        r = e.speed === 0 ? "磁体保持静止，观察检流计。" : s === e.distance ? "磁体已在该方向的行程端点。可调整起点或反向后观察运动。" : "从设定位置和方向放慢呈现磁体运动，对照感应电动势与回路电流。";
      return $n(e, "distance", e.distance, s, 1, r);
    }
  },
  demonstration: vt({
    distance: 1
  }, [{
    seconds: 5,
    from: {
      distance: 34,
      speed: -60,
      turns: 360,
      pole: 0,
      closed: 1
    },
    to: {
      distance: 13
    },
    caption: "N 极靠近线圈，观察检流计偏转。"
  }, {
    seconds: 5,
    from: {
      distance: 13,
      speed: 60,
      turns: 360,
      pole: 0,
      closed: 1
    },
    to: {
      distance: 34
    },
    caption: "反向远离线圈，检流计向另一侧偏转。"
  }, {
    seconds: 5,
    from: {
      distance: 34,
      speed: -60,
      turns: 360,
      pole: 0,
      closed: 0
    },
    to: {
      distance: 13
    },
    caption: "断开回路并再次靠近。观察感应电动势仍出现，电流为零。"
  }]),
  source: Kr + "2/pages/13-1-faradays-law"
};

export { Km, Qm, ub, dc };
