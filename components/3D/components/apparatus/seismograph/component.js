import { P, grp } from "../../_shared/lab-kit.js";

export function Seismograph({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, swing = 0.2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.06, 0.5], { at: [0, 0.03, 0], kind: "castIron" }),
    P.box([0.08, 0.9, 0.1], { at: [-0.3, 0.48, -0.16], kind: "darkIron" }),
    P.box([0.08, 0.9, 0.1], { at: [0.3, 0.48, -0.16], kind: "darkIron" }),
    P.box([0.7, 0.08, 0.12], { at: [0, 0.9, -0.16], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.5, 10], { at: [0, 0.66, -0.05], kind: "steel" }),
    grp(
      { position: [0, 0.4, -0.05], rotation: [0, 0, swing] },
      P.cyl([0.09, 0.09, 0.05, 24], { at: [0, 0.04, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.012, 0.012, 0.34, 10], { at: [0, 0.22, 0], kind: "steel" }),
      P.box([0.012, 0.02, 0.24], { at: [0.1, 0.06, 0.1], rot: [0, 0.3, 0], kind: "deepRed" })
    ),
    P.cyl([0.18, 0.18, 0.34, 36], { at: [0, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.185, 0.185, 0.3, 36, 1, true], { at: [0, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "ivory", opacity: 0.65 }),
    Array.from({ length: 5 }, (_, i) =>
      P.tor([0.186, 0.004, 6, 32], { key: "sgr" + i, at: [-0.1 + i * 0.05, 0.26, 0.12], rot: [0, Math.PI / 2, 0], kind: "black", opacity: 0.4 })
    ),
    P.cyl([0.012, 0.012, 0.5, 10], { at: [0.34, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.box([0.1, 0.1, 0.05], { at: [0.56, 0.26, 0.12], kind: "darkIron" })
  );
}

export const Component = Seismograph;
export default Seismograph;
