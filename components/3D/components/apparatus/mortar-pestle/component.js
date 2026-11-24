import { P, grp } from "../../_shared/lab-kit.js";

export function MortarPestle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, grind = 0.3, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.26, 0.17, 0.2, 40, 1, true], { at: [0, 0.1, 0], kind: "porcelain" }),
    P.disc([0.17, 40], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.23, 0.2, 0.16, 40, 1, true], { at: [0, 0.1, 0], kind: "ivory" }),
    P.tor([0.26, 0.016, 8, 40], { at: [0, 0.2, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.19, 0.19, 0.02, 36], { at: [0, 0.05, 0], kind: "sand" }),
    grp(
      { position: [0.05, 0.2, 0], rotation: [0, 0, -0.36 + grind * 0.2] },
      P.cyl([0.024, 0.03, 0.34, 20], { at: [0, 0.15, 0], kind: "porcelain" }),
      P.sph([0.045, 20, 16], { at: [0, 0.32, 0], kind: "porcelain" }),
      P.sph([0.035, 18, 14], { at: [0, -0.02, 0], kind: "porcelain" })
    )
  );
}

export const Component = MortarPestle;
export default MortarPestle;
