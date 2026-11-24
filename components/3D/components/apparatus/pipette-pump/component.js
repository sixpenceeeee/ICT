import { P, grp } from "../../_shared/lab-kit.js";

export function PipettePump({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.1, 28, 20], { at: [0, 0.16, 0], scl: [1, 1.1, 1], kind: "rubber" }),
    P.cyl([0.03, 0.045, 0.08, 20], { at: [0, 0.05, 0], kind: "rubber" }),
    P.cyl([0.018, 0.018, 0.05, 14], { at: [0, 0.01, 0], kind: "rubber" }),
    P.cyl([0.012, 0.012, 0.12, 10], { at: [0.12, 0.24, 0], rot: [0, 0, -0.7], kind: "rubber" }),
    P.sph([0.03, 16, 12], { at: [0.18, 0.3, 0], kind: "rubber" }),
    P.disc([0.11, 24], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.25 })
  );
}

export const Component = PipettePump;
export default PipettePump;
