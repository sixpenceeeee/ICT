import { P, grp } from "../../_shared/lab-kit.js";

export function VernierCaliper({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 2.46, ...rest }) {
  const shift = Math.max(0, Math.min(15, reading)) * 0.1;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.7, 0.05, 0.13], { at: [0, 0.06, 0], kind: "steel" }),
    P.box([1.66, 0.006, 0.1], { at: [0, 0.088, 0], kind: "ivory" }),
    Array.from({ length: 31 }, (_, i) =>
      P.box([0.005, 0.004, i % 10 === 0 ? 0.06 : i % 5 === 0 ? 0.04 : 0.025], {
        key: "ms" + i,
        at: [-0.8 + i * 0.053, 0.092, 0.02],
        kind: "black",
      })
    ),
    grp(
      { position: [-0.8, 0.06, 0] },
      P.box([0.05, 0.26, 0.13], { at: [0, 0.09, 0], kind: "steel" }),
      P.box([0.12, 0.05, 0.13], { at: [0.06, 0.2, 0], kind: "steel" }),
      P.box([0.1, 0.16, 0.11], { at: [0.03, -0.02, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.8 + shift, 0.06, 0] },
      P.box([0.26, 0.07, 0.14], { at: [0, 0.02, 0], kind: "chrome" }),
      P.box([0.22, 0.005, 0.11], { at: [0, 0.058, 0], kind: "ivory" }),
      Array.from({ length: 11 }, (_, i) =>
        P.box([0.004, 0.004, i % 5 === 0 ? 0.05 : 0.03], { key: "vs" + i, at: [-0.09 + i * 0.018, 0.062, 0.02], kind: "black" })
      ),
      P.box([0.05, 0.2, 0.13], { at: [0.04, 0.1, 0], kind: "chrome" }),
      P.box([0.12, 0.05, 0.13], { at: [0.1, 0.2, 0], kind: "chrome" }),
      P.box([0.1, 0.16, 0.11], { at: [0.07, -0.02, 0], kind: "chrome" }),
      P.cyl([0.05, 0.05, 0.03, 24], { at: [0.02, 0.075, 0.09], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.cyl([0.012, 0.012, 0.9, 12], { at: [0.55, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.box([0.05, 0.1, 0.05], { at: [1.0, 0.06, 0], kind: "chrome" })
  );
}

export const Component = VernierCaliper;
export default VernierCaliper;
