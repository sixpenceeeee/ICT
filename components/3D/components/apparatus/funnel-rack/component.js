import { P, grp } from "../../_shared/lab-kit.js";

export function FunnelRack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rings = 2, ...rest }) {
  const n = Math.max(1, Math.min(3, Math.round(rings)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.46, 0.04, 0.3], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.box([0.06, 0.8, 0.06], { at: [-0.16, 0.42, 0], kind: "darkWood" }),
    Array.from({ length: n }, (_, i) =>
      grp(
        { key: "ring" + i, position: [0, 0.3 + i * 0.26, 0] },
        P.tor([0.1, 0.01, 8, 32], { at: [0.03, 0, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
        P.box([0.16, 0.02, 0.02], { at: [-0.02, 0, 0], kind: "steel" })
      )
    ),
    P.cyl([0.07, 0.05, 0.14, 24], { at: [0.03, 0.4, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.12, 12], { at: [0.03, 0.3, 0], kind: "glass" })
  );
}

export const Component = FunnelRack;
export default FunnelRack;
