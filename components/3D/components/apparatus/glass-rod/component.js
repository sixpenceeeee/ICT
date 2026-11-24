import { P, grp } from "../../_shared/lab-kit.js";

export function GlassRod({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.7, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cap([0.014, Math.max(0.2, length), 8, 16], { at: [0, 0.016, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.018, 16, 12], { at: [-length / 2, 0.016, 0], kind: "glass" }),
    P.sph([0.018, 16, 12], { at: [length / 2, 0.016, 0], kind: "glass" }),
    P.box([length, 0.004, 0.08], { at: [0, 0.002, 0], kind: "white", opacity: 0.3 })
  );
}

export const Component = GlassRod;
export default GlassRod;
