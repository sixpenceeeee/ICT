import { P, grp } from "../../_shared/lab-kit.js";

export function SaltBridge({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.035, 0.035, 0.3, 24], { at: [-0.12, 0.18, 0], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.3, 24], { at: [0.12, 0.18, 0], kind: "glass" }),
    P.cyl([0.035, 0.035, 0.2, 24], { at: [0, 0.03, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [-0.12, 0.03, 0], kind: "glass" }),
    P.sph([0.035, 18, 14], { at: [0.12, 0.03, 0], kind: "glass" }),
    P.cyl([0.028, 0.028, 0.28, 20], { at: [-0.12, 0.17, 0], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.028, 0.028, 0.28, 20], { at: [0.12, 0.17, 0], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.028, 0.028, 0.2, 20], { at: [0, 0.03, 0], rot: [0, 0, Math.PI / 2], kind: "water", color: "#e8d27a", opacity: 0.85 }),
    P.cyl([0.038, 0.038, 0.03, 20], { at: [-0.12, 0.34, 0], kind: "ivory" }),
    P.cyl([0.038, 0.038, 0.03, 20], { at: [0.12, 0.34, 0], kind: "ivory" }),
    P.box([0.34, 0.02, 0.1], { at: [0, 0.005, 0], kind: "ivory", opacity: 0.4 })
  );
}

export const Component = SaltBridge;
export default SaltBridge;
