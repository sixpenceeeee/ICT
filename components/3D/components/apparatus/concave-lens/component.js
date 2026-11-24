import { P, grp } from "../../_shared/lab-kit.js";

export function ConcaveLens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focal = -0.5, showHolder = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([0.3, 0.11, 24, 64], { at: [0, 0.62, 0], scl: [1, 1, 0.42], kind: "glass" }),
    P.cyl([0.29, 0.29, 0.03, 48], { at: [0, 0.62, 0], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.45 }),
    P.tor([0.41, 0.022, 12, 48], { at: [0, 0.62, 0], kind: "brass" }),
    showHolder && P.cyl([0.018, 0.022, 0.56, 16], { at: [0, 0.3, 0], kind: "steel" }),
    showHolder && P.box([0.34, 0.04, 0.26], { at: [0, 0.02, 0], kind: "castIron" }),
    showHolder && P.cyl([0.03, 0.03, 0.06, 16], { at: [0, 0.05, 0], kind: "brass" }),
    focal < 0 && P.box([0.03, 0.03, 0.012], { at: [0, 0.62, 0.5], kind: "deepRed", opacity: 0.7 })
  );
}

export const Component = ConcaveLens;
export default ConcaveLens;
