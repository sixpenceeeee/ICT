import { P, grp } from "../../_shared/lab-kit.js";

export function PinholeCamera({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, holeSize = 0.02, distance = 0.6, ...rest }) {
  const d = Math.max(0.3, distance);
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([d, 0.36, 0.34], { at: [0, 0.2, 0], kind: "darkWood" }),
    P.box([0.02, 0.4, 0.38], { at: [-d / 2, 0.2, 0], kind: "black" }),
    P.cyl([holeSize, holeSize, 0.03, 20], { at: [-d / 2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.box([0.015, 0.34, 0.32], { at: [d / 2 - 0.01, 0.2, 0], kind: "frostedGlass", opacity: 0.55 }),
    P.box([d, 0.03, 0.4], { at: [0, 0.015, 0], kind: "black" }),
    grp(
      { position: [-0.62, 0, 0] },
      P.cyl([0.035, 0.04, 0.18, 20], { at: [0, 0.09, 0], kind: "ivory" }),
      P.cone([0.035, 0.12, 20], { at: [0, 0.21, 0], kind: "bulbOn" }),
      P.cyl([0.02, 0.02, 0.04, 12], { at: [0, 0.26, 0], kind: "yellow" })
    ),
    P.cyl([0.006, 0.006, 0.34, 8], { at: [-0.4, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "yellow", opacity: 0.35 }),
    P.sph([0.05, 16, 12], { at: [d / 2 - 0.04, 0.2, 0], kind: "bulbOn", opacity: 0.22 }),
    holeSize < 0.015 && P.disc([0.1, 24], { at: [d / 2 - 0.02, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "bulbOn", opacity: 0.3 })
  );
}

export const Component = PinholeCamera;
export default PinholeCamera;
