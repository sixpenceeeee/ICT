// 仿真模型与实验配置：测量金属丝的电阻率 (high-phys-resistivity)
import { $n, Gl, Kr, Qr, Y, eo, nt, vt } from "../../../_shared/runtime.js";

const lc = [{
  name: "镍铬合金（示例）",
  rho: 11e-7,
  color: "#baa88e"
}, {
  name: "康铜（示例）",
  rho: 49e-8,
  color: "#e0b88e"
}, {
  name: "不锈钢（示例）",
  rho: 72e-8,
  color: "#b1bfc2"
}];
function cc(e, s, r, o) {
  const a = lc[e].rho,
    n = s / 100,
    i = Math.PI * (r / 2e3) ** 2,
    l = o / 1e3,
    c = a * n / i,
    d = l * c;
  return {
    length: n,
    area: i,
    current: l,
    voltage: d,
    resistance: c,
    measured: d / l * i / n
  };
}
const a2 = e => Y(e * 1e6, 2);
export const experimentConfig = {
  ...eo,
  id: "high-phys-resistivity",
  model: "伏安法测量台 · 滑动触点与千分尺",
  camera: [.1, 5.4, 10.15],
  target: [0, 1.05, .02],
  defaults: {
    material: 0,
    length: 56,
    diameter: .38,
    current: 70
  },
  fields: [Gl("material", "待测材料", lc.map(e => e.name)), nt("length", "两触点间距", 20, 80, 1, "cm"), nt("diameter", "金属丝直径", .25, .65, .01, "mm"), nt("current", "试验电流", 30, 100, 5, "mA")],
  presets: [{
    label: "短试样",
    values: {
      length: 30
    }
  }, {
    label: "长试样",
    values: {
      length: 70
    }
  }, {
    label: "较细试样",
    values: {
      diameter: .27
    }
  }],
  goal: "用电流和端电压求电阻，再结合有效长度和直径计算材料电阻率。",
  steps: ["沿标尺拖动触点，读取两触点的间距；用千分尺示意读取直径。", "识别串联电流表和跨接试样的电压表，记录 I 与 U。", "改变长度后重复，比较 R 的变化和反求的 ρ。"],
  principle: "试样电阻 R = U/I，横截面积 A = πd²/4，电阻率 ρ = RA/L。",
  limitation: "材料参数是常温示例值，合金成分与温度会改变实际电阻率。忽略接触电阻、仪表负载和自热。金属丝及千分尺间隙放大绘制。",
  result: e => {
    const s = cc(e.material, e.length, e.diameter, e.current);
    return Qr("由伏安读数反求电阻率", a2(s.measured) + " × 10⁻⁶ Ω·m", `I = ${Y(s.current * 1e3, 1)} mA · U = ${Y(s.voltage, 4)} V`, `R = ${Y(s.resistance)} Ω · A = ${Y(s.area * 1e6, 4)} mm²`);
  },
  headers: ["材料", "有效长度/cm", "直径/mm", "电流/mA", "电压/V", "电阻/Ω", "电阻率/(10⁻⁶ Ω·m)"],
  record: e => {
    const s = cc(e.material, e.length, e.diameter, e.current);
    return [lc[e.material].name, String(e.length), Y(e.diameter, 2), Y(s.current * 1e3, 1), Y(s.voltage, 4), Y(s.resistance), a2(s.measured)];
  },
  parameterRun: {
    create: e => $n(e, "current", 30, e.current, 5, `试样保持固定。将试验电流从 30 mA 调至 ${e.current} mA，观察电压和反求的电阻率。`)
  },
  demonstration: vt({
    length: 1,
    diameter: .01
  }, [{
    seconds: 7,
    from: {
      material: 0,
      length: 25,
      diameter: .38,
      current: 70
    },
    to: {
      length: 75
    },
    caption: "保持材料和直径，移动触点。长度改变时电阻怎样变化？"
  }, {
    seconds: 6,
    from: {
      material: 0,
      length: 75,
      diameter: .38,
      current: 70
    },
    to: {
      diameter: .58
    },
    caption: "保持长度，换较粗的同材料试样。比较电阻和电阻率。"
  }, {
    seconds: 4,
    from: {
      material: 1,
      length: 75,
      diameter: .58,
      current: 70
    },
    to: {},
    caption: "在相同尺寸下换康铜。对照两种材料的电阻率。"
  }]),
  source: Kr + "2/pages/9-3-resistivity-and-resistance"
};

export { lc, cc, a2 };
