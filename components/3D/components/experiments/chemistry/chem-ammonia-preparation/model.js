// 仿真模型与实验配置：制备氨气并检验其性质 (chem-ammonia-preparation)
import { Ue, __createChemConfigV2, lt } from "../../../_shared/runtime.js";

function P5(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 && e.reagents === 1,
    a = o && r > .2,
    n = a && e.wet === 1,
    i = a && e.wet === 0 && e.dryer === 0;
  return {
    progress: r,
    works: o,
    blue: n,
    uncertain: i,
    value: r === 0 ? "等待加热" : o ? i ? "湿气可能润湿纸，干纸对照无效" : n ? "湿润红石蕊变蓝" : "干燥石蕊无所示明显变色" : "未发生所示制氨反应",
    details: ["2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃↑ + 2H₂O", "向下排空气法：倒置瓶口向下，进气管到瓶的上部", "可选CaO干燥；不用浓硫酸或无水CaCl₂干燥氨气", "氨气无色，集满边界与产率不作定量预测"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-ammonia-preparation",
  title: "制氨 · 加热、干燥与排空气",
  goal: "辨认NH₄Cl/Ca(OH)₂制氨装置，比较湿润和干燥石蕊",
  controls: [lt("reagents", "NH₄Cl / Ca(OH)₂原料"), lt("heat", "加热"), lt("dryer", "CaO干燥管"), lt("wet", "湿润红石蕊")],
  trial: P5,
  steps: ["辨认口略向下的受热管、可选CaO干燥管和倒置集气瓶", "点击酒精灯选择是否加热，开始演示", "观察气体路径：导管进入倒置瓶上部，空气从下方瓶口排出", "比较瓶口湿润与干燥红石蕊的变化"],
  principle: "2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃↑ + 2H₂O。氨气易溶于水，水溶液呈碱性，可使湿润红石蕊变蓝；氨气密度小于空气，用向下排空气法收集。",
  limitation: "定性装置，不输出制气速率、纯度与收集体积。不使用排水法；干燥管选择CaO，不采用与氨反应的浓硫酸或无水CaCl₂；未干燥不妨碍所示湿润石蕊检验。",
  source: "https://www.cambridge.org/dj/files/3115/3839/1191/Excellence_in_Chemistry_Senior_Secondary_2_Teachers_Guide.pdf",
  presets: [{
    label: "加热制氨",
    values: {
      reagents: 1,
      heat: 1,
      dryer: 1,
      wet: 1
    }
  }, {
    label: "不加热",
    values: {
      heat: 0
    }
  }, {
    label: "干石蕊",
    values: {
      wet: 0
    }
  }, {
    label: "不干燥气体",
    values: {
      dryer: 0
    }
  }]
});

export { P5 };
