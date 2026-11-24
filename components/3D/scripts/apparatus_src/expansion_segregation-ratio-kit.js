/* @component segregation-ratio-kit */
// 性状分离比模拟实验装置：甲/乙两只小桶装红白两色彩球，可倾斜倒球，托盘承接，演示 3:1 分离比
import { P, grp } from "../../_shared/lab-kit.js";

// 桶内球位：单层 7 球（中心 1 + 六边形环 6），逐层堆高，球心相对桶底坐标
const SPOTS = [[0, 0.12, 0]];
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  SPOTS.push([Math.sin(a) * 0.031, 0.12, Math.cos(a) * 0.031]);
}
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2 + 0.52;
  SPOTS.push([Math.sin(a) * 0.031, 0.146, Math.cos(a) * 0.031]);
}
SPOTS.push([0, 0.146, 0], [-0.015, 0.172, 0], [0.015, 0.172, 0]);

function bucket(stripe, n) {
  const balls = SPOTS.slice(0, Math.max(4, Math.min(16, Math.round(n)))).map((p, i) =>
    P.sph([0.015, 14, 10], { key: "b" + i, at: p, kind: "plastic", color: i % 4 === 3 ? "#f2f0ea" : "#c8362e" })
  );
  return grp(
    {},
    P.cyl([0.055, 0.048, 0.115, 24], { at: [0, 0.0575, 0], kind: "plastic", color: "#4a7ab5" }),
    P.tor([0.055, 0.005, 8, 28], { at: [0, 0.115, 0], rot: [Math.PI / 2, 0, 0], kind: "plastic", color: "#3a6699" }),
    P.cyl([0.048, 0.048, 0.006, 24], { at: [0, 0.112, 0], kind: "black" }),
    P.tor([0.056, 0.0032, 6, 24, Math.PI], { at: [0, 0.115, 0], kind: "steel" }),
    P.box([0.05, 0.026, 0.004], { at: [0, 0.062, 0.052], kind: "white" }),
    P.box([0.05, 0.008, 0.005], { at: [0, 0.069, 0.053], kind: stripe }),
    balls
  );
}

export function SegregationRatioKit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ballCount = 12, tilt = 0, ...rest }) {
  const t = Math.max(0, Math.min(1, tilt)) * 0.55;
  return grp(
    { position: at, rotation, scale, ...rest },
    // 托盘
    P.box([0.36, 0.016, 0.2], { at: [0, 0.008, 0], kind: "darkWood" }),
    // 甲桶（红标）与乙桶（蓝标），桶底为轴可倾斜倒球
    grp({ position: [-0.105, 0.016, 0], rotation: [0, 0, t] }, bucket("red", ballCount)),
    grp({ position: [0.105, 0.016, 0], rotation: [0, 0, -t] }, bucket("blue", ballCount)),
    // 前侧接球浅盘：3 红 1 白，对应 3:1
    P.cyl([0.052, 0.046, 0.016, 24], { at: [0, 0.024, 0.07], kind: "white" }),
    P.cyl([0.044, 0.044, 0.004, 24], { at: [0, 0.024, 0.07], kind: "black" }),
    P.sph([0.013, 14, 10], { at: [-0.02, 0.031, 0.07], kind: "plastic", color: "#c8362e" }),
    P.sph([0.013, 14, 10], { at: [0.002, 0.031, 0.062], kind: "plastic", color: "#c8362e" }),
    P.sph([0.013, 14, 10], { at: [0.022, 0.031, 0.073], kind: "plastic", color: "#c8362e" }),
    P.sph([0.013, 14, 10], { at: [0.0, 0.031, 0.083], kind: "plastic", color: "#f2f0ea" })
  );
}

export const Component = SegregationRatioKit;
export default SegregationRatioKit;
