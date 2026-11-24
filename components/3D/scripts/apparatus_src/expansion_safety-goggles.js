/* @component safety-goggles */
// 护目镜——一体透明镜片框 + 黑色带透气孔侧护翼 + 弹性头带;
// 镜片用轻薄透明材质,平放台面(镜面朝上)
import { P, grp, mat } from "../../_shared/lab-kit.js";

export function SafetyGoggles({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, vents = 4, ...rest }) {
  const nv = Math.max(0, Math.min(6, Math.round(vents)));
  return grp(
    { position: at, rotation, scale, ...rest },
    // 一体式透明镜片(半球面,朝上平放)+ 黑色上下胶框 + 贴脸软垫圈
    P.sph([0.082, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.018, 0], scl: [1.55, 0.42, 1], material: mat("clear") }),
    P.tor([0.084, 0.013, 8, 44], { at: [0, 0.014, 0], rot: [Math.PI / 2, 0, 0], scl: [1.55, 1, 1], kind: "black" }),
    P.tor([0.084, 0.006, 6, 44], { at: [0, 0.004, 0], rot: [Math.PI / 2, 0, 0], scl: [1.55, 1, 1], kind: "black" }),
    P.tor([0.078, 0.008, 6, 36], { at: [0, 0.009, 0], rot: [Math.PI / 2, 0, 0], scl: [1.5, 1, 1], kind: "black", color: "#2a2c30" }),
    // 左右护翼:翼体+翼根衔接+透气孔+向后微垂到台面的弹性头带
    // (s=-1 左侧 / s=+1 右侧,透气孔数量由 vents 控制)
    Array.from({ length: 2 }, (_, s0) => {
      const s = s0 === 0 ? -1 : 1;
      return grp(
        { key: "wing" + s0, position: [s * 0.146, 0.03, 0] },
        P.box([0.038, 0.056, 0.03], { kind: "black" }),
        P.box([0.05, 0.02, 0.034], { at: [-s * 0.02, 0, 0], kind: "black" }),
        Array.from({ length: nv }, (_, i) =>
          P.disc([0.0045, 10], {
            key: "vent" + i,
            at: [s * 0.02, 0.008 + (i - (nv - 1) / 2) * 0.009, 0.012],
            rot: [0, s * Math.PI / 2, 0],
            kind: "black",
            color: "#07080a",
          })
        ),
        P.box([0.016, 0.009, 0.16], {
          key: "strap" + s0,
          at: [0.004, -0.002, -0.095],
          rot: [-0.24, s * 0.12, 0],
          kind: "rubber",
          color: "#1a1c1f",
        })
      );
    })
  );
}

export const Component = SafetyGoggles;
export default SafetyGoggles;
