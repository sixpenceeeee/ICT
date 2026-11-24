import { P, grp } from "../../_shared/lab-kit.js";

export function PlumbBob({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.34], { at: [0, 0.025, 0], kind: "castIron" }),
    P.cyl([0.025, 0.03, 0.95, 20], { at: [-0.14, 0.5, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.34, 16], { at: [-0.14, 0.96, 0.16], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    grp(
      { position: [-0.14, 0.96, 0.31], rotation: [0, 0, angle] },
      P.cyl([0.004, 0.004, 0.66, 8], { at: [0, -0.33, 0], kind: "ivory" }),
      P.sph([0.03, 16, 12], { at: [0, -0.66, 0], kind: "brass" }),
      P.cone([0.045, 0.18, 20], { at: [0, -0.75, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
      P.cyl([0.01, 0.01, 0.02, 10], { at: [0, -0.85, 0], kind: "steel" })
    )
  );
}

export const Component = PlumbBob;
export default PlumbBob;
