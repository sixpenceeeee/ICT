// 仿真模型与实验配置：水触发铝粉与碘的放热反应 (chem-water-smoke)
import { At, Cr, Ue, aa, qs, so, ve } from "../../../_shared/runtime.js";

function Ch(e, s = 10) {
  const r = Ue(s),
    o = e.water === 1 && e.aluminium === 1 && e.iodine === 1,
    a = o ? Math.max(0, 1 - Math.abs(r - .52) / .38) : 0;
  return {
    progress: r,
    works: o,
    activity: a,
    vapour: o ? At((r - .12) / .32) * (1 - At((r - .72) / .28)) : 0,
    stage: r === 0 ? "等待滴水演示" : e.water ? e.aluminium ? e.iodine ? r < .18 ? "水触发反应 · 诱导过程示意" : r < .8 ? "放热 · 紫色碘蒸气及浅色烟雾" : "观察结束 · 残留物与余碘示意" : "缺少碘，不出现紫色碘蒸气" : "缺少铝，不能发生所示化合反应" : "未滴水，本观察尺度内无显著反应"
  };
}
const u7 = (e, s) => {
  const r = Ch(e, s);
  return {
    title: "铝 / 碘 · 水触发版本",
    value: r.progress === 0 ? "等待开始演示" : r.works ? r.progress < .8 ? "放热与碘蒸气" : "观察结束" : "未出现所示紫烟反应",
    details: [r.stage, "紫色来自单质碘蒸气，不是紫色碘化铝", "白色烟雾与残留物仅示意，不作产率计算"]
  };
};
const h7 = (e, s) => {
  const r = Ch(e, s);
  return [Cr(e.water), Cr(e.aluminium), Cr(e.iodine), ve(r.progress * 100, 0), r.stage];
};
export const experimentConfig = aa({
  ...so,
  id: "chem-water-smoke",
  model: "铝与碘 · 水触发的放热反应",
  goal: "对比缺少水、铝或碘的条件，区分碘蒸气和浅色烟雾",
  defaults: {
    water: 1,
    aluminium: 1,
    iodine: 1
  },
  fields: [qs("water", "起始水滴", "滴入", "不滴入"), qs("aluminium", "铝粉"), qs("iodine", "碘")],
  presets: [{
    label: "完整条件",
    values: {
      water: 1,
      aluminium: 1,
      iodine: 1
    }
  }, {
    label: "不滴水",
    values: {
      water: 0
    }
  }, {
    label: "缺少铝",
    values: {
      aluminium: 0
    }
  }, {
    label: "缺少碘",
    values: {
      iodine: 0
    }
  }],
  steps: ["本例明确采用铝/碘的水触发版本，先辨认两种原料", "点击滴管选择是否滴水，开始演示", "观察诱导、放热、紫色蒸气及浅色烟雾", "逐项移除一种条件，记录观察差别"],
  principle: "2Al + 3I₂ → 2AlI₃。少量水可触发粉状铝与碘的放热反应，余碘受热形成紫色蒸气；浅色烟雾和残留物并不等同于紫色碘蒸气。",
  limitation: "原目录仅提供名称，本例参照RSC与CU Boulder明确选择铝/碘版本，不断言竞品的药剂配置。定性演示不提供配方、诱导时间、温度峰值或产率；碘化铝遇水的后续反应不作完整求解。",
  source: "https://edu.rsc.org/experiments/reacting-aluminium-and-iodine/715.article",
  headers: ["滴水", "铝", "碘", "演示进度/%", "现象"]
}, u7, h7);

export { Ch, u7, h7 };
