import { P, grp } from "../../_shared/lab-kit.js";

export function ThistleFunnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.5, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.016, 0.016, length, 20, 1, true], { at: [0, 0.12 + length / 2, 0], kind: "glass" }),
    P.sph([0.085, 28, 20], { at: [0, 0.12 + length + 0.05, 0], kind: "glass" }),
    P.cyl([0.085, 0.2, 0.2, 40, 1, true], { at: [0, 0.12 + length + 0.2, 0], kind: "glass" }),
    P.tor([0.2, 0.012, 8, 40], { at: [0, 0.12 + length + 0.3, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 20], { at: [0, 0.06, 0], kind: "glass" }),
    P.box([0.4, 0.02, 0.24], { at: [0, 0.01, 0], kind: "white", opacity: 0.4 })
  );
}

export const Component = ThistleFunnel;
export default ThistleFunnel;
