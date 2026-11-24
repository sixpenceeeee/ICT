import { P, grp } from "../../_shared/lab-kit.js";

export function HandGenerator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, running = true, crank = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.86, 0.06, 0.42], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.box([0.34, 0.34, 0.3], { at: [-0.1, 0.23, 0], kind: "castIron" }),
    P.box([0.36, 0.06, 0.32], { at: [-0.1, 0.42, 0], kind: "steel" }),
    P.tor([0.2, 0.028, 10, 40], { at: [0.24, 0.28, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    Array.from({ length: 6 }, (_, i) =>
      P.box([0.016, 0.36, 0.016], { key: "spoke" + i, at: [0.24, 0.28, 0], rot: [(i / 6) * Math.PI, 0, 0], kind: "steel" })
    ),
    P.cyl([0.03, 0.03, 0.16, 16], { at: [0.24, 0.28, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0.34, 0.28, 0], rotation: [0, 0, crank] },
      P.cyl([0.018, 0.018, 0.2, 12], { at: [0.1, 0.1, 0], rot: [0, 0, -Math.PI / 4], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.12, 16], { at: [0.17, 0.17, 0], rot: [Math.PI / 2, 0, 0], kind: "darkWood" })
    ),
    P.tor([0.13, 0.01, 8, 32], { at: [0.06, 0.3, 0], rot: [0, Math.PI / 2, 0], kind: "rubber" }),
    P.cyl([0.05, 0.05, 0.08, 20], { at: [-0.1, 0.48, 0], kind: "brass" }),
    grp(
      { position: [-0.1, 0.56, 0] },
      P.cyl([0.055, 0.055, 0.03, 20], { at: [0, 0, 0], kind: "brass" }),
      P.sph([0.08, 24, 18], { at: [0, 0.09, 0], kind: running ? "bulbOn" : "frostedGlass" })
    ),
    P.cyl([0.02, 0.02, 0.09, 12], { at: [-0.42, 0.1, 0.12], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.09, 12], { at: [-0.42, 0.1, -0.12], rot: [0, 0, Math.PI / 2], kind: "black" })
  );
}

export const Component = HandGenerator;
export default HandGenerator;
