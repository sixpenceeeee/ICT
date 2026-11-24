/* @component bio-torso-model */
// 人体半身解剖模型:躯干剖开示胸腔双肺+心脏+腹腔器官块,organs 参数驱动器官整体微抬离
import { P, grp } from "../../_shared/lab-kit.js";

const FLESH = { kind: "wax", color: "#e0b0a0" };

export function BioTorsoModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, organs = true, ...rest }) {
  const L = organs ? 0.04 : 0; // 器官整体抬离量(可拆演示)
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座与立杆
    P.cyl([0.095, 0.085, 0.02, 28], { at: [0, 0.01, 0], kind: "castIron" }),
    P.cyl([0.013, 0.013, 0.06, 12], { at: [0, 0.05, 0], kind: "darkIron" }),
    // 躯干壳:骨盆段 + 背壁 + 两侧壁,前方剖开
    P.box([0.19, 0.05, 0.15], { at: [0, 0.105, 0], ...FLESH }),
    P.box([0.19, 0.22, 0.028], { at: [0, 0.24, -0.061], ...FLESH }),
    P.box([0.026, 0.22, 0.11], { at: [-0.082, 0.24, -0.006], ...FLESH }),
    P.box([0.026, 0.22, 0.11], { at: [0.082, 0.24, -0.006], ...FLESH }),
    // 顶部剖面与颈截段
    P.box([0.19, 0.012, 0.125], { at: [0, 0.352, -0.005], kind: "wax", color: "#e8c0ae" }),
    P.cyl([0.03, 0.034, 0.035, 16], { at: [0, 0.372, -0.03], ...FLESH }),
    // 可拆器官组:膈 + 双肺 + 心 + 肝 + 胃 + 肠管
    grp(
      { key: "organs", position: [0, L, 0] },
      P.sph([1, 24, 16], { scl: [0.075, 0.012, 0.055], at: [0, 0.262, -0.005], kind: "wax", color: "#c05a50" }),
      P.sph([1, 18, 14], { scl: [0.048, 0.05, 0.042], at: [-0.048, 0.285, -0.005], kind: "wax", color: "#e0a4a8" }),
      P.sph([1, 18, 14], { scl: [0.048, 0.05, 0.042], at: [0.048, 0.285, -0.005], kind: "wax", color: "#e0a4a8" }),
      P.cyl([0.008, 0.008, 0.05, 10], { at: [0, 0.325, -0.035], kind: "wax", color: "#d0b0a8" }),
      P.sph([1, 16, 12], { scl: [0.032, 0.038, 0.026], at: [0.02, 0.275, 0.015], kind: "deepRed" }),
      P.cyl([0.008, 0.008, 0.03, 10], { at: [0.02, 0.312, 0.0], rot: [0.2, 0, 0], kind: "deepRed" }),
      P.box([0.095, 0.032, 0.07], { at: [0.03, 0.205, 0.01], rot: [0, 0, -0.08], kind: "wax", color: "#8a3a30" }),
      P.sph([1, 16, 12], { scl: [0.032, 0.042, 0.026], at: [-0.045, 0.21, 0.01], kind: "wax", color: "#d0a860" }),
      P.tor([0.03, 0.011, 8, 22], { at: [-0.02, 0.155, 0.01], rot: [Math.PI / 2, 0.1, 0], kind: "wax", color: "#c89080" }),
      P.tor([0.03, 0.011, 8, 22], { at: [0.02, 0.155, 0.008], rot: [Math.PI / 2, -0.12, 0], kind: "wax", color: "#c89080" }),
      P.tor([0.024, 0.01, 8, 20], { at: [0, 0.175, 0.012], rot: [Math.PI / 2, 0.5, 0], kind: "wax", color: "#c89080" })
    )
  );
}

export const Component = BioTorsoModel;
export default BioTorsoModel;
