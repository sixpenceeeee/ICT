// 仿真模型与实验配置：粉尘爆炸 (chem-dust)
import { At, Is, Lo, Ue, ro, ue } from "../../../_shared/runtime.js";

function jh(e, s = 10) {
  const r = Ue(s),
    o = e.ignition !== 1 ? "none" : e.dispersed !== 1 ? "local" : e.closed === 1 ? "burst" : "flash";
  return {
    progress: r,
    kind: o,
    flash: o === "burst" || o === "flash" ? Math.max(0, 1 - Math.abs(r - .48) / .18) : 0,
    lidLift: o === "burst" ? Math.max(0, Math.sin(Math.PI * At((r - .38) / .62))) * 1.25 : 0,
    stage: {
      none: "没有点火源 · 未燃烧",
      local: "粉末成堆 · 仅局部燃烧",
      flash: "开放环境 · 扬起的粉尘闪燃",
      burst: "粉尘分散且受限 · 快速燃烧顶起罐盖"
    }[o]
  };
}
const X7 = (e, s) => {
  const r = jh(e, s);
  return {
    title: "所选条件下的定性现象",
    value: {
      none: "未燃烧",
      local: "局部燃烧",
      flash: "开放闪燃",
      burst: "快速燃烧 · 罐盖抬起"
    }[r.kind],
    details: [r.stage, "分散增大与氧接触的总表面积", "罐体剖面仅为观察内部现象；不提供实际爆炸压力或配方"]
  };
};
const Z7 = (e, s) => {
  const r = jh(e, s);
  return [e.dispersed ? "分散" : "成堆", e.ignition ? "有" : "无", e.closed ? "受限" : "开放", ue(r.progress * 100, 0), r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-dust",
  model: "粉尘分散与燃烧 · 罐体剖面定性演示",
  goal: "分别改变分散、点火和空间受限条件，比较未燃烧、局部燃烧与闪燃",
  defaults: {
    dispersed: 1,
    ignition: 1,
    closed: 1
  },
  fields: [Is("dispersed", "粉末状态", "分散悬浮", "成堆"), Is("ignition", "点火源", "有", "无"), Is("closed", "空间条件", "带盖受限", "开放")],
  presets: [{
    label: "三条件具备",
    values: {
      dispersed: 1,
      ignition: 1,
      closed: 1
    }
  }, {
    label: "粉末成堆",
    values: {
      dispersed: 0
    }
  }, {
    label: "无点火源",
    values: {
      ignition: 0
    }
  }, {
    label: "开放闪燃",
    values: {
      closed: 0
    }
  }],
  steps: ["观察剖面罐体、粉末和点火源", "点击气囊切换成堆 / 分散，点击罐盖切换受限 / 开放", "播放所选条件，比较局部燃烧、闪燃和罐盖运动", "用单变量对照说明分散增大接触面积的作用"],
  principle: "可燃粉尘分散后，与空气接触的总表面积增大，可发生快速燃烧。是否出现明显压力效应还与空间受限等条件有关；开放闪燃与受限空间内的压力效应应区分。",
  limitation: "只提供条件对照与定性形态。没有粉尘浓度、粒径、压力峰值、配方、实际爆炸时间或可用于装置设计的计算。罐体剖面是观察手段，动画开口不代表实际受限条件。",
  source: "https://edu.rsc.org/experiments/the-cornflour-bomb/1774.article",
  headers: ["粉末状态", "点火源", "空间条件", "演示进度/%", "现象"]
}, X7, Z7);

export { jh, X7, Z7 };
