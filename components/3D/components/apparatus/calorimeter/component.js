import { P, grp } from "../../_shared/lab-kit.js";

export function Calorimeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 0.6, temperature = 42, ...rest }) {
  const lv = Math.max(0, Math.min(0.8, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.26, 0.26, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.24, 0.24, 0.3, 44, 1, true], { at: [0, 0.19, 0], kind: "chrome" }),
    P.disc([0.24, 44], { at: [0, 0.045, 0], rot: [-Math.PI / 2, 0, 0], kind: "chrome" }),
    P.cyl([0.21, 0.21, 0.26, 40, 1, true], { at: [0, 0.19, 0], kind: "chrome" }),
    P.disc([0.21, 40], { at: [0, 0.065, 0], rot: [-Math.PI / 2, 0, 0], kind: "chrome" }),
    lv > 0 && P.cyl([0.2, 0.2, lv * 0.24, 38], { at: [0, 0.07 + (lv * 0.24) / 2, 0], kind: "water", opacity: 0.65 }),
    P.cyl([0.255, 0.255, 0.03, 44], { at: [0, 0.35, 0], kind: "bakelite" }),
    P.cyl([0.03, 0.03, 0.05, 18], { at: [0.09, 0.38, 0], kind: "bakelite" }),
    P.cyl([0.02, 0.02, 0.05, 16], { at: [-0.09, 0.38, 0], kind: "bakelite" }),
    P.cyl([0.008, 0.008, 0.34, 10], { at: [-0.09, 0.42, 0], kind: "glass" }),
    P.sph([0.016, 14, 10], { at: [-0.09, 0.26, 0], kind: "red" }),
    P.tor([0.04, 0.005, 6, 24], { at: [0.09, 0.36, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    P.cyl([0.006, 0.006, 0.3, 8], { at: [0.09, 0.48, 0], kind: "steel" }),
    P.tor([0.05, 0.006, 6, 24, Math.PI * 1.4], { at: [0.09, 0.2, 0], rot: [Math.PI / 2, 0, 0.3], kind: "steel" }),
    temperature > 60 && P.sph([0.02, 10, 8], { at: [0.16, 0.4, 0.08], kind: "white", opacity: 0.3 })
  );
}

export const Component = Calorimeter;
export default Calorimeter;
