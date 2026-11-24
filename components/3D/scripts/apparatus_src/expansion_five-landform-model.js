/* @component five-landform-model */
// 五种地形模型:长条底板并排山地(尖峰)、高原(平顶陡崖)、盆地(周高中低)、平原(平缓)、丘陵(缓丘)五块微缩地形,各带立牌
import { P, grp } from "../../_shared/lab-kit.js";

export function FiveLandformModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    // 木质长条底板
    P.box([1.4, 0.16, 0.44], { at: [0, 0.08, 0], kind: "darkWood" }),
    // 山地:尖锐锥峰群
    P.cone([0.055, 0.24, 16], { at: [-0.58, 0.28, -0.06], kind: "leaf", color: "#4a7a48" }),
    P.cone([0.045, 0.19, 16], { at: [-0.47, 0.255, 0.08], kind: "leaf", color: "#55855a" }),
    P.cone([0.04, 0.15, 16], { at: [-0.55, 0.235, 0.12], kind: "leaf", color: "#4a7a48" }),
    // 高原:双层平顶陡崖
    P.box([0.2, 0.14, 0.3], { at: [-0.26, 0.23, 0], kind: "sand", color: "#b09a6a" }),
    P.box([0.16, 0.06, 0.24], { at: [-0.26, 0.33, 0], kind: "sand", color: "#b8a474" }),
    P.box([0.16, 0.012, 0.24], { at: [-0.26, 0.366, 0], kind: "leaf" }),
    // 盆地:四周丘环高、中央盆底低
    P.sph([1, 14, 10], { scl: [0.07, 0.05, 0.045], at: [-0.075, 0.17, 0], kind: "leaf", color: "#5a8a52" }),
    P.sph([1, 14, 10], { scl: [0.07, 0.05, 0.045], at: [0.075, 0.17, 0], kind: "leaf", color: "#5a8a52" }),
    P.sph([1, 14, 10], { scl: [0.05, 0.045, 0.06], at: [0, 0.17, -0.1], kind: "leaf", color: "#5a8a52" }),
    P.sph([1, 14, 10], { scl: [0.05, 0.045, 0.06], at: [0, 0.17, 0.1], kind: "leaf", color: "#5a8a52" }),
    P.box([0.14, 0.016, 0.18], { at: [0, 0.168, 0], kind: "sand", color: "#c8b070" }),
    // 平原:平缓绿面与细窄河曲
    P.box([0.22, 0.014, 0.34], { at: [0.26, 0.167, 0], kind: "leaf" }),
    P.box([0.22, 0.005, 0.028], { at: [0.26, 0.176, 0.05], kind: "water" }),
    P.box([0.09, 0.005, 0.024], { at: [0.21, 0.176, -0.03], rot: [0, 0.6, 0], kind: "water" }),
    // 丘陵:浑圆缓丘群
    P.sph([1, 16, 12], { scl: [0.065, 0.042, 0.055], at: [0.48, 0.165, -0.04], kind: "leaf", color: "#6a9a5a" }),
    P.sph([1, 16, 12], { scl: [0.055, 0.036, 0.05], at: [0.58, 0.16, 0.06], kind: "leaf", color: "#6a9a5a" }),
    P.sph([1, 16, 12], { scl: [0.045, 0.03, 0.04], at: [0.5, 0.158, 0.11], kind: "leaf", color: "#6a9a5a" }),
    // 五块立牌
    ...[-0.52, -0.26, 0, 0.26, 0.52].map((x, i) =>
      grp(
        { key: "tag" + i, position: [x, 0.16, 0.17] },
        P.cyl([0.004, 0.004, 0.026, 6], { at: [0, 0.013, 0], kind: "brass" }),
        P.box([0.06, 0.022, 0.005], { at: [0, 0.036, 0], kind: "ivory" })
      )
    )
  );
}

export const Component = FiveLandformModel;
export default FiveLandformModel;
