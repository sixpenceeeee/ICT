// 仿真模型与实验配置：酒精灯的火焰 (chem-alcohol-flame)
import { Ue, __createChemConfigV2, lt, ms } from "../../../_shared/runtime.js";

function k5(e, s = 10) {
  const r = Ue(s),
    o = e.lit === 1,
    a = o && r > .6;
  return {
    progress: r,
    active: o,
    mark: a,
    value: o ? r === 0 ? "准备比较火焰层次" : a ? e.zone === 2 ? "外焰位置木条更先炭化" : e.zone === 1 ? "内焰位置有炭化" : "焰心位置炭化较弱" : "等时接触木条观察" : "灯焰熄灭",
    details: ["外焰与空气接触充分，通常温度较高；焰心含未充分燃烧的酒精蒸气", "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O（完全燃烧）", "木条炭化仅为定性比较，不提供未经测定的分区温度或真实炭化时间"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-alcohol-flame",
  title: "酒精灯 · 三层火焰比较",
  goal: "选择木条接触层次，观察等时接触时的炭化差别",
  controls: [lt("lit", "点燃"), ms("zone", "木条接触区域", ["焰心", "内焰", "外焰"], 2)],
  trial: k5,
  steps: ["点击酒精灯选择点燃状态", "选择焰心、内焰或外焰接触位置", "播放一次相同演示长度的木条接触过程", "记录定性炭化差别，不把动画用时当测温数据"],
  principle: "酒精蒸气与空气混合燃烧。火焰各区供氧和燃烧程度不同，外焰通常温度较高，适于加热。",
  limitation: "火焰分层为可读性放大。木条形态和炭化强弱用于比较，不标固定焰温，不声称全部灯焰/风况下差异恒定。",
  source: "https://books.rsc.org/books/monograph/2382/chapter/8716357/Introduction-to-Chemistry-Flames-and-Radiation",
  presets: [{
    label: "观察外焰",
    values: {
      lit: 1,
      zone: 2
    }
  }, {
    label: "观察内焰",
    values: {
      zone: 1
    }
  }, {
    label: "观察焰心",
    values: {
      zone: 0
    }
  }, {
    label: "熄灭",
    values: {
      lit: 0
    }
  }]
});

export { k5 };
