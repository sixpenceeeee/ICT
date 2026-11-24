import { P, grp } from "../../_shared/lab-kit.js";

export function Telescope({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.35, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    [0, 2, 4].map((k) =>
      P.cyl([0.02, 0.028, 0.72, 14], {
        key: "leg" + k,
        at: [Math.sin((k / 3) * Math.PI * 2) * 0.22, 0.35, Math.cos((k / 3) * Math.PI * 2) * 0.22],
        rot: [Math.cos((k / 3) * Math.PI * 2) * 0.42, 0, -Math.sin((k / 3) * Math.PI * 2) * 0.42],
        kind: "aluminum",
      })
    ),
    P.cyl([0.05, 0.05, 0.08, 20], { at: [0, 0.72, 0], kind: "darkIron" }),
    grp(
      { position: [0, 0.84, 0], rotation: [tilt, 0, 0] },
      P.cyl([0.11, 0.11, 0.9, 32], { at: [0, 0.12, 0], rot: [Math.PI / 2, 0, 0], kind: "white" }),
      P.cyl([0.115, 0.115, 0.06, 32], { at: [0, 0.12, 0.46], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.118, 0.118, 0.02, 32], { at: [0, 0.12, 0.49], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.4 }),
      P.cyl([0.045, 0.045, 0.16, 24], { at: [0, 0.12, -0.52], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.05, 0.05, 0.05, 24], { at: [0, 0.12, -0.6], rot: [Math.PI / 2, 0, 0], kind: "aluminum" }),
      P.cyl([0.032, 0.032, 0.3, 20], { at: [0.12, 0.22, 0.2], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.04, 0.04, 0.02, 20], { at: [0.12, 0.22, 0.36], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
      P.box([0.05, 0.26, 0.05], { at: [0.14, 0.0, 0.05], kind: "darkIron" }),
      P.cyl([0.07, 0.07, 0.06, 24], { at: [-0.14, 0.02, -0.06], rot: [0, 0, Math.PI / 2], kind: "steel" })
    )
  );
}

export const Component = Telescope;
export default Telescope;
