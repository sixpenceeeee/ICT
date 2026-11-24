import { P, grp } from "../../_shared/lab-kit.js";

export function UTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, delta = 0.08, ...rest }) {
  const left = 0.24 - delta;
  const right = 0.24 + delta;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.038, 0.038, 0.5, 24], { at: [-0.1, 0.28, 0], kind: "glass" }),
    P.cyl([0.038, 0.038, 0.5, 24], { at: [0.1, 0.28, 0], kind: "glass" }),
    P.cyl([0.038, 0.038, 0.2, 24], { at: [0, 0.04, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.038, 18, 14], { at: [-0.1, 0.04, 0], kind: "glass" }),
    P.sph([0.038, 18, 14], { at: [0.1, 0.04, 0], kind: "glass" }),
    P.cyl([0.032, 0.032, left * 0.5, 20], { at: [-0.1, 0.03 + (left * 0.5) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.032, 0.032, right * 0.5, 20], { at: [0.1, 0.03 + (right * 0.5) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.032, 0.032, 0.2, 20], { at: [0, 0.04, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#d8b9f0", opacity: 0.8 }),
    P.cyl([0.042, 0.042, 0.04, 20], { at: [-0.1, 0.55, 0], kind: "rubber" }),
    P.cyl([0.042, 0.042, 0.04, 20], { at: [0.1, 0.55, 0], kind: "rubber" })
  );
}

export const Component = UTube;
export default UTube;
