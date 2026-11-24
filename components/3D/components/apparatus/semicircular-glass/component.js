import { P, grp } from "../../_shared/lab-kit.js";

export function SemicircularGlass({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.6, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.62, 0.62, 0.02, 64], { at: [0, 0.01, 0], kind: "white" }),
    Array.from({ length: 37 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return P.box([0.005, 0.004, i % 3 === 0 ? 0.07 : 0.035], {
        key: "pt" + i,
        at: [Math.sin(a) * 0.55, 0.022, Math.cos(a) * 0.55],
        rot: [0, a, 0],
        kind: "black",
      });
    }),
    P.cyl([0.4, 0.4, 0.12, 48, 1, false, 0, Math.PI], { at: [0, 0.08, 0], kind: "glass" }),
    P.box([0.8, 0.12, 0.012], { at: [0, 0.08, 0], kind: "glass" }),
    P.cyl([0.006, 0.006, 0.62, 8], { at: [-0.31, 0.15, 0.18], rot: [0, angle, Math.PI / 2], kind: "red", opacity: 0.8 }),
    P.cyl([0.006, 0.006, 0.4, 8], { at: [0.16, 0.1, -0.16], rot: [0, angle * 0.5, Math.PI / 2], kind: "red", opacity: 0.45 })
  );
}

export const Component = SemicircularGlass;
export default SemicircularGlass;
