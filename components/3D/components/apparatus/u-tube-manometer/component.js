import { P, grp } from "../../_shared/lab-kit.js";

export function UTubeManometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, delta = 0.12, ...rest }) {
  const left = 0.34 - delta;
  const right = 0.34 + delta;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.6, 0.7, 0.04], { at: [0, 0.42, -0.09], kind: "ivory" }),
    Array.from({ length: 12 }, (_, i) =>
      P.box([0.1, 0.004, 0.006], { key: "ut" + i, at: [-0.19, 0.12 + i * 0.05, -0.066], kind: "black" })
    ),
    P.cyl([0.05, 0.05, 0.62, 28], { at: [-0.13, 0.38, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.62, 28], { at: [0.13, 0.38, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.26, 28], { at: [0, 0.07, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.05, 20, 16], { at: [-0.13, 0.07, 0], kind: "glass" }),
    P.sph([0.05, 20, 16], { at: [0.13, 0.07, 0], kind: "glass" }),
    P.cyl([0.042, 0.042, left * 0.62, 24], { at: [-0.13, 0.06 + (left * 0.62) / 2, 0], kind: "deepRed" }),
    P.cyl([0.042, 0.042, right * 0.62, 24], { at: [0.13, 0.06 + (right * 0.62) / 2, 0], kind: "deepRed" }),
    P.cyl([0.042, 0.042, 0.26, 24], { at: [0, 0.07, 0], rot: [0, 0, Math.PI / 2], kind: "deepRed" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [0.13, 0.72, 0], kind: "rubber" })
  );
}

export const Component = UTubeManometer;
export default UTubeManometer;
