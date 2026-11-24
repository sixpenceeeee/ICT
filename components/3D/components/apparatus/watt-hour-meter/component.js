import { P, grp } from "../../_shared/lab-kit.js";

export function WattHourMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 1234, spinning = true, ...rest }) {
  const digits = String(Math.max(0, Math.round(reading))).padStart(4, "0").slice(-4).split("");
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.72, 0.62, 0.24], { at: [0, 0.31, 0], kind: "bakelite" }),
    P.box([0.66, 0.03, 0.26], { at: [0, 0.62, 0], kind: "black" }),
    P.box([0.6, 0.34, 0.02], { at: [0, 0.4, 0.13], kind: "frostedGlass" }),
    P.cyl([0.13, 0.13, 0.015, 36], { at: [0, 0.36, 0.05], rot: [0, 0, spinning ? Math.PI / 5 : 0], kind: "aluminum" }),
    P.cyl([0.02, 0.02, 0.14, 12], { at: [0, 0.28, 0.05], kind: "steel" }),
    digits.map((d, i) =>
      P.box([0.075, 0.09, 0.015], { key: "dg" + i, at: [-0.14 + i * 0.09, 0.53, 0.135], kind: "ivory" })
    ),
    P.box([0.3, 0.06, 0.01], { at: [0, 0.2, 0.13], kind: "ivory" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [-0.22, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [0, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.06, 16], { at: [0.22, 0.08, 0.1], rot: [Math.PI / 2, 0, 0], kind: "red" }),
    P.box([0.7, 0.02, 0.24], { at: [0, 0.01, 0], kind: "black" })
  );
}

export const Component = WattHourMeter;
export default WattHourMeter;
