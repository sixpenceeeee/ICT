import { P, grp } from "../../_shared/lab-kit.js";

export function Multimeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1.5, range = 10, mode = "DCV", ...rest }) {
  const ratio = Math.max(0, Math.min(1, value / range));
  const angle = -Math.PI * 0.42 + ratio * Math.PI * 0.84;
  const ticks = Array.from({ length: 21 }, (_, i) => {
    const a = -Math.PI * 0.42 + (i / 20) * Math.PI * 0.84;
    return P.box([0.008, 0.004, i % 5 === 0 ? 0.045 : 0.026], {
      key: "mt" + i,
      at: [Math.sin(a) * 0.21, 0.011, Math.cos(a) * 0.21],
      rot: [0, a, 0],
      kind: "black",
    });
  });
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [-0.16, 0, 0] },
      P.box([0.66, 0.9, 0.3], { at: [0, 0.45, 0], kind: "bakelite" }),
      P.box([0.6, 0.42, 0.02], { at: [0, 0.66, 0.152], kind: "ivory" }),
      P.cyl([0.04, 0.04, 0.02, 24], { at: [0, 0.44, 0.155], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.01, 0.2, 0.006], { at: [0, 0.53, 0.163], rot: [0, 0, -angle], kind: "deepRed" }),
      P.cyl([0.075, 0.075, 0.05, 32], { at: [0, 0.32, 0.17], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.box([0.03, 0.012, 0.09], { at: [0, 0.33, 0.196], rot: [0, 0, Math.PI * 0.25], kind: "ivory" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [-0.18, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [0.0, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
      P.cyl([0.03, 0.03, 0.05, 20], { at: [0.18, 0.16, 0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
      ticks,
      P.box([0.3, 0.05, 0.01], { at: [0, 0.84, 0.152], kind: "ivory" }),
      grp(
        { position: [0, 0.03, 0.2] },
        P.tor([0.12, 0.012, 8, 32, Math.PI * 1.2], { at: [0, 0.05, 0], rot: [Math.PI / 2, 0.4, 0], kind: "red" }),
        P.tor([0.12, 0.012, 8, 32, Math.PI * 1.2], { at: [0, 0.02, 0], rot: [Math.PI / 2, -0.5, 0], kind: "black" })
      ),
      grp({ position: [0.0, 0.88, 0.0] }, P.box([0.66, 0.06, 0.3], { at: [0, 0, 0], kind: "bakelite" }))
    )
  );
}

export const Component = Multimeter;
export default Multimeter;
