import { P, grp } from "../../_shared/lab-kit.js";

export function EvaporatingDish({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.35, ...rest }) {
  const lv = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.36, 0.26, 0.12, 44, 1, true], { at: [0, 0.06, 0], kind: "porcelain" }),
    P.disc([0.26, 44], { at: [0, 0.003, 0], rot: [-Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.tor([0.36, 0.012, 8, 44], { at: [0, 0.12, 0], rot: [Math.PI / 2, 0, 0], kind: "porcelain" }),
    P.box([0.07, 0.02, 0.16], { at: [0.35, 0.1, 0], rot: [0, 0, 0.25], kind: "porcelain" }),
    lv > 0 && P.cyl([0.29, 0.26, lv * 0.09, 40], { at: [0, 0.02 + (lv * 0.09) / 2, 0], kind: "water", opacity: 0.7 })
  );
}

export const Component = EvaporatingDish;
export default EvaporatingDish;
