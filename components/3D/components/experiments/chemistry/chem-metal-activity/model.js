// 仿真模型与实验配置：金属的活动性顺序 (chem-metal-activity)
import { E0, Tr, Ue, __createChemConfigV2, ms } from "../../../_shared/runtime.js";

const vc = Object.freeze([{
  name: "Mg",
  rank: 4,
  mass: 24.305
}, {
  name: "Zn",
  rank: 3,
  mass: 65.38
}, {
  name: "Fe",
  rank: 2,
  mass: 55.845
}, {
  name: "Cu",
  rank: 1,
  mass: 63.546
}]);
function z5(e, s = 10) {
  const r = Ue(s),
    o = vc[e.metal],
    a = vc[e.salt],
    n = o.rank > a.rank,
    i = n ? Math.min(e.mass / o.mass, e.saltMmol / 1e3) * r : 0;
  return {
    progress: r,
    works: n,
    extent: i,
    metal: o,
    salt: a,
    left: e.mass - i * o.mass,
    deposit: i * a.mass,
    ionLeft: e.saltMmol / 1e3 - i,
    value: r === 0 ? "等待浸入金属片" : n ? `${o.name} 置换出 ${a.name}` : "未发生所示置换",
    details: [`金属片余 ${(e.mass - i * o.mass).toFixed(4)} g · 析出金属 ${(i * a.mass).toFixed(4)} g`, `溶液中原金属离子余 ${(e.saltMmol - i * 1e3).toFixed(3)} mmol`, "本例Mg > Zn > Fe > Cu，均按二价离子1:1置换；铁产物取Fe²⁺", "理想完全反应，不模拟氧化膜、浓差、晶粒形貌或实际速率"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-metal-activity",
  title: "金属活动性 · 双金属置换",
  goal: "选择金属片和盐溶液，比较置换方向、沉积物与反应上限",
  controls: [ms("metal", "金属片", vc.map(e => e.name), 2), ms("salt", "盐溶液金属离子", vc.map(e => e.name + "²⁺"), 3), Tr("mass", "金属片初始质量", .05, .2, .05, .1, "g"), Tr("saltMmol", "原金属离子量", .5, 3, .5, 2, "mmol")],
  trial: z5,
  steps: ["选择Mg、Zn、Fe或Cu金属片和相应二价盐溶液", "点击金属片切换材料，演示浸入过程", "比较析出的金属、原金属片残留和溶液颜色", "交换金属与盐的选择，记录相反方向是否反应"],
  principle: "在此条件下活动性顺序Mg > Zn > Fe > Cu；较活泼金属可从较不活泼金属的盐溶液中置换出该金属。均取二价离子，计量为1:1。",
  limitation: "理想干净表面、完全置换。铁产物取Fe²⁺，不包含铝钝化、硝酸氧化及其他氧化态，不以动画快慢排序。溶液颜色表示离子组成趋势，不是浓度测量；析出颗粒形态仅示意。",
  source: E0 + "experiments/displacement-reactions-between-metals-and-their-salts/720.article",
  presets: [{
    label: "铁置换铜",
    values: {
      metal: 2,
      salt: 3
    }
  }, {
    label: "反向不置换",
    values: {
      metal: 3,
      salt: 2
    }
  }, {
    label: "镁置换锌",
    values: {
      metal: 0,
      salt: 1
    }
  }, {
    label: "同金属对照",
    values: {
      metal: 2,
      salt: 2
    }
  }],
  metrics: [["left", "金属片剩/g", 5], ["deposit", "析出金属/g", 5], ["ionLeft", "原金属离子剩/mol", 6]]
});

export { vc, z5 };
