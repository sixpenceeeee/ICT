import { P, grp } from "../../_shared/lab-kit.js";

export function DroppingBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.6, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.09, 0.09, 0.22, 32, 1, true], { at: [0, 0.12, 0], kind: "glass" }),
    P.disc([0.09, 32], { at: [0, 0.008, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.055, 0.07, 0.04, 28], { at: [0, 0.25, 0], kind: "glass" }),
    P.cyl([0.055, 0.055, 0.04, 28], { at: [0, 0.29, 0], kind: "black" }),
    P.cyl([0.018, 0.018, 0.16, 14], { at: [0, 0.38, 0], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [0, 0.49, 0], kind: "rubber" }),
    lv > 0 && P.cyl([0.085, 0.085, lv * 0.2, 30], { at: [0, 0.01 + (lv * 0.2) / 2, 0], kind: "water", color: "#d98fb0", opacity: 0.7 }),
    P.box([0.12, 0.06, 0.006], { at: [0, 0.15, 0.091], kind: "ivory" })
  );
}

export const Component = DroppingBottle;
export default DroppingBottle;
