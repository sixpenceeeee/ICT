// 仿真模型与实验配置：硫分别在空气和氧气中燃烧 (chem-sulfur-burning)
import { __createChemConfigV2, lt, lu, ms } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-sulfur-burning",
  title: "硫燃烧 · 火焰与无色SO₂",
  goal: "比较空气和氧气中火焰的颜色及强弱，辨认产物而非把火焰当有色气体",
  controls: [ms("gas", "瓶内气氛", ["空气", "氧气"]), lt("ignite", "已引燃硫")],
  trial: (e, s) => lu(e, s, "sulfur"),
  steps: ["选择空气或氧气，辨认燃烧匙与黄色硫", "演示已引燃样品进入集气瓶", "比较淡蓝色与较明亮蓝紫色火焰", "观察结束，说明后续需盖瓶吸收SO₂；当前不把观察结束画成自动熄灭"],
  principle: "S + O₂ → SO₂。硫在空气中燃烧产生淡蓝色火焰，在氧气中燃烧更旺盛，常呈蓝紫色；SO₂为无色气体。",
  limitation: "火焰色调受观察条件影响，本例定性展示典型现象，不输出固定光谱或温度。取SO₂主产物，不计算SO₃副反应及耗氧量；底部碱液吸收过程不作产率定量。",
  source: "https://www.chm.bris.ac.uk/motm/so2/so2c.htm",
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
