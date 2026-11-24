import { P, grp } from "../../_shared/lab-kit.js";

export function PhMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 6.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0, 0], rotation: [-0.12, 0, 0] },
      P.box([0.24, 0.16, 0.12], { at: [0, 0.08, 0], kind: "darkIron" }),
      P.box([0.16, 0.09, 0.02], { at: [0, 0.09, 0.062], kind: "black" }),
      P.box([0.11, 0.05, 0.006], { at: [0, 0.095, 0.075], kind: "green" }),
      P.cyl([0.02, 0.02, 0.02, 16], { at: [-0.07, 0.03, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.02, 16], { at: [0.07, 0.03, 0.06], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.3, 10], { at: [0.16, 0.02, 0.02], rot: [0, 0, 0.6], kind: "black" }),
      P.cap([0.016, 0.44, 8, 16], { at: [0.36, -0.24, 0.02], kind: "glass" }),
      P.sph([0.02, 16, 12], { at: [0.42, -0.46, 0.02], kind: "frostedGlass" }),
      P.cyl([0.026, 0.026, 0.04, 18], { at: [0.36, -0.02, 0.02], kind: "black" })
    ),
    P.cyl([0.09, 0.09, 0.06, 28], { at: [-0.06, 0.03, 0], kind: "glass" }),
    P.cyl([0.085, 0.085, 0.04, 28], { at: [-0.06, 0.03, 0], kind: "water", opacity: 0.65 }),
    value < 7 && P.box([0.05, 0.02, 0.01], { at: [-0.06, 0.07, 0], kind: "deepRed", opacity: 0.7 })
  );
}

export const Component = PhMeter;
export default PhMeter;
