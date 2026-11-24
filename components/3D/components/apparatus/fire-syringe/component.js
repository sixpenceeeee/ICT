import { P, grp } from "../../_shared/lab-kit.js";

export function FireSyringe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, compressed = 0.7, fired = true, ...rest }) {
  const push = Math.max(0, Math.min(1, compressed));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.24], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.09, 0.09, 0.34, 36, 1, true], { at: [0, 0.2, 0], kind: "glass" }),
    P.disc([0.09, 36], { at: [0, 0.035, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.09, 0.01, 6, 36], { at: [0, 0.37, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    grp(
      { position: [0, 0.33 - push * 0.16, 0] },
      P.cyl([0.085, 0.085, 0.05, 32], { at: [0, 0, 0], kind: "rubber" }),
      P.cyl([0.008, 0.008, 0.26, 10], { at: [0, 0.16, 0], kind: "steel" }),
      P.cyl([0.05, 0.05, 0.03, 24], { at: [0, 0.3, 0], kind: "darkWood" }),
      P.box([0.14, 0.02, 0.05], { at: [0.06, 0.32, 0], kind: "darkWood" })
    ),
    fired && P.sph([0.03, 12, 10], { at: [0, 0.07, 0], kind: "magma", opacity: 0.9 }),
    fired && P.sph([0.05, 10, 8], { at: [0, 0.1, 0], kind: "orange", opacity: 0.3 })
  );
}

export const Component = FireSyringe;
export default FireSyringe;
