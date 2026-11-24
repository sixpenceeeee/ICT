// 仿真模型与实验配置：叠放物体在不同接触面上的压强 (stacked-pressure)
import { Ct, fn, mu } from "../../../_shared/runtime.js";

function q5(e, s, r, o, a, n, i = !0) {
  const l = fn(e, s, r),
    c = fn(o, a, n),
    d = i ? c.force : 0,
    u = l.force + d;
  return {
    lower: l,
    upper: c,
    contactForce: d,
    contactPressure: d / a,
    tableForce: u,
    tablePressure: u / s,
    stacked: i
  };
}
const df = e => q5(e.densityA, e.areaA / 1e4, e.heightA / 100, e.densityB, e.areaB / 1e4, e.heightB / 100, !!e.stacked);
export const experimentConfig = {
  id: "stacked-pressure",
  defaults: {
    densityA: 2e3,
    areaA: 150,
    heightA: 10,
    densityB: 4e3,
    areaB: 50,
    heightB: 8,
    stacked: 1
  },
  camera: [4.5, 3.7, 9],
  target: [.2, 1.45, 0],
  model: "固体叠加 · 分开两个受力面",
  goal: "比较上块对下块、整个组合对桌面的压力与压强，避免混用受力面积",
  fields: [Ct("densityA", "下块密度", 800, 3e3, 100, "kg/m³"), Ct("areaA", "下块底面积", 100, 225, 25, "cm²"), Ct("heightA", "下块高度", 6, 12, 1, "cm"), Ct("densityB", "上块密度", 800, 5e3, 100, "kg/m³"), Ct("areaB", "上块底面积", 25, 100, 25, "cm²"), Ct("heightB", "上块高度", 4, 10, 1, "cm"), {
    ...Ct("stacked", "上块位置", 0, 1, 1, ""),
    options: [{
      value: 0,
      label: "独立托盘"
    }, {
      value: 1,
      label: "叠在下块上"
    }]
  }],
  presets: [{
    label: "标准叠放",
    values: {
      densityA: 2e3,
      areaA: 150,
      heightA: 10,
      densityB: 4e3,
      areaB: 50,
      heightB: 8,
      stacked: 1
    }
  }, {
    label: "移开上块",
    values: {
      densityA: 2e3,
      areaA: 150,
      heightA: 10,
      densityB: 4e3,
      areaB: 50,
      heightB: 8,
      stacked: 0
    }
  }, {
    label: "上块更致密",
    values: {
      densityA: 2e3,
      areaA: 150,
      heightA: 10,
      densityB: 5e3,
      areaB: 50,
      heightB: 8,
      stacked: 1
    }
  }, {
    label: "扩大下块底面",
    values: {
      densityA: 2e3,
      areaA: 225,
      heightA: 10,
      densityB: 4e3,
      areaB: 50,
      heightB: 8,
      stacked: 1
    }
  }],
  steps: ["观察两个方块居中叠放，确认上块接触面不大于下块", "读取块间压力 G上 与桌面压力 G上+G下", "点击上块把它移到右侧独立托盘，比较左侧压力变化", "改变密度或底面积，分别用对应受力面积计算两处压强"],
  principle: "居中静止叠放时，块间压力 F界=G上，平均压强 p界=G上/A上；组合对桌面 F桌=G上+G下，p桌=(G上+G下)/A下。移走上块后左侧仅受下块自重，块间压力为零。两处压强不能相加或共用错误面积。",
  limitation: "均匀刚性方块、居中完整接触，g=9.81m/s²；上块面积不超过下块。质量由各自ρAh计算，几何改变不保持质量不变。显示平均接触压强，不求局部应力；右侧托盘独立承重，忽略传感台及托盘对读数的自重（已去皮）。1m=10场景单位。",
  source: mu,
  result: e => {
    const s = df(e);
    return {
      title: "两个受力面",
      value: `桌面 ${s.tablePressure.toFixed(1)} Pa`,
      details: [`块间 ${s.contactPressure.toFixed(1)} Pa · 压力 ${s.contactForce.toFixed(3)} N`, `桌面压力 ${s.tableForce.toFixed(3)} N`, `下块 ${s.lower.mass.toFixed(3)} kg · 上块 ${s.upper.mass.toFixed(3)} kg`, e.stacked ? "上块居中叠放" : "上块由独立托盘承重"]
    };
  },
  headers: ["下密度/(kg/m³)", "下面积/cm²", "下高度/cm", "上密度/(kg/m³)", "上面积/cm²", "上高度/cm", "位置", "块间压力/N", "块间压强/Pa", "桌面压力/N", "桌面压强/Pa"],
  record: e => {
    const s = df(e);
    return [e.densityA, e.areaA, e.heightA, e.densityB, e.areaB, e.heightB, e.stacked ? "叠放" : "独立托盘", s.contactForce.toFixed(4), s.contactPressure.toFixed(3), s.tableForce.toFixed(4), s.tablePressure.toFixed(3)].map(String);
  }
};

export { q5, df };
