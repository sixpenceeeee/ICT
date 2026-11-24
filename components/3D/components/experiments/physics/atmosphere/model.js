// 仿真模型与实验配置：大气压的测量 (atmosphere)
import { _l, da } from "../../../_shared/runtime.js";

function yg(e, s = 0, r = 13595.1, o = 9.80665) {
  const a = e / (r * o),
    n = s * Math.PI / 180;
  return {
    height: a,
    alongTube: a / Math.cos(n),
    pressure: e,
    density: r,
    gravity: o,
    topPressure: 0
  };
}
const Dn = e => yg(e.pressure * 1e3, e.angle);
export const experimentConfig = _l({
  id: "atmosphere",
  defaults: {
    pressure: 101.325,
    angle: 0
  },
  camera: [3.8, 3.8, 9],
  target: [-.25, 2.1, 0],
  model: "大气压 · 托里拆利实验",
  goal: "读取水银柱的竖直高度，比较气压改变与玻璃管倾斜的影响",
  fields: [da("pressure", "大气压", 60, 110, .005, "kPa"), da("angle", "玻璃管倾角", 0, 25, 1, "°")],
  presets: [{
    label: "标准大气压",
    values: {
      pressure: 101.325,
      angle: 0
    }
  }, {
    label: "较低气压",
    values: {
      pressure: 80,
      angle: 0
    }
  }, {
    label: "同压倾斜",
    values: {
      pressure: 101.325,
      angle: 20
    }
  }, {
    label: "较高气压",
    values: {
      pressure: 105,
      angle: 0
    }
  }],
  steps: ["观察封闭管顶的真空区，以及开口水银槽的自由液面", "从槽内自由液面向上量，读取管内汞面的竖直高度 h", "改变外界大气压，观察水银柱高度", "拖动玻璃管使其倾斜；比较竖直高度与沿管长度并记录"],
  principle: "管顶近似真空，槽面受到大气压，静止平衡满足 p大气=ρ汞gh。h 是两液面的竖直高度差，不是倾斜玻璃管内的液柱长度；气压不变时，倾斜不改变 h。",
  limitation: "仅虚拟实验。取汞密度 13595.1 kg/m³（0 °C）、标准重力 9.80665 m/s²，忽略汞蒸气压、毛细效应与热膨胀。大槽液面近似不变，玻璃管始终浸没且顶端有真空区；不模拟真实灌汞或气泡。",
  source: "https://openstax.org/books/college-physics-2e/pages/11-6-gauge-pressure-absolute-pressure-and-pressure-measurement",
  result: e => ({
    title: "水银柱竖直高度",
    value: `${(Dn(e).height * 100).toFixed(2)} cm`,
    details: [`ρgh = ${(Dn(e).pressure / 1e3).toFixed(3)} kPa`, `两液面间沿管长度 ${(Dn(e).alongTube * 100).toFixed(2)} cm`, "测量以槽内自由液面为零点"]
  }),
  observations: [{
    label: "竖直高度/cm",
    read: e => (Dn(e).height * 100).toFixed(4)
  }, {
    label: "两液面间沿管长度/cm",
    read: e => (Dn(e).alongTube * 100).toFixed(4)
  }, {
    label: "ρgh/kPa",
    read: e => (Dn(e).pressure / 1e3).toFixed(4)
  }]
});

export { yg, Dn };
