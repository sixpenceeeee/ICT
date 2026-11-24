import { P, grp } from "../../_shared/lab-kit.js";

export function WheelAxle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ratio = 3, load = 2, ...rest }) {
  const r = 0.06 + (Math.max(1, Math.min(5, ratio)) / 5) * 0.14;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.6, 0.05, 0.3], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.06, 0.5, 0.06], { at: [-0.18, 0.29, 0], kind: "castIron" }),
    P.cyl([0.018, 0.018, 0.24, 12], { at: [-0.05, 0.4, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    grp(
      { position: [0.03, 0.4, 0] },
      P.cyl([r, r, 0.04, 40], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "wood" }),
      P.tor([r, 0.016, 8, 44], { at: [0, 0, 0], rot: [0, Math.PI / 2, 0], kind: "darkWood" }),
      Array.from({ length: 6 }, (_, i) =>
        P.box([0.02, r * 2, 0.02], { key: "spoke" + i, at: [0, 0, 0], rot: [(i / 6) * Math.PI, 0, Math.PI / 2], kind: "darkWood" })
      ),
      P.cyl([0.045, 0.045, 0.14, 20], { at: [0.09, 0, 0], rot: [0, 0, Math.PI / 2], kind: "steel" })
    ),
    P.cyl([0.004, 0.004, 0.24, 8], { at: [0.13, 0.3, 0], kind: "ivory" }),
    P.box([0.07, 0.07, 0.07], { at: [0.13, 0.16, 0], kind: "brass" }),
    P.cyl([0.004, 0.004, 0.2, 8], { at: [-0.16, 0.3, 0], kind: "ivory" }),
    P.box([0.06, 0.06, 0.06], { at: [-0.16, 0.18, 0], kind: "steel" }),
    load > 3 && P.box([0.08, 0.08, 0.08], { at: [-0.16, 0.1, 0], kind: "steel" })
  );
}

export const Component = WheelAxle;
export default WheelAxle;
