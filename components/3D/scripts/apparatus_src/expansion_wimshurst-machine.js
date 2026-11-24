/* @component wimshurst-machine */
// 感应起电机：两块介质盘相对反转、金属箔扇形贴片、前后支柱、集电梳、两只莱顿瓶、放电叉球隙与摇柄
import { P, grp } from "../../_shared/lab-kit.js";

export function WimshurstMachine({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, speed = 0.35, spark = true, ...rest }) {
  const spin = Math.max(0, Math.min(1, speed)) * 1.5;
  const flashing = spark && speed >= 0.55;
  const rotor = (z, dir, face) =>
    grp(
      { key: "disc" + (z > 0 ? "F" : "B"), position: [0, 0.52, z], rotation: [0, 0, dir * spin] },
      P.cyl([0.19, 0.19, 0.016, 48], { rot: [Math.PI / 2, 0, 0], kind: "glass" }),
      P.cyl([0.034, 0.034, 0.032, 20], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return P.box([0.04, 0.088, 0.004], {
          key: "fs" + i,
          at: [Math.sin(a) * 0.132, Math.cos(a) * 0.132, face * 0.011],
          rot: [0, 0, -a],
          kind: "aluminum",
        });
      })
    );
  const comb = (side) =>
    grp(
      { key: "comb" + side, position: [side * 0.215, 0.52, 0] },
      P.cyl([0.007, 0.007, 0.26, 10], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.sph([0.014, 12, 10], { at: [0, 0, side * 0.135], kind: "brass" }),
      Array.from({ length: 4 }, (_, i) =>
        P.cone([0.005, 0.026, 8], {
          key: "th" + i,
          at: [-side * 0.014, 0, (i < 2 ? 1 : -1) * (0.108 + (i % 2) * 0.02)],
          rot: [0, 0, side > 0 ? Math.PI / 2 : -Math.PI / 2],
          kind: "brass",
        })
      )
    );
  const leydenJar = (side) =>
    grp(
      { key: "jar" + side, position: [side * 0.26, 0.05, 0] },
      P.cyl([0.055, 0.055, 0.16, 28], { at: [0, 0.085, 0], kind: "glass" }),
      P.cyl([0.057, 0.057, 0.1, 28], { at: [0, 0.07, 0], kind: "aluminum" }),
      P.cyl([0.028, 0.028, 0.022, 20], { at: [0, 0.175, 0], kind: "brass" }),
      P.cyl([0.006, 0.006, 0.2, 10], { at: [0, 0.29, 0], kind: "brass" })
    );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.66, 0.05, 0.4], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.05, 0.46, 0.08], { at: [0, 0.28, 0.155], kind: "darkWood" }),
    P.box([0.05, 0.46, 0.08], { at: [0, 0.28, -0.155], kind: "darkWood" }),
    P.box([0.035, 0.03, 0.32], { at: [0, 0.5, 0], kind: "darkWood" }),
    P.cyl([0.016, 0.016, 0.46, 14], { at: [0, 0.52, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    rotor(0.095, 1, 1),
    rotor(-0.095, -1, -1),
    comb(1),
    comb(-1),
    leydenJar(1),
    leydenJar(-1),
    P.cyl([0.006, 0.006, 0.23, 10], { at: [0.145, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.006, 0.006, 0.23, 10], { at: [-0.145, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.sph([0.016, 14, 10], { at: [0.03, 0.44, 0], kind: "brass" }),
    P.sph([0.016, 14, 10], { at: [-0.03, 0.44, 0], kind: "brass" }),
    flashing && P.box([0.05, 0.004, 0.004], { at: [0, 0.44, 0], kind: "bulbOn", opacity: 0.85 }),
    grp(
      { key: "crank", position: [0, 0.52, 0.235], rotation: [0, 0, spin * 2] },
      P.cyl([0.05, 0.05, 0.02, 20], { rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.box([0.014, 0.075, 0.014], { at: [0, 0.037, 0.02], kind: "steel" }),
      P.cyl([0.013, 0.013, 0.06, 12], { at: [0, 0.075, 0.05], rot: [Math.PI / 2, 0, 0], kind: "darkWood" })
    )
  );
}

export const Component = WimshurstMachine;
export default WimshurstMachine;
