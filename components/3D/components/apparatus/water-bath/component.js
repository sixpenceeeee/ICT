import { P, grp } from "../../_shared/lab-kit.js";

export function WaterBath({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, temperature = 60, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.28, 0.24, 40, 1, true], { at: [0, 0.16, 0], kind: "steel" }),
    P.disc([0.28, 40], { at: [0, 0.042, 0], rot: [-Math.PI / 2, 0, 0], kind: "steel" }),
    P.tor([0.3, 0.016, 8, 40], { at: [0, 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
    P.cyl([0.275, 0.275, 0.16, 40], { at: [0, 0.12, 0], kind: "water", opacity: 0.6 }),
    P.cyl([0.29, 0.29, 0.02, 40], { at: [0, 0.29, 0], kind: "chrome" }),
    Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2;
      return grp(
        { key: "hole" + i, position: [Math.sin(a) * 0.16, 0.295, Math.cos(a) * 0.16] },
        P.cyl([0.04, 0.04, 0.02, 20], { kind: "black" }),
        P.cyl([0.035, 0.035, 0.18, 20, 1, true], { at: [0, 0.09, 0], kind: "glass" }),
        P.tor([0.035, 0.006, 6, 20], { at: [0, 0.18, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
        P.cyl([0.031, 0.031, 0.06, 18], { at: [0, 0.04, 0], kind: "water", color: "#e8c04a", opacity: 0.7 })
      );
    }),
    P.box([0.16, 0.1, 0.06], { at: [0.32, 0.09, 0.18], rot: [0, -0.5, 0], kind: "darkIron" }),
    P.cyl([0.028, 0.028, 0.03, 18], { at: [0.33, 0.11, 0.24], rot: [Math.PI / 2, 0.5, 0], kind: "brass" }),
    P.box([0.06, 0.02, 0.005], { at: [0.32, 0.12, 0.215], rot: [0, -0.5, 0], kind: "green" }),
    P.cyl([0.01, 0.01, 0.26, 10], { at: [-0.3, 0.4, 0.06], kind: "glass" }),
    P.sph([0.016, 14, 10], { at: [-0.3, 0.28, 0.06], kind: "red" }),
    temperature > 80 && P.sph([0.02, 10, 8], { at: [0.1, 0.34, 0.1], kind: "white", opacity: 0.4 })
  );
}

export const Component = WaterBath;
export default WaterBath;
