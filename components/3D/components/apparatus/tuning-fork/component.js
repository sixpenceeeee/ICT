import { P, grp } from "../../_shared/lab-kit.js";

export function TuningFork({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ringing = true, ...rest }) {
  const amp = ringing ? 0.012 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.42, 0.22, 0.24], { at: [0, 0.11, 0], kind: "darkWood" }),
    P.cyl([0.06, 0.06, 0.02, 20], { at: [0, 0.22, 0], kind: "black" }),
    P.cyl([0.03, 0.03, 0.16, 20], { at: [0, 0.31, 0], kind: "steel" }),
    P.box([0.16, 0.05, 0.05], { at: [0, 0.39, 0], kind: "steel" }),
    P.box([0.035, 0.42, 0.05], { at: [-0.07 - amp, 0.59, 0], kind: "steel" }),
    P.box([0.035, 0.42, 0.05], { at: [0.07 + amp, 0.59, 0], kind: "steel" }),
    P.sph([0.022, 12, 10], { at: [-0.07 - amp, 0.8, 0], kind: "steel" }),
    P.sph([0.022, 12, 10], { at: [0.07 + amp, 0.8, 0], kind: "steel" }),
    ringing && P.tor([0.13, 0.004, 6, 40], { at: [0, 0.66, 0], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.25 })
  );
}

export const Component = TuningFork;
export default TuningFork;
