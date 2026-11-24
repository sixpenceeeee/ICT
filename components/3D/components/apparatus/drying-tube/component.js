import { P, grp } from "../../_shared/lab-kit.js";

export function DryingTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, granules = 14, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.075, 0.075, 0.62, 28, 1, true], { at: [0, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.1, 28, 18], { at: [0, 0.34, 0], scl: [1.5, 1, 1], kind: "glass" }),
    P.cyl([0.045, 0.045, 0.1, 22], { at: [-0.33, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    P.cyl([0.045, 0.045, 0.1, 22], { at: [0.33, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "rubber" }),
    P.cyl([0.018, 0.018, 0.3, 14], { at: [-0.46, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.24, 14], { at: [0.44, 0.34, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    Array.from({ length: Math.max(4, Math.min(24, Math.round(granules))) }, (_, i) =>
      P.sph([0.018, 10, 8], {
        key: "gd" + i,
        at: [-0.24 + i * 0.024, 0.34 + Math.sin(i * 2.1) * 0.03, Math.cos(i * 1.7) * 0.03],
        kind: i % 2 === 0 ? "sand" : "ivory",
      })
    )
  );
}

export const Component = DryingTube;
export default DryingTube;
