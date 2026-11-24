// 仿真模型与实验配置：模拟膈肌运动与肺通气 (bio-breathing)
import { En } from "../../../_shared/runtime.js";

const ga = {
  radius: 1.48,
  rimY: 1.15,
  restCenterY: 1.5,
  centerTravel: .6
};
function jd(e) {
  const s = Math.max(-1, Math.min(1, e.pull / 100)),
    r = e.sealed === 1 && e.airway === 1,
    o = r ? s : 0,
    a = ga.restCenterY - ga.centerTravel * s,
    n = Math.PI * ga.radius ** 2 * ga.centerTravel * s / 2,
    i = e.sealed ? e.airway ? s > .02 ? "下拉后：气球较大" : s < -.02 ? "上推后：气球较小" : "中位：气球处于基准形态" : "气管阻塞：不能正常进排气" : "钟罩漏气：气球无明显联动";
  return {
    pull: s,
    response: o,
    centerY: a,
    capacityDelta: n,
    working: r,
    balloonScale: Math.cbrt(1 + .48 * o),
    value: i,
    details: [r ? s > 0 ? "下拉过程中容积增大，压差使空气经气管进入气球。" : s < 0 ? "上推过程中容积减小，空气经气管排出。" : "拖动膜下方拉环，比较上推和下拉。" : "膜运动改变钟罩几何容积，但当前条件下不再显示正常进排气联动。", "到达静止平衡后不再画持续气流；压差只描述进排气过程。", e.sealed ? e.airway ? "气管通向外界；钟罩空间与气球内部由气球壁隔开。" : "阻塞对照省略封闭气体与橡皮的微小弹性形变。" : "外界空气可从漏口进入钟罩，膜运动不再有效带动气球。", "刚性钟罩不能表示肋骨运动；橡皮膜不是实际膈肌，气球不是肺泡结构。"]
  };
}
export const experimentConfig = {
  id: "bio-breathing",
  defaults: {
    pull: 0,
    sealed: 1,
    airway: 1
  },
  fields: [{
    key: "pull",
    label: "膜中央位移（下拉为正）",
    min: -100,
    max: 100,
    step: 5,
    unit: "%行程"
  }, En("sealed", "钟罩保持密封"), En("airway", "气管保持通畅")],
  camera: [4.8, 4.7, 11.6],
  target: [0, 3.15, 0],
  guideInitiallyExpanded: !1,
  model: "钟罩呼吸模型 · 容积变化与进排气",
  goal: "拖动橡皮膜或下方拉环，比较下拉、上推及漏气、阻塞对照",
  steps: ["辨认通向外界的Y形气管、两只气球、密封钟罩与底部橡皮膜", "拖动膜面或拉环下拉橡皮膜，观察气球增大；静止后气流停止", "上推橡皮膜，比较气球缩小；右侧数值和按钮可精确调整", "打开钟罩漏气口或阻塞气管，比较膜运动不再正常带动进排气"],
  principle: "气管和气球内部相通并连接外界，气球壁把内部气体与钟罩空间隔开。下拉橡皮膜增大钟罩容积，过程中的压差使空气进入气球；上推反向。真实平静吸气时膈肌收缩下降，呼气时膈肌放松，肺弹性回缩。",
  limitation: "定性橡皮膜模型，非真实胸腔几何或肺力学求解。不显示虚构气压、潮气量或肺活量；气球变形幅度为可视化设定。漏气或阻塞对照省略微小弹性形变。刚性钟罩不模拟肋骨运动，气球不表示肺泡，橡皮膜运动不等同实际膈肌形态。",
  source: "https://science.anu.edu.au/engagement/science-lab-experiments-home-school/how-make-lung-model",
  presets: [{
    label: "中位",
    values: {
      pull: 0,
      sealed: 1,
      airway: 1
    }
  }, {
    label: "下拉 → 吸气",
    values: {
      pull: 80,
      sealed: 1,
      airway: 1
    }
  }, {
    label: "上推 → 呼气",
    values: {
      pull: -80,
      sealed: 1,
      airway: 1
    }
  }, {
    label: "钟罩漏气",
    values: {
      pull: 80,
      sealed: 0,
      airway: 1
    }
  }, {
    label: "气管阻塞",
    values: {
      pull: 80,
      sealed: 1,
      airway: 0
    }
  }],
  result: e => {
    const s = jd(e);
    return {
      title: "模型形态与条件",
      value: s.value,
      details: s.details
    };
  },
  headers: ["膜中央位移/%行程", "钟罩密封", "气管通畅", "观察", "模型边界"],
  record: e => {
    const s = jd(e);
    return [String(e.pull), e.sealed ? "密封" : "漏气", e.airway ? "通畅" : "阻塞", s.value, "定性模型；不作气压与肺活量测量"];
  }
};

export { ga, jd };
