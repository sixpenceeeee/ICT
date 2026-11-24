import { P, grp } from "../../_shared/lab-kit.js";

export function Incubator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, open = false, shelves = 2, ...rest }) {
  const n = Math.max(1, Math.min(4, Math.round(shelves)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.64, 0.72, 0.5], { at: [0, 0.38, 0], kind: "white" }),
    P.box([0.6, 0.62, 0.02], { at: [0, 0.4, 0.25], kind: "black" }),
    open
      ? grp(
          { position: [-0.3, 0.4, 0.24], rotation: [0, -1.2, 0] },
          P.box([0.58, 0.62, 0.03], { at: [0.29, 0, 0], kind: "steel" }),
          P.box([0.42, 0.44, 0.012], { at: [0.29, 0, 0.022], kind: "frostedGlass", opacity: 0.5 }),
          P.cyl([0.012, 0.012, 0.16, 10], { at: [0.54, 0, 0.05], rot: [0, 0, Math.PI / 2], kind: "steel" })
        )
      : grp(
          { position: [0, 0.4, 0.252] },
          P.box([0.58, 0.62, 0.03], { kind: "steel" }),
          P.box([0.42, 0.44, 0.012], { at: [0, 0, 0.022], kind: "frostedGlass", opacity: 0.55 }),
          P.cyl([0.012, 0.012, 0.16, 10], { at: [0.26, 0, 0.05], rot: [0, 0, Math.PI / 2], kind: "steel" })
        ),
    Array.from({ length: n }, (_, i) =>
      P.box([0.54, 0.02, 0.42], { key: "shelf" + i, at: [0, 0.2 + i * 0.2, 0], kind: "aluminum" })
    ),
    Array.from({ length: n }, (_, i) =>
      P.box([0.14, 0.05, 0.14], { key: "dish" + i, at: [-0.12 + i * 0.2, 0.23 + i * 0.2, 0.04], kind: "glass", opacity: 0.5 })
    ),
    P.box([0.26, 0.12, 0.02], { at: [0.14, 0.66, 0.252], kind: "darkIron" }),
    P.box([0.16, 0.05, 0.006], { at: [0.14, 0.68, 0.265], kind: "green" }),
    Array.from({ length: 3 }, (_, i) =>
      P.cyl([0.014, 0.014, 0.014, 12], { key: "btn" + i, at: [0.02 + i * 0.05, 0.63, 0.265], rot: [Math.PI / 2, 0, 0], kind: "black" })
    ),
    [0, 1, 2, 3].map((k) =>
      P.cyl([0.02, 0.024, 0.05, 12], {
        key: "foot" + k,
        at: [(k % 2 === 0 ? -0.24 : 0.24), 0.025, k < 2 ? -0.18 : 0.18],
        kind: "rubber",
      })
    )
  );
}

export const Component = Incubator;
export default Incubator;
