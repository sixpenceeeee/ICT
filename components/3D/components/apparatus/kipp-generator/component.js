import { P, grp } from "../../_shared/lab-kit.js";

export function KippGenerator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, valve = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.19, 0.04, 36], { at: [0, 0.02, 0], kind: "ivory" }),
    P.sph([0.17, 36, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, 0.1, 0], kind: "glass" }),
    P.cyl([0.17, 0.17, 0.16, 36, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.sph([0.17, 36, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.26, 0], kind: "glass" }),
    P.cyl([0.035, 0.04, 0.46, 20], { at: [0, 0.5, 0], kind: "glass" }),
    P.sph([0.075, 28, 18], { at: [0, 0.74, 0], kind: "glass" }),
    P.cyl([0.075, 0.06, 0.04, 24], { at: [0, 0.79, 0], kind: "glass" }),
    P.tor([0.075, 0.008, 6, 24], { at: [0, 0.79, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.12, 12], { at: [0.17, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.032, 0.032, 0.05, 16], { at: [0.24, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    P.cyl([0.01, 0.01, 0.14, 8], { at: [0.32, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.01, 0.01, 0.12, 8], { at: [0.38, 0.26, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.04, 16], { at: [0.38, 0.33, 0], kind: "glass" }),
    Array.from({ length: 7 }, (_, i) =>
      P.sph([0.022, 10, 8], { key: "zn" + i, at: [-0.06 + (i % 3) * 0.05, 0.05 + Math.floor(i / 3) * 0.03, -0.04 + (i % 2) * 0.06], kind: "zinc" })
    ),
    valve > 0 && P.cyl([0.012, 0.012, 0.3, 8], { at: [0, 0.055, 0], kind: "water", opacity: 0.5 }),
    P.box([0.08, 0.02, 0.06], { at: [0, 0.05, 0.18], kind: "ivory" })
  );
}

export const Component = KippGenerator;
export default KippGenerator;
