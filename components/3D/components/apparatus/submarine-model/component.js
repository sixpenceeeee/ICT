import { P, grp } from "../../_shared/lab-kit.js";

export function SubmarineModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, depth = 0.5, blowing = false, ...rest }) {
  const y = 0.2 + Math.max(0, Math.min(1, depth)) * 0.18;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.04, 0.5], { at: [0, 0.02, 0], kind: "glass", opacity: 0.3 }),
    P.cyl([0.3, 0.3, 0.05, 40], { at: [0, 0.005, 0], kind: "water", opacity: 0.15 }),
    grp(
      { position: [0, y, 0] },
      P.cap([0.1, 0.36, 10, 20], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "darkIron" }),
      P.cyl([0.05, 0.06, 0.1, 20], { at: [-0.02, 0.1, 0], kind: "darkIron" }),
      P.cyl([0.012, 0.012, 0.14, 10], { at: [-0.02, 0.18, 0], kind: "steel" }),
      P.cyl([0.04, 0.04, 0.16, 20], { at: [-0.16, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.04, 0.04, 0.16, 20], { at: [0.16, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.tor([0.09, 0.008, 6, 24, Math.PI], { at: [0.3, 0, 0], rot: [0, Math.PI / 2, 0], kind: "brass" }),
      P.box([0.06, 0.02, 0.16], { at: [0.24, 0.02, 0], kind: "steel" }),
      P.sph([0.02, 12, 10], { at: [0.3, 0.05, 0.05], kind: blowing ? "green" : "red" }),
      blowing && P.sph([0.02, 8, 6], { at: [0.16, 0.05, 0.1], kind: "white", opacity: 0.4 })
    ),
    P.cyl([0.03, 0.03, 0.62, 12], { at: [0, 0.34, -0.2], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.3, 10], { at: [0, 0.2, -0.2], kind: "steel" })
  );
}

export const Component = SubmarineModel;
export default SubmarineModel;
