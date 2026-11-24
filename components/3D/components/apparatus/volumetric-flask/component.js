import { P, grp } from "../../_shared/lab-kit.js";

export function VolumetricFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, volume = 250, fill = 0.6, ...rest }) {
  const lv = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.sph([0.17, 40, 28], { at: [0, 0.18, 0], scl: [1, 1.1, 1], kind: "glass" }),
    P.cyl([0.17, 0.09, 0.1, 40, 1, true], { at: [0, 0.06, 0], kind: "glass" }),
    P.cyl([0.032, 0.032, 0.36, 24, 1, true], { at: [0, 0.4, 0], kind: "glass" }),
    P.tor([0.032, 0.007, 6, 24], { at: [0, 0.58, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.034, 0.003, 6, 24], { at: [0, 0.5, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cone([0.03, 0.07, 20], { at: [0, 0.61, 0], kind: "glass" }),
    lv > 0 && P.sph([0.155, 36, 24], { at: [0, 0.18, 0], scl: [1, 1.04, 1], kind: "water", opacity: 0.7 }),
    lv > 0.55 && P.cyl([0.03, 0.03, (lv - 0.55) * 0.4, 20], { at: [0, 0.34 + ((lv - 0.55) * 0.4) / 2, 0], kind: "water", opacity: 0.7 }),
    P.box([0.03, 0.05, 0.02], { at: [0.03, 0.55, 0], kind: "ivory" }),
    volume >= 500 && P.tor([0.05, 0.006, 6, 24], { at: [0, 0.46, 0], rot: [Math.PI / 2, 0, 0], kind: "deepRed" })
  );
}

export const Component = VolumetricFlask;
export default VolumetricFlask;
