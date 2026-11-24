// 仿真模型与实验配置：碳与浓硫酸反应的产物检验 (chem-carbon-sulfuric)
import { Tr, Ue, __createChemConfigV2, lt } from "../../../_shared/runtime.js";

function w5(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 && e.concentrated === 1,
    a = o * e.carbon / 12.011 * r;
  return {
    progress: r,
    extent: a,
    carbonLeft: e.carbon - a * 12.011,
    co2: a,
    so2: 2 * a,
    water: 2 * a,
    value: r === 0 ? "等待加热" : e.concentrated ? e.heat ? "受热生成 CO₂、SO₂ 和水" : "本观察尺度内未见显著反应" : "稀酸对照：无所示氧化反应",
    details: [`C剩余 ${(e.carbon - a * 12.011).toFixed(4)} g`, `理论CO₂ ${(a * 1e3).toFixed(3)} mmol · SO₂ ${(2 * a * 1e3).toFixed(3)} mmol`, "C + 2H₂SO₄(浓) → CO₂↑ + 2SO₂↑ + 2H₂O", "尾气经足量碱液吸收；冷却/水蒸气与副反应不作定量求解"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-carbon-sulfuric",
  title: "碳与浓硫酸 · 热氧化与尾气",
  goal: "比较酸浓度与加热条件，核对CO₂和SO₂的2:1计量及碳残留",
  controls: [Tr("carbon", "碳初始质量", .012, .12, .012, .06, "g"), lt("concentrated", "使用浓硫酸"), lt("heat", "加热")],
  trial: w5,
  steps: ["辨认耐热反应瓶、加热源、冷凝段与足量碱液尾气吸收瓶", "切换浓酸/稀酸和加热/不加热条件", "演示受热氧化，观察黑色碳逐渐减少和无色气体导出", "记录理论气体物质的量，核对SO₂:CO₂=2:1"],
  principle: "C + 2H₂SO₄(浓) → CO₂↑ + 2SO₂↑ + 2H₂O（加热）。碳被氧化，硫酸中的硫由+6价降到+4价。",
  limitation: "浓硫酸取足量，只给指定主反应的理想计量，不提供配制用量与真实反应温度。SO₂和CO₂均无色，碱液吸收不作分离鉴别；水冷凝和余酸/副反应不作完整求解。",
  source: "https://cdnbbsr.s3waas.gov.in/s3kv02fba7027bcbfb42cc439c8e87be26/uploads/2024/06/2024061178.pdf",
  presets: [{
    label: "浓酸并加热",
    values: {
      concentrated: 1,
      heat: 1
    }
  }, {
    label: "稀酸对照",
    values: {
      concentrated: 0
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }],
  metrics: [["carbonLeft", "C剩/g", 5], ["co2", "CO2/mol", 6], ["so2", "SO2/mol", 6], ["water", "生成水/mol", 6]]
});

export { w5 };
