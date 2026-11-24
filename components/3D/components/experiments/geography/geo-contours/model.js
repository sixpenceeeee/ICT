// 仿真模型与实验配置：等高线地形与剖面 (geo-contours)
import { Lc, Ua, Xs, _m, tn, vt } from "../../../_shared/runtime.js";

const Rm = Lc("hill");
export const experimentConfig = {
  ...Ua,
  ..._m,
  id: "geo-contours",
  model: "地形沙盘 · 等高线与剖面联动",
  defaults: {
    level: 530,
    transect: 0
  },
  fields: [Xs("level", "切片海拔", 150, 850, 10, "m"), Xs("transect", "剖面位置", -90, 90, 2, "%")],
  presets: [{
    label: "山麓切片",
    values: {
      level: 260
    }
  }, {
    label: "鞍部附近",
    values: {
      level: 540,
      transect: -18
    }
  }, {
    label: "切过山峰",
    values: {
      level: 760,
      transect: -20
    }
  }],
  goal: "把地形、等高线图和剖面图对应起来，辨认山顶、鞍部与坡度变化。",
  steps: ["上下拖动金色把手，改变水平切片的海拔。", "对照俯视图的金线，找出同一海拔上的点。", "拖动青色把手改变剖面位置，比较两座山及其间的低处。"],
  principle: "水平面和地形表面的交线由海拔相等的点组成。按相同高差画出多条等高线后，线较密的位置表示坡面较陡。垂直截面可以画出沿线高程变化。",
  limitation: "山体是合成地形。三维地形网格、交线、俯视图和剖面共用同一数据。为方便阅读，三维视图夸大了垂直比例。",
  headers: ["切片海拔/m", "剖面位置/%", "剖面最高点/m"],
  result: e => {
    const s = Math.max(...Array.from({
      length: 129
    }, (r, o) => tn(Rm, o / 64 - 1, e.transect / 100)));
    return {
      title: "水平切片海拔",
      value: `${e.level} m`,
      details: [`当前剖面最高约 ${Math.round(s)} m`, "俯视图金线与场景切片处的金线相对应。"]
    };
  },
  record: e => [String(e.level), String(e.transect), String(Math.round(Math.max(...Array.from({
    length: 129
  }, (s, r) => tn(Rm, r / 64 - 1, e.transect / 100)))))],
  demonstration: vt({
    level: 10,
    transect: 2
  }, [{
    seconds: 5,
    from: {
      level: 260,
      transect: -18
    },
    to: {
      level: 530
    },
    caption: "抬升水平切片，观察同一海拔的交线怎样收拢。"
  }, {
    seconds: 5,
    from: {
      level: 530,
      transect: -18
    },
    to: {
      level: 760
    },
    caption: "切片继续抬高，鞍部低于切片，两侧山峰的交线分开。"
  }, {
    seconds: 5,
    from: {
      level: 760,
      transect: -18
    },
    to: {
      transect: 48
    },
    caption: "平移纵剖面，对照右上角随位置改变的高程曲线。"
  }])
};

export { Rm };
