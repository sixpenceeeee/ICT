// 仿真模型与实验配置：木炭分别在空气和氧气中燃烧 (chem-charcoal-burning)
import { __createChemConfigV2, lt, lu, ms } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-charcoal-burning",
  title: "木炭 · 空气与氧气对比",
  goal: "比较木炭在空气和氧气中的红热程度与燃烧现象",
  controls: [ms("gas", "瓶内气氛", ["空气", "氧气"]), lt("ignite", "已引燃木炭")],
  trial: (e, s) => lu(e, s, "carbon"),
  steps: ["选择空气或氧气，辨认燃烧匙与黑色木炭", "选择预先引燃与未引燃条件，播放下降入瓶过程", "比较木炭红热和发光强弱", "记录观察，不把发光动画当作实际反应速率"],
  principle: "充分供氧时C + O₂ → CO₂。氧气浓度增大使已引燃木炭的燃烧更旺盛。",
  limitation: "本例只示意充分燃烧主反应，不包含缺氧生成CO的分支，不计算燃尽时间、温度和耗氧体积。CO₂无色，木炭以红热发光呈现，不添加不合理大团黄色烛焰。",
  source: "https://van.physics.illinois.edu/ask/listing/1546",
  presets: [{
    label: "氧气中",
    values: {
      gas: 1,
      ignite: 1
    }
  }, {
    label: "空气中",
    values: {
      gas: 0
    }
  }, {
    label: "未引燃",
    values: {
      ignite: 0
    }
  }]
});
