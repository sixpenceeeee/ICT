import { P, grp } from "../../_shared/lab-kit.js";

export function DpdtSwitch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, position = 0, ...rest }) {
  const swing = position === 0 ? -0.5 : position === 1 ? 0 : 0.5;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.44, 0.06, 0.26], { at: [0, 0.03, 0], kind: "bakelite" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [-0.17, 0.12, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [0.17, 0.12, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.08, 16], { at: [0, 0.11, -0.08], kind: "brass" }),
    P.box([0.3, 0.018, 0.035], { at: [0, 0.16, 0], rot: [0, swing, 0], kind: "copper" }),
    P.cyl([0.035, 0.035, 0.05, 16], { at: [0, 0.2, 0], kind: "ivory" }),
    P.sph([0.035, 16, 12], { at: [0, 0.23, 0], kind: "red" }),
    P.box([0.02, 0.02, 0.06], { at: [-0.13, 0.09, -0.05], kind: "steel" }),
    P.box([0.02, 0.02, 0.06], { at: [0.13, 0.09, -0.05], kind: "steel" })
  );
}

export const Component = DpdtSwitch;
export default DpdtSwitch;
