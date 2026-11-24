import { P, grp } from "../../_shared/lab-kit.js";

export function BatteryHolder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, cells = 2, ...rest }) {
  const list = Array.from({ length: Math.max(1, Math.min(4, Math.round(cells))) }, (_, i) => i);
  const width = 0.26 * list.length + 0.16;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([width, 0.08, 0.36], { at: [0, 0.04, 0], kind: "bakelite" }),
    P.box([width - 0.04, 0.03, 0.3], { at: [0, 0.085, 0], kind: "black" }),
    list.map((i) =>
      grp(
        { key: "cell" + i, position: [-width / 2 + 0.21 + i * 0.26, 0.17, 0] },
        P.cyl([0.11, 0.11, 0.3, 32], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "zinc" }),
        P.cyl([0.113, 0.113, 0.2, 32], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "deepRed" }),
        P.cyl([0.035, 0.035, 0.04, 20], { at: [0.17, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" })
      )
    ),
    P.tor([0.09, 0.012, 8, 24], { at: [-width / 2 + 0.08, 0.17, 0], rot: [0, Math.PI / 2, 0], kind: "steel" }),
    P.box([0.05, 0.05, 0.03], { at: [-width / 2, 0.17, 0], kind: "red" }),
    P.box([0.05, 0.05, 0.03], { at: [width / 2, 0.17, 0], kind: "black" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [-width / 2, 0.26, 0], kind: "brass" }),
    P.cyl([0.025, 0.025, 0.1, 16], { at: [width / 2, 0.26, 0], kind: "brass" })
  );
}

export const Component = BatteryHolder;
export default BatteryHolder;
