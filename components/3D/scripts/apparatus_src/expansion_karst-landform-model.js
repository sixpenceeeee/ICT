/* @component karst-landform-model */
// 喀斯特地貌模型:灰岩底座上峰林石柱成排,前部剖开溶洞示石钟乳/石笋/石柱与地下暗河,cut 控制剖切
import { P, grp } from "../../_shared/lab-kit.js";

function tower(x, z, h, r) {
  return grp(
    { position: [x, 0.32, z] },
    P.cyl([r * 0.72, r, h, 10], { at: [0, h / 2, 0], kind: "sand", color: "#9c9c94" }),
    P.sph([r * 0.74, 12, 8], { at: [0, h, 0], scl: [1, 0.7, 1], kind: "sand", color: "#a8a8a0" })
  );
}

export function KarstLandformModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, cut = true, ...rest }) {
  const cave = cut
    ? [
      // 溶洞内部:暗色洞壁、石钟乳(顶垂)、石笋(底立)、连接石柱、地下暗河蓝色带
      P.box([0.54, 0.14, 0.012], { at: [-0.25, 0.13, 0.076], kind: "black" }),
      P.box([0.5, 0.024, 0.26], { at: [-0.27, 0.072, 0.21], kind: "water", color: "#4a9ad4" }),
      P.cone([0.016, 0.07, 8], { at: [-0.42, 0.163, 0.13], rot: [Math.PI, 0, 0], kind: "sand", color: "#b2b2aa" }),
      P.cone([0.013, 0.055, 8], { at: [-0.3, 0.168, 0.27], rot: [Math.PI, 0, 0], kind: "sand", color: "#b2b2aa" }),
      P.cone([0.018, 0.08, 8], { at: [-0.12, 0.158, 0.15], rot: [Math.PI, 0, 0], kind: "sand", color: "#b2b2aa" }),
      P.cone([0.02, 0.075, 8], { at: [-0.4, 0.098, 0.3], kind: "sand", color: "#c2c2ba" }),
      P.cone([0.016, 0.06, 8], { at: [-0.2, 0.09, 0.12], kind: "sand", color: "#c2c2ba" }),
      P.cone([0.022, 0.08, 8], { at: [-0.02, 0.1, 0.28], kind: "sand", color: "#c2c2ba" }),
      P.cyl([0.014, 0.018, 0.14, 10], { at: [-0.33, 0.13, 0.21], kind: "sand", color: "#b8b8b0" })
    ]
    : [P.box([0.54, 0.14, 0.28], { at: [-0.25, 0.13, 0.21], kind: "sand", color: "#a6a69e" })];
  return grp(
    { position: at, rotation, scale, ...rest },
    // 灰岩底座:顶板、后层、右侧前墙、洞底板与左侧壁(中部留出溶洞空腔)
    P.box([1.2, 0.12, 0.7], { at: [0, 0.26, 0], kind: "sand", color: "#a6a69e" }),
    P.box([1.2, 0.2, 0.42], { at: [0, 0.1, -0.14], kind: "sand", color: "#a6a69e" }),
    P.box([0.58, 0.2, 0.28], { at: [0.31, 0.1, 0.21], kind: "sand", color: "#a6a69e" }),
    P.box([0.08, 0.2, 0.28], { at: [-0.56, 0.1, 0.21], kind: "sand", color: "#a6a69e" }),
    P.box([0.54, 0.06, 0.28], { at: [-0.25, 0.03, 0.21], kind: "sand", color: "#989890" }),
    cave,
    // 峰林:塔状石柱成排 + 低矮石丘
    tower(-0.5, -0.2, 0.22, 0.055),
    tower(-0.26, -0.04, 0.27, 0.06),
    tower(0.02, -0.22, 0.2, 0.05),
    tower(0.24, -0.02, 0.24, 0.055),
    tower(0.46, -0.18, 0.17, 0.045),
    P.sph([1, 12, 8], { scl: [0.05, 0.02, 0.04], at: [0.42, 0.335, 0.14], kind: "sand", color: "#9c9c94" }),
    P.sph([1, 12, 8], { scl: [0.04, 0.016, 0.035], at: [-0.44, 0.332, 0.18], kind: "sand", color: "#9c9c94" }),
    // 铭牌
    P.box([0.3, 0.016, 0.06], { at: [0.31, 0.328, 0.27], kind: "ivory" })
  );
}

export const Component = KarstLandformModel;
export default KarstLandformModel;
