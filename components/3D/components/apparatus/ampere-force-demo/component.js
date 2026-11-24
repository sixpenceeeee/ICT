import { P, grp } from "../../_shared/lab-kit.js";

export function AmpereForceDemo({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, current = 0.6, field = true, ...rest }) {
  const push = Math.max(0, Math.min(1, current)) * 0.12;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.05, 0.46], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.06, 0.06, 0.4], { at: [-0.3, 0.08, 0], kind: "copper" }),
    P.box([0.06, 0.06, 0.4], { at: [0.3, 0.08, 0], kind: "copper" }),
    P.cyl([0.012, 0.012, 0.62, 12], { at: [0, 0.14 + push, 0], rot: [0, 0, Math.PI / 2], kind: "aluminum" }),
    field && P.box([0.1, 0.26, 0.3], { at: [-0.06, 0.22, 0], kind: "red" }),
    field && P.box([0.1, 0.26, 0.3], { at: [0.18, 0.22, 0], kind: "blue" }),
    field && P.box([0.06, 0.28, 0.1], { at: [0.06, 0.22, 0], kind: "darkIron" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.36, 0.1, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.cyl([0.02, 0.02, 0.06, 12], { at: [-0.36, 0.1, -0.16], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    current > 0.05 && P.cone([0.03, 0.1, 14], { at: [0, 0.36 + push, 0], kind: "deepRed", opacity: 0.85 }),
    field && P.box([0.02, 0.02, 0.02], { at: [0.06, 0.42, 0], kind: "ivory" })
  );
}

export const Component = AmpereForceDemo;
export default AmpereForceDemo;
