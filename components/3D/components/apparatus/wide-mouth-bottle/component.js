import { P, grp } from "../../_shared/lab-kit.js";

export function WideMouthBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const lv = Math.max(0, Math.min(0.85, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.17, 0.17, 0.32, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.17, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.17, 0.13, 0.05, 40, 1, true], { at: [0, 0.365, 0], kind: "glass" }),
    P.cyl([0.13, 0.13, 0.05, 36], { at: [0, 0.4, 0], kind: "glass" }),
    P.cyl([0.125, 0.125, 0.035, 36], { at: [0, 0.435, 0], kind: "frostedGlass", opacity: 0.5 }),
    P.cyl([0.06, 0.06, 0.02, 24], { at: [0, 0.46, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.16, 0.16, lv * 0.3, 36], { at: [0, 0.015 + (lv * 0.3) / 2, 0], kind: "sand", opacity: 0.85 }),
    P.box([0.16, 0.07, 0.006], { at: [0, 0.24, 0.171], kind: "ivory" })
  );
}

export const Component = WideMouthBottle;
export default WideMouthBottle;
