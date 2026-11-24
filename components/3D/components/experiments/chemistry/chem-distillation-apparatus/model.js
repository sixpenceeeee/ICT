// 仿真模型与实验配置：蒸馏装置中的冷凝与测温 (chem-distillation-apparatus)
import { D2, L2, N2, Wn, __createChemConfigV1, d0 } from "../../../_shared/runtime.js";

export const experimentConfig = __createChemConfigV1({
  id: "chem-distillation-apparatus",
  model: "常用蒸馏 · 测温与冷凝器",
  goal: "辨认蒸馏头、感温端、Liebig冷凝器及低进高出的冷却水通路",
  controls: [...N2, Wn("thermometer", "温度计感温端位置", ["浸入源液", "蒸气出口支管处", "高于蒸气通道"], 1)],
  trial: d0,
  steps: ["检查蒸馏瓶、沸石、蒸馏头、斜置Liebig冷凝器和敞口接收瓶", "将温度计感温端对准蒸气支管，比较浸液或过高位置", "冷凝水从低口进入、高口流出，先通冷却水再加热", "达到指定比例后结束加热演示并核对水盐守恒；测点错误不等于蒸馏必然停止"],
  principle: "加热含非挥发NaCl的水样，水蒸气经蒸馏头进入冷凝器并液化。冷却水由低口进入以充满夹套、从高口排出；温度计测蒸气出口温度，感温端位于支管附近。",
  limitation: "本项是水/NaCl单次理想蒸馏，不是分馏或任意混合液分离。测点只控制位置适用性，不捏造温度值；未求沸点升高、传热与收率，水体积按1g/mL当量示意。冷凝水走夹套，蒸气/馏液走内管，互不混合；无冷却不预测实际收集量，接收瓶保持大气通路。",
  source: "https://www.chem.rochester.edu/notvoodoo/pages/purification/simple_distillation.php",
  presets: [{
    label: "正确接法",
    values: {
      cool: 1,
      heat: 1,
      thermometer: 1
    }
  }, {
    label: "感温端浸液",
    values: {
      thermometer: 0
    }
  }, {
    label: "感温端过高",
    values: {
      thermometer: 2
    }
  }, {
    label: "停冷却水对照",
    values: {
      cool: 0
    }
  }, {
    label: "最大转移",
    values: {
      water: 100,
      salt: 4,
      fraction: 40,
      cool: 1,
      heat: 1,
      thermometer: 1
    }
  }],
  extraHeaders: D2,
  extra: L2
});
