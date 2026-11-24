import { P, grp } from "../../_shared/lab-kit.js";

export function ForceSensor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 4.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [-0.1, 0, 0] },
      P.box([0.16, 0.3, 0.12], { at: [0, 0.16, 0], kind: "darkIron" }),
      P.box([0.14, 0.12, 0.02], { at: [0, 0.2, 0.062], kind: "black" }),
      P.box([0.1, 0.05, 0.006], { at: [0, 0.21, 0.075], kind: "green" }),
      P.box([0.13, 0.05, 0.015], { at: [0, 0.1, 0.06], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.08, 16], { at: [0, 0.31, 0], kind: "steel" }),
      P.tor([0.045, 0.009, 8, 24, Math.PI], { at: [0, 0.37, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.02, 8], { at: [0, 0.42, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.14, 12], { at: [0, 0.05, 0], kind: "steel" }),
      P.cyl([0.045, 0.045, 0.04, 16], { at: [0, 0.33, 0], kind: "red" }),
      P.cyl([0.005, 0.005, 0.4, 8], { at: [0.1, 0.12, -0.02], rot: [0.4, 0, 0.3], kind: "black" })
    )
  );
}

export const Component = ForceSensor;
export default ForceSensor;
