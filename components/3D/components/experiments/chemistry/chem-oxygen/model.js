// 仿真模型与实验配置：高锰酸钾分解制取氧气 (chem-oxygen)
import { Is, Ks, Lo, Ue, bo, ns, ro, ue } from "../../../_shared/runtime.js";

function xh(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 ? r : 0,
    a = e.mass / bo.KMnO4,
    n = a * o / 2;
  return {
    progress: r,
    extent: o,
    nO2: n,
    volume: ns(n),
    remaining: e.mass * (1 - o),
    manganate: n * bo.K2MnO4,
    dioxide: n * bo.MnO2,
    oxygenMass: n * bo.O2,
    stage: e.heat !== 1 ? "未加热，尚未分解" : r === 1 ? "理论分解完成" : "加热分解 · 排水集气"
  };
}
const B7 = (e, s) => {
  const r = xh(e, s);
  return {
    title: "理论 O₂ 产量（25°C、101.325kPa）",
    value: `${ue(r.volume, 1)} mL`,
    details: [r.stage, `剩余 KMnO₄ ${ue(r.remaining, 3)} g`, `K₂MnO₄ ${ue(r.manganate, 3)} g · MnO₂ ${ue(r.dioxide, 3)} g`, "气体体积按干气、等温等压折算"]
  };
};
const $7 = (e, s) => {
  const r = xh(e, s);
  return [ue(e.mass, 2), e.heat ? "是" : "否", ue(r.progress * 100, 0), ue(r.remaining, 5), ue(r.manganate, 5), ue(r.dioxide, 5), ue(r.oxygenMass, 5), ue(r.volume, 3), r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-oxygen",
  model: "高锰酸钾受热分解 · 排水集气",
  goal: "观察固体热分解、气泡和排水集气，核对产物质量与理论氧气体积",
  defaults: {
    mass: 1,
    heat: 1
  },
  fields: [Ks("mass", "初始高锰酸钾", .5, 2, .5, "g"), Is("heat", "加热条件", "加热", "不加热")],
  presets: [{
    label: "1 g · 加热",
    values: {
      mass: 1,
      heat: 1
    }
  }, {
    label: "质量加倍",
    values: {
      mass: 2,
      heat: 1
    }
  }, {
    label: "少量原料",
    values: {
      mass: .5,
      heat: 1
    }
  }, {
    label: "不加热对照",
    values: {
      heat: 0
    }
  }],
  steps: ["观察略向下的试管口、口部棉团和水下导管口", "点击酒精灯切换加热条件，或用右侧控件设置", "点击开始演示，观察气泡和集气瓶内水位下降", "记录理论产量，改变原料质量后比较"],
  principle: "2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑（加热）。每 2 mol 高锰酸钾理论生成 1 mol 氧气，反应前后各元素原子数及总质量不变。氧气难溶于水，可用排水法收集。",
  limitation: "装置视为已排除初始空气且气密性良好。按干气、25°C、101.325kPa 折算；忽略氧气溶解、管路死体积及水柱压差。10 s 为演示进程，不是分解速率实测。",
  source: "https://edu.rsc.org/experiments/the-preparation-and-properties-of-oxygen/396.article",
  headers: ["KMnO4初始/g", "加热", "演示进度/%", "KMnO4剩余/g", "K2MnO4/g", "MnO2/g", "O2/g", "O2/mL", "阶段"]
}, B7, $7);

export { xh, B7, $7 };
