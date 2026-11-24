// 仿真模型与实验配置：液面下不同深度的出水速度与射程 (liquid-pressure-demo)
import { Ct, wa } from "../../../_shared/runtime.js";

function _9(e, s, r = 1e3) {
  const o = Math.max(0, e - s),
    a = Math.sqrt(2 * wa * o),
    n = Math.sqrt(2 * Math.max(0, s) / wa);
  return {
    level: e,
    hole: s,
    head: o,
    pressure: r * wa * o,
    speed: a,
    fallTime: n,
    range: a * n,
    wet: o > 0
  };
}
function K5(e, s, r, o = 0) {
  const a = [.1, s, .3].map((n, i) => ({
    ..._9(e, n, r),
    open: o === 0 || o === i + 1
  }));
  return {
    level: e,
    middle: s,
    density: r,
    jets: a
  };
}
const hf = e => K5(e.level / 100, e.middle / 100, e.density, e.mode);
export const experimentConfig = {
  id: "liquid-pressure-demo",
  defaults: {
    level: 40,
    middle: 20,
    density: 1e3,
    mode: 0
  },
  camera: [7, 5.7, 10.8],
  target: [.1, 3.25, 0],
  model: "多孔射流 · 静压水头与水平射程",
  goal: "比较不同深度的出口速度，并理解落地射程还取决于孔到接水面的高度",
  fields: [Ct("level", "自由液面高于接水面", 32, 50, 1, "cm"), Ct("middle", "中孔高于接水面", 15, 25, 1, "cm"), Ct("density", "液体密度", 800, 1200, 100, "kg/m³"), {
    ...Ct("mode", "开放的小孔", 0, 3, 1, ""),
    options: [{
      value: 0,
      label: "三个孔都开放"
    }, {
      value: 1,
      label: "只开低孔"
    }, {
      value: 2,
      label: "只开中孔"
    }, {
      value: 3,
      label: "只开高孔"
    }]
  }],
  presets: [{
    label: "上下孔等射程",
    values: {
      level: 40,
      middle: 20,
      density: 1e3,
      mode: 0
    }
  }, {
    label: "液位升高",
    values: {
      level: 50,
      middle: 20,
      density: 1e3,
      mode: 0
    }
  }, {
    label: "移动中孔",
    values: {
      level: 40,
      middle: 15,
      density: 1e3,
      mode: 0
    }
  }, {
    label: "更密的液体",
    values: {
      level: 40,
      middle: 20,
      density: 1200,
      mode: 0
    }
  }],
  steps: ["接水面为零高，低孔10cm、高孔30cm，中孔可调", "拖动液面改变水头，点击孔口只比较该孔或打开全部", "液面40cm时，比较低孔与高孔的速度、射程及中孔", "改变密度：静压改变，但理想同水头出口速度和轨迹不变"],
  principle: "孔所在高度的槽内静水头表压为Δp=ρg(H−z)，指远离出口加速区的储液。大储槽、理想补水恒液位及无能量损失时，由伯努利关系得水平出口v=√[2g(H−z)]。落至零高平面t=√(2z/g)，射程R=2√[z(H−z)]；H固定时z=H/2射程最大，并非越深的孔一定射得越远。",
  limitation: "显示理想恒液位的稳态射流，外部补水维持液位，未模拟补水流场、放空或累积水量。槽宽相对孔径很大，忽略自由液面速度、流阻、收缩、黏性及空气阻力；轨迹不是全部水滴的运动历史。孔高零点与轨迹落点均为真实接水面。压强数值是槽内静水头，不是出流孔口的实际静压；自由射流表面近大气压。g=9.81m/s²，1m=10场景单位。",
  source: "https://openstax.org/books/college-physics-2e/pages/12-2-bernoullis-equation",
  result: e => {
    const s = hf(e);
    return {
      title: "理想出口与落地射程",
      value: `中孔 ${s.jets[1].range.toFixed(3)} m`,
      details: s.jets.map((r, o) => `孔${o + 1}${r.open ? "开" : "封闭"}：水头 ${(r.head * 100).toFixed(0)}cm，理论v=${r.speed.toFixed(3)}m/s，R=${(r.range * 100).toFixed(2)}cm`)
    };
  },
  headers: ["液面高/cm", "中孔高/cm", "密度/(kg/m³)", "开孔方式", "低孔水头压/Pa", "中孔水头压/Pa", "高孔水头压/Pa", "低孔理论速度/(m/s)", "中孔理论速度/(m/s)", "高孔理论速度/(m/s)", "低孔理论射程/cm", "中孔理论射程/cm", "高孔理论射程/cm"],
  record: e => {
    const s = hf(e);
    return [e.level, e.middle, e.density, ["全部", "低孔", "中孔", "高孔"][e.mode], ...s.jets.map(r => r.pressure.toFixed(2)), ...s.jets.map(r => r.speed.toFixed(4)), ...s.jets.map(r => (r.range * 100).toFixed(3))].map(String);
  }
};

export { _9, K5, hf };
