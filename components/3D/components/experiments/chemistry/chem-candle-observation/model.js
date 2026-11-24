// 仿真模型与实验配置：观察与描述蜡烛及其燃烧 (chem-candle-observation)
import { Ue, __createChemConfigV2, lt, ms } from "../../../_shared/runtime.js";

function R5(e, s = 10) {
  const r = Ue(s),
    o = e.lit === 1,
    a = o && (e.test !== 2 || r < .8),
    n = o && e.test === 0 && r > .5,
    i = o && e.test === 1 && r > .5;
  return {
    progress: r,
    burning: a,
    water: n,
    soot: i,
    value: o ? r === 0 ? "观察固态蜡、烛芯和火焰" : e.test === 0 ? n ? "冷干玻璃片上凝结小水滴" : "冷玻璃片接近火焰上方" : e.test === 1 ? i ? "玻璃片伸入内焰，出现黑色炭黑" : "观察内焰与玻璃片" : "蜡熔化，蒸气燃烧；熄灭后有白烟" : "未点燃蜡烛",
    details: ["蜡熔化并沿烛芯上升，汽化后燃烧；烛芯不等于主要燃料", "充分燃烧主要生成CO₂和H₂O；供氧不足可生成炭黑", "冷玻璃片水滴与内焰炭黑是不同观察条件；白烟为冷凝蜡微粒，不画作CO₂"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-candle-observation",
  title: "蜡烛燃烧 · 水滴、炭黑与白烟",
  goal: "切换玻璃片接触位置，区分燃烧产物、炭黑和冷凝蜡烟",
  controls: [lt("lit", "点燃蜡烛"), ms("test", "观察方法", ["冷玻璃片置于焰上", "玻璃片伸入内焰", "观察熄灭后白烟"], 0)],
  trial: R5,
  steps: ["观察蜡、烛芯、熔蜡池与火焰的位置", "选择焰上冷玻璃片或内焰接触，开始观察", "分别记录水滴和炭黑；两者不是同一观察条件", "在白烟支路观察熄灭后冷凝蜡微粒，不称白烟为CO₂"],
  principle: "蜡经熔化、沿烛芯输送和汽化后燃烧。充分燃烧主要生成CO₂和H₂O；内焰供氧不足可形成炭黑。熄灭后的白烟为冷凝蜡微粒。",
  limitation: "石蜡为混合物，不用固定单一分子式计算产率。本项不同时把玻璃片说成低温凝水片与高温积炭片；不求温度、耗蜡速度或烟粒浓度。",
  source: "https://serc.carleton.edu/sp/mnstep/activities/35562.html",
  presets: [{
    label: "观察水滴",
    values: {
      lit: 1,
      test: 0
    }
  }, {
    label: "观察炭黑",
    values: {
      lit: 1,
      test: 1
    }
  }, {
    label: "观察白烟",
    values: {
      lit: 1,
      test: 2
    }
  }, {
    label: "未点燃",
    values: {
      lit: 0
    }
  }]
});

export { R5 };
