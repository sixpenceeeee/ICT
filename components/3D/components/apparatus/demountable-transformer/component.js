import { P, grp } from "../../_shared/lab-kit.js";

export function DemountableTransformer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ratio = 0.6, ac = true, ...rest }) {
  const turnsB = 0.12 + Math.max(0, Math.min(1, ratio)) * 0.16;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.78, 0.05, 0.4], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.12, 0.34, 0.26], { at: [-0.24, 0.22, 0], kind: "darkIron" }),
    P.box([0.12, 0.34, 0.26], { at: [0.24, 0.22, 0], kind: "darkIron" }),
    P.box([0.6, 0.1, 0.26], { at: [0, 0.44, 0], kind: "darkIron" }),
    P.box([0.6, 0.1, 0.26], { at: [0, 0.02, 0], kind: "darkIron" }),
    grp(
      { position: [-0.1, 0.23, 0] },
      P.cyl([0.12, 0.12, 0.3, 28], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: 5 }, (_, i) =>
        P.tor([0.122, 0.006, 6, 28], { key: "ca" + i, at: [0, -0.12 + i * 0.06, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    grp(
      { position: [0.12, 0.23, 0] },
      P.cyl([0.14, 0.14, turnsB, 28], { at: [0, 0, 0], kind: "copper" }),
      Array.from({ length: 6 }, (_, i) =>
        P.tor([0.142, 0.006, 6, 28], { key: "cb" + i, at: [0, -turnsB / 2 + (i / 5) * turnsB, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" })
      )
    ),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.3, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.3, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [0.3, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [0.3, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    ac && P.box([0.14, 0.02, 0.08], { at: [0, 0.06, 0.2], kind: "ivory" })
  );
}

export const Component = DemountableTransformer;
export default DemountableTransformer;
