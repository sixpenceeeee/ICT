import { P, grp } from "../../_shared/lab-kit.js";

export function BuchnerFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.2, 0.2, 0.1, 40, 1, true], { at: [0, 0.32, 0], kind: "porcelain" }),
    P.cyl([0.2, 0.12, 0.1, 40, 1, true], { at: [0, 0.22, 0], kind: "porcelain" }),
    P.disc([0.19, 40], { at: [0, 0.27, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return P.cyl([0.012, 0.012, 0.008, 10], { key: "hole" + i, at: [Math.sin(a) * 0.12, 0.275, Math.cos(a) * 0.12], kind: "black" });
    }),
    P.cyl([0.035, 0.035, 0.16, 20], { at: [0, 0.12, 0], kind: "porcelain" }),
    P.tor([0.2, 0.012, 6, 40], { at: [0, 0.37, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.cyl([0.16, 0.16, 0.02, 36], { at: [0, 0.34, 0], kind: "ivory", opacity: 0.85 })
  );
}

export const Component = BuchnerFunnel;
export default BuchnerFunnel;
