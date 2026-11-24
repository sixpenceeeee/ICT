import { P, grp } from "../../_shared/lab-kit.js";

export function Spectrometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.7, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.32, 0.05, 48], { at: [0, 0.025, 0], kind: "castIron" }),
    P.cyl([0.28, 0.28, 0.015, 48], { at: [0, 0.058, 0], kind: "ivory" }),
    Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return P.box([0.004, 0.004, 0.03], { key: "sp" + i, at: [Math.sin(a) * 0.255, 0.068, Math.cos(a) * 0.255], rot: [0, a, 0], kind: "black" });
    }),
    P.cyl([0.04, 0.045, 0.09, 20], { at: [0, 0.1, 0], kind: "brass" }),
    P.cyl([0.1, 0.1, 0.014, 36], { at: [0, 0.15, 0], kind: "brass" }),
    P.cyl([0.055, 0.055, 0.07, 3], { at: [0, 0.19, 0], kind: "clear" }),
    grp(
      { position: [-0.25, 0.19, 0] },
      P.cyl([0.03, 0.03, 0.3, 20], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.cyl([0.034, 0.034, 0.03, 20], { at: [0.15, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.box([0.006, 0.06, 0.02], { at: [0.165, 0, 0], kind: "ivory" }),
      P.box([0.03, 0.05, 0.05], { at: [-0.14, -0.06, 0], kind: "brass" })
    ),
    grp(
      { position: [0, 0.19, 0], rotation: [0, angle, 0] },
      P.cyl([0.03, 0.03, 0.32, 20], { at: [0.25, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.cyl([0.022, 0.022, 0.06, 18], { at: [0.44, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.03, 18], { at: [0.48, 0, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
      P.box([0.3, 0.012, 0.03], { at: [0.16, -0.05, 0], kind: "brass" })
    ),
    P.box([0.1, 0.012, 0.03], { at: [0, 0.07, 0.24], kind: "brass" })
  );
}

export const Component = Spectrometer;
export default Spectrometer;
