import { Ac, k, t } from "../../_shared/runtime.js";

export function UTubePressureProbe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, orientation = 0 }) {
  const rad = (orientation * Math.PI) / 180;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [0, 0.45, 0],
        rotation: [0, rad, 0],
        children: [
          t.jsxs("mesh", {
            rotation: [Math.PI / 2, 0, 0],
            castShadow: true,
            children: [
              t.jsx("cylinderGeometry", { args: [0.26, 0.26, 0.1, 40] }),
              t.jsx("meshStandardMaterial", { color: "#9eafb3", metalness: 0.8, roughness: 0.25 }),
            ],
          }),
          t.jsxs("mesh", {
            position: [0, 0, 0.06],
            children: [
              t.jsx("circleGeometry", { args: [0.22, 40] }),
              t.jsx("meshStandardMaterial", { color: "#273f48" }),
            ],
          }),
          t.jsx(k, { from: [0, 0, -0.05], to: [0, 0, -0.15], radius: 0.04, color: "#ab9670" }),
        ],
      }),
      t.jsx(Ac, { points: [[-Math.sin(rad) * 0.15, 0.45, -Math.cos(rad) * 0.15], [0, 1.05, -0.25], [0.65, 1.25, -0.1], [1.0, 0.75, 0.1]], radius: 0.035, glass: true }),
    ],
  });
}

export const Component = UTubePressureProbe;
export default UTubePressureProbe;
