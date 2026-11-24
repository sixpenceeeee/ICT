import { P, grp } from "../../_shared/lab-kit.js";

export function GlassBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ior = 1.5, beam = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.86, 0.34, 0.38], { at: [0, 0.17, 0], kind: "glass" }),
    P.box([0.88, 0.006, 0.4], { at: [0, 0.341, 0], kind: "glass", opacity: 0.5 }),
    P.box([0.3, 0.004, 0.34], { at: [-0.2, 0.345, 0], kind: "ivory", opacity: 0.75 }),
    beam && P.cyl([0.006, 0.006, 0.4, 8], { at: [-0.62, 0.19, 0.12], rot: [0, 0.5, Math.PI / 2], kind: "red", opacity: 0.75 }),
    beam && P.cyl([0.006, 0.006, 0.36, 8], { at: [0.2, 0.12, -0.05], rot: [0, -0.35, Math.PI / 2], kind: "red", opacity: 0.4 }),
    P.disc([0.5, 48], { at: [-0.2, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "white", opacity: 0.65 }),
    ior > 1.8 && P.box([0.02, 0.02, 0.02], { at: [0.3, 0.36, 0.1], kind: "deepRed" })
  );
}

export const Component = GlassBlock;
export default GlassBlock;
