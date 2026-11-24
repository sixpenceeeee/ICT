import { P, grp } from "../../_shared/lab-kit.js";

export function GasWashingBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(0.8, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.13, 0.13, 0.36, 36, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.13, 36], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.125, 0.125, lv * 0.34, 32], { at: [0, 0.01 + (lv * 0.34) / 2, 0], kind: "water", opacity: 0.7 }),
    P.cyl([0.125, 0.135, 0.05, 36], { at: [0, 0.38, 0], kind: "rubber" }),
    P.cyl([0.014, 0.014, 0.34, 14, 1, true], { at: [-0.06, 0.22, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.16, 14, 1, true], { at: [0.06, 0.45, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.1, 14], { at: [0.06, 0.53, 0], rot: [0, 0.5, 0], kind: "glass" }),
    P.tor([0.015, 0.005, 6, 18], { at: [-0.06, 0.4, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = GasWashingBottle;
export default GasWashingBottle;
