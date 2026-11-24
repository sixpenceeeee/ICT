import { P, grp } from "../../_shared/lab-kit.js";

export function VacuumBellJar({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, vacuum = 0.8, ring = true, ...rest }) {
  const level = Math.max(0, Math.min(1, vacuum));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.34, 0.36, 0.05, 44], { at: [0, 0.025, 0], kind: "steel" }),
    P.tor([0.32, 0.012, 8, 44], { at: [0, 0.055, 0], rot: [Math.PI / 2, 0, 0], kind: "rubber" }),
    P.cyl([0.28, 0.28, 0.42, 44, 1, true], { at: [0, 0.26, 0], kind: "glass" }),
    P.sph([0.28, 44, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.47, 0], kind: "glass" }),
    P.tor([0.28, 0.01, 6, 44], { at: [0, 0.47, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    ring && grp(
      { position: [0, 0.06, 0] },
      P.cyl([0.03, 0.03, 0.16, 12], { at: [0, 0.08, 0], kind: "brass" }),
      P.sph([0.06, 20, 16], { at: [0, 0.19, 0], kind: "brass" }),
      P.tor([0.05, 0.008, 6, 24], { at: [0, 0.26, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      level > 0.5 && P.sph([0.07, 16, 12], { at: [0, 0.13, 0], scl: [1, 0.4, 1], kind: "steel" })
    ),
    grp(
      { position: [0.52, 0, 0] },
      P.box([0.3, 0.2, 0.24], { at: [0, 0.1, 0], kind: "castIron" }),
      P.cyl([0.05, 0.05, 0.14, 20], { at: [0, 0.22, 0], kind: "darkIron" }),
      P.cyl([0.014, 0.014, 0.12, 10], { at: [0.16, 0.22, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.tor([0.11, 0.012, 8, 28, Math.PI], { at: [0.3, 0.12, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
      P.cyl([0.014, 0.014, 0.16, 10], { at: [0.3, 0.03, 0], kind: "rubber" }),
      P.cyl([0.05, 0.05, 0.02, 20], { at: [0, 0.02, 0], kind: "black" }),
      P.box([0.1, 0.02, 0.06], { at: [0.05, 0.21, 0.09], kind: "red" })
    )
  );
}

export const Component = VacuumBellJar;
export default VacuumBellJar;
