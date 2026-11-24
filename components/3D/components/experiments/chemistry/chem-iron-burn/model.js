// 仿真模型与实验配置：铁丝在氧气中燃烧 (chem-iron-burn)
import { Is, Jc, Ks, Lo, Ue, bo, ns, ro, st, ue } from "../../../_shared/runtime.js";

function ph(e, s = 10) {
  const r = Ue(s),
    o = e.mass / st.Fe,
    a = Jc(e.oxygen),
    n = e.ignite === 1 ? Math.min(o / 3, a / 2) * r : 0;
  return {
    progress: r,
    extent: n,
    remainingIron: (o - 3 * n) * st.Fe,
    oxide: n * bo.Fe3O4,
    oxygenLeft: ns(a - 2 * n),
    oxygenUsed: 2 * n * bo.O2,
    burning: e.ignite === 1 && r > 0 && r < 1,
    stage: e.ignite !== 1 ? "未引燃，铁丝尚未反应" : r < 1 ? "剧烈燃烧 · 火星四射" : o / 3 <= a / 2 ? "铁丝反应完毕" : "氧气耗尽 · 仍有铁丝"
  };
}
const H7 = (e, s) => {
  const r = ph(e, s);
  return {
    title: "生成 Fe₃O₄（主产物近似）",
    value: `${ue(r.oxide, 3)} g`,
    details: [r.stage, `剩余铁 ${ue(r.remainingIron, 3)} g · 剩余 O₂ ${ue(r.oxygenLeft, 1)} mL`, `固体增重 ${ue(r.oxygenUsed, 3)} g，来自结合的氧`, "瓶底少量水承接灼热产物"]
  };
};
const W7 = (e, s) => {
  const r = ph(e, s);
  return [ue(e.mass, 2), String(e.oxygen), e.ignite ? "已引燃" : "未引燃", ue(r.progress * 100, 0), ue(r.oxide, 5), ue(r.remainingIron, 5), ue(r.oxygenLeft, 3), ue(r.oxygenUsed, 5), r.stage];
};
export const experimentConfig = Lo({
  ...ro,
  id: "chem-iron-burn",
  model: "铁丝与氧气 · 发光、火星与固体增重",
  goal: "比较铁或氧气不足的情况，观察黑色产物并理解固体增重来自氧",
  defaults: {
    mass: .3,
    oxygen: 200,
    ignite: 1
  },
  fields: [Ks("mass", "铁丝初始质量", .1, .6, .1, "g"), Ks("oxygen", "纯氧初始体积", 100, 300, 50, "mL"), Is("ignite", "引燃条件", "已引燃", "未引燃")],
  presets: [{
    label: "标准燃烧",
    values: {
      mass: .3,
      oxygen: 200,
      ignite: 1
    }
  }, {
    label: "氧气不足",
    values: {
      mass: .6,
      oxygen: 100,
      ignite: 1
    }
  }, {
    label: "铁丝较少",
    values: {
      mass: .1,
      oxygen: 300,
      ignite: 1
    }
  }, {
    label: "未引燃对照",
    values: {
      ignite: 0
    }
  }],
  steps: ["观察螺旋铁丝、夹持架与瓶底水层", "设置初始铁量与氧气，点击铁丝启动", "观察火星、黑色固体及两种反应物剩余量", "比较固体产物质量与原铁量，说明增加的质量来自哪里"],
  principle: "在本例主产物近似下，3Fe + 2O₂ → Fe₃O₄（点燃）。铁丝在氧气中剧烈燃烧并产生火星。反应物受化学计量约束，铁或氧气不足都会限制产物量。",
  limitation: "把固体产物统一视为 Fe₃O₄，忽略其他氧化物、飞溅损失及残余气体温升；25°C 等压折算氧气。装入量对应不同容量瓶，燃烧与降入瓶中的时间为示意，不拟合真实着火动力学。",
  source: "https://demolab.chem.wisc.edu/general-chemistry-demonstrations-topic-page/atoms-and-molecules-reaction-of-iron-and-oxygen/",
  headers: ["Fe初始/g", "O2初始/mL", "引燃", "演示进度/%", "Fe3O4/g", "Fe剩余/g", "O2剩余/mL", "结合氧/g", "阶段"]
}, H7, W7);

export { ph, H7, W7 };
