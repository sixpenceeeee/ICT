import { P, grp } from "../../_shared/lab-kit.js";

export function Pipette({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, volume = 10, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.012, 0.012, 0.34, 18, 1, true], { at: [0, 0.17, 0], kind: "glass" }),
    P.sph([0.05, 28, 18], { at: [0, 0.3, 0], scl: [1, 1.5, 1], kind: "glass" }),
    P.cyl([0.012, 0.012, 0.18, 18, 1, true], { at: [0, 0.44, 0], kind: "glass" }),
    P.cone([0.012, 0.05, 14], { at: [0, 0.03, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.tor([0.014, 0.003, 6, 20], { at: [0, 0.52, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cyl([0.011, 0.011, 0.14, 16], { at: [0, 0.13, 0], kind: "water", opacity: 0.7 }),
    P.box([0.12, 0.006, 0.06], { at: [0, 0.004, 0], kind: "white", opacity: 0.4 }),
    volume >= 25 && P.tor([0.052, 0.006, 6, 24], { at: [0, 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" })
  );
}

export const Component = Pipette;
export default Pipette;
