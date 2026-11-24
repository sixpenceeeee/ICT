import { P, grp } from "../../_shared/lab-kit.js";

export function ConcaveMirror({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, curvature = 0.55, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.62, 0] },
      P.sph([curvature, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.42], { rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
      P.tor([curvature * 0.92, 0.02, 12, 48], { at: [0, 0, curvature * 0.1], rot: [0, 0, 0], kind: "brass" })
    ),
    P.cyl([0.018, 0.022, 0.55, 16], { at: [0, 0.3, 0], kind: "steel" }),
    P.box([0.34, 0.04, 0.26], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.03, 0.03, 0.06, 16], { at: [0, 0.05, 0], kind: "brass" })
  );
}

export const Component = ConcaveMirror;
export default ConcaveMirror;
