import { P, grp } from "../../_shared/lab-kit.js";

export function MeasuringCup({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const level = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.22, 0.44, 44, 1, true], { at: [0, 0.22, 0], kind: "glass" }),
    P.disc([0.22, 44], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.295, 0.222, 0.4, 44, 1, true], { at: [0, 0.06, 0], kind: "water", opacity: 0.5 }),
    level > 0 && P.cyl([0.29 - level * 0.06, 0.23 + level * 0.06, level * 0.4, 44], { at: [0, level * 0.2 + 0.005, 0], kind: "water", opacity: 0.8 }),
    P.tor([0.3, 0.012, 8, 44], { at: [0, 0.44, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.12, 0.016, 8, 24, Math.PI * 1.1], { at: [0.32, 0.24, 0], rot: [0, 0, -Math.PI * 0.55], kind: "glass" }),
    Array.from({ length: 6 }, (_, i) =>
      P.box([0.06, 0.004, 0.005], { key: "mc" + i, at: [-0.24 + i * 0.008, 0.1 + i * 0.055, 0.28], kind: "black" })
    )
  );
}

export const Component = MeasuringCup;
export default MeasuringCup;
