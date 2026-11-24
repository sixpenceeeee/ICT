// 仿真模型与实验配置：板块边界与火山、地震带 (geo-plates)
import { Ua, Xs, ll, vt } from "../../../_shared/runtime.js";

const il = ["汇聚 · 海洋板块俯冲", "张裂 · 洋中脊扩张", "转换 · 水平错动"];
const Sd = ["安第斯山脉一带", "大西洋中脊", "圣安德烈亚斯断层"];
const $8 = ["较薄的海洋板块向大陆板块下方俯冲，典型震源沿俯冲带由浅至深。", "板块分离，海底扩张，新洋壳在洋中脊一带形成。", "两侧沿断层水平错动，示意以浅源地震为主。"];
export const experimentConfig = {
  ...Ua,
  camera: [3.2, 5.7, 11.65],
  target: [0, 1.36, 0],
  id: "geo-plates",
  model: "地质剖面台 · 板块边界",
  defaults: {
    mode: 0,
    amount: 76,
    quakes: 1
  },
  fields: [ll("mode", "板块边界", il), Xs("amount", "演示位移进度", 0, 100, 2, "%"), ll("quakes", "震源标记", ["关闭", "显示"])],
  presets: il.map((e, s) => ({
    label: e,
    values: {
      mode: s,
      amount: 76
    }
  })),
  goal: "比较板块汇聚、张裂和转换运动，观察它们与典型地形和震源分布的关系。",
  steps: ["拖动模型下方的位移把手，观察板块相对运动。", "切换边界类型，对比俯冲、分离和错动。", "转到侧面，比较不同边界中标注的震源位置。"],
  principle: "板块边界的相对运动有汇聚、张裂及转换等类型。俯冲带可出现海沟、火山弧和有深度变化的地震带；张裂边界可形成洋中脊；转换边界以水平错动为主。",
  limitation: "地形和震源为概念剖面，案例名称用于对照真实地理环境。位移进度不是测年、速度或应力读数。",
  headers: ["边界类型", "演示位移进度/%", "案例"],
  result: e => ({
    title: "当前板块运动",
    value: il[e.mode],
    details: [$8[e.mode], `实例：${Sd[e.mode]}。`]
  }),
  record: e => [il[e.mode], String(e.amount), Sd[e.mode]],
  demonstration: vt({
    amount: 2
  }, [{
    seconds: 6,
    from: {
      mode: 0,
      amount: 4,
      quakes: 1
    },
    to: {
      amount: 88
    },
    caption: "汇聚边界 · 海洋板块向下俯冲，比较海沟和由浅至深的震源。"
  }, {
    seconds: 6,
    from: {
      mode: 1,
      amount: 4,
      quakes: 1
    },
    to: {
      amount: 88
    },
    caption: "张裂边界 · 两侧分开，观察洋中脊所在的位置。"
  }, {
    seconds: 6,
    from: {
      mode: 2,
      amount: 4,
      quakes: 1
    },
    to: {
      amount: 88
    },
    caption: "转换边界 · 两侧沿断层错动，观察相对位移方向。"
  }])
};

export { il, Sd, $8 };
