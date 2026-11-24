import { P, grp } from "../../_shared/lab-kit.js";

export function CathodeRayTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = true, deflect = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.1, 0.16, 0.24], { at: [-0.3, 0.12, 0], kind: "castIron" }),
    P.cyl([0.1, 0.1, 0.62, 34, 1, true], { at: [0.02, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.1, 30, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0.33, 0.2, 0], rot: [0, 0, -Math.PI / 2], kind: "glass" }),
    P.cyl([0.095, 0.095, 0.02, 30], { at: [0.33, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "green", opacity: on ? 0.75 : 0.35 }),
    P.box([0.03, 0.14, 0.14], { at: [-0.2, 0.2, 0], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.16, 10], { at: [-0.08, 0.2, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.11, 0.016, 8, 30], { at: [0.08, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
    P.tor([0.11, 0.016, 8, 30], { at: [0.18, 0.2, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
    on && P.box([0.3, 0.006, 0.006], { at: [0.16, 0.2 + deflect * 0.08, 0], rot: [0, 0, -deflect * 0.25], kind: "green" }),
    on && P.sph([0.02, 12, 10], { at: [0.32, 0.2 + deflect * 0.08, 0], kind: "green", opacity: 0.7 }),
    P.cyl([0.015, 0.015, 0.05, 10], { at: [-0.3, 0.23, 0.1], kind: "red" }),
    P.cyl([0.015, 0.015, 0.05, 10], { at: [-0.3, 0.23, -0.1], kind: "black" })
  );
}

export const Component = CathodeRayTube;
export default CathodeRayTube;
