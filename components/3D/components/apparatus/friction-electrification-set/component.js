import { P, grp } from "../../_shared/lab-kit.js";

export function FrictionElectrificationSet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rubbed = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.92, 0.04, 0.5], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.box([0.88, 0.008, 0.46], { at: [0, 0.046, 0], kind: "rubber" }),
    P.cyl([0.028, 0.028, 0.6, 20], { at: [-0.22, 0.08, 0.12], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [-0.52, 0.08, 0.12], kind: "glass" }),
    P.sph([0.03, 16, 12], { at: [0.08, 0.08, 0.12], kind: "glass" }),
    P.cyl([0.03, 0.03, 0.58, 20], { at: [-0.22, 0.08, -0.12], rot: [0, 0, Math.PI / 2], kind: "black" }),
    P.sph([0.032, 16, 12], { at: [-0.51, 0.08, -0.12], kind: "black" }),
    P.sph([0.032, 16, 12], { at: [0.07, 0.08, -0.12], kind: "black" }),
    P.box([0.2, 0.03, 0.16], { at: [0.26, 0.065, 0.12], kind: "cork" }),
    P.box([0.18, 0.02, 0.14], { at: [0.26, 0.06, -0.12], kind: "ivory" }),
    rubbed && P.sph([0.018, 12, 10], { at: [0.26, 0.1, 0.12], kind: "yellow", opacity: 0.6 }),
    P.cyl([0.004, 0.004, 0.18, 8], { at: [0.26, 0.16, 0.12], kind: "ivory" }),
    P.sph([0.025, 14, 10], { at: [0.26, 0.26, 0.12], kind: "sand" }),
    P.tor([0.05, 0.003, 6, 20], { at: [0.26, 0.26, 0.12], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.5 })
  );
}

export const Component = FrictionElectrificationSet;
export default FrictionElectrificationSet;
