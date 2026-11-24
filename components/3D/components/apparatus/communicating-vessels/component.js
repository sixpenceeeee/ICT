import { P, grp } from "../../_shared/lab-kit.js";

export function CommunicatingVessels({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 0.55, ...rest }) {
  const lv = Math.max(0.05, Math.min(0.9, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.04, 0.3], { at: [0, 0.02, 0], kind: "white" }),
    P.cyl([0.075, 0.075, 0.66, 28], { at: [-0.3, 0.35, 0], kind: "glass" }),
    P.cyl([0.11, 0.07, 0.5, 28], { at: [0, 0.27, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.8, 24], { at: [0.28, 0.42, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.22, 24], { at: [0.34, 0.79, 0], rot: [0, 0, -Math.PI / 3], kind: "glass" }),
    P.cyl([0.045, 0.045, 0.86, 20], { at: [0, 0.05, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.07, 0.062, lv * 0.64, 28], { at: [-0.3, 0.04 + (lv * 0.64) / 2, 0], kind: "water" }),
    P.cyl([0.1, 0.062, lv * 0.48, 28], { at: [0, 0.04 + (lv * 0.48) / 2, 0], kind: "water" }),
    P.cyl([0.045, 0.045, lv * 0.78, 24], { at: [0.28, 0.04 + (lv * 0.78) / 2, 0], kind: "water" }),
    P.cyl([0.042, 0.042, 0.84, 20], { at: [0, 0.05, 0], rot: [0, 0, Math.PI / 2], kind: "water" })
  );
}

export const Component = CommunicatingVessels;
export default CommunicatingVessels;
