// 仿真模型与实验配置：植被覆盖与水土流失 (geo-erosion)
import { Gr, Ua, Xs } from "../../../_shared/runtime.js";

function Dc(e, s, r, o) {
  const a = Gr(o / 12, 0, 1),
    n = e / 3 * a,
    i = Gr(1 - (r - 8) * .011, .58, 1),
    l = n * (.4 + .19 * e / 3) * (2 - i),
    c = l * (1 - .46 * s / 100),
    d = Gr(r / 36, .1, 1);
  return {
    wet: a,
    input: n,
    bareRunoff: l,
    coveredRunoff: c,
    bareSediment: l * d,
    coveredSediment: c * d * (1 - .66 * s / 100)
  };
}
const qx = ["", "小", "中", "大"];
const kd = (e, s) => {
  const r = Dc(e.rain, e.cover, e.slope, s),
    o = r.bareSediment - r.coveredSediment;
  return {
    title: "双样地对照 · 定性观察",
    value: s < .1 ? "等待同场降雨" : s < 12 ? "观察坡面径流" : o > 0 ? "覆盖组的泥沙较少" : "两块裸土样地现象相同",
    details: [`坡度 ${e.slope}° · 降雨强度 ${qx[e.rain]}`, `覆盖组植被 ${e.cover}% · 对照组 0%`]
  };
};
const Lm = (e, s) => [qx[e.rain], String(e.slope), String(e.cover), kd(e, s).value];
export const experimentConfig = {
  ...Ua,
  camera: [2.15, 5.77, 11.65],
  target: [0, 1.35, 0],
  id: "geo-erosion",
  model: "双样地降雨实验 · 植被与水土流失",
  defaults: {
    rain: 2,
    cover: 75,
    slope: 20
  },
  fields: [Xs("rain", "降雨强度等级", 1, 3, 1, "级"), Xs("cover", "右侧植被覆盖", 0, 100, 5, "%"), Xs("slope", "两组共同坡度", 8, 34, 1, "°")],
  presets: [{
    label: "裸土和植被",
    values: {
      cover: 75
    }
  }, {
    label: "双裸土对照",
    values: {
      cover: 0
    }
  }, {
    label: "暴雨陡坡",
    values: {
      rain: 3,
      slope: 32,
      cover: 75
    }
  }],
  goal: "保持两块坡地的坡度与降雨相同，只改变右侧植被覆盖，比较径流与泥沙。",
  steps: ["拖动绿色把手，或用右侧滑块调节植被覆盖。", "点击喷头或自动演示，观察两组的雨滴、坡面水流和集水槽。", "对照双裸土组，记录改变覆盖率前后的现象。"],
  principle: "植被及地表覆盖可削弱雨滴对土壤的冲击，并改变坡面径流与泥沙输移。对照时保持坡度、降雨和土壤条件一致。",
  limitation: "12 秒是观察时长。径流份额、泥沙色泽和雨滴动画为定性模型，不用于预测真实产流量、侵蚀量或降雨强度。",
  headers: ["降雨强度等级", "坡度/°", "右侧覆盖率/%", "现象"],
  result: e => kd(e, 0),
  record: e => Lm(e, 0),
  simulation: {
    duration: () => 12,
    label: "自动演示",
    clockLabel: "演示时钟",
    runningLabel: "同场降雨",
    caption: e => e < 3 ? "两块坡地同时降雨。比较坡面水流的变化。" : e < 8 ? "沿着坡面追踪径流，观察水流怎样进入集水槽。" : "对照两侧集水槽的水位与泥沙色泽。",
    endLabel: "观察完成",
    recordPendingLabel: "降雨结束后记录",
    result: kd,
    record: Lm
  }
};

export { Dc, qx, kd, Lm };
