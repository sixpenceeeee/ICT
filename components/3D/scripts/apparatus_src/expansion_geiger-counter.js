/* @component geiger-counter */
// 盖革计数器：手持主机（表盘、量程旋钮、喇叭孔）+ 圆柱探测窗探头 + 编织电缆
import { P, grp } from "../../_shared/lab-kit.js";

export function GeigerCounter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 0.45, cps = 40, ...rest }) {
  const angle = -0.7 + Math.max(0, Math.min(1, reading)) * 1.4;
  const active = cps > 20;
  const ticks = Array.from({ length: 9 }, (_, i) => {
    const a = -0.7 + (i / 8) * 1.4;
    return P.box([0.006, i % 2 ? 0.012 : 0.02, 0.002], {
      key: "tk" + i,
      at: [-0.048 + Math.sin(a) * 0.036, 0.025 + Math.cos(a) * 0.036, 0.054],
      rot: [0, 0, -a],
      kind: "black",
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    // 主机：后仰斜面手持机壳，象牙面板
    grp(
      { key: "unit", position: [-0.16, 0.102, 0], rotation: [-0.22, 0, 0] },
      P.box([0.24, 0.19, 0.075], { kind: "bakelite" }),
      P.box([0.2, 0.15, 0.014], { at: [0, 0, 0.04], kind: "ivory" }),
      P.cyl([0.048, 0.048, 0.014, 36], { at: [-0.048, 0.025, 0.046], rot: [Math.PI / 2, 0, 0], kind: "white" }),
      ticks,
      grp(
        { position: [-0.048, 0.025, 0.056], rotation: [0, 0, angle] },
        P.box([0.007, 0.048, 0.003], { at: [0, 0.011, 0], kind: "deepRed" }),
        P.cyl([0.008, 0.008, 0.01, 12], { rot: [Math.PI / 2, 0, 0], kind: "black" })
      ),
      P.cyl([0.024, 0.024, 0.024, 20], { at: [0.072, -0.042, 0.052], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.007, 0.02, 0.006], { at: [0.072, -0.03, 0.066], kind: "ivory" }),
      Array.from({ length: 8 }, (_, i) =>
        P.cyl([0.0045, 0.0045, 0.012, 8], {
          key: "vh" + i,
          at: [-0.085 + (i % 4) * 0.014, -0.05 - Math.floor(i / 4) * 0.015, 0.048],
          rot: [Math.PI / 2, 0, 0],
          kind: "black",
        })
      ),
      P.sph([0.009, 12, 8], { at: [0.075, 0.055, 0.048], kind: active ? "bulbOn" : "deepRed" }),
      P.cyl([0.01, 0.01, 0.024, 10], { at: [0.128, -0.06, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.box([0.2, 0.02, 0.05], { at: [0, -0.092, -0.012], kind: "black" })
    ),
    // 编织电缆：主机侧口 → 探头尾端
    P.cyl([0.007, 0.007, 0.06, 8], { at: [-0.0225, 0.031, 0.02], rot: [0, 0, -0.7], kind: "black" }),
    P.cyl([0.007, 0.007, 0.055, 8], { at: [0.0275, 0.016, 0.02], rot: [0, 0, 0.11], kind: "black" }),
    P.tor([0.009, 0.0022, 6, 14], { at: [-0.03, 0.04, 0.02], rot: [0, Math.PI / 2, -0.7], kind: "black" }),
    P.tor([0.009, 0.0022, 6, 14], { at: [-0.015, 0.032, 0.02], rot: [0, Math.PI / 2, -0.7], kind: "black" }),
    P.tor([0.009, 0.0022, 6, 14], { at: [0, 0.024, 0.02], rot: [0, Math.PI / 2, -0.5], kind: "black" }),
    P.tor([0.009, 0.0022, 6, 14], { at: [0.02, 0.017, 0.02], rot: [0, Math.PI / 2, 0.1], kind: "black" }),
    P.tor([0.009, 0.0022, 6, 14], { at: [0.04, 0.018, 0.02], rot: [0, Math.PI / 2, 0.1], kind: "black" }),
    // 探头：圆柱探棒，端部黄铜环 + 云母探测窗
    grp(
      { key: "probe", position: [0.14, 0.028, 0.02] },
      P.cyl([0.024, 0.024, 0.13, 20], { at: [0.012, 0, 0], rot: [0, 0, Math.PI / 2], kind: "aluminum" }),
      P.cyl([0.027, 0.027, 0.05, 20], { at: [-0.025, 0, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
      P.tor([0.02, 0.004, 8, 24], { at: [0.079, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.disc([0.018, 24], { at: [0.081, 0, 0], rot: [0, Math.PI / 2, 0], kind: "frostedGlass" }),
      P.cyl([0.02, 0.02, 0.02, 16], { at: [-0.058, 0, 0], rot: [0, 0, Math.PI / 2], kind: "bakelite" }),
      P.cyl([0.008, 0.008, 0.024, 8], { at: [-0.078, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" })
    )
  );
}

export const Component = GeigerCounter;
export default GeigerCounter;
