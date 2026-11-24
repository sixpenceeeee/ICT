// 仿真模型与实验配置：氨气的溶解性与喷泉现象 (chem-fountain)
import { At, Is, Lo, Ue, Vl, ro, ue } from "../../../_shared/runtime.js";

function Sh(e, s = 10) {
  const r = Ue(s),
    o = e.gas === 0 && e.sealed === 1 && e.trigger === 1,
    a = o ? At((r - .2) / .65) * .72 : 0;
  return {
    progress: r,
    works: o,
    fill: a,
    jet: o && r > .15 && r < .88,
    pink: o && e.indicator === 1 && a > 0,
    stage: e.sealed !== 1 ? "漏气，不能维持压差" : e.trigger !== 1 ? "尚未注入起始水滴" : e.gas !== 0 ? "氮气对照 · 不出现显著喷泉" : r < .2 ? "氨气溶于起始水滴" : r < .88 ? "压差驱动喷水 · 溶液显碱性" : "喷泉现象观察完成"
  };
}
const n9 = (e, s) => {
  const r = Sh(e, s);
  return {
    title: "溶解 → 压差 → 喷泉",
    value: e.trigger === 0 ? "尚未启动" : r.works ? r.progress === 0 ? "等待开始演示" : r.progress <= .15 ? "等待喷泉形成" : "出现喷泉" : "对照：无显著喷泉",
    details: [r.stage, r.pink ? "酚酞随碱性氨水显红色" : "当前未显红色", "在氨气且密闭的条件下，气体溶于水使瓶内气压降低，外界大气压推动水上升", "液位、压力变化和流速不作定量预测"]
  };
};
const i9 = (e, s) => {
  const r = Sh(e, s);
  return [e.gas === 0 ? "NH3" : "N2", e.sealed ? "密闭" : "漏气", e.trigger ? "已注入" : "未注入", e.indicator ? "酚酞" : "无指示剂", ue(r.progress * 100, 0), r.works ? "有" : "无", r.pink ? "红色" : "未显色", r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  camera: [4.2, 4.5, 11.7],
  target: [0, 2.7, 0],
  id: "chem-fountain",
  model: "氨气喷泉 · 溶解性与大气压",
  goal: "比较氨气、氮气及漏气对照，观察起始注水与酚酞显色",
  defaults: {
    gas: 0,
    sealed: 1,
    trigger: 1,
    indicator: 1
  },
  fields: [Vl("gas", "瓶内气体", [[0, "氨气 NH₃"], [1, "氮气 N₂ 对照"]]), Is("sealed", "装置气密性", "密闭", "漏气"), Is("trigger", "起始水滴", "已注入", "未注入"), Is("indicator", "水中酚酞", "有", "无")],
  presets: [{
    label: "氨气喷泉",
    values: {
      gas: 0,
      sealed: 1,
      trigger: 1,
      indicator: 1
    }
  }, {
    label: "氮气对照",
    values: {
      gas: 1
    }
  }, {
    label: "漏气对照",
    values: {
      sealed: 0
    }
  }, {
    label: "无指示剂",
    values: {
      indicator: 0
    }
  }],
  steps: ["沿玻璃导管确认水槽与密闭气体瓶连接", "点击注水器设置起始水滴，播放氨气喷泉", "换为氮气或漏气条件，比较是否出现明显喷泉", "移除酚酞再观察，区分喷水现象与酸碱显色"],
  principle: "氨气易溶于水，起始水滴使瓶内气体减少、压强降低，外界大气压推动水进入形成喷泉。氨的水溶液呈碱性，可使酚酞显红色；显色是指示剂的作用，不是氨气本身有色。",
  limitation: "将泛称“喷泉实验”明确实现为氨气版本。氮气视为本观察尺度内溶解很少；液位、流线、溶解/显色时间为定性示意，没有解耦合气液平衡、管路阻力或流体方程，不提供实际压力、浓度或流速数值。",
  source: "https://edu.rsc.org/experiments/ammonia-fountain-demonstration/979.article",
  headers: ["气体", "气密性", "起始水滴", "指示剂", "演示进度/%", "喷泉", "显色", "阶段"]
}, n9, i9);

export { Sh, n9, i9 };
