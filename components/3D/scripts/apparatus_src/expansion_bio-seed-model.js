/* @component bio-seed-model */
// 种子结构模型:放大豆科种子,种皮+子叶+胚芽/胚轴/胚根着色区分,底座托碟,cutaway 切换闭合/剖面
import { P, grp } from "../../_shared/lab-kit.js";

const COAT = { kind: "wax", color: "#c9a26a" };
const COT = { kind: "wax", color: "#f2e2b2" };

export function BioSeedModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, cutaway = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座托碟:木碟 + 深色衬垫
    P.cyl([0.085, 0.075, 0.022, 28], { at: [0, 0.011, 0], kind: "darkWood" }),
    P.cyl([0.07, 0.07, 0.008, 28], { at: [0, 0.021, 0], kind: "black" }),
    cutaway
      ? grp(
          { key: "section", position: [0, 0.135, 0] },
          // 后半种皮壳 + 剖面轮廓环
          P.sph([1, 24, 16], { scl: [0.088, 0.118, 0.058], at: [0, 0, -0.014], ...COAT }),
          P.tor([0.078, 0.006, 8, 36], { at: [0, 0, 0.03], kind: "wax", color: "#a8824e" }),
          // 两片子叶(剖面向前)
          P.sph([1, 20, 14], { scl: [0.06, 0.105, 0.052], at: [-0.036, 0.008, 0.012], ...COT }),
          P.sph([1, 20, 14], { scl: [0.06, 0.105, 0.052], at: [0.036, 0.008, 0.012], ...COT }),
          // 胚轴:胚芽(绿,双叶)在上,胚根(白,锥尖向下)在下
          P.cyl([0.008, 0.008, 0.075, 10], { at: [0, 0.02, 0.012], kind: "wax", color: "#b8d48a" }),
          P.cone([0.011, 0.026, 10], { at: [-0.009, 0.062, 0.01], rot: [0, 0, 0.55], kind: "leaf" }),
          P.cone([0.011, 0.026, 10], { at: [0.009, 0.062, 0.01], rot: [0, 0, -0.55], kind: "leaf" }),
          P.cone([0.014, 0.045, 12], { at: [0, -0.04, 0.012], rot: [Math.PI, 0, 0], kind: "wax", color: "#e8dcc8" })
        )
      : grp(
          { key: "closed", position: [0, 0.135, 0] },
          P.sph([1, 24, 16], { scl: [0.088, 0.118, 0.062], ...COAT }),
          P.sph([1, 14, 10], { scl: [0.008, 0.02, 0.028], at: [0.082, -0.008, 0], kind: "wax", color: "#6a4a2e" }),
          P.sph([0.006, 10, 8], { at: [0.082, 0.018, 0.006], kind: "wax", color: "#6a4a2e" })
        ),
    // 碟面图例色点:种皮/子叶/胚芽/胚根
    P.sph([0.006, 10, 8], { at: [-0.055, 0.026, 0.055], ...COAT }),
    P.sph([0.006, 10, 8], { at: [-0.03, 0.026, 0.062], ...COT }),
    P.sph([0.006, 10, 8], { at: [-0.005, 0.026, 0.066], kind: "leaf" }),
    P.sph([0.006, 10, 8], { at: [0.02, 0.026, 0.066], kind: "wax", color: "#e8dcc8" })
  );
}

export const Component = BioSeedModel;
export default BioSeedModel;
