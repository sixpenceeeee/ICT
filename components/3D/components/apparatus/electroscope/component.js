import { P, grp } from "../../_shared/lab-kit.js";

export function Electroscope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, charge = 0.4, grounded = false, ...rest }) {
  const spread = Math.max(0, Math.min(1, charge)) * 0.55;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.19, 0.04, 36], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.14, 0.14, 0.3, 40, 1, true], { at: [0, 0.21, 0], kind: "glass" }),
    P.disc([0.14, 40], { at: [0, 0.065, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.14, 0.008, 6, 40], { at: [0, 0.36, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.055, 0.055, 0.02, 24], { at: [0, 0.37, 0], kind: "bakelite" }),
    P.cyl([0.008, 0.008, 0.2, 12], { at: [0, 0.47, 0], kind: "brass" }),
    P.sph([0.048, 20, 16], { at: [0, 0.59, 0], kind: "brass" }),
    P.box([0.014, 0.17, 0.003], { at: [0, 0.28, 0], rot: [0, 0, spread], kind: "gold" }),
    P.box([0.014, 0.17, 0.003], { at: [0, 0.28, 0], rot: [0, 0, -spread], kind: "gold" }),
    P.cyl([0.012, 0.012, 0.03, 12], { at: [0, 0.375, 0], kind: "brass" }),
    grounded && P.cyl([0.004, 0.004, 0.34, 8], { at: [0.2, 0.42, 0], rot: [0, 0, Math.PI / 2], kind: "copper" }),
    grounded && P.sph([0.02, 12, 10], { at: [0.37, 0.42, 0], kind: "copper" })
  );
}

export const Component = Electroscope;
export default Electroscope;
