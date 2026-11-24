// 仿真模型与实验配置：用简易装置制取蒸馏水 (chem-simple-distillation)
import { D2, L2, N2, __createChemConfigV1, d0 } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV1({
  id: "chem-simple-distillation",
  model: "简易蒸馏 · 冷浴接收版本",
  goal: "观察含NaCl水样的汽化、导出、冷壁凝结与液滴收集，核对水盐去向",
  controls: N2,
  trial: d0,
  steps: ["源瓶装水/NaCl样品及预先加入的沸石，接收试管置冷水浴", "先启用冷浴，接收试管口与大气相通，不把装置全封死", "开始加热演示，观察蒸气路径、冷壁液滴和接收管液面", "达到指定比例后结束加热演示，记录水盐转移并比较对照"],
  principle: "水受热汽化，蒸气导入冷浴中的接收试管，在冷壁上凝结为液态。NaCl是本模型的非挥发溶质，留在源瓶；水只发生物态变化。",
  limitation: "明确采用冷水浴接收管的简易版本，与后项Liebig冷凝器不同。蒸出比例是指定控制量，不是时间/功率计算结果；冷却不足时不预测收率。水/NaCl理想分离，忽略热损、夹带和挥发杂质，液位按水体积当量示意，不计溶盐体积。当前最大浓缩程度低于NaCl饱和，不应画出虚构盐析。",
  source: "https://www.chem.rochester.edu/notvoodoo/pages/purification/simple_distillation.php",
  presets: [{
    label: "冷浴正常收集",
    values: {
      cool: 1,
      heat: 1
    }
  }, {
    label: "冷浴未启用",
    values: {
      cool: 0
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }, {
    label: "最大转移",
    values: {
      water: 100,
      salt: 4,
      fraction: 40,
      cool: 1,
      heat: 1
    }
  }],
  extraHeaders: D2,
  extra: L2
});
