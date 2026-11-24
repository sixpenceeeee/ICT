/* @component photoelectric-effect-demo */
// 光电效应实验装置：紫外灯管照射可调锌板，验电器金箔张角指示锌板带电状态
import { P, grp, mat } from "../../_shared/lab-kit.js";

export function PhotoelectricEffectDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, uvOn = true, zincCharged = true, ...rest }) {
  const spread = zincCharged ? 0.42 : 0.06;
  const glow = mat("white", { color: "#c4b0ff", emissive: "#7a4dff", emissiveIntensity: uvOn ? 1.6 : 0.06, roughness: 0.3 });
  const beam = mat("white", { color: "#a98cff", emissive: "#7a4dff", emissiveIntensity: uvOn ? 1.1 : 0, transparent: true, opacity: 0.15 });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.84, 0.05, 0.3], { at: [0, 0.025, 0], kind: "darkWood" }),
    // 紫外灯：底座立柱 + 横置石英灯管，灯口朝向锌板
    P.box([0.1, 0.024, 0.14], { at: [-0.3, 0.037, 0], kind: "darkIron" }),
    P.cyl([0.02, 0.026, 0.25, 14], { at: [-0.3, 0.17, 0], kind: "darkIron" }),
    P.cyl([0.016, 0.016, 0.05, 10], { at: [-0.3, 0.315, 0.06], rot: [Math.PI / 2, 0, 0], kind: "bakelite" }),
    P.cyl([0.016, 0.016, 0.05, 10], { at: [-0.3, 0.315, -0.06], rot: [Math.PI / 2, 0, 0], kind: "bakelite" }),
    P.cyl([0.026, 0.026, 0.2, 20], { at: [-0.2, 0.315, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.19, 14], { at: [-0.2, 0.315, 0], rot: [0, 0, Math.PI / 2], material: glow }),
    uvOn && P.box([0.21, 0.05, 0.06], { at: [-0.005, 0.315, 0], material: beam }),
    // 可调锌板：升降座 + 夹持旋钮 + 顶部绝缘手柄
    P.box([0.1, 0.02, 0.14], { at: [0.12, 0.06, 0], kind: "darkIron" }),
    P.cyl([0.014, 0.014, 0.1, 12], { at: [0.12, 0.12, 0], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.03, 14], { at: [0.12, 0.175, 0.032], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    P.box([0.016, 0.3, 0.22], { at: [0.12, 0.325, 0], kind: "zinc" }),
    P.cyl([0.013, 0.013, 0.06, 10], { at: [0.12, 0.505, 0], kind: "bakelite" }),
    P.sph([0.02, 14, 10], { at: [0.12, 0.545, 0], kind: "bakelite" }),
    // 联线：锌板接线柱 → 验电器顶球
    P.cyl([0.008, 0.008, 0.03, 10], { at: [0.145, 0.423, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.004, 0.004, 0.29, 8], { at: [0.275, 0.423, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    // 验电器：木座玻璃罩 + 黄铜杆与两片金箔
    P.box([0.12, 0.03, 0.12], { at: [0.42, 0.075, 0], kind: "darkWood" }),
    P.cyl([0.055, 0.062, 0.17, 32, 1, true], { at: [0.42, 0.185, 0], kind: "glass" }),
    P.disc([0.062, 32], { at: [0.42, 0.101, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.02, 0.02, 0.024, 16], { at: [0.42, 0.282, 0], kind: "bakelite" }),
    P.cyl([0.005, 0.005, 0.12, 8], { at: [0.42, 0.34, 0], kind: "brass" }),
    P.sph([0.018, 14, 10], { at: [0.42, 0.405, 0], kind: "brass" }),
    P.box([0.012, 0.09, 0.002], { at: [0.42, 0.235, 0], rot: [0, 0, spread], kind: "brass" }),
    P.box([0.012, 0.09, 0.002], { at: [0.42, 0.235, 0], rot: [0, 0, -spread], kind: "brass" })
  );
}

export const Component = PhotoelectricEffectDemo;
export default PhotoelectricEffectDemo;
