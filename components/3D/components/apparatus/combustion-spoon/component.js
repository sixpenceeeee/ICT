import { P, grp } from "../../_shared/lab-kit.js";

export function CombustionSpoon({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, content = "sulfur", ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.012, 0.012, 0.5, 14], { at: [0, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.07, 0.045, 0.06, 24, 1, true], { at: [0.28, 0.12, 0], kind: "steel" }),
    P.disc([0.045, 24], { at: [0.28, 0.09, 0], rot: [-Math.PI / 2, 0, 0], kind: "steel" }),
    content === "sulfur" && P.cyl([0.055, 0.04, 0.03, 22], { at: [0.28, 0.105, 0], kind: "yellow" }),
    content === "carbon" && P.cyl([0.05, 0.038, 0.028, 22], { at: [0.28, 0.105, 0], kind: "black" }),
    P.cyl([0.016, 0.016, 0.12, 12], { at: [-0.28, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "darkWood" })
  );
}

export const Component = CombustionSpoon;
export default CombustionSpoon;
