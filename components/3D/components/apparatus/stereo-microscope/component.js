import { P, grp } from "../../_shared/lab-kit.js";

export function StereoMicroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, focus = 0.5, light = true, ...rest }) {
  const headY = 0.62 + focus * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.44, 0.05, 0.34], { at: [0, 0.025, 0], kind: "castIron" }),
    P.box([0.26, 0.04, 0.26], { at: [0.04, 0.07, 0], kind: "black" }),
    P.cyl([0.03, 0.035, 0.5, 20], { at: [-0.14, 0.32, -0.04], kind: "castIron" }),
    P.box([0.1, 0.14, 0.1], { at: [-0.12, 0.58, -0.02], kind: "castIron" }),
    P.box([0.24, 0.03, 0.24], { at: [0.04, 0.09, 0], kind: "glass", opacity: 0.55 }),
    P.cyl([0.045, 0.045, 0.1, 24], { at: [0.04, headY - 0.16, 0], kind: "darkIron" }),
    P.cyl([0.03, 0.034, 0.06, 20], { at: [0.04, headY - 0.22, 0], kind: "steel" }),
    grp(
      { position: [0.02, headY, 0] },
      P.box([0.2, 0.1, 0.12], { kind: "darkIron" }),
      P.cyl([0.028, 0.03, 0.16, 20], { at: [-0.06, 0.12, 0.02], rot: [-0.24, 0, 0.1], kind: "black" }),
      P.cyl([0.028, 0.03, 0.16, 20], { at: [0.06, 0.12, 0.02], rot: [-0.24, 0, -0.1], kind: "black" }),
      P.tor([0.032, 0.006, 6, 22], { at: [-0.07, 0.2, 0.04], rot: [1.32, 0, 0.1], kind: "chrome" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0.07, 0.2, 0.04], rot: [1.32, 0, -0.1], kind: "chrome" }),
      P.cyl([0.04, 0.04, 0.05, 20], { at: [0, 0.04, -0.06], rot: [Math.PI / 2, 0, 0], kind: "black" })
    ),
    light && P.cyl([0.03, 0.03, 0.01, 20], { at: [0.04, 0.11, 0], kind: "bulbOn" }),
    P.cyl([0.05, 0.05, 0.03, 20], { at: [-0.14, 0.5, 0.02], rot: [Math.PI / 2, 0, 0], kind: "brass" })
  );
}

export const Component = StereoMicroscope;
export default StereoMicroscope;
