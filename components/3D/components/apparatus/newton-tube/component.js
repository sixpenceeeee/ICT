import { P, grp } from "../../_shared/lab-kit.js";

export function NewtonTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, vacuum = true, inverted = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.66, 0.05, 0.26], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.05, 0.3, 0.2], { at: [-0.24, 0.18, 0], kind: "castIron" }),
    P.box([0.05, 0.3, 0.2], { at: [0.24, 0.18, 0], kind: "castIron" }),
    P.cyl([0.11, 0.11, 1.1, 40, 1, true], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.115, 0.115, 0.04, 40], { at: [-0.53, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.115, 0.115, 0.04, 40], { at: [0.53, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [0.6, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.05, 0.01, 8, 24], { at: [0.62, 0.44, 0], rot: [0, Math.PI / 2, 0], kind: "red" }),
    grp(
      { position: [0, inverted ? 0.38 : 0.52, 0] },
      P.box([0.16, 0.012, 0.06], { at: [0, 0, 0], rot: [0, 0, inverted ? Math.PI : 0], kind: "ivory" }),
      P.box([0.1, 0.008, 0.04], { at: [0.06, 0.012, 0], rot: [0, 0, inverted ? Math.PI : 0], kind: "ivory" }),
      P.cyl([0.035, 0.035, 0.012, 20], { at: [-0.14, -0.02, 0], kind: "brass" }),
      vacuum && P.sph([0.012, 8, 6], { at: [-0.24, 0.02, 0], kind: "white" })
    )
  );
}

export const Component = NewtonTube;
export default NewtonTube;
