// 仿真模型与实验配置：加热氯酸钾制取氧气 (chem-chlorate-oxygen)
import { Tr, Ue, __createChemConfigV2, lt, ns } from "../../../_shared/runtime.js";

function O5(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1,
    a = o ? e.mass / 122.5453 * r : 0;
  return {
    progress: r,
    extent: a,
    volume: ns(a * 1.5),
    remaining: e.mass - a * 122.5453,
    kcl: a * 74.5483,
    oxygen: a * 1.5 * 31.998,
    value: r === 0 ? "等待加热" : o ? `理论O₂ ${ns(a * 1.5).toFixed(1)} mL` : "未加热对照",
    details: ["2KClO₃ → 2KCl + 3O₂↑（加热，MnO₂可催化）", e.catalyst === 1 ? "MnO₂不计入反应物消耗；质量与化学性质反应前后不变" : "无催化剂仍可在充分加热下分解，不能据动画比较真实速率", `KCl ${(a * 74.5483).toFixed(4)} g · 剩余KClO₃ ${(e.mass - a * 122.5453).toFixed(4)} g`, "理论干气按25°C、101.325kPa折算；不模拟起始空气、湿气或实际加热温度"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-chlorate-oxygen",
  title: "氯酸钾制氧 · 催化与质量守恒",
  goal: "比较催化条件，核对KClO₃分解的气体及固体质量",
  controls: [Tr("mass", "KClO₃初始质量", .1, .6, .1, .3, "g"), lt("catalyst", "MnO₂催化剂"), lt("heat", "充分加热")],
  trial: O5,
  steps: ["辨认夹持反应管、热源和自由活塞250mL集气注射器", "选择MnO₂催化或无催化的充分加热条件", "播放后查看O₂干气折算体积与KCl残留", "核对反应物质量=KCl质量+O₂质量，催化剂不算消耗"],
  principle: "2KClO₃ → 2KCl + 3O₂↑。MnO₂可降低该分解所需的温度，不改变给定KClO₃完全分解的理论氧气产量。",
  limitation: "加热参数表示能实现分解的充分加热，不是相同实际温度。10s演示不比较有无催化剂的真实速率；反应器已排初始空气，注射器理论干气忽略水汽/泄漏，当前范围最大约180mL。",
  source: "https://lehrportal.physik.uni-goettingen.de/get/text/2070",
  presets: [{
    label: "催化并加热",
    values: {
      mass: .3,
      catalyst: 1,
      heat: 1
    }
  }, {
    label: "无催化充分加热",
    values: {
      catalyst: 0,
      heat: 1
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }, {
    label: "最大样品",
    values: {
      mass: .6,
      heat: 1
    }
  }],
  metrics: [["volume", "O2干气/mL", 4], ["remaining", "KClO3剩/g", 5], ["kcl", "KCl/g", 5], ["oxygen", "O2/g", 5]]
});

export { O5 };
