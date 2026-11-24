import { P, grp } from "../../_shared/lab-kit.js";

export function Electromagnet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, turns = 300, powered = true, ...rest }) {
  const coil = P.cyl([0.13, 0.13, 0.32, 32], { kind: powered ? "copper" : "copper", material: undefined });
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.12, 0.5, 0.14], { at: [-0.16, 0.3, 0], kind: "darkIron" }),
    P.box([0.12, 0.5, 0.14], { at: [0.16, 0.3, 0], kind: "darkIron" }),
    P.box([0.44, 0.12, 0.14], { at: [0, 0.08, 0], kind: "darkIron" }),
    grp(
      { position: [-0.16, 0.32, 0] },
      P.cyl([0.135, 0.135, 0.3, 32], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: Math.max(6, Math.min(16, Math.round(turns / 40))) }, (_, i) =>
        P.tor([0.137, 0.008, 6, 24], { key: "cw" + i, at: [0, -0.14 + (i / Math.max(1, Math.min(16, Math.round(turns / 40)) - 1)) * 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    grp(
      { position: [0.16, 0.32, 0] },
      P.cyl([0.135, 0.135, 0.3, 32], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: Math.max(6, Math.min(16, Math.round(turns / 40))) }, (_, i) =>
        P.tor([0.137, 0.008, 6, 24], { key: "cc" + i, at: [0, -0.14 + (i / Math.max(1, Math.min(16, Math.round(turns / 40)) - 1)) * 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    P.box([0.5, 0.07, 0.16], { at: [0, 0.57, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.2, 16], { at: [0, 0.7, 0], kind: "steel" }),
    P.tor([0.06, 0.016, 8, 24, Math.PI], { at: [0, 0.8, 0], rot: [0, 0, 0], kind: "steel" }),
    powered && P.sph([0.03, 12, 10], { at: [-0.5, 0.45, 0], kind: "red" }),
    powered && P.sph([0.03, 12, 10], { at: [0.5, 0.45, 0], kind: "black" })
  );
}

export const Component = Electromagnet;
export default Electromagnet;
