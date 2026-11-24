// 仿真模型与实验配置：测量电源的电动势和内阻 (high-phys-emf)
import { A1, Kr, Qr, Y, eo, nt, o2, vt } from "../../../_shared/runtime.js";

function ja(e, s, r, o = !0) {
  const a = o ? e / (r + s) : 0;
  return {
    current: a,
    voltage: e - a * s
  };
}
function fp(e, s) {
  const r = e.current - s.current;
  if (Math.abs(r) < 1e-9) return null;
  const o = (s.voltage - e.voltage) / r;
  return {
    internal: o,
    emf: e.voltage + e.current * o
  };
}
export const experimentConfig = {
  ...eo,
  id: "high-phys-emf",
  model: "闭合电路 · 电池、滑动变阻器与伏安表",
  camera: [.5, 5.2, 10.2],
  target: [0, 1.03, .03],
  defaults: {
    emf: 4.5,
    internal: 1.2,
    load: 6,
    closed: 1
  },
  fields: [nt("emf", "电源设定 E", 1.5, 6, .1, "V"), nt("internal", "电源设定内阻", .2, 2.5, .1, "Ω"), nt("load", "外电阻", 2, 18, .5, "Ω"), o2],
  presets: [{
    label: "采样 A · 3 Ω",
    values: {
      load: 3,
      closed: 1
    }
  }, {
    label: "采样 B · 12 Ω",
    values: {
      load: 12,
      closed: 1
    }
  }, {
    label: "开路对照",
    values: {
      closed: 0
    }
  }],
  goal: "用不同负载下的两组 I、U 读数求直线截距和斜率，测定电源的电动势与内阻。",
  steps: ["闭合开关，依次选择采样 A 和 B 或拖动变阻器，分别记录电流与端电压。", "用两组读数求 r = (U₂ − U₁)/(I₁ − I₂)，再代入求 E。", "断开开关，比较开路电压与拟合截距。"],
  principle: "电源以理想电动势 E 串联内阻 r 表示，放电时 U = E − Ir。U–I 直线的纵截距为 E，斜率为 −r。",
  limitation: "伏安表均理想，内阻恒定。右上图固定显示 3 Ω 和 12 Ω 两个模拟采样点，橙点是当前读数。",
  result: e => {
    const s = ja(e.emf, e.internal, e.load, !!e.closed),
      r = fp(ja(e.emf, e.internal, 3), ja(e.emf, e.internal, 12));
    return Qr("当前端电压", Y(s.voltage) + " V", `I = ${Y(s.current)} A · 开关${A1(e.closed)}`, `A/B 两点：E = ${Y(r.emf, 2)} V · r = ${Y(r.internal, 2)} Ω`);
  },
  headers: ["开关", "外电阻/Ω", "电流/A", "端电压/V"],
  record: e => {
    const s = ja(e.emf, e.internal, e.load, !!e.closed);
    return [A1(e.closed), e.closed ? Y(e.load, 1) : "开路", Y(s.current), Y(s.voltage)];
  },
  parameterRun: {
    create: e => vt({}, [{
      seconds: 2.5,
      from: {
        ...e,
        closed: 0
      },
      to: {},
      caption: "先观察开路读数，电流为零。"
    }, {
      seconds: 3.5,
      from: {
        ...e
      },
      to: {},
      caption: e.closed ? "按设定接入负载，读取电流和端电压。" : "保持设定的开路状态，读取电源端电压。"
    }])
  },
  demonstration: vt({
    load: .5
  }, [{
    seconds: 5,
    from: {
      emf: 4.5,
      internal: 1.2,
      load: 3,
      closed: 1
    },
    to: {},
    caption: "采样 A：较小的外电阻，记录电流与端电压。"
  }, {
    seconds: 6,
    from: {
      emf: 4.5,
      internal: 1.2,
      load: 3,
      closed: 1
    },
    to: {
      load: 12
    },
    caption: "移动滑片到采样 B。电流减小，端电压升高。"
  }, {
    seconds: 4,
    from: {
      emf: 4.5,
      internal: 1.2,
      load: 12,
      closed: 0
    },
    to: {},
    caption: "断开外电路。用开路电压核对 U–I 图线的纵截距。"
  }]),
  source: Kr + "2/pages/10-1-electromotive-force"
};

export { ja, fp };
