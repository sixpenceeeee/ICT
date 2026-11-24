import { P, grp } from "../../_shared/lab-kit.js";

export function CorkBorer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.4, 0.03, 0.16], { at: [0, 0.015, 0], kind: "darkWood" }),
    [0.028, 0.022, 0.016].map((r, i) =>
      grp(
        { key: "borer" + i, position: [-0.12 + i * 0.1, 0.06, 0], rotation: [0, 0, Math.PI / 2 + (i - 1) * 0.04] },
        P.cyl([r, r, 0.36, 18, 1, true], { at: [0, 0.14, 0], kind: "steel" }),
        P.tor([r, 0.003, 6, 18], { at: [0, 0.32, 0], rot: [Math.PI / 2, 0, 0], kind: "chrome" }),
        P.cyl([r * 0.9, r * 0.9, 0.005, 16], { at: [0, 0.31, 0], kind: "black" })
      )
    ),
    P.cyl([0.05, 0.05, 0.1, 20], { at: [0.16, 0.08, 0], kind: "steel" }),
    P.box([0.12, 0.02, 0.06], { at: [0.16, 0.14, 0], kind: "darkWood" })
  );
}

export const Component = CorkBorer;
export default CorkBorer;
