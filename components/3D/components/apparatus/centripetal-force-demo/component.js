import { P, grp } from "../../_shared/lab-kit.js";

export function CentripetalForceDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, speed = 0.6, radius = 0.26, ...rest }) {
  const spin = Math.max(0, Math.min(1, speed)) * Math.PI * 0.8;
  const r = Math.max(0.14, Math.min(0.34, radius));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.66, 0.08, 0.42], { at: [0, 0.04, 0], kind: "castIron" }),
    P.cyl([0.09, 0.11, 0.12, 28], { at: [0, 0.12, 0], kind: "darkIron" }),
    P.cyl([0.03, 0.03, 0.22, 16], { at: [0, 0.28, 0], kind: "steel" }),
    grp(
      { position: [0, 0.4, 0], rotation: [0, spin, 0] },
      P.box([r * 2, 0.025, 0.05], { at: [0, 0, 0], kind: "steel" }),
      grp(
        { position: [r, 0.03, 0] },
        P.sph([0.06, 24, 18], { kind: "chrome" }),
        P.cyl([0.012, 0.012, 0.16, 10], { at: [0, 0.08, 0], kind: "steel" }),
        P.tor([0.03, 0.006, 6, 20], { at: [0, 0.16, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
      ),
      grp(
        { position: [-r, 0.03, 0] },
        P.sph([0.045, 20, 16], { kind: "steel" }),
        P.cyl([0.01, 0.01, 0.16, 10], { at: [0, 0.08, 0], kind: "steel" })
      )
    ),
    P.tor([0.36, 0.014, 8, 48], { at: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], kind: "glass", opacity: 0.4 }),
    P.box([0.1, 0.08, 0.02], { at: [0, 0.12, 0.22], kind: "ivory" }),
    P.cyl([0.025, 0.025, 0.03, 16], { at: [0.1, 0.1, 0.2], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = CentripetalForceDemo;
export default CentripetalForceDemo;
