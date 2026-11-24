import { P, grp } from "../../_shared/lab-kit.js";

export function SunEarthMoon({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, phase = 0.5, ...rest }) {
  const yaw = phase * Math.PI * 2;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.34, 0.38, 0.05, 48], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.01, 0.01, 0.05, 12], { at: [0.42, 0.03, 0], kind: "brass" }),
    P.tor([0.42, 0.005, 6, 64], { at: [0, 0.06, 0], rot: [Math.PI / 2, 0, 0], kind: "brass", opacity: 0.45 }),
    P.cyl([0.035, 0.045, 0.56, 20], { at: [0, 0.31, 0], kind: "brass" }),
    P.sph([0.125, 32, 24], { at: [0, 0.63, 0], kind: "bulbOn", color: "#ffd873" }),
    P.sph([0.14, 20, 14], { at: [0, 0.63, 0], kind: "orange", opacity: 0.16 }),
    grp(
      { rotation: [0, yaw, 0] },
      P.cyl([0.011, 0.011, 0.34, 12], { at: [0.21, 0.38, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.05, 14], { at: [0.06, 0.38, 0], kind: "brass" }),
      grp(
        { position: [0.42, 0.38, 0] },
        P.cyl([0.012, 0.012, 0.12, 10], { at: [0, 0.06, 0], kind: "steel" }),
        P.sph([0.072, 28, 20], { kind: "water", color: "#3f7fc4" }),
        P.sph([0.074, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.3], { scl: [1, 1, 1], kind: "leaf", opacity: 0.75 }),
        P.cyl([0.008, 0.008, 0.14, 10], { at: [0.08, 0.09, 0], rot: [0, 0, -0.7], kind: "steel" }),
        P.sph([0.026, 20, 14], { at: [0.15, 0.14, 0.02], kind: "white" }),
        P.tor([0.09, 0.003, 6, 32], { at: [0.09, 0.05, 0.02], rot: [Math.PI / 2, 0.3, 0], kind: "brass", opacity: 0.5 })
      )
    ),
    P.box([0.16, 0.02, 0.06], { at: [0, 0.055, 0.3], kind: "ivory" })
  );
}

export const Component = SunEarthMoon;
export default SunEarthMoon;
