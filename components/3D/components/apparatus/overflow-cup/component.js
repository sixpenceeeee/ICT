import { Ac, jn, t } from "../../_shared/runtime.js";

export function OverflowCup({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 1.4, width = 1.5, height = 1.9 }) {
  const half = width / 2;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(jn, { at: [0, 0, 0], width, height, depth: 1.3, level }),
      t.jsxs("mesh", {
        position: [half, level + 0.055, 0.1],
        rotation: [0, 0, Math.PI / 2],
        children: [
          t.jsx("cylinderGeometry", { args: [0.075, 0.075, 0.12, 24, 1, true] }),
          t.jsx("meshStandardMaterial", { color: "#9faeaa", metalness: 0.6, roughness: 0.25 }),
        ],
      }),
      t.jsx(Ac, { points: [[half, level + 0.055, 0.1], [half + 0.25, level + 0.055, 0.1], [half + 0.55, level - 0.12, 0.1], [half + 0.95, level - 0.35, 0.1]], radius: 0.055, glass: true }),
    ],
  });
}

export const Component = OverflowCup;
export default OverflowCup;
