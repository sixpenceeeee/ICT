/* @component earth-interior-model */
// 地球内部构造模型:1/4 剖切球,地表壳蓝绿、地幔黄橙、外核红、内核亮红,剖面上圈层着色并附层位标牌,cut 控制剖切
import { P, grp } from "../../_shared/lab-kit.js";

const R = 0.26;
const MANTLE = 0.245;
const OUTER = 0.15;
const INNER = 0.08;
const CY = 0.38;
const LAYERS = [
  ["#3f78c8", R, "sand"],
  ["#e09a44", MANTLE, "sand"],
  ["#e2552e", OUTER, "sand"],
  ["#ff5230", INNER, "magma"]
];
const PATCHES = [
  [0.188, 0.398, 0.172],
  [0.214, 0.473, -0.106],
  [0.025, 0.508, -0.22],
  [-0.181, 0.373, -0.181]
];

export function EarthInteriorModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, cut = true, ...rest }) {
  const faceA = LAYERS.map(([c, r, k], i) =>
    P.disc([r, 48, Math.PI / 2, Math.PI], { key: "fa" + i, at: [0, CY, 0.0016 + i * 0.0009], kind: k, color: c })
  );
  const faceB = LAYERS.map(([c, r, k], i) =>
    P.disc([r, 48, -Math.PI / 2, Math.PI], { key: "fb" + i, at: [-0.0016 - i * 0.0009, CY, 0], rot: [0, -Math.PI / 2, 0], kind: k, color: c })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座:木座 + 黄铜立柱 + 托环
    P.cyl([0.3, 0.34, 0.05, 40], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.05, 0.07, 0.05, 20], { at: [0, 0.075, 0], kind: "brass" }),
    P.tor([0.085, 0.026, 10, 40], { at: [0, 0.108, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    // 圈层球壳(剖去 x<0 且 z>0 的 1/4 楔):地壳、地幔、外核、内核
    P.sph([R, 48, 32, Math.PI / 2, Math.PI * 1.5], { at: [0, CY, 0], kind: "sand", color: "#3f78c8" }),
    P.sph([MANTLE, 40, 26, Math.PI / 2, Math.PI * 1.5], { at: [0, CY, 0], kind: "sand", color: "#e09a44" }),
    P.sph([OUTER, 32, 22, Math.PI / 2, Math.PI * 1.5], { at: [0, CY, 0], kind: "sand", color: "#e2552e" }),
    P.sph([INNER, 24, 16, Math.PI / 2, Math.PI * 1.5], { at: [0, CY, 0], kind: "magma" }),
    // 地表绿地斑块
    ...PATCHES.map(([x, y, z], i) =>
      P.sph([1, 10, 8], { key: "ct" + i, scl: [0.05, 0.016, 0.04], at: [x, y, z], kind: "leaf" })
    ),
    // 两个剖面:同心四层断面
    ...(cut ? faceA : []),
    ...(cut ? faceB : []),
    // 未剖切时补全整球
    ...(cut ? [] : [P.sph([R - 0.0025, 48, 32], { at: [0, CY, 0], kind: "sand", color: "#3f78c8" })]),
    // 层位标牌:地壳/地幔/地核 三块
    ...(cut
      ? [0.058, 0.082, 0.106].map((y, i) =>
        P.box([0.09, 0.018, 0.01], { key: "lb" + i, at: [0.22, y, 0.15], kind: "ivory" })
      )
      : [])
  );
}

export const Component = EarthInteriorModel;
export default EarthInteriorModel;
