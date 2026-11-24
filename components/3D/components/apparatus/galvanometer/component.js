import { P, grp } from "../../_shared/lab-kit.js";

export function Galvanometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 0.2, ...rest }) {
  const angle = Math.max(-1, Math.min(1, value)) * Math.PI * 0.38;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.5, 0.22], { at: [0, 0.25, 0], kind: "bakelite" }),
    P.box([0.56, 0.36, 0.02], { at: [0, 0.3, 0.115], kind: "ivory" }),
    P.cyl([0.02, 0.02, 0.02, 12], { at: [0, 0.16, 0.125], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.box([0.008, 0.2, 0.006], { at: [0, 0.26, 0.13], rot: [0, 0, angle], kind: "deepRed" }),
    Array.from({ length: 17 }, (_, i) => {
      const a = -Math.PI * 0.38 + (i / 16) * Math.PI * 0.76;
      return P.box([0.007, 0.004, i === 8 ? 0.05 : 0.03], {
        key: "gt" + i,
        at: [Math.sin(a) * 0.19, 0.16 + Math.cos(a) * 0.19, 0.128],
        rot: [0, 0, -a],
        kind: i === 8 ? "deepRed" : "black",
      });
    }),
    P.box([0.2, 0.05, 0.012], { at: [0, 0.44, 0.12], kind: "white" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [-0.18, 0.05, 0.08], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.022, 0.022, 0.05, 14], { at: [0.18, 0.05, 0.08], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = Galvanometer;
export default Galvanometer;
