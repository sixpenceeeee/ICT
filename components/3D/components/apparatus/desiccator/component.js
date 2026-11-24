import { P, grp } from "../../_shared/lab-kit.js";

export function Desiccator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, covered = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.26, 0.05, 44], { at: [0, 0.025, 0], kind: "glass" }),
    P.cyl([0.24, 0.24, 0.18, 44, 1, true], { at: [0, 0.14, 0], kind: "glass" }),
    P.disc([0.24, 44], { at: [0, 0.045, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.2, 0.2, 0.012, 40], { at: [0, 0.16, 0], kind: "porcelain" }),
    Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const rr = i % 2 === 0 ? 0.08 : 0.15;
      return P.cyl([0.012, 0.012, 0.02, 8], { key: "dh" + i, at: [Math.sin(a) * rr, 0.163, Math.cos(a) * rr], kind: "black" });
    }),
    P.cyl([0.22, 0.22, 0.02, 44], { at: [0, 0.075, 0], kind: "sand" }),
    covered && P.cyl([0.25, 0.25, 0.12, 44, 1, true], { at: [0, 0.29, 0], kind: "glass" }),
    covered && P.sph([0.25, 44, 16, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.35, 0], kind: "glass" }),
    covered && P.tor([0.25, 0.01, 6, 44], { at: [0, 0.35, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    covered && P.sph([0.045, 20, 14], { at: [0, 0.6, 0], kind: "glass" }),
    covered && P.tor([0.25, 0.01, 6, 44], { at: [0, 0.23, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = Desiccator;
export default Desiccator;
