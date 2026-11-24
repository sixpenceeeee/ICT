// 仿真模型与实验配置：压力和受力面积对海绵形变的影响 (solid-pressure)
import { Mu, Ya } from "../../../_shared/runtime.js";

function Su(e, s) {
  const r = [.005, .01, .02],
    o = r[s];
  return {
    area: o,
    force: e * Mu,
    pressure: e * Mu / o
  };
}
export const experimentConfig = {
  id: "solid-pressure",
  defaults: {
    mass: 2,
    face: 2
  },
  camera: [3.5, 4, 8.8],
  target: [-.35, 1.8, 0],
  model: "压力作用效果 · 接触面与载荷",
  goal: "保持一个条件不变，比较压力和接触面积对海绵形变的影响",
  fields: [Ya("mass", "物块与配重总质量", 2, 6, 1, "kg"), {
    ...Ya("face", "接触面", 0, 2, 1, ""),
    options: [{
      value: 0,
      label: "5 × 10 cm"
    }, {
      value: 1,
      label: "20 × 5 cm"
    }, {
      value: 2,
      label: "20 × 10 cm"
    }]
  }],
  presets: [{
    label: "大面积 2 kg",
    values: {
      mass: 2,
      face: 2
    }
  }, {
    label: "小面积 2 kg",
    values: {
      mass: 2,
      face: 0
    }
  }, {
    label: "大面积 6 kg",
    values: {
      mass: 6,
      face: 2
    }
  }],
  steps: ["观察物块放在海绵上的接触面", "点击物块换面，保持总质量不变", "增加配重，保持接触面积不变", "记录压力与压强，比较海绵形变趋势"],
  principle: "水平接触面上的压力等于总重力，F=mg。平均压强 p=F/S；压力相同时面积越小，压强越大。",
  limitation: "物块尺寸20×10×5 cm，基础质量2 kg，钢质配重板每片1 kg，建模密度7800 kg/m³。海绵凹陷仅用于比较趋势，不是经过材料标定的毫米测量；未模拟海绵黏弹性、迟滞和局部应力。",
  source: "https://openstax.org/books/college-physics-2e/pages/11-3-pressure",
  result: e => {
    const s = Su(e.mass, e.face);
    return {
      title: "接触面平均压强",
      value: `${(s.pressure / 1e3).toFixed(3)} kPa`,
      details: [`压力 ${s.force.toFixed(2)} N · 面积 ${s.area * 1e4} cm²`, "海绵凹陷为定性示意"]
    };
  },
  headers: ["总质量/kg", "面积/cm²", "压力/N", "平均压强/Pa"],
  record: e => {
    const s = Su(e.mass, e.face);
    return [String(e.mass), String(s.area * 1e4), s.force.toFixed(2), s.pressure.toFixed(2)];
  }
};

export { Su };
