import { P, grp } from "../../_shared/lab-kit.js";

export function TestPencil({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, glowing = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, 0, 0] },
      P.cyl([0.038, 0.038, 0.48, 24], { at: [0, 0.38, 0], kind: "plastic" }),
      P.cyl([0.04, 0.04, 0.1, 24], { at: [0, 0.1, 0], kind: "deepRed" }),
      P.cone([0.03, 0.12, 20], { at: [0, 0.02, 0], rot: [Math.PI, 0, 0], kind: "steel" }),
      P.cyl([0.022, 0.022, 0.06, 16], { at: [0, 0.52, 0], kind: "glass" }),
      P.cyl([0.016, 0.016, 0.05, 12], { at: [0, 0.52, 0], kind: glowing ? "bulbOn" : "frostedGlass" }),
      P.cyl([0.03, 0.03, 0.12, 16], { at: [0, 0.6, 0], kind: "ivory" }),
      Array.from({ length: 6 }, (_, i) =>
        P.tor([0.033, 0.005, 6, 20], { key: "sp" + i, at: [0, 0.56 + i * 0.012, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
      ),
      P.cyl([0.036, 0.036, 0.09, 20], { at: [0, 0.71, 0], kind: "chrome" }),
      P.box([0.012, 0.09, 0.02], { at: [0.045, 0.62, 0], kind: "chrome" })
    )
  );
}

export const Component = TestPencil;
export default TestPencil;
