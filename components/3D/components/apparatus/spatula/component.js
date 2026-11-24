import { P, grp } from "../../_shared/lab-kit.js";

export function Spatula({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.34, 0.012, 0.03], { at: [0, 0.02, 0], kind: "steel" }),
    P.sph([0.045, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [-0.2, 0.02, 0], scl: [1.3, 0.35, 1], rot: [0, 0, Math.PI], kind: "steel" }),
    P.box([0.08, 0.006, 0.045], { at: [0.2, 0.02, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.08, 12], { at: [0, 0.02, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    P.box([0.02, 0.03, 0.02], { at: [0.27, 0.035, 0], kind: "wood" })
  );
}

export const Component = Spatula;
export default Spatula;
