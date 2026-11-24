import { P, grp } from "../../_shared/lab-kit.js";

export function Funnel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.24, ...rest }) {
  const h = radius * 1.15;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.018, radius, h, 40, 1, true], { at: [0, 0.26 + h / 2, 0], kind: "glass" }),
    P.tor([radius, 0.012, 8, 40], { at: [0, 0.26 + h, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.018, 0.018, 0.26, 20, 1, true], { at: [0, 0.13, 0], kind: "glass" }),
    P.tor([0.018, 0.005, 6, 20], { at: [0, 0.255, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.box([0.5, 0.02, 0.3], { at: [0, 0.01, 0], kind: "white", opacity: 0.5 })
  );
}

export const Component = Funnel;
export default Funnel;
