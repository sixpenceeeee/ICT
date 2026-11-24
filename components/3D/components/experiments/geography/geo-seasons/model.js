// 仿真模型与实验配置：地球公转与四季 (geo-seasons)
import { $o, Md, Ua, Xs, qn, sc, vt } from "../../../_shared/runtime.js";

export const experimentConfig = {
  ...Ua,
  camera: [.15, 8.75, 11.9],
  target: [-.19, 2.02, 0],
  id: "geo-seasons",
  model: "日地系统 · 公转与南北半球对照",
  defaults: {
    day: 172,
    lat: 40
  },
  fields: [Xs("day", "一年中的第几天", 1, 365, 1, "日"), Xs("lat", "对照纬度绝对值", 0, 90, 1, "°")],
  presets: [{
    label: "春分附近",
    values: {
      day: 81
    }
  }, {
    label: "夏至附近",
    values: {
      day: 172
    }
  }, {
    label: "冬至附近",
    values: {
      day: 354
    }
  }, {
    label: "北极附近",
    values: {
      day: 172,
      lat: 80
    }
  }],
  goal: "改变日期，比较南北半球相同纬度的昼长和正午太阳高度。",
  steps: ["拖动公转模型的金色把手，观察地轴方向随日期的关系。", "选择夏至和冬至，比较两半球的昼长与正午太阳高度。", "提高对照纬度，观察高纬地区的昼长变化。"],
  principle: "地轴相对轨道面法线倾斜约 23.44°，并在一年的公转示意中近似保持指向。各纬度接收太阳光的角度和受光时长随日期变化，南北半球季节相反。",
  limitation: "采用 365 天圆轨道和理想球面，节气预设是示意日期。行星尺寸、轨道半径和运动速度按显示需要处理，昼长为几何模型的近似读数。",
  headers: ["日期", "纬度绝对值/°", "直射纬度/°", "北半球昼长/h", "南半球昼长/h"],
  result: e => {
    const s = $o(e.day, qn, e.lat, 116.4),
      r = $o(e.day, qn, -e.lat, 116.4);
    return {
      title: Md(e.day) + " · 太阳直射纬度",
      value: sc(s.lat, "N", "S"),
      details: [`北纬 ${e.lat}°：昼长 ${s.dayLength.toFixed(2)} h，正午高度 ${s.noon.toFixed(1)}°。`, `南纬 ${e.lat}°：昼长 ${r.dayLength.toFixed(2)} h，正午高度 ${r.noon.toFixed(1)}°。`]
    };
  },
  record: e => {
    const s = $o(e.day, qn, e.lat, 116.4),
      r = $o(e.day, qn, -e.lat, 116.4);
    return [Md(e.day), String(e.lat), s.lat.toFixed(1), s.dayLength.toFixed(2), r.dayLength.toFixed(2)];
  },
  demonstration: vt({
    day: 1
  }, [{
    seconds: 6,
    from: {
      day: 81,
      lat: 40
    },
    to: {
      day: 172
    },
    caption: "从春分附近到夏至，太阳直射点北移，北纬 40° 昼长增加。"
  }, {
    seconds: 5,
    from: {
      day: 172,
      lat: 40
    },
    to: {
      day: 263
    },
    caption: "接近秋分，太阳直射点回到赤道附近，两半球昼长趋近。"
  }, {
    seconds: 6,
    from: {
      day: 263,
      lat: 40
    },
    to: {
      day: 354
    },
    caption: "接近北半球冬至，太阳直射点移到南回归线附近。"
  }])
};
