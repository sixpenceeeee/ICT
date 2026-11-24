import { P, grp } from "../../_shared/lab-kit.js";

export function PistonPump({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4, running = true, ...rest }) {
  const lift = Math.sin(angle) * 0.06;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.06, 0.42], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.cyl([0.13, 0.13, 0.34, 32, 1, true], { at: [-0.06, 0.22, 0], kind: "brass" }),
    P.disc([0.13, 32], { at: [-0.06, 0.06, 0], rot: [-Math.PI / 2, 0, 0], kind: "brass" }),
    P.cyl([0.12, 0.12, 0.04, 32], { at: [-0.06, 0.24 + lift, 0], kind: "steel" }),
    P.cyl([0.014, 0.014, 0.36, 10], { at: [-0.06, 0.44 + lift, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.3, 12], { at: [-0.06, 0.62, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.025, 0.025, 0.24, 12], { at: [-0.24, 0.5, 0], kind: "steel" }),
    P.sph([0.03, 12, 10], { at: [-0.24, 0.62, 0], kind: "steel" }),
    P.tor([0.07, 0.012, 8, 24, Math.PI], { at: [0.1, 0.4, 0], rot: [0, 0, -Math.PI / 2], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.18, 16], { at: [0.16, 0.32, 0], rot: [0, 0, -Math.PI / 2], kind: "brass" }),
    P.sph([0.03, 16, 12], { at: [0.12, 0.2, 0], kind: "brass" }),
    P.cyl([0.035, 0.035, 0.06, 16], { at: [-0.06, 0.1, 0.12], kind: "brass" }),
    P.cyl([0.03, 0.03, 0.24, 16], { at: [-0.06, 0.02, 0.2], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
    running && P.sph([0.014, 8, 6], { at: [0.2, 0.26, 0], kind: "water", opacity: 0.6 })
  );
}

export const Component = PistonPump;
export default PistonPump;
