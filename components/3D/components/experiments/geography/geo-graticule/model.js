// 仿真模型与实验配置：地球仪与经纬网定位 (geo-graticule)
import { Om, Ua, Xs, sc, vt } from "../../../_shared/runtime.js";

const zm = e => `${sc(e.lat, "N", "S")}  ${sc(e.lon, "E", "W")}`;
export const experimentConfig = {
  ...Ua,
  ...Om,
  id: "geo-graticule",
  model: "数字地球仪 · 球面坐标与平面地图",
  defaults: {
    lat: 39.9,
    lon: 116.4
  },
  fields: [Xs("lat", "纬度", -90, 90, .1, "°"), Xs("lon", "经度", -180, 180, .1, "°")],
  presets: [{
    label: "北京",
    values: {
      lat: 39.9,
      lon: 116.4
    }
  }, {
    label: "零度交点",
    values: {
      lat: 0,
      lon: 0
    }
  }, {
    label: "悉尼",
    values: {
      lat: -33.9,
      lon: 151.2
    }
  }],
  goal: "在球面和地图上定位同一个点，理解纬度、经度与半球的关系。",
  steps: ["在地球仪表面点击一点，读出经纬度。", "改变纬度，观察纬线圈的大小变化。", "再改变经度，对照平面地图中同步移动的点。"],
  principle: "纬度以赤道为基准，经度以本初子午线为基准。经线在极点相交，纬线与赤道平行。",
  limitation: "采用理想球形地球和平面等距圆柱投影。极点的经度不能唯一确定，地图左右边缘表示同一条 180° 经线。",
  headers: ["纬度/°", "经度/°", "坐标"],
  result: e => ({
    title: "球面选点",
    value: zm(e),
    details: [Math.abs(e.lat) === 90 ? "极点处所有经线相交，经度不唯一。" : `所在纬线周长约为赤道的 ${(100 * Math.cos(e.lat * Math.PI / 180)).toFixed(1)}%。`]
  }),
  record: e => [String(e.lat), Math.abs(e.lat) === 90 ? "—" : String(e.lon), Math.abs(e.lat) === 90 ? sc(e.lat, "N", "S") : zm(e)],
  demonstration: vt({
    lat: .1,
    lon: .1
  }, [{
    seconds: 5,
    from: {
      lat: 0,
      lon: 116.4
    },
    to: {
      lat: 39.9
    },
    caption: "沿同一条经线从赤道向北，到达北京附近。经度保持不变。"
  }, {
    seconds: 5,
    from: {
      lat: 39.9,
      lon: 116.4
    },
    to: {
      lon: 151.2
    },
    caption: "沿同一条纬线向东，观察球面和平面地图上的点同步移动。"
  }, {
    seconds: 5,
    from: {
      lat: 39.9,
      lon: 151.2
    },
    to: {
      lat: -33.9
    },
    caption: "沿东经 151.2° 向南跨过赤道，到达悉尼附近。"
  }])
};

export { zm };
