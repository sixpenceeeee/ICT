import { P, grp } from "../../_shared/lab-kit.js";

export function SuctionFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.3, ...rest }) {
  const lv = Math.max(0, Math.min(0.7, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.06, 0.22, 0.34, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.06, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.06, 0.06, 0.12, 30], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.06, 0.008, 6, 30], { at: [0, 0.46, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.04, 20], { at: [0, 0.47, 0], kind: "rubber" }),
    P.cyl([0.014, 0.014, 0.14, 10], { at: [0.2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [0.28, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    lv > 0 && P.cyl([0.055, 0.14, lv * 0.3, 32], { at: [0, 0.02 + (lv * 0.3) / 2, 0], kind: "water", color: "#cfe0c8", opacity: 0.65 }),
    P.cyl([0.05, 0.04, 0.08, 24], { at: [0, 0.53, 0], kind: "porcelain" })
  );
}

export const Component = SuctionFlask;
export default SuctionFlask;
