// 仿真模型与实验配置：褶皱与断层 (geo-folds-faults)
import { K0, b1, g1, j1, vt } from "../../../_shared/runtime.js";

const N0 = ["褶皱", "正断层", "逆断层", "走滑断层"];
const $m = ["地层连续弯曲，可辨认上拱的背斜和下凹的向斜。", "上盘沿断层面相对下盘下降。", "上盘沿断层面相对下盘上升。", "两侧沿断层走向作水平错动。"];
export const experimentConfig = {
  ...b1,
  camera: [3.15, 5.85, 11.2],
  target: [.03, 1.31, 0],
  id: "geo-folds-faults",
  source: K0[2].sourceUrl,
  model: "构造地质剖面台 · 岩层与断层面",
  goal: "追踪同一岩层，区分褶皱的连续变形和断层两盘的相对错动。",
  defaults: {
    mode: 0,
    amount: 72
  },
  fields: [j1("mode", "构造类型", N0), g1("amount", "变形进度", 0, 100, 2, "%")],
  presets: N0.map((e, s) => ({
    label: e,
    values: {
      mode: s,
      amount: 82
    }
  })),
  steps: ["拖动变形把手，追踪金线在背斜与向斜中的连续变化。", "比较正断层、逆断层中上盘相对下盘的运动方向。", "切换走滑断层，打开俯视图对照被错开的地表标线。"],
  principle: "褶皱使岩层连续弯曲。断层是两侧岩块发生相对位移的破裂面。正断层上盘相对下降，逆断层上盘相对上升，走滑断层主要发生沿走向的水平错动。",
  limitation: "使用理想岩层与断层面，进度表示几何变形程度。没有求解应力、断裂阈值、地震震级或实际时间。",
  headers: ["构造", "变形进度", "形态或相对位移"],
  result: e => ({
    title: "岩层变形 · 教学模型",
    value: N0[e.mode],
    details: [e.amount === 0 ? "目前处于初始状态，尚无变形或错动。" : $m[e.mode]]
  }),
  record: e => [N0[e.mode], e.amount + "%", e.amount === 0 ? "初始状态" : $m[e.mode]],
  demonstration: vt({
    amount: 2
  }, [{
    seconds: 5,
    from: {
      mode: 0,
      amount: 0
    },
    to: {
      amount: 88
    },
    caption: "受挤压时，连续岩层形成背斜和向斜。跟踪同一条金色岩层界面。"
  }, {
    seconds: 5,
    from: {
      mode: 1,
      amount: 0
    },
    to: {
      amount: 86
    },
    caption: "正断层。上盘沿断层面相对下盘下降。"
  }, {
    seconds: 5,
    from: {
      mode: 2,
      amount: 0
    },
    to: {
      amount: 86
    },
    caption: "逆断层。上盘沿断层面相对下盘上升。"
  }, {
    seconds: 5,
    from: {
      mode: 3,
      amount: 0
    },
    to: {
      amount: 88
    },
    caption: "走滑断层。俯视图里的同一条标线被水平错开。"
  }])
};

export { N0, $m };
