import { P, grp } from "../../_shared/lab-kit.js";

export function ElectricBell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ringing = true, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.08, 0.3, 0.08], { at: [-0.2, 0.2, 0], kind: "castIron" }),
    P.cyl([0.11, 0.11, 0.22, 32], { at: [-0.2, 0.34, 0], kind: "copper" }),
    P.cyl([0.05, 0.05, 0.26, 20], { at: [-0.2, 0.36, 0], kind: "darkIron" }),
    P.box([0.3, 0.02, 0.05], { at: [-0.03, 0.5, 0], kind: "steel" }),
    P.cyl([0.012, 0.012, 0.14, 12], { at: [0.1, 0.47, 0], kind: "steel" }),
    P.sph([0.035, 16, 12], { at: [0.1, 0.4, 0], kind: "brass" }),
    P.sph([0.19, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0.12, 0.28, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
    P.tor([0.19, 0.012, 8, 40], { at: [0.12, 0.28, 0], rot: [Math.PI / 2, 0, 0], kind: "gold" }),
    P.cyl([0.012, 0.012, 0.18, 12], { at: [0.12, 0.38, 0], kind: "steel" }),
    P.box([0.05, 0.03, 0.05], { at: [0.12, 0.48, 0], kind: "bakelite" }),
    ringing && P.sph([0.02, 8, 6], { at: [0.28, 0.3, 0.12], kind: "yellow" }),
    ringing && P.sph([0.014, 8, 6], { at: [0.34, 0.34, -0.06], kind: "yellow" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [-0.24, 0.06, 0.12], kind: "red" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [-0.24, 0.06, -0.12], kind: "black" })
  );
}

export const Component = ElectricBell;
export default ElectricBell;
