import { R, k, t } from "../../_shared/runtime.js";

export function LaserSourceBox({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#ff554b" }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.08, 0], size: [0.65, 0.16, 0.65], color: "#687c85" }),
      t.jsx(k, { from: [0, 0.16, 0], to: [0, 0.85, 0], radius: 0.035 }),
      t.jsxs("group", {
        position: [0, 0.85, 0],
        children: [
          t.jsx(R, { size: [0.48, 0.38, 0.48], color: "#a8b5ba" }),
          t.jsxs("mesh", {
            position: [0.26, 0, 0],
            rotation: [0, 0, Math.PI / 2],
            children: [
              t.jsx("cylinderGeometry", { args: [0.12, 0.12, 0.08, 24] }),
              t.jsx("meshStandardMaterial", { color: "#2f414c", metalness: 0.7, roughness: 0.25 }),
            ],
          }),
          t.jsxs("mesh", {
            position: [0.302, 0, 0],
            rotation: [0, Math.PI / 2, 0],
            children: [
              t.jsx("planeGeometry", { args: [0.025, 0.11] }),
              t.jsx("meshBasicMaterial", { color, toneMapped: false }),
            ],
          }),
        ],
      }),
    ],
  });
}

export const Component = LaserSourceBox;
export default LaserSourceBox;
