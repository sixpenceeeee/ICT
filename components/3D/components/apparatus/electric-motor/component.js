import { P, grp } from "../../_shared/lab-kit.js";

export function ElectricMotor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, running = true, speed = 1, ...rest }) {
  const spin = running ? Math.PI / 6 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.78, 0.06, 0.44], { at: [0, 0.03, 0], kind: "darkWood" }),
    P.box([0.12, 0.42, 0.3], { at: [-0.3, 0.27, 0], kind: "deepRed" }),
    P.box([0.12, 0.42, 0.3], { at: [0.3, 0.27, 0], kind: "blue" }),
    P.box([0.12, 0.1, 0.3], { at: [-0.3, 0.48, 0], kind: "steel" }),
    P.box([0.12, 0.1, 0.3], { at: [0.3, 0.48, 0], kind: "steel" }),
    P.cyl([0.025, 0.025, 0.62, 20], { at: [0, 0.3, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0, 0.3, 0], rotation: [spin, 0, 0] },
      P.tor([0.2, 0.022, 10, 40], { at: [0, 0, 0], rot: [0, Math.PI / 2, 0], kind: "copper" }),
      P.box([0.02, 0.4, 0.03], { at: [0, 0, 0], kind: "copper" }),
      P.box([0.02, 0.03, 0.4], { at: [0, 0, 0], kind: "copper" }),
      P.cyl([0.075, 0.075, 0.12, 24], { at: [0.34, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
      P.box([0.13, 0.03, 0.02], { at: [0.34, 0.07, 0], kind: "black" }),
      P.box([0.13, 0.03, 0.02], { at: [0.34, -0.07, 0], kind: "black" })
    ),
    P.box([0.05, 0.12, 0.02], { at: [0.34, 0.4, 0.02], kind: "steel" }),
    P.box([0.3, 0.02, 0.24], { at: [0, 0.02, 0.24], kind: "bakelite" }),
    P.cyl([0.025, 0.025, 0.07, 16], { at: [-0.12, 0.09, 0.24], kind: "red" }),
    P.cyl([0.025, 0.025, 0.07, 16], { at: [0.12, 0.09, 0.24], kind: "black" })
  );
}

export const Component = ElectricMotor;
export default ElectricMotor;
