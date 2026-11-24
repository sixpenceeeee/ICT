import { P, grp } from "../../_shared/lab-kit.js";

export function PolarizerPair({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.1, 0.04, 0.3], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.016, 0.02, 0.5, 14], { at: [-0.35, 0.27, 0], kind: "steel" }),
    P.cyl([0.016, 0.02, 0.5, 14], { at: [0.35, 0.27, 0], kind: "steel" }),
    P.tor([0.19, 0.018, 10, 40], { at: [-0.35, 0.56, 0], kind: "brass" }),
    P.cyl([0.175, 0.175, 0.012, 40], { at: [-0.35, 0.56, 0], rot: [Math.PI / 2, 0, 0], kind: "film" }),
    grp(
      { position: [0.35, 0.56, 0], rotation: [0, 0, angle] },
      P.tor([0.19, 0.018, 10, 40], { kind: "brass" }),
      P.cyl([0.175, 0.175, 0.012, 40], { rot: [Math.PI / 2, 0, 0], kind: "film" }),
      P.box([0.012, 0.16, 0.008], { at: [0, 0.1, 0.02], kind: "ivory" })
    ),
    P.cyl([0.04, 0.04, 0.02, 20], { at: [0.35, 0.56, -0.04], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.box([0.006, 0.36, 0.004], { at: [0, 0.56, 0.2], kind: "red", opacity: 0.8 }),
    P.box([0.004, 0.3, 0.004], { at: [0.02, 0.56, 0.21], rot: [0, 0, angle], kind: "red", opacity: 0.4 })
  );
}

export const Component = PolarizerPair;
export default PolarizerPair;
