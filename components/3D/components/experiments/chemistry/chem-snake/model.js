// 仿真模型与实验配置：糖与碳酸氢钠受热后的炭化与膨松 (chem-snake)
import { Is, Lo, Ue, ro, ue } from "../../../_shared/runtime.js";

function Mh(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 && e.sugar === 1,
    a = o ? r * (e.bicarbonate === 1 ? 1 : .18) : 0;
  return {
    progress: r,
    growth: a,
    foamy: o && e.bicarbonate === 1,
    stage: e.heat !== 1 ? "未加热，无可见变化" : e.sugar !== 1 ? "缺少糖，不能形成炭质长蛇" : e.bicarbonate !== 1 ? "糖炭化，缺少膨松气体" : "糖炭化与产气协同 · 多孔固体膨大"
  };
}
const s9 = (e, s) => {
  const r = Mh(e, s);
  return {
    title: "糖 / 碳酸氢钠版本",
    value: r.foamy ? "多孔炭质固体膨大" : e.heat && e.sugar ? "炭化，膨松不明显" : "未形成炭质长蛇",
    details: [r.stage, "黑色固体含炭和碳酸盐，不是生物生长", "此版本与含汞试剂版本不同", "长度、孔隙和演示速度为定性示意"]
  };
};
const r9 = (e, s) => {
  const r = Mh(e, s);
  return [e.heat ? "是" : "否", e.sugar ? "有" : "无", e.bicarbonate ? "有" : "无", ue(r.progress * 100, 0), r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-snake",
  model: "糖 / 碳酸氢钠版 · 炭化与多孔固体",
  goal: "比较缺少糖、缺少碳酸氢钠和不加热时的现象，理解产气与炭化协同作用",
  defaults: {
    heat: 1,
    sugar: 1,
    bicarbonate: 1
  },
  fields: [Is("heat", "加热条件", "加热", "不加热"), Is("sugar", "糖", "有", "无"), Is("bicarbonate", "碳酸氢钠", "有", "无")],
  presets: [{
    label: "炭化与膨松",
    values: {
      heat: 1,
      sugar: 1,
      bicarbonate: 1
    }
  }, {
    label: "缺少膨松剂",
    values: {
      bicarbonate: 0
    }
  }, {
    label: "缺少糖",
    values: {
      sugar: 0
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }],
  steps: ["确认本例采用糖 / 碳酸氢钠版本", "点击两个原料瓶分别设置有无，开始观察", "比较完整条件与缺少一项条件的固体形态", "记录定性现象，区分产气膨松与生物生长"],
  principle: "受热糖发生炭化并伴随燃烧等过程；2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑（加热）。产气使含炭、碳酸盐的固体膨松，形成弯曲多孔结构。总体是多个过程，不能用一条简单方程式概括全部产率。",
  limitation: "原目录标题不能确认具体药剂，本项目明确采用糖/碳酸氢钠版本，不复刻含汞试剂版本。炭化分支、孔隙和外形为定性示意，不输出精确产率、实际反应时间或可复现实验配方。",
  source: "https://www.flinnsci.com/globalassets/flinn-scientific/images-for-landing-pages/nsta/2024/dynamic-demo/carbon_snake.pdf",
  headers: ["加热", "糖", "碳酸氢钠", "演示进度/%", "现象"]
}, s9, r9);

export { Mh, s9, r9 };
