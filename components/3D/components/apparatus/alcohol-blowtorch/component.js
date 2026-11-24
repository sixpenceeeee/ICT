import { P, grp } from "../../_shared/lab-kit.js";

export function AlcoholBlowtorch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = true, flameSize = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.18, 0.2, 0.14, 36], { at: [0, 0.07, 0], kind: "brass" }),
    P.cyl([0.16, 0.16, 0.02, 36], { at: [0, 0.145, 0], kind: "brass" }),
    P.cyl([0.05, 0.05, 0.06, 24], { at: [0, 0.18, 0], kind: "brass" }),
    P.cyl([0.032, 0.045, 0.2, 20], { at: [0, 0.31, 0], kind: "brass" }),
    P.tor([0.045, 0.012, 8, 24], { at: [0, 0.21, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.05, 0.05, 0.02, 20], { at: [0, 0.42, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.1, 10], { at: [0.14, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.04, 16], { at: [0.2, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "bakelite" }),
    P.cyl([0.01, 0.01, 0.14, 8], { at: [-0.2, 0.24, 0], kind: "brass" }),
    on && P.cone([0.05 * flameSize, 0.2 * flameSize, 20], { at: [0, 0.52 + 0.09 * flameSize, 0], kind: "orange", opacity: 0.55 }),
    on && P.cone([0.026 * flameSize, 0.13 * flameSize, 16], { at: [0, 0.55 + 0.055 * flameSize, 0], kind: "bulbOn", opacity: 0.8 }),
    P.disc([0.24, 36], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.3 })
  );
}

export const Component = AlcoholBlowtorch;
export default AlcoholBlowtorch;
