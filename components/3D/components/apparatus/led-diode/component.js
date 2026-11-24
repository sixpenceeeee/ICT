import { P, grp } from "../../_shared/lab-kit.js";

export function LedDiode({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lit = true, color = "#ff3b30", ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.075, 0.075, 0.1, 24], { at: [0, 0.16, 0], kind: "glass", color }),
    P.sph([0.075, 24, 18, 0, Math.PI * 2, 0, Math.PI / 2], { at: [0, 0.21, 0], kind: "glass", color }),
    P.box([0.07, 0.012, 0.05], { at: [0, 0.17, 0.07], kind: "steel" }),
    P.box([0.03, 0.02, 0.02], { at: [0, 0.17, 0], kind: "steel" }),
    P.cyl([0.008, 0.008, 0.16, 10], { at: [-0.03, 0.05, 0], kind: "chrome" }),
    P.cyl([0.008, 0.008, 0.11, 10], { at: [0.03, 0.075, 0], kind: "chrome" }),
    lit && P.sph([0.16, 20, 16], { at: [0, 0.22, 0], kind: "bulbOn", color, opacity: 0.22 }),
    P.disc([0.2, 32], { at: [0, 0.001, 0], rot: [-Math.PI / 2, 0, 0], kind: "black", opacity: 0.35 })
  );
}

export const Component = LedDiode;
export default LedDiode;
