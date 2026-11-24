import { P, grp } from "../../_shared/lab-kit.js";

export function CrucibleTongs({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, open = 0.2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0.1, 0], rotation: [0, 0, open * 0.4] },
      P.box([0.5, 0.018, 0.02], { at: [0.14, 0.08, 0], rot: [0, 0, 0.16], kind: "steel" }),
      P.tor([0.06, 0.014, 8, 24, Math.PI * 1.2], { at: [-0.13, 0.16, 0], rot: [0, 0, 0.9], kind: "steel" }),
      P.cyl([0.01, 0.01, 0.14, 10], { at: [-0.02, 0.13, 0], rot: [0, 0, 0.1], kind: "steel" })
    ),
    grp(
      { position: [0, 0.1, 0], rotation: [0, 0, -open * 0.4] },
      P.box([0.5, 0.018, 0.02], { at: [0.14, -0.08, 0], rot: [0, 0, -0.16], kind: "steel" }),
      P.tor([0.06, 0.014, 8, 24, Math.PI * 1.2], { at: [-0.13, -0.16, 0], rot: [0, 0, -0.9], kind: "steel" }),
      P.cyl([0.01, 0.01, 0.14, 10], { at: [-0.02, -0.13, 0], rot: [0, 0, -0.1], kind: "steel" })
    ),
    P.cyl([0.022, 0.022, 0.06, 16], { at: [0, 0.1, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    P.box([0.05, 0.4, 0.02], { at: [-0.3, 0.1, 0], rot: [0, 0, 0], kind: "steel" })
  );
}

export const Component = CrucibleTongs;
export default CrucibleTongs;
