// 仿真模型与实验配置：用肥皂水区分软水和硬水 (chem-water-hardness)
import { At, Qa, Ue, Wn, __createChemConfigV1 } from "../../../_shared/runtime.js";

const j5 = Object.freeze(["软水对照", "Ca(HCO₃)₂暂时硬水", "MgSO₄永久硬水"]);
function bc(e, s = 10) {
  const r = Ue(s),
    o = e.sample === 1 && e.boiled === 1,
    a = e.sample !== 0 && !o,
    n = e.soap > 0 && r > .18,
    i = a && n,
    l = e.shake === 1 && r > .2 && r < .7,
    c = n && e.shake === 1 && r > .5 && (!a || e.soap === 2),
    d = n && e.shake === 1 && r > .5 && a && e.soap === 1,
    u = c ? .8 * At((r - .25) / .45) : d ? .12 * At((r - .25) / .45) : 0;
  return {
    progress: r,
    softened: o,
    hard: a,
    scum: i,
    shaking: l,
    foam: u,
    rich: c,
    few: d,
    value: r === 0 ? "等体积取样，准备加入皂液" : n ? e.shake !== 1 ? "未振荡，不以缺少泡沫判定硬水" : r < .5 ? "相同条件振荡比较" : c ? a ? "过量皂液：仍有皂垢，也能起泡" : "易起较多泡沫" : d ? "少量泡沫，并形成白色皂垢" : "观察皂垢与泡沫" : "未加入皂液，不能用泡沫判断软硬",
    details: [j5[e.sample] + (e.boiled ? " · 已煮沸、冷却并分离沉淀" : " · 未作煮沸处理"), "2RCOO⁻ + Ca²⁺ / Mg²⁺ → 难溶皂盐；硬水先消耗皂液", o ? "所选Ca(HCO₃)₂经煮沸软化，沉淀分离后再比较" : e.boiled && e.sample === 2 ? "本例MgSO₄永久硬度不由煮沸去除" : "同体积、同皂液档位、同振荡条件比较", "“过量”预设明确超过此样品耗皂量；泡沫几何是定性，不给硬度、滴数或沉淀质量"]
  };
}
export const experimentConfig = __createChemConfigV1({
  id: "chem-water-hardness",
  model: "皂液检验 · 软水、硬水与煮沸",
  goal: "以等体积软水作参照，比较皂垢、泡沫和煮沸对不同硬度来源的作用",
  controls: [Wn("sample", "待检水样", [...j5], 1), Qa("boiled", "已煮沸冷却并分离沉淀", 0), Wn("soap", "加入皂液", ["未加入", "同量少量皂液", "超过耗皂量的过量皂液"], 1), Qa("shake", "相同条件振荡")],
  trial: bc,
  steps: ["左管为软水对照，右管为所选待检样品，两管等体积", "选择是否预先煮沸、冷却并分离沉淀", "向两管加入同一档皂液并振荡，比较白色皂垢与泡沫", "用过量皂液及未振荡对照，说明不能只凭有无泡沫判断所有水样"],
  principle: "Ca²⁺、Mg²⁺与肥皂中的脂肪酸根形成难溶皂盐，先消耗皂液。Ca(HCO₃)₂暂时硬度可经煮沸、除沉淀而降低；本例MgSO₄永久硬度不能仅靠煮沸去除。",
  limitation: "采用已知组成水样，非任意自来水分析。过量档明确超过样品耗皂量，硬水也可起泡并保留皂垢；未振荡不能凭少泡判断硬水。泡沫及皂垢为定性几何，不输出真实硬度、滴数、沉淀质量或泡沫寿命；不用无皂洗涤剂替代肥皂。",
  source: "https://edu.rsc.org/experiments/how-can-hardness-in-water-be-removed/1734.article",
  presets: [{
    label: "软水对照",
    values: {
      sample: 0,
      boiled: 0,
      soap: 1,
      shake: 1
    }
  }, {
    label: "暂时硬水",
    values: {
      sample: 1,
      boiled: 0
    }
  }, {
    label: "煮沸后软化",
    values: {
      sample: 1,
      boiled: 1
    }
  }, {
    label: "永久硬度仍在",
    values: {
      sample: 2,
      boiled: 1
    }
  }, {
    label: "硬水加过量皂液",
    values: {
      sample: 2,
      boiled: 0,
      soap: 2
    }
  }, {
    label: "不振荡",
    values: {
      shake: 0
    }
  }],
  extraHeaders: ["处理后仍有硬度", "形成皂垢", "泡沫观察"],
  extra: (e, s) => {
    const r = bc(e, s);
    return [r.hard ? "是" : "否", r.scum ? "是" : "否", r.rich ? "较多" : r.few ? "少量" : "未见所示泡沫"];
  }
});

export { j5, bc };
