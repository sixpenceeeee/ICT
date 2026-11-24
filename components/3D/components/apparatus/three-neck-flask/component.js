import { P, grp } from "../../_shared/lab-kit.js";

export function ThreeNeckFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.4, ...rest }) {
  const lv = Math.max(0, Math.min(0.7, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.18, 40, 28], { at: [0, 0.21, 0], kind: "glass" }),
    P.cyl([0.18, 0.1, 0.1, 40, 1, true], { at: [0, 0.07, 0], kind: "glass" }),
    P.disc([0.1, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.04, 0.045, 0.16, 26], { at: [0, 0.42, 0], kind: "glass" }),
    P.tor([0.04, 0.007, 6, 26], { at: [0, 0.5, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    grp(
      { position: [-0.11, 0.36, 0], rotation: [0, 0, 0.7] },
      P.cyl([0.032, 0.036, 0.16, 22], { at: [0, 0.06, 0], kind: "glass" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0, 0.14, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
    ),
    grp(
      { position: [0.11, 0.36, 0], rotation: [0, 0, -0.7] },
      P.cyl([0.032, 0.036, 0.16, 22], { at: [0, 0.06, 0], kind: "glass" }),
      P.tor([0.032, 0.006, 6, 22], { at: [0, 0.14, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
    ),
    lv > 0 && P.sph([0.165, 36, 22], { at: [0, 0.2, 0], scl: [1, 0.9, 1], kind: "water", color: "#e8b84a", opacity: 0.65 }),
    P.cyl([0.03, 0.03, 0.05, 18], { at: [0, 0.5, 0], kind: "rubber" })
  );
}

export const Component = ThreeNeckFlask;
export default ThreeNeckFlask;
