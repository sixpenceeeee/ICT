import { P, grp } from "../../_shared/lab-kit.js";

export function SeparatoryFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, layer = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(1, layer));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.026, 0.026, 0.56, 20], { at: [0, 0.3, 0], kind: "glass" }),
    P.sph([0.16, 32, 22], { at: [0, 0.56, 0], scl: [1, 1.15, 1], kind: "glass" }),
    P.cyl([0.09, 0.15, 0.14, 32, 1, true], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.06, 0.012, 8, 28], { at: [0, 0.8, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cone([0.058, 0.1, 24], { at: [0, 0.83, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.08, 20], { at: [0, 0.19, 0], kind: "glass" }),
    P.cyl([0.042, 0.042, 0.07, 20], { at: [0, 0.115, 0], kind: "glass" }),
    P.cyl([0.014, 0.014, 0.16, 12], { at: [0.1, 0.19, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.06, 16], { at: [0.19, 0.19, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    P.cyl([0.05, 0.05, 0.16, 24], { at: [0, 0.56, 0], kind: "water", color: "#e8c04a", opacity: 0.55 }),
    lv > 0 && P.cyl([0.11, 0.11, 0.1 * lv, 24], { at: [0, 0.3, 0], kind: "water", color: "#7fa8d8", opacity: 0.6 }),
    P.tor([0.17, 0.014, 8, 36], { at: [0, 0.56, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.3, 10], { at: [-0.3, 0.56, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
  );
}

export const Component = SeparatoryFunnel;
export default SeparatoryFunnel;
