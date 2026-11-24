import { P, grp } from "../../_shared/lab-kit.js";

export function TestTubeBrush({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.006, 0.006, 0.34, 8], { at: [0, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.006, 0.006, 0.1, 8], { at: [-0.2, 0.14, 0], rot: [0, 0, 0.6], kind: "steel" }),
    P.cyl([0.03, 0.03, 0.04, 16], { at: [0.2, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "darkWood" }),
    Array.from({ length: 10 }, (_, i) =>
      P.tor([0.05, 0.006, 6, 20], { key: "bristle" + i, at: [0.06 + i * 0.016, 0.06, 0], rot: [0, Math.PI / 2, 0], kind: i % 2 ? "ivory" : "steel" })
    ),
    P.sph([0.045, 16, 12], { at: [0.22, 0.06, 0], kind: "ivory" })
  );
}

export const Component = TestTubeBrush;
export default TestTubeBrush;
