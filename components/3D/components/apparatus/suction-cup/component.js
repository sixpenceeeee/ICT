import { P, grp } from "../../_shared/lab-kit.js";

export function SuctionCup({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, attached = true, load = 2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.42], { at: [0, 0.02, 0], kind: "glass", opacity: 0.35 }),
    P.box([0.54, 0.02, 0.46], { at: [0, 0.005, 0], kind: "ivory" }),
    grp(
      { position: [0, attached ? 0.055 : 0.12, 0] },
      P.sph([0.16, 36, 20, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0, 0], scl: [1, 0.35, 1], kind: "rubber" }),
      P.cyl([0.03, 0.03, 0.04, 20], { at: [0, 0.06, 0], kind: "steel" }),
      P.tor([0.045, 0.009, 8, 24, Math.PI], { at: [0, 0.09, 0], rot: [0, 0, 0], kind: "steel" }),
      P.cyl([0.006, 0.006, 0.06, 8], { at: [0, 0.13, 0], kind: "steel" }),
      P.box([0.1, 0.1, 0.1], { at: [0, 0.2, 0], kind: "brass" }),
      load > 3 && P.box([0.1, 0.06, 0.1], { at: [0, 0.28, 0], kind: "steel" })
    )
  );
}

export const Component = SuctionCup;
export default SuctionCup;
