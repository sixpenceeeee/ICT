// 仿真模型与实验配置：地球自转与昼夜交替 (geo-rotation)
import { $o, L0, Om, Ua, Xs, ll, s0, vt, yd } from "../../../_shared/runtime.js";

const Nm = e => {
  const s = s0[e.city];
  return {
    city: s.name,
    ...$o(yd, e.utc, s.lat, s.lon)
  };
};
export const experimentConfig = {
  ...Ua,
  ...Om,
  id: "geo-rotation",
  model: "轨道观测站 · 日照与地方太阳时",
  defaults: {
    utc: 8.5,
    city: 0
  },
  fields: [Xs("utc", "基准太阳时", 0, 24, .25, "h"), ll("city", "观察城市", s0.map(e => e.name))],
  presets: [{
    label: "北京接近正午",
    values: {
      utc: 4.25,
      city: 0
    }
  }, {
    label: "北京接近日落",
    values: {
      utc: 10.25,
      city: 0
    }
  }, {
    label: "纽约接近正午",
    values: {
      utc: 17,
      city: 2
    }
  }],
  goal: "观察同一时刻不同经度的光照与地方太阳时，追踪昼夜交替。",
  steps: ["拖动地球下方的时间把手，观察晨昏线扫过各城市。", "选一个城市，记录它从昼进入夜时的地方太阳时。", "旋转视角从北极上空观察，联系地球自转和城市昼夜的先后。"],
  principle: "地球自西向东自转。太阳照亮面向太阳的一半地球，地表位置随自转进入昼半球和夜半球。经度相差 15°，地方太阳时约差 1 小时。",
  limitation: "采用圆轨道与平行太阳光，基准是格林尼治经线的理想地方太阳时。晨昏按几何地平线判定，省略大气折射、时区、夏令时及均时差。",
  headers: ["基准太阳时", "城市", "地方太阳时", "昼夜", "太阳高度/°"],
  result: e => {
    const s = Nm(e);
    return {
      title: s.city + " · 地方太阳时",
      value: `${L0(s.localTime)} · ${s.isDay ? "昼" : "夜"}`,
      details: [`太阳高度 ${s.altitude.toFixed(1)}°`, `基准 ${L0(e.utc)}，东经地方太阳时相应提前。`]
    };
  },
  record: e => {
    const s = Nm(e);
    return [L0(e.utc), s.city, L0(s.localTime), s.isDay ? "昼" : "夜", s.altitude.toFixed(1)];
  },
  demonstration: vt({
    utc: .25
  }, [{
    seconds: 6,
    from: {
      utc: 4.25,
      city: 0
    },
    to: {
      utc: 10.25
    },
    caption: "北京从接近正午转向日落，太阳高度逐渐下降。"
  }, {
    seconds: 5,
    from: {
      utc: 10.25,
      city: 0
    },
    to: {
      utc: 17
    },
    caption: "北京进入夜半球。同一时刻，纽约逐渐接近当地正午。"
  }, {
    seconds: 5,
    from: {
      utc: 17,
      city: 2
    },
    to: {
      utc: 24
    },
    caption: "跟随纽约继续自转，比较各城市进入夜半球的先后。"
  }])
};

export { Nm };
