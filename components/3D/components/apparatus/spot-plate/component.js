import { P, grp } from "../../_shared/lab-kit.js";

export function SpotPlate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, drops = 3, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.04, 0.32], { at: [0, 0.02, 0], kind: "porcelain" }),
    Array.from({ length: 6 }, (_, i) =>
      P.cyl([0.045, 0.045, 0.012, 24], { key: "well" + i, at: [-0.15 + (i % 3) * 0.15, 0.042, -0.07 + Math.floor(i / 3) * 0.14], kind: "ivory" })
    ),
    Array.from({ length: Math.min(6, Math.max(0, Math.round(drops))) }, (_, i) =>
      P.cyl([0.035, 0.035, 0.01, 20], {
        key: "drop" + i,
        at: [-0.15 + (i % 3) * 0.15, 0.048, -0.07 + Math.floor(i / 3) * 0.14],
        kind: "water",
        color: i % 2 === 0 ? "#e8b84a" : "#d98fb0",
        opacity: 0.8,
      })
    ),
    P.box([0.12, 0.006, 0.06], { at: [0.16, 0.045, 0.12], kind: "ivory" })
  );
}

export const Component = SpotPlate;
export default SpotPlate;
