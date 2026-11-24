// 仿真模型与实验配置：水的组成 (chem-electrolysis)
import { Is, Ks, Lo, Ue, ns, ro, st, ue } from "../../../_shared/runtime.js";

function gh(e, s = 10) {
  const r = Ue(s),
    o = e.seconds * r,
    a = e.connected === 1 ? e.current * o : 0,
    n = a / (2 * st.F),
    i = a / (4 * st.F);
  return {
    progress: r,
    seconds: o,
    charge: a,
    nH2: n,
    nO2: i,
    hydrogen: ns(n),
    oxygen: ns(i),
    waterMoles: n,
    stage: e.connected !== 1 ? "电路断开，未产生气体" : r < 1 ? "负极析氢 · 正极析氧" : "电解观察完成 · 同温同压体积比 2∶1"
  };
}
const V7 = (e, s) => {
  const r = gh(e, s);
  return {
    title: "同温同压气体体积",
    value: `H₂ ${ue(r.hydrogen, 1)} / O₂ ${ue(r.oxygen, 1)} mL`,
    details: [r.stage, `实际电解时间 ${ue(r.seconds, 0)} s · 电荷 ${ue(r.charge, 1)} C`, "负极 H₂；正极 O₂；理论体积比 2∶1", `10 s 演示压缩呈现 ${e.seconds} s 电解过程`, "干气体积按 25°C、101.325kPa 折算"]
  };
};
const Y7 = (e, s) => {
  const r = gh(e, s);
  return [ue(e.current, 1), e.connected ? "接通" : "断开", ue(r.seconds, 2), ue(r.charge, 2), ue(r.hydrogen, 4), ue(r.oxygen, 4), r.nO2 > 0 ? "2:1" : "尚无气体", r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  camera: [4.4, 4.6, 11.8],
  target: [0, 2.6, 0],
  id: "chem-electrolysis",
  model: "电解水 · 法拉第电量与 2∶1 体积比",
  goal: "识别电极对应气体，比较电流、实际电解时间与气体体积",
  defaults: {
    current: 1,
    seconds: 180,
    connected: 1
  },
  fields: [Ks("current", "电解电流", .5, 2, .5, "A"), Ks("seconds", "实际电解时长", 60, 300, 60, "s"), Is("connected", "电路", "接通", "断开")],
  presets: [{
    label: "1 A · 180 s",
    values: {
      current: 1,
      seconds: 180,
      connected: 1
    }
  }, {
    label: "电流加倍",
    values: {
      current: 2,
      seconds: 180,
      connected: 1
    }
  }, {
    label: "短时电解",
    values: {
      current: 1,
      seconds: 60,
      connected: 1
    }
  }, {
    label: "断路对照",
    values: {
      connected: 0
    }
  }],
  steps: ["确认左负极接电源负端、右正极接正端，两支集气管分开", "点击电源开关通断电路，设定电流与实际电解时长", "开始演示，比较两管气泡与收集体积", "记录并核对 H₂∶O₂；改变电流或时间，比较电量 It"],
  principle: "2H₂O → 2H₂↑ + O₂↑（通电）。负极生成氢气、正极生成氧气；n(H₂)=It/(2F)，n(O₂)=It/(4F)，同温同压下理论体积比为 2∶1。硫酸钠用于导电，不把氯化钠电解当作电解水。",
  limitation: "假定惰性电极、100% 电流效率，忽略气体溶解、水蒸气和水柱压差。记录的是折算干气体积；无气体时不报已测得2∶1。10 s 演示压缩对应控件给出的实际电解时长，不用于测定反应速率。",
  source: "https://www.chem.indiana.edu/faculty-research/faculty-resources/chemistry-demos/demo/electrolysis-of-water/",
  headers: ["I/A", "电路", "实际电解时间/s", "电荷/C", "H2/mL", "O2/mL", "理论体积比", "阶段"]
}, V7, Y7);

export { gh, V7, Y7 };
