// 仿真模型与实验配置：检查装置气密性 (chem-airtightness)
import { At, E0, Ue, __createChemConfigV2, lt } from "../../../_shared/runtime.js";

function I5(e, s = 10) {
  const r = Ue(s),
    o = e.sealed === 1 && e.warm === 1 && r > .1 && r < .55,
    a = e.sealed === 1 && e.warm === 1 ? At((r - .55) / .45) : 0;
  return {
    progress: r,
    bubble: o,
    column: a,
    value: r === 0 ? "导管口浸水，准备温热瓶身" : e.warm ? e.sealed ? r < .55 ? "温热，导管口冒气泡" : "冷却，导管内形成稳定液柱" : "漏气对照：无稳定回吸液柱" : "未改变温度，不能据无气泡判漏气",
    details: ["先封闭除浸水导管外的开口，温热瓶身后停止温热", "气体热胀排出，冷却后回吸水形成液柱", "本例定性检查，未求解温度、气压与回吸高度；无气泡可能是温差不足"]
  };
}
export const experimentConfig = __createChemConfigV2({
  id: "chem-airtightness",
  title: "气密性 · 温热与冷却回吸",
  goal: "观察温热排气和冷却液柱，避免把无气泡直接判成漏气",
  controls: [lt("sealed", "塞口密封"), lt("warm", "温热后冷却")],
  trial: I5,
  steps: ["导管末端浸入水中，其他开口封闭", "点击瓶塞选择密封或漏气对照，开始温热演示", "先观察导管口气泡，再观察冷却回吸液柱", "未改变温度的对照不能单凭无气泡判定气密性"],
  principle: "密闭瓶中气体受热膨胀，经浸水导管排出；停止温热并冷却后，外界压强推动水回吸，形成可保持的液柱。",
  limitation: "模拟手温加热后的定性现象，不输出未经气体状态和液柱平衡计算的压力、温度或吸水高度。不等同所有装置的检漏方法。",
  source: E0 + "experiments/generating-collecting-and-testing-gases/693.article",
  presets: [{
    label: "密封且温热",
    values: {
      sealed: 1,
      warm: 1
    }
  }, {
    label: "漏气对照",
    values: {
      sealed: 0
    }
  }, {
    label: "不温热",
    values: {
      sealed: 1,
      warm: 0
    }
  }]
});

export { I5 };
