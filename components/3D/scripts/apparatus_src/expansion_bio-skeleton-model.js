/* @component bio-skeleton-model */
// 人体骨骼模型(1:2 站姿):颅骨/脊柱/肋笼/骨盆/四肢简化骨段,立杆挂架底座,总高约 0.9m
import { P, grp } from "../../_shared/lab-kit.js";

const BONE = { kind: "ivory" };

export function BioSkeletonModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  // 脊柱:15 节椎骨,胸段后凸的 S 弯
  const spine = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    return P.cyl([0.016 - t * 0.004, 0.016 - t * 0.004, 0.017, 12], {
      key: "v" + i, at: [0, 0.44 + t * 0.28, -0.02 + Math.sin(t * Math.PI) * 0.03], ...BONE,
    });
  });
  // 肋笼:7 对肋环(弧留背侧缺口),前方胸骨
  const ribs = Array.from({ length: 7 }, (_, i) => {
    const t = i / 6;
    return P.tor([0.072 + Math.sin(t * Math.PI) * 0.02, 0.005, 8, 30, Math.PI * 1.45], {
      key: "r" + i, at: [0, 0.695 - t * 0.115, -0.02], rot: [Math.PI / 2, 0.35, 0], ...BONE,
    });
  });
  const limb = (s) =>
    grp({ key: "arm" + s },
      P.cyl([0.009, 0.0075, 0.15, 10], { at: [s * 0.075, 0.625, 0.005], rot: [0, 0, s * 0.06], ...BONE }),
      P.cyl([0.007, 0.006, 0.14, 10], { at: [s * 0.08, 0.475, 0.01], rot: [0, 0, s * 0.04], ...BONE }),
      P.box([0.035, 0.02, 0.012], { at: [s * 0.083, 0.39, 0.02], ...BONE })
    );
  const leg = (s) =>
    grp({ key: "leg" + s },
      P.cyl([0.011, 0.009, 0.185, 10], { at: [s * 0.052, 0.33, 0], rot: [0, 0, s * 0.02], ...BONE }),
      P.cyl([0.008, 0.007, 0.185, 10], { at: [s * 0.053, 0.145, 0], ...BONE }),
      P.box([0.035, 0.02, 0.09], { at: [s * 0.053, 0.034, 0.03], ...BONE })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    // 底座与挂杆
    P.cyl([0.17, 0.19, 0.024, 32], { at: [0, 0.012, 0], kind: "castIron" }),
    P.cyl([0.011, 0.011, 0.87, 12], { at: [0, 0.459, -0.16], kind: "darkIron" }),
    P.cyl([0.008, 0.008, 0.2, 10], { at: [0, 0.87, -0.07], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.cyl([0.003, 0.003, 0.024, 8], { at: [0, 0.862, 0], kind: "steel" }),
    P.tor([0.014, 0.004, 8, 20], { at: [0, 0.852, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    // 颅骨与下颌、眼窝
    P.sph([1, 20, 14], { scl: [0.045, 0.052, 0.048], at: [0, 0.785, 0], ...BONE }),
    P.box([0.05, 0.026, 0.045], { at: [0, 0.745, 0.008], ...BONE }),
    P.sph([0.009, 10, 8], { at: [-0.018, 0.79, 0.033], kind: "black" }),
    P.sph([0.009, 10, 8], { at: [0.018, 0.79, 0.033], kind: "black" }),
    P.cyl([0.011, 0.011, 0.04, 10], { at: [0, 0.722, -0.015], ...BONE }),
    spine,
    ribs,
    P.box([0.014, 0.09, 0.008], { at: [0, 0.645, 0.082], ...BONE }),
    // 骨盆:骶髂环 + 双髋翼 + 耻骨联合
    P.tor([0.06, 0.014, 8, 26], { at: [0, 0.425, -0.01], rot: [Math.PI / 2, 0, 0], scl: [1.1, 1, 0.85], ...BONE }),
    P.sph([1, 14, 10], { scl: [0.02, 0.034, 0.026], at: [-0.058, 0.435, -0.01], ...BONE }),
    P.sph([1, 14, 10], { scl: [0.02, 0.034, 0.026], at: [0.058, 0.435, -0.01], ...BONE }),
    P.box([0.045, 0.03, 0.02], { at: [0, 0.415, 0.02], ...BONE }),
    limb(-1), limb(1), leg(-1), leg(1)
  );
}

export const Component = BioSkeletonModel;
export default BioSkeletonModel;
