import { P, grp } from "../../_shared/lab-kit.js";

export function DigitalSensor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, kind = "temperature", value = 0.62, ...rest }) {
  const tip = kind === "light" ? "orange" : kind === "sound" ? "blue" : "red";
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { position: [0, 0, 0], rotation: [-0.12, 0, 0] },
      P.box([0.2, 0.12, 0.06], { at: [0, 0.09, 0], kind: "darkIron" }),
      P.box([0.13, 0.06, 0.015], { at: [0, 0.1, 0.035], kind: "black" }),
      P.box([0.09, 0.03, 0.005], { at: [0, 0.1, 0.045], kind: "green" }),
      P.cyl([0.014, 0.014, 0.02, 16], { at: [-0.06, 0.03, 0.03], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.014, 0.014, 0.02, 16], { at: [0.06, 0.03, 0.03], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.24, 10], { at: [0.12, 0.0, 0.02], rot: [0, 0, 0.7], kind: "black" })
    ),
    grp(
      { position: [0.26, -0.18, 0.02], rotation: [0, 0, -0.35] },
      P.cap([0.014, 0.18, 8, 14], { kind: "steel" }),
      P.sph([0.018, 16, 12], { at: [0, -0.11, 0], kind: tip }),
      kind === "motion" && P.disc([0.03, 20], { at: [0, 0.1, 0], rot: [-Math.PI / 2, 0, 0], kind: "black" })
    ),
    P.box([0.08, 0.02, 0.08], { at: [0, 0.01, 0], kind: "rubber" }),
    value > 0.8 && P.sph([0.02, 10, 8], { at: [0.2, 0.16, 0.03], kind: "yellow", opacity: 0.6 })
  );
}

export const Component = DigitalSensor;
export default DigitalSensor;
