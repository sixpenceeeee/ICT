import { P, grp } from "../../_shared/lab-kit.js";

export function HorseshoeMagnet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, polarity = 1, showLabels = true, ...rest }) {
  const flip = polarity === 1 ? 1 : -1;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.tor([0.32, 0.095, 20, 48, Math.PI], { at: [0, 0.14, 0], rot: [0, 0, 0], kind: "iron" }),
    P.box([0.19, 0.24, 0.19], { at: [-0.32, 0.14, 0], kind: "red" }),
    P.box([0.19, 0.24, 0.19], { at: [0.32, 0.14, 0], kind: "blue" }),
    showLabels && P.box([0.15, 0.05, 0.2], { at: [-0.32, 0.25, 0], kind: "white" }),
    showLabels && P.box([0.15, 0.05, 0.2], { at: [0.32, 0.25, 0], kind: "white" }),
    P.box([0.2, 0.02, 0.2], { at: [-0.32, 0.02, 0], kind: "darkIron" }),
    P.box([0.2, 0.02, 0.2], { at: [0.32, 0.02, 0], kind: "darkIron" }),
    P.sph([0.02, 10, 8], { at: [-0.32 + flip * 0.02, 0.3, 0.11], kind: "black" })
  );
}

export const Component = HorseshoeMagnet;
export default HorseshoeMagnet;
