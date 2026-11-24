import { P, grp } from "../../_shared/lab-kit.js";

export function Photogate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, blocked = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.34, 0.04, 0.22], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.035, 0.045, 0.62, 20], { at: [0, 0.33, 0], kind: "aluminum" }),
    P.box([0.3, 0.06, 0.08], { at: [0.12, 0.66, 0], kind: "bakelite" }),
    P.box([0.06, 0.24, 0.08], { at: [0, 0.54, 0], kind: "bakelite" }),
    P.box([0.06, 0.2, 0.08], { at: [0.24, 0.54, 0], kind: "bakelite" }),
    P.cyl([0.026, 0.026, 0.02, 20], { at: [0.025, 0.5, 0.045], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cyl([0.026, 0.026, 0.02, 20], { at: [0.215, 0.5, 0.045], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.008, 0.008, 0.19, 10], { at: [0.12, 0.5, 0.045], rot: [0, 0, Math.PI / 2], kind: blocked ? "darkIron" : "red", opacity: 0.55 }),
    P.sph([0.014, 12, 10], { at: [0.12, 0.66, 0.05], kind: blocked ? "red" : "green" }),
    P.cyl([0.03, 0.03, 0.05, 12], { at: [-0.14, 0.05, 0.09], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = Photogate;
export default Photogate;
