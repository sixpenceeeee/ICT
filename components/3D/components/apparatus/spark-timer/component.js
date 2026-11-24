import { P, grp } from "../../_shared/lab-kit.js";

export function SparkTimer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, dots = 6, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.18, 0.34], { at: [0, 0.09, 0], kind: "castIron" }),
    P.box([0.5, 0.05, 0.28], { at: [0, 0.2, 0], kind: "black" }),
    P.box([0.06, 0.12, 0.26], { at: [-0.28, 0.26, 0], kind: "bakelite" }),
    P.cyl([0.05, 0.05, 0.02, 24], { at: [-0.28, 0.33, 0], kind: "ivory" }),
    P.cyl([0.008, 0.008, 0.06, 10], { at: [-0.28, 0.36, 0], kind: "steel" }),
    P.box([0.9, 0.004, 0.11], { at: [0.35, 0.23, 0], kind: "ivory" }),
    Array.from({ length: Math.max(1, Math.min(14, Math.round(dots))) }, (_, i) =>
      P.cyl([0.009, 0.009, 0.005, 12], { key: "dot" + i, at: [0.05 + i * 0.058, 0.233, 0], kind: "black" })
    ),
    P.box([0.16, 0.06, 0.14], { at: [0.72, 0.26, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.07, 12], { at: [-0.2, 0.24, 0.12], kind: "red" }),
    P.cyl([0.02, 0.02, 0.07, 12], { at: [-0.2, 0.24, -0.12], kind: "black" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [0.2, 0.02, 0.14], rot: [Math.PI / 2, 0, 0], kind: "steel" })
  );
}

export const Component = SparkTimer;
export default SparkTimer;
