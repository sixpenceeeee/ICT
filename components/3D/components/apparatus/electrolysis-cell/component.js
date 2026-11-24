import { P, grp } from "../../_shared/lab-kit.js";

export function ElectrolysisCell({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, level = 0.55, ...rest }) {
  const lv = Math.max(0, Math.min(0.75, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.22, 0.34, 40, 1, true], { at: [0, 0.18, 0], kind: "glass" }),
    P.disc([0.22, 40], { at: [0, 0.012, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    lv > 0 && P.cyl([0.228, 0.214, lv * 0.32, 36], { at: [0, 0.012 + (lv * 0.32) / 2, 0], kind: "water", color: "#a8d8e8", opacity: 0.65 }),
    P.box([0.03, 0.34, 0.12], { at: [-0.1, 0.22, 0], kind: "black" }),
    P.box([0.03, 0.34, 0.12], { at: [0.1, 0.22, 0], kind: "black" }),
    P.cyl([0.01, 0.01, 0.1, 8], { at: [-0.1, 0.42, 0], kind: "copper" }),
    P.cyl([0.01, 0.01, 0.1, 8], { at: [0.1, 0.42, 0], kind: "copper" }),
    P.sph([0.02, 12, 10], { at: [-0.1, 0.48, 0], kind: "red" }),
    P.sph([0.02, 12, 10], { at: [0.1, 0.48, 0], kind: "black" }),
    powered && Array.from({ length: 6 }, (_, i) =>
      P.sph([0.012 + (i % 3) * 0.004, 10, 8], { key: "bub" + i, at: [-0.1 + (i % 2) * 0.02, 0.12 + i * 0.03, 0.05 - (i % 3) * 0.04], kind: "white", opacity: 0.55 })
    ),
    powered && Array.from({ length: 5 }, (_, i) =>
      P.sph([0.012, 10, 8], { key: "bub2" + i, at: [0.1 + (i % 2) * 0.02, 0.1 + i * 0.035, -0.04 + (i % 3) * 0.04], kind: "white", opacity: 0.5 })
    ),
    powered && P.box([0.05, 0.012, 0.02], { at: [0, 0.1, 0.2], kind: "green" })
  );
}

export const Component = ElectrolysisCell;
export default ElectrolysisCell;
