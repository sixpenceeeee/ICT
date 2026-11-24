import { P, grp } from "../../_shared/lab-kit.js";

export function TestTubeRack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tubes = 4, ...rest }) {
  const n = Math.max(1, Math.min(6, Math.round(tubes)));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.62, 0.035, 0.18], { at: [0, 0.018, 0], kind: "wood" }),
    P.box([0.62, 0.24, 0.02], { at: [0, 0.15, -0.08], kind: "wood" }),
    P.box([0.62, 0.02, 0.16], { at: [0, 0.27, 0], kind: "darkWood" }),
    Array.from({ length: n }, (_, i) => {
      const x = -0.24 + (i / Math.max(1, n - 1)) * 0.48;
      return grp(
        { key: "hole" + i, position: [x, 0, 0] },
        P.cyl([0.042, 0.042, 0.02, 20], { at: [0, 0.272, 0], kind: "black" }),
        grp(
          { position: [0, 0.1, 0] },
          P.cyl([0.04, 0.04, 0.22, 24, 1, true], { at: [0, 0.14, 0], kind: "glass" }),
          P.sph([0.04, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2], { at: [0, 0.04, 0], kind: "glass" }),
          P.tor([0.04, 0.006, 8, 24], { at: [0, 0.25, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
          i % 3 === 0 && P.cyl([0.036, 0.036, 0.1, 22], { at: [0, 0.09, 0], kind: "water", color: "#e8b84a", opacity: 0.8 })
        )
      );
    })
  );
}

export const Component = TestTubeRack;
export default TestTubeRack;
