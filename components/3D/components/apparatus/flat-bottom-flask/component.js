import { P, grp } from "../../_shared/lab-kit.js";

export function FlatBottomFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.45, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.16, 0.17, 0.24, 40, 1, true], { at: [0, 0.13, 0], kind: "glass" }),
    P.disc([0.16, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.sph([0.16, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.25, 0], kind: "glass" }),
    P.cyl([0.045, 0.05, 0.1, 28], { at: [0, 0.36, 0], kind: "glass" }),
    P.tor([0.045, 0.008, 6, 28], { at: [0, 0.41, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.155, 0.165, lv * 0.24, 36], { at: [0, 0.015 + (lv * 0.24) / 2, 0], kind: "water", color: "#8fd0e8", opacity: 0.7 }),
    P.box([0.08, 0.02, 0.06], { at: [0.18, 0.02, 0], kind: "ivory" })
  );
}

export const Component = FlatBottomFlask;
export default FlatBottomFlask;
