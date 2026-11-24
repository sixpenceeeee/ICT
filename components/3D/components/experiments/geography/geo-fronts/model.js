// 仿真模型与实验配置：冷锋与暖锋 (geo-fronts)
import { K0, b1, g1, j1, vt } from "../../../_shared/runtime.js";

const h1 = ["冷锋", "暖锋"];
function hd(e, s, r) {
  const o = e === 1,
    a = -2.3 + 3.7 * s / 100;
  return {
    x: a,
    slope: o ? 1.56 : -.69,
    height: o ? 1.74 : 2.56,
    warm: o,
    moist: !!r,
    behind: o ? "暖气团" : "冷气团",
    ahead: o ? "冷气团" : "暖气团",
    rainStart: a + (o ? .35 : -.82),
    rainEnd: a + (o ? 2.72 : .08),
    station: Math.abs(a) < .075 ? "锋线经过观测站" : a < 0 ? "锋线尚未到达观测站" : "锋线已越过观测站"
  };
}
const Bm = ["典型雨带在锋线附近或锋后", "典型雨带主要在地面锋线前方"];
export const experimentConfig = {
  ...b1,
  id: "geo-fronts",
  source: K0[0].sourceUrl,
  model: "天气剖面台 · 锋面与天气图",
  goal: "对照同一锋面的侧视图与天气图，辨认气团推进、暖空气抬升和典型雨带的位置。",
  defaults: {
    mode: 0,
    progress: 56,
    moist: 1
  },
  fields: [j1("mode", "锋面类型", h1), g1("progress", "锋面推进", 0, 100, 2, "%"), j1("moist", "暖气团水汽条件", ["偏干示意", "水汽充足"])],
  presets: [{
    label: "冷锋过境",
    values: {
      mode: 0,
      progress: 76
    }
  }, {
    label: "暖锋将至",
    values: {
      mode: 1,
      progress: 38
    }
  }, {
    label: "偏干条件",
    values: {
      moist: 0
    }
  }],
  steps: ["拖动地面锋线把手，观察锋面经过固定观测站。", "切换暖锋，比较暖空气抬升路径与雨带位置。", "切换水汽条件，再对照天气图和空间剖面。"],
  principle: "冷锋推进时冷空气楔入暖空气下方。暖锋推进时暖空气沿较缓锋面爬升到冷空气上方。水汽和抬升条件合适时，冷锋降水多在锋线附近或锋后，暖锋降水常出现在地面锋线前方。",
  limitation: "锋面斜率、云型和雨带都是典型情况示意。推进百分比是模型位置，偏干选项用于对比，不能作为实际降水预报。",
  headers: ["锋面", "推进", "水汽条件", "观测站状态", "雨带示意"],
  result: e => {
    const s = hd(e.mode, e.progress, e.moist);
    return {
      title: h1[e.mode] + " · 观测站",
      value: s.station,
      details: [e.moist ? Bm[e.mode] : "偏干示意下隐藏云雨", e.mode === 0 ? "冷空气从下方推进，暖空气抬升较陡。" : "暖空气滑升到前方冷空气上方。"]
    };
  },
  record: e => [h1[e.mode], e.progress + "%", e.moist ? "水汽充足" : "偏干示意", hd(e.mode, e.progress, e.moist).station, e.moist ? Bm[e.mode] : "偏干示意下隐藏云雨"],
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 8,
    from: {
      mode: 0,
      progress: 8,
      moist: 1
    },
    to: {
      progress: 96
    },
    caption: "冷锋过境。观察冷空气从下方推进、暖空气沿较陡的锋面抬升。"
  }, {
    seconds: 8,
    from: {
      mode: 1,
      progress: 8,
      moist: 1
    },
    to: {
      progress: 96
    },
    caption: "切换暖锋。暖空气沿较缓的锋面滑升，天气图上的典型雨带位于地面锋线前方。"
  }])
};

export { h1, hd, Bm };
