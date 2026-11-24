// 仿真模型与实验配置：三圈环流与气压带、风带 (geo-global-circulation)
import { C0, P0, k0, vt } from "../../../_shared/runtime.js";

const v6 = [0, 30, 60, 90];
const gi = [{
  name: "哈德莱环流",
  from: 30,
  to: 0,
  color: "#f3ae79",
  wind: "#8ddde0",
  zonal: -1
}, {
  name: "费雷尔环流",
  from: 30,
  to: 60,
  color: "#a9d8eb",
  wind: "#ecc584",
  zonal: 1
}, {
  name: "极地环流",
  from: 90,
  to: 60,
  color: "#93a9f2",
  wind: "#a9b7f6",
  zonal: -1
}];
const y6 = ["赤道低压带", "副热带高压带", "副极地低压带", "极地高压带"];
function rc(e) {
  const s = Math.abs(e),
    r = e < 0 ? -1 : 1,
    o = Math.min(2, Math.floor(s / 30)),
    a = v6.findIndex(i => Math.abs(s - i) <= 2.5),
    n = r > 0 ? ["东北信风", "盛行西风（西南风）", "极地东风（东北风）"] : ["东南信风", "盛行西风（西北风）", "极地东风（东南风）"];
  return {
    cell: o,
    hemisphere: r,
    pressure: a < 0 ? "气压带之间" : y6[a],
    atBoundary: a >= 0,
    wind: a < 0 ? n[o] : "风带边界"
  };
}
const qm = e => e === 0 ? "赤道" : Math.abs(e) + "°" + (e > 0 ? "N" : "S");
export const experimentConfig = {
  ...k0,
  id: "geo-global-circulation",
  model: "大气观测舱 · 球面风带与子午剖面",
  camera: [.6, 5.15, 12.15],
  target: [.02, 2.47, 0],
  defaults: {
    latitude: 16,
    layer: 0
  },
  fields: [C0("latitude", "观察纬度", -90, 90, 2, "°"), P0("layer", "显示层", ["综合对照", "垂直环流", "近地面风带"])],
  presets: [{
    label: "北半球信风",
    values: {
      latitude: 16
    }
  }, {
    label: "副热带高压",
    values: {
      latitude: 30
    }
  }, {
    label: "南半球西风",
    values: {
      latitude: -44
    }
  }, {
    label: "副极地低压",
    values: {
      latitude: 60
    }
  }],
  goal: "沿纬度查找环流圈、气压带和近地面风向，在地球与子午剖面上对应起来。",
  steps: ["拖动纬度把手，比较赤道与 30° 附近的气压带。", "切换近地面风带，比较南北半球信风方向。", "放大右上图，对照西风带、极地东风和三圈环流。"],
  principle: "纬向平均的大气环流可用每半球三个环流圈概括。理想模型中，近地面气压带在赤道、约 30°、约 60° 和极地交替分布，近地面气流受地球自转偏转。",
  limitation: "采用理想纬向平均位置，抬高剖面的垂直尺度。示意箭头描述平均方向，实际气压带会季节性移动，风向随天气和地形变化。",
  headers: ["纬度", "环流区", "气压带位置", "近地面风"],
  result: e => {
    const s = rc(e.latitude);
    return {
      title: qm(e.latitude) + " · 理想纬向平均",
      value: s.atBoundary ? s.pressure : s.wind,
      details: [s.atBoundary ? "观察点位于示意气压带中心附近。" : gi[s.cell].name + "所在纬带。", "球面与子午剖面共用选定纬度。"]
    };
  },
  record: e => {
    const s = rc(e.latitude);
    return [qm(e.latitude), s.atBoundary ? "边界" : gi[s.cell].name, s.pressure, s.wind];
  },
  demonstration: vt({
    latitude: 2
  }, [{
    seconds: 6,
    from: {
      latitude: 0,
      layer: 0
    },
    to: {
      latitude: 30
    },
    caption: "从赤道移到北纬 30°，对照哈德莱环流的上升区、下沉区和近地面信风。"
  }, {
    seconds: 6,
    from: {
      latitude: 30,
      layer: 0
    },
    to: {
      latitude: 86
    },
    caption: "继续向北，经过费雷尔环流与极地环流，观察近地面风向改变。"
  }, {
    seconds: 7,
    from: {
      latitude: 0,
      layer: 0
    },
    to: {
      latitude: -64
    },
    caption: "对照南半球。纬带大体镜像分布，近地面风的偏转方向随半球改变。"
  }])
};

export { v6, gi, y6, rc, qm };
