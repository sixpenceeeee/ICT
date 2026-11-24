import { P, grp } from "../../_shared/lab-kit.js";

export function Burette({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 12.5, includeClamp = true, ...rest }) {
  const lv = Math.max(0, Math.min(1, reading / 50));
  const clampParts = includeClamp ? [
    P.box([0.44, 0.04, 0.28], { at: [-0.12, 0.02, 0], kind: "castIron" }),
    P.cyl([0.016, 0.02, 1.02, 16], { at: [-0.3, 0.53, 0], kind: "steel" }),
    P.cyl([0.026, 0.026, 0.05, 16], { at: [-0.3, 0.66, 0], kind: "brass" }),
    P.box([0.28, 0.026, 0.03], { at: [-0.16, 0.66, 0], kind: "steel" }),
    P.box([0.05, 0.05, 0.026], { at: [-0.035, 0.66, 0.028], kind: "steel" }),
    P.box([0.05, 0.05, 0.026], { at: [-0.035, 0.66, -0.028], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.02, 16], { at: [-0.3, 0.2, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
  ] : [];
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.022, 0.022, 0.92, 24, 1, true], { at: [0, 0.5, 0], kind: "glass" }),
    P.cyl([0.02, 0.02, 0.1, 20, 1, true], { at: [0, 0.02, 0], kind: "glass" }),
    P.cone([0.02, 0.06, 18], { at: [0, -0.05, 0], rot: [Math.PI, 0, 0], kind: "glass" }),
    P.tor([0.022, 0.006, 6, 24], { at: [0, 0.96, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 20], { at: [0, 0.1, 0], kind: "glass" }),
    P.cyl([0.012, 0.012, 0.12, 12], { at: [0.08, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.026, 0.026, 0.05, 16], { at: [0.16, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "ivory" }),
    Array.from({ length: 20 }, (_, i) =>
      P.box([0.04, 0.003, 0.004], { key: "bg" + i, at: [i % 2 === 0 ? 0.012 : -0.012, 0.16 + i * 0.038, 0.021], kind: "black" })
    ),
    lv > 0 && P.cyl([0.018, 0.018, lv * 0.86, 20], { at: [0, 0.1 + (lv * 0.86) / 2, 0], kind: "water", color: "#d8b9f0", opacity: 0.75 }),
    clampParts
  );
}

export const Component = Burette;
export default Burette;
