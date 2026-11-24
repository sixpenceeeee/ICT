import { P, grp } from "../../_shared/lab-kit.js";

export function Stopwatch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, seconds = 12.5, ...rest }) {
  const main = (seconds % 60) / 60;
  const sub = Math.floor(seconds / 60) / 15;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.24, 0.08, 48], { at: [0, 0.04, 0], kind: "chrome" }),
    P.cyl([0.225, 0.225, 0.005, 48], { at: [0, 0.083, 0], kind: "ivory" }),
    Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2;
      return P.box([0.006, 0.004, i % 5 === 0 ? 0.03 : 0.016], {
        key: "st" + i,
        at: [Math.sin(a) * 0.19, 0.087, Math.cos(a) * 0.19],
        rot: [0, a, 0],
        kind: i === 0 ? "deepRed" : "black",
      });
    }),
    P.box([0.012, 0.006, 0.17], { at: [0, 0.092, 0.085], rot: [0, -main * Math.PI * 2, 0], kind: "black" }),
    P.cyl([0.018, 0.018, 0.008, 16], { at: [0, 0.09, 0], kind: "black" }),
    P.cyl([0.075, 0.075, 0.012, 32], { at: [0, 0.092, -0.03], kind: "ivory" }),
    P.box([0.01, 0.004, 0.06], { at: [0, 0.1, -0.03], rot: [0, -sub * Math.PI * 2, 0], kind: "deepRed" }),
    P.cyl([0.035, 0.035, 0.08, 20], { at: [0.24, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.cyl([0.03, 0.03, 0.03, 20], { at: [0.29, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.055, 0.012, 10, 28], { at: [-0.22, 0.04, 0], rot: [0, Math.PI / 2, 0], kind: "chrome" })
  );
}

export const Component = Stopwatch;
export default Stopwatch;
