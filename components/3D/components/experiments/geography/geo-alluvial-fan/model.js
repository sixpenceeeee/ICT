// 仿真模型与实验配置：冲积扇形成 (geo-alluvial-fan)
import { C0, P0, Qu, S1, k0, vt } from "../../../_shared/runtime.js";

function eh(e, s) {
  const r = Qu(e / 100),
    o = .78 + s * .16;
  return {
    t: r,
    length: .28 + (1.95 + .25 * s) * Math.sqrt(r),
    spread: (.7 + .145 * s) * (.62 + .38 * r),
    deposit: .51 * r * o
  };
}
const M1 = ["较低", "中等", "较高"];
export const experimentConfig = {
  ...k0,
  id: "geo-alluvial-fan",
  model: "山前地貌沙盘 · 谷口、分流与沉积",
  camera: [3.12, 6.66, 11.01],
  target: [0, 1.32, 0],
  defaults: {
    progress: 74,
    supply: 1
  },
  fields: [C0("progress", "沉积进程", 0, 100, 2, "%"), P0("supply", "来沙量示意", M1)],
  presets: [{
    label: "未形成扇面",
    values: {
      progress: 0
    }
  }, {
    label: "扇面展开",
    values: {
      progress: 94
    }
  }, {
    label: "较高来沙量",
    values: {
      supply: 2,
      progress: 80
    }
  }],
  goal: "跟随水流从山谷进入开阔坡面，观察分流、沉积和由扇顶向扇缘的颗粒变化。",
  steps: ["拖动沉积进度，比较出谷前后水流的空间变化。", "从上方观察扇面和分流，再改变来沙量。", "比较谷口附近和扇缘的颗粒，记录两处差异。"],
  principle: "含沙水流从受约束的山谷进入开阔、较缓的坡面，常发生分流和沉积。多次沉积形成向外展开的冲积扇。一般较粗颗粒更容易在近谷口处沉积。",
  limitation: "沙盘使用参数化扇面和典型分选过程。来沙等级和进程为演示控制量，不能换算为实际沉积时间、流量或扇面尺度。",
  headers: ["沉积进程", "来沙量示意", "地貌状态"],
  result: e => {
    const s = eh(e.progress, e.supply);
    return {
      title: "山前沉积 · 同一谷口",
      value: s.t === 0 ? "初始谷口" : s.t < .38 ? "谷口附近开始堆积" : "扇面向外展开",
      details: [s.t === 0 ? "谷地水流进入开阔坡面。" : "观察粗颗粒集中在扇顶附近，远端沉积较细。", "来沙量示意 " + M1[e.supply] + "。"]
    };
  },
  record: e => [S1(e.progress), M1[e.supply], e.progress === 0 ? "初始谷口" : e.progress < 38 ? "近谷口堆积" : "扇面展开"],
  demonstration: vt({
    progress: 2
  }, [{
    seconds: 6,
    from: {
      progress: 0,
      supply: 1
    },
    to: {
      progress: 30
    },
    caption: "水流出谷后分散，谷口附近逐渐出现沉积。"
  }, {
    seconds: 7,
    from: {
      progress: 30,
      supply: 1
    },
    to: {
      progress: 72
    },
    caption: "沉积向外扩展为扇面。顺着分流观察扇顶和扇缘。"
  }, {
    seconds: 6,
    from: {
      progress: 72,
      supply: 1
    },
    to: {
      progress: 100
    },
    caption: "观察较粗颗粒保留在近谷口一带，较细沉积延伸到扇缘。"
  }])
};

export { eh, M1 };
