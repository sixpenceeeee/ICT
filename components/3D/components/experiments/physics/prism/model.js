// 仿真模型与实验配置：观察光的色散 (prism)
import { Xa, ft, io, lo } from "../../../_shared/runtime.js";

function Y0(e, s, r = 0) {
  const o = Math.PI / 180,
    a = Math.PI / 3,
    n = (r ? 1.6 : 1.5) + (r ? .009 : .004) / (s / 1e3) ** 2,
    i = e * o,
    l = Math.asin(Math.sin(i) / n),
    c = a - l,
    d = n * Math.sin(c),
    u = Math.abs(d) > 1,
    h = u ? null : Math.asin(d);
  return {
    n,
    r1: l,
    r2: c,
    emergence: h,
    totalReflection: u,
    deviation: h === null ? null : (i + h - a) / o,
    insideAngle: l - Math.PI / 6,
    outsideAngle: h === null ? null : Math.PI / 6 - h
  };
}
export const experimentConfig = lo({
  id: "prism",
  environment: "optical",
  defaults: {
    incidence: 50,
    glass: 0,
    color: 0
  },
  camera: [-1.5, 4.3, 11.5],
  target: [-.65, 1.65, 0],
  model: "三棱镜 · 双界面折射",
  goal: "让白光通过三棱镜，比较红光和紫光的偏折",
  fields: [ft("incidence", "入射角（相对法线）", 42, 60, 1, "°"), Xa("glass", "玻璃种类", ["普通玻璃", "高色散玻璃"]), Xa("color", "入射光", ["白光", "红", "橙", "黄", "绿", "青", "蓝", "紫"])],
  presets: [{
    label: "白光色散",
    values: {
      incidence: 50,
      glass: 0,
      color: 0
    }
  }, {
    label: "高色散玻璃",
    values: {
      incidence: 50,
      glass: 1,
      color: 0
    }
  }, {
    label: "红光单色",
    values: {
      incidence: 50,
      glass: 0,
      color: 1
    }
  }, {
    label: "紫光单色",
    values: {
      incidence: 50,
      glass: 0,
      color: 7
    }
  }],
  steps: ["观察白光进入棱镜后在光屏上分成不同颜色", "拖动光源改变相对入射面法线的夹角", "点击棱镜切换玻璃，再比较色散程度", "切换红光、紫光，记录两者偏向角"],
  principle: "折射遵循 n₁sin i = n₂sin r。玻璃的折射率随波长变化，紫光通常比红光偏折更多；白光因此分解为光谱。",
  limitation: "60° 等边棱镜、二维几何光线、七个离散波长；n=A+B/λ² 是教学用示例玻璃，不是特定商品玻璃数据。光束粗细和亮度为可视化，非能量计算。",
  source: io("25-5-dispersion-the-rainbow-and-prisms"),
  result: e => {
    const s = Y0(e.incidence, 700, e.glass),
      r = Y0(e.incidence, 420, e.glass);
    return {
      title: "光谱偏折",
      value: `红紫相差 ${(r.deviation - s.deviation).toFixed(2)}°`,
      details: [`红光偏向角 ${s.deviation.toFixed(2)}°`, `紫光偏向角 ${r.deviation.toFixed(2)}°`, "颜色范围：700 → 420 nm"]
    };
  },
  observations: [{
    label: "红光偏向角/°",
    read: e => Y0(e.incidence, 700, e.glass).deviation.toFixed(3)
  }, {
    label: "紫光偏向角/°",
    read: e => Y0(e.incidence, 420, e.glass).deviation.toFixed(3)
  }]
});

export { Y0 };
