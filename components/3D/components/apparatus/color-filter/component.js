import { P, grp } from "../../_shared/lab-kit.js";

export function ColorFilter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#e23b3b", showHolder = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.42, 0.42, 0.04], { at: [0, 0.55, 0], kind: "black" }),
    P.box([0.34, 0.34, 0.012], { at: [0, 0.55, 0.028], kind: "glass", color, opacity: 0.55 }),
    P.tor([0.21, 0.015, 10, 40], { at: [0, 0.55, 0.032], kind: "brass" }),
    showHolder && P.cyl([0.016, 0.02, 0.5, 14], { at: [0, 0.27, 0], kind: "steel" }),
    showHolder && P.box([0.28, 0.035, 0.22], { at: [0, 0.018, 0], kind: "castIron" })
  );
}

export const Component = ColorFilter;
export default ColorFilter;
