import { P, grp } from "../../_shared/lab-kit.js";

export function DryCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, voltage = 1.5, showLabel = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.16, 0.16, 0.48, 40], { at: [0, 0.24, 0], kind: "zinc" }),
    P.cyl([0.162, 0.162, 0.34, 40], { at: [0, 0.22, 0], kind: "deepRed" }),
    showLabel && P.cyl([0.164, 0.164, 0.09, 40], { at: [0, 0.22, 0], kind: "white" }),
    P.cyl([0.16, 0.16, 0.03, 40], { at: [0, 0.485, 0], kind: "steel" }),
    P.cyl([0.045, 0.045, 0.05, 24], { at: [0, 0.51, 0], kind: "brass" }),
    P.sph([0.045, 20, 16], { at: [0, 0.535, 0], kind: "brass" }),
    P.cyl([0.15, 0.15, 0.02, 40], { at: [0, 0.01, 0], kind: "black" })
  );
}

export const Component = DryCell;
export default DryCell;
