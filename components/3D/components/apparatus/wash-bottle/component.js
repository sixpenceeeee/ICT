import { P, grp } from "../../_shared/lab-kit.js";

export function WashBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.6, squeeze = false, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.1, 0.1, 0.3, 32, 1, true], { at: [0, 0.15, 0], kind: "plastic", opacity: 0.55 }),
    P.disc([0.1, 32], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "plastic", opacity: 0.55 }),
    P.cyl([0.096, 0.096, lv * 0.28, 30], { at: [0, 0.01 + (lv * 0.28) / 2, 0], kind: "water", opacity: 0.7 }),
    P.cyl([0.04, 0.04, 0.06, 24], { at: [0, 0.33, 0], kind: "plastic" }),
    P.cyl([0.012, 0.012, 0.2, 14, 1, true], { at: [0, 0.2, 0], kind: "plastic" }),
    P.tor([0.06, 0.012, 8, 28, Math.PI / 2], { at: [0.06, 0.4, 0], rot: [0, 0, Math.PI], kind: "plastic" }),
    P.cyl([0.012, 0.012, 0.16, 14, 1, true], { at: [0.12, 0.44, 0], rot: [0, 0, -Math.PI / 3], kind: "plastic" }),
    P.cone([0.008, 0.04, 12], { at: [0.18, 0.5, 0], rot: [0, 0, -Math.PI / 3], kind: "plastic" }),
    squeeze && P.sph([0.02, 12, 10], { at: [0.22, 0.53, 0], kind: "water", opacity: 0.6 }),
    P.box([0.12, 0.05, 0.006], { at: [0, 0.18, 0.101], kind: "ivory" })
  );
}

export const Component = WashBottle;
export default WashBottle;
