// 仿真模型与实验配置：比较酸、碱、盐的离子组成 (chem-acid-base-salt)
import { __createChemConfigV2, ms } from "../../../_shared/runtime.js";

const cu = Object.freeze([{
  name: "HCl",
  ions: [["H⁺", 1], ["Cl⁻", 1]],
  kind: "酸"
}, {
  name: "NaOH",
  ions: [["Na⁺", 1], ["OH⁻", 1]],
  kind: "碱"
}, {
  name: "NaCl",
  ions: [["Na⁺", 1], ["Cl⁻", 1]],
  kind: "盐"
}, {
  name: "Na₂SO₄",
  ions: [["Na⁺", 2], ["SO₄²⁻", 1]],
  kind: "盐"
}, {
  name: "Na₂CO₃",
  ions: [["Na⁺", 2], ["CO₃²⁻", 1]],
  kind: "盐"
}]);
function T5(e) {
  const s = cu[e.solute] ?? cu[0];
  return {
    progress: 0,
    value: `${s.name} · ${s.kind}`,
    details: [`${s.name}(aq)：${s.ions.map(([r, o]) => `${o}${r}`).join(" + ")}`, "酸、碱、盐的组成与溶液酸碱性需要区分：Na₂CO₃是盐，其水溶液呈碱性", "球组是离子组成示意，不代表实际尺寸、键型、溶剂化结构或平衡浓度"],
    ions: s.ions,
    solute: s
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-acid-base-salt",
  title: "酸碱盐组成 · 离子与分类",
  goal: "比较酸、碱、盐的离子组成，并区分盐的类别和溶液酸碱性",
  controls: [ms("solute", "所选物质", cu.map(e => e.name), 0), ms("view", "显示层次", ["溶液离子示意", "化学式单位组成"], 0)],
  trial: T5,
  static: !0,
  steps: ["选择HCl、NaOH或NaCl，辨认它们在水中的主要离子", "切换到化学式单位组成，数清离子个数比", "比较Na₂SO₄和Na₂CO₃，核对2:1离子比及电荷守恒", "说明Na₂CO₃属于盐，但水溶液可以呈碱性"],
  principle: "酸在水中提供H⁺，碱提供OH⁻，盐由金属阳离子或铵根与酸根组成。本例五种溶质用主要离子组成表示，化学式单位的总电荷为零。",
  limitation: "只包含所列五种易溶强电解质；H⁺为水合质子的简写，不是裸质子。多原子离子为整体符号，不等于孤立球。未计算水解、活度和离子浓度，离子晶体化学式单位不是分子。",
  source: "https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions",
  presets: [{
    label: "酸 HCl",
    values: {
      solute: 0
    }
  }, {
    label: "碱 NaOH",
    values: {
      solute: 1
    }
  }, {
    label: "盐 NaCl",
    values: {
      solute: 2
    }
  }, {
    label: "碱性盐溶液",
    values: {
      solute: 4
    }
  }]
});

export { cu, T5 };
