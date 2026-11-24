// 仿真模型与实验配置：热力环流与海陆风 (geo-breezes)
import { K0, b1, g1, vt } from "../../../_shared/runtime.js";

function fd(e) {
  const s = Math.cos((e - 15) * Math.PI / 12),
    r = Math.abs(s) < .085 ? 0 : Math.sign(s);
  return {
    contrast: s,
    direction: r,
    wind: r > 0 ? "海风 · 海洋吹向陆地" : r < 0 ? "陆风 · 陆地吹向海洋" : "海陆温差较小",
    ascent: r > 0 ? "陆地上空" : r < 0 ? "海洋上空" : "上升与下沉不明显"
  };
}
const Um = e => String(e).padStart(2, "0") + ":00";
export const experimentConfig = {
  ...b1,
  id: "geo-breezes",
  source: K0[1].sourceUrl,
  model: "滨海剖面台 · 近地面风与高空回流",
  goal: "改变时刻，比较海陆相对冷热、近地面风向以及上升气流所在的一侧。",
  defaults: {
    hour: 15
  },
  fields: [g1("hour", "当地示意时刻", 0, 24, 1, "h")],
  presets: [{
    label: "午后海风",
    values: {
      hour: 15
    }
  }, {
    label: "温差较小",
    values: {
      hour: 21
    }
  }, {
    label: "夜间陆风",
    values: {
      hour: 2
    }
  }],
  steps: ["拖动时刻把手至午后，找出较暖一侧和近地面风向。", "继续拖至夜间，观察近地面气流与高空回流的反转。", "比较温差较小的时刻，记录三个状态。"],
  principle: "理想晴朗条件下，白天陆地较快升温，海风在近地面从海洋吹向陆地。夜间陆地较快冷却，近地面可出现反向的陆风。闭合剖面同时展示上升、下沉与高空回流。",
  limitation: "用相对冷热和典型昼夜节律驱动模型，转向时刻仅用于演示。省略背景风、湿度和复杂海岸地形，不输出风速或实际温度。",
  headers: ["当地示意时刻", "近地面风", "主要上升区"],
  result: e => {
    const s = fd(e.hour);
    return {
      title: Um(e.hour) + " · 近地面环流",
      value: s.wind,
      details: [s.direction === 0 ? s.ascent : "主要上升区：" + s.ascent, "同一环流中，近地面流动与高空回流方向相反。"]
    };
  },
  record: e => {
    const s = fd(e.hour);
    return [Um(e.hour), s.wind, s.ascent];
  },
  demonstration: vt({
    hour: 1
  }, [{
    seconds: 6,
    from: {
      hour: 9
    },
    to: {
      hour: 15
    },
    caption: "陆地逐渐比海洋暖，近地面海风由海吹向陆，陆地上方的空气上升。"
  }, {
    seconds: 6,
    from: {
      hour: 15
    },
    to: {
      hour: 21
    },
    caption: "太阳落下后，海陆温差逐渐减小，近地面环流变弱。"
  }, {
    seconds: 6,
    from: {
      hour: 21
    },
    to: {
      hour: 24
    },
    caption: "陆地比海洋凉，夜间近地面陆风由陆吹向海，高空回流随之反向。"
  }])
};

export { fd, Um };
