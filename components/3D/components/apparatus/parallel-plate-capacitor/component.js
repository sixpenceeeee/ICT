import { P, grp } from "../../_shared/lab-kit.js";

export function ParallelPlateCapacitor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, gap = 0.18, voltage = 0, ...rest }) {
  const x = Math.max(0.05, gap) / 2;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.05, 0.4], { at: [0, 0.025, 0], kind: "ivory" }),
    P.box([0.86, 0.005, 0.03], { at: [0, 0.056, 0], kind: "black" }),
    P.box([0.02, 0.4, 0.34], { at: [-x, 0.25, 0], kind: "aluminum" }),
    P.box([0.02, 0.4, 0.34], { at: [x, 0.25, 0], kind: "aluminum" }),
    P.box([0.03, 0.06, 0.34], { at: [-x - 0.02, 0.06, 0], kind: "bakelite" }),
    P.box([0.03, 0.06, 0.34], { at: [x + 0.02, 0.06, 0], kind: "bakelite" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [-x - 0.14, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "red" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [x + 0.14, 0.1, 0], rot: [0, 0, Math.PI / 2], kind: "black" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.012, 0.006, 0.02], { key: "sc" + i, at: [-0.3 + i * 0.1, 0.058, 0.05], kind: "black" })
    ),
    voltage > 0 && P.box([gap, 0.006, 0.3], { at: [0, 0.45, 0], kind: "bulbOn", opacity: 0.18 })
  );
}

export const Component = ParallelPlateCapacitor;
export default ParallelPlateCapacitor;
