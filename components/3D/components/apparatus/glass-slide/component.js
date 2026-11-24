import { P, grp } from "../../_shared/lab-kit.js";

export function GlassSlide({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, specimen = true, coverslip = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.76, 0.012, 0.26], { at: [0, 0.006, 0], kind: "glass" }),
    P.box([0.74, 0.002, 0.24], { at: [0, 0.013, 0], kind: "glass", opacity: 0.35 }),
    specimen && P.cyl([0.045, 0.045, 0.004, 28], { at: [-0.04, 0.015, 0], kind: "water", color: "#d98fb0", opacity: 0.8 }),
    specimen && P.sph([0.012, 12, 10], { at: [-0.06, 0.018, 0.02], kind: "water", color: "#b04f80" }),
    specimen && P.sph([0.009, 12, 10], { at: [-0.02, 0.018, -0.03], kind: "water", color: "#7a9b4a" }),
    coverslip && P.box([0.18, 0.004, 0.18], { at: [-0.04, 0.021, 0], kind: "glass", opacity: 0.5 }),
    P.box([0.76, 0.002, 0.012], { at: [0, 0.0135, 0.12], kind: "white", opacity: 0.5 })
  );
}

export const Component = GlassSlide;
export default GlassSlide;
