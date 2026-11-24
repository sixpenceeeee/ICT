// 仿真模型与实验配置：测定空气中氧气的含量 (chem-air-oxygen)
import { At, Is, Jc, Ks, Lo, Ue, ns, ro, st, ue } from "../../../_shared/runtime.js";

function wh(e, s = 10) {
  const r = Ue(s),
    o = At(r / .45),
    a = Jc(e.volume * .2095),
    n = Math.min(a, e.phosphorus / st.PAtom * 5 / 4) * o,
    i = e.sealed === 1 ? ns(n) * At((r - .6) / .4) : 0;
  return {
    progress: r,
    oxygenInitial: a,
    oxygenConsumed: n,
    phosphorusUsed: n * 4 / 5 * st.PAtom,
    water: i,
    valid: e.sealed === 1 && r === 1,
    observedFraction: i / e.volume,
    excess: e.phosphorus / st.PAtom * 5 / 4 >= a,
    stage: e.sealed !== 1 ? "漏气对照 · 体积分数不可据此读取" : r < .45 ? "红磷燃烧耗氧 · 尚不可读数" : r < .6 ? "等待冷却回到初温" : "冷却至初温 · 等压读数"
  };
}
const o9 = (e, s) => {
  const r = wh(e, s);
  return {
    title: "冷却、等压后的体积法读数",
    value: r.valid ? `${ue(r.observedFraction * 100, 2)} %` : e.sealed ? "等待冷却读数" : "漏气 · 读数无效",
    details: [r.stage, `进水 ${ue(r.water, 2)} mL / 初始空气 ${e.volume} mL`, r.excess ? "红磷足量，模型可耗尽氧气" : "红磷不足，耗氧不完全，读数偏低", "参考干空气氧气体积分数取 20.95%"]
  };
};
const a9 = (e, s) => {
  const r = wh(e, s);
  return [String(e.volume), ue(e.phosphorus, 2), e.sealed ? "密闭" : "漏气", ue(r.progress * 100, 0), ue(r.water, 3), r.valid ? ue(r.observedFraction * 100, 3) : "无效", r.excess ? "足量" : "不足", r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-air-oxygen",
  model: "密闭空气耗氧 · 冷却后等压读数",
  goal: "比较红磷足量、不足量与漏气对照，确认体积法的适用条件",
  defaults: {
    volume: 500,
    phosphorus: .2,
    sealed: 1
  },
  fields: [Ks("volume", "初始空气体积", 300, 600, 100, "mL"), Ks("phosphorus", "红磷初始质量", .05, .3, .05, "g"), Is("sealed", "气密性", "密闭", "漏气对照")],
  presets: [{
    label: "密闭且足量",
    values: {
      volume: 500,
      phosphorus: .2,
      sealed: 1
    }
  }, {
    label: "红磷不足",
    values: {
      phosphorus: .05,
      sealed: 1
    }
  }, {
    label: "漏气对照",
    values: {
      sealed: 0
    }
  }, {
    label: "较大初体积",
    values: {
      volume: 600,
      phosphorus: .3,
      sealed: 1
    }
  }],
  steps: ["检查封闭空气、红磷和外部供水路径", "播放燃烧与冷却，燃烧阶段不据水位计算体积分数", "待回到初温并等压取样后记录进水体积", "比较少量红磷与漏气对照，说明偏差与无效条件"],
  principle: "4P + 5O₂ → 2P₂O₅，产物随后与水作用。密闭、红磷足量且恢复相同温度和压力时，气体体积减少量可近似对应被消耗的氧气体积。氧气体积分数约为减少体积 / 初始空气体积。",
  limitation: "参考干空气取20.95% O₂，按25°C、101.325kPa计算，并忽略水蒸气、溶解气体和装置死体积。进水阶段代表冷却后的等压取样，不计算热膨胀或瞬态压强；漏气不输出定量浓度。原料不足时给出较低读数而不是强行显示1/5。",
  source: "https://hubbs.schule/mediathek/brennender-phosphor",
  headers: ["空气初始/mL", "红磷/g", "气密性", "演示进度/%", "进水/mL", "读得氧气体积分数/%", "红磷是否足量", "阶段"]
}, o9, a9);

export { wh, o9, a9 };
