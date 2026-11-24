// 仿真模型与实验配置：氧气的助燃性 (chem-oxygen-support)
import { Qa, Ue, Wn, __createChemConfigV1 } from "../../../_shared/runtime.js";

function au(e, s = 10) {
  const r = Ue(s),
    o = e.insert === 1 && r >= .35,
    a = o && e.gas === 1 && e.splint === 1 && r >= .5,
    n = o && e.gas === 2 && e.splint !== 0 && r >= .5,
    i = e.splint === 2 && !n || a,
    l = e.splint === 1 && !a && !n;
  return {
    progress: r,
    entered: o,
    rekindled: a,
    extinguished: n,
    burning: i,
    glowing: l,
    value: r === 0 ? "准备观察木条与气氛" : e.splint === 0 ? "冷木条：不会因接触氧气自动点燃" : o ? n ? "木条在CO₂中熄灭" : a ? "带火星木条在氧气中复燃" : i ? e.gas === 1 ? "已燃木条在氧气中更旺" : "已燃木条在空气中继续燃烧" : "空气中火星未出现所示复燃" : "未进入瓶内，未作有效的瓶内检验",
    details: ["氧气支持燃烧，不能把氧气本身称为燃料", "比较冷木条、带火星木条和已点燃木条；初始状态不同", "气体与木条消耗量、复燃阈值及实际持续时间不作定量预测", "观察结束不等于燃料耗尽；空气对照的火星后续会逐渐熄灭，此处不预测用时"]
  };
}
export const experimentConfig = __createChemConfigV1({
  id: "chem-oxygen-support",
  model: "氧气助燃 · 木条初态与检验",
  goal: "比较冷木条、带火星木条和已燃木条，认识助燃与可燃的区别",
  controls: [Wn("gas", "瓶内气体", ["空气", "氧气", "二氧化碳"], 1), Wn("splint", "木条初态", ["冷木条", "带火星木条", "已燃木条"], 1), Qa("insert", "进入瓶内")],
  trial: au,
  steps: ["选择瓶内气氛；气体本身无色，标签说明组成", "选择木条初态，点击夹持木条切换", "开始演示，将木条移入瓶内或留在瓶口对照", "记录复燃、继续燃烧或熄灭，说明氧气支持燃烧而不是自身燃烧"],
  principle: "带火星木条进入氧气中可复燃，是氧气助燃性的典型检验。氧气是氧化剂，需要可燃物及适宜点火条件；冷木条接触氧气不会自行点燃。CO₂通常不支持木条燃烧。",
  limitation: "只展示指定木条与三种气氛的典型定性现象，不输出氧浓度阈值、温度或真实燃尽时间。瓶口对照不作充分瓶内检验，不断言瓶口永远不能复燃；有限观察结束保留燃烧或火星的观察状态。",
  source: "https://edu.rsc.org/experiments/generating-collecting-and-testing-gases/693.article",
  presets: [{
    label: "氧气中复燃",
    values: {
      gas: 1,
      splint: 1,
      insert: 1
    }
  }, {
    label: "空气对照",
    values: {
      gas: 0
    }
  }, {
    label: "冷木条不自燃",
    values: {
      gas: 1,
      splint: 0
    }
  }, {
    label: "CO₂中熄灭",
    values: {
      gas: 2,
      splint: 2
    }
  }, {
    label: "留在瓶口",
    values: {
      gas: 1,
      splint: 1,
      insert: 0
    }
  }],
  extraHeaders: ["是否复燃", "是否仍燃烧", "是否熄灭"],
  extra: (e, s) => {
    const r = au(e, s);
    return [r.rekindled ? "是" : "否", r.burning ? "是" : "否", r.extinguished ? "是" : "否"];
  }
});

export { au };
