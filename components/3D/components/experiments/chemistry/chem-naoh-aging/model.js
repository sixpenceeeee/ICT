// 仿真模型与实验配置：氢氧化钠变质的探究 (chem-naoh-aging)
import { S5, __createChemConfigV2, ms } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV2({
  id: "chem-naoh-aging",
  title: "NaOH变质 · 分样与除干扰",
  goal: "分别检验碳酸根和剩余OH⁻，区分未变质、部分变质与全部变质",
  controls: [ms("aging", "已知对照样品", ["未变质", "部分变质", "全部变质"], 1), ms("test", "检验支路", ["加足量稀盐酸", "加过量中性BaCl₂", "除碳酸根后检验上清液"], 2)],
  trial: (e, s) => S5({
    ...e,
    aging: [0, 50, 100][e.aging]
  }, s),
  steps: ["按已知组成准备独立试样；不是由颜色反推变质比例", "支路一加酸观察是否放出CO₂；支路二加BaCl₂观察沉淀", "支路三先加过量中性BaCl₂，再取澄清上清液加酚酞", "用两类结果区分是否有碳酸根和是否还含NaOH"],
  principle: "NaOH吸收CO₂生成Na₂CO₃。碳酸根加酸产生CO₂、与Ba²⁺形成白色BaCO₃。Na₂CO₃溶液本身呈碱性，必须除去碳酸根后再检验剩余OH⁻。",
  limitation: "三个对照是已知组成，不从色深估计百分比。取足量试剂和完全分离的理想支路；不计算碳酸盐水解pH，不用Ba(OH)₂代替BaCl₂，以免自行引入OH⁻。",
  source: "https://www2.chem.wisc.edu/deptfiles/genchem/lab/ccaold/main/bacl/page1.htm",
  presets: [{
    label: "未变质",
    values: {
      aging: 0,
      test: 2
    }
  }, {
    label: "部分变质",
    values: {
      aging: 1,
      test: 2
    }
  }, {
    label: "全部变质",
    values: {
      aging: 2,
      test: 2
    }
  }, {
    label: "加酸检验",
    values: {
      test: 0
    }
  }]
});
