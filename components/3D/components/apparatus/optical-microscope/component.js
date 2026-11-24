import { P, grp } from "../../_shared/lab-kit.js";

export function OpticalMicroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, magnification = 10, ...rest }) {
  const stageY = 0.32 + focus * 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, -0.5, 0] },
      P.tor([0.17, 0.035, 12, 36, Math.PI], { at: [0, 0.035, 0], rot: [Math.PI / 2, 0, Math.PI / 2], kind: "steel" }),
      P.box([0.36, 0.03, 0.18], { at: [0, 0.02, -0.02], kind: "steel" }),
      P.box([0.1, 0.64, 0.1], { at: [-0.12, 0.35, -0.04], kind: "castIron" }),
      P.box([0.28, 0.08, 0.1], { at: [-0.01, 0.67, -0.04], kind: "castIron" }),
      P.cyl([0.052, 0.052, 0.22, 28], { at: [0.09, 0.72, -0.04], kind: "black" }),
      P.cyl([0.058, 0.058, 0.03, 28], { at: [0.09, 0.84, -0.04], kind: "steel" }),
      P.cyl([0.03, 0.036, 0.14, 22], { at: [0.09, 0.9, -0.04], kind: "darkIron" }),
      P.cyl([0.062, 0.062, 0.05, 28], { at: [0.09, 0.6, -0.04], kind: "steel" }),
      [-0.055, 0, 0.055].map((dx, i) =>
        P.cyl([0.02, 0.026, 0.13, 18], { key: "obj" + i, at: [0.09 + dx, 0.535, -0.04], kind: "chrome" })
      ),
      P.box([0.3, 0.025, 0.3], { at: [0.07, stageY, -0.02], kind: "black" }),
      P.box([0.2, 0.006, 0.22], { at: [0.07, stageY + 0.016, -0.02], kind: "glass", opacity: 0.5 }),
      P.box([0.06, 0.22, 0.08], { at: [-0.07, stageY - 0.11, -0.02], kind: "castIron" }),
      P.cyl([0.085, 0.085, 0.015, 32], { at: [0.07, 0.14, -0.02], rot: [Math.PI / 3, 0, 0], kind: "chrome" }),
      P.cyl([0.012, 0.012, 0.13, 10], { at: [0.07, 0.075, -0.02], kind: "steel" }),
      P.cyl([0.055, 0.055, 0.035, 24], { at: [-0.12, 0.42, 0.03], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.045, 0.045, 0.03, 24], { at: [-0.12, 0.31, 0.03], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      magnification >= 40 && P.cyl([0.012, 0.012, 0.02, 12], { at: [0.09, 0.87, 0], kind: "red" })
    )
  );
}

export const Component = OpticalMicroscope;
export default OpticalMicroscope;
