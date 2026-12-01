import { Ca, q, t, yu } from "../../_shared/runtime.js";

export function ConvexLens({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const centerY = 1.6;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [0, -0.55, 0],
        children: [
          t.jsx(yu, { top: centerY - 0.85 }),
          t.jsx(Ca, { at: [0, centerY - 0.86, 0], radius: 0.095, height: 0.1 }),
          [-0.045, 0.045].map((dx) =>
            t.jsxs("mesh", {
              position: [dx, centerY, 0],
              rotation: [0, Math.PI / 2, 0],
              castShadow: true,
              children: [
                t.jsx("torusGeometry", { args: [0.83, 0.032, 24, 128] }),
                t.jsx("meshStandardMaterial", { color: "#e8bd6c", metalness: 0.92, roughness: 0.19 }),
              ],
            }, dx)
          ),
          t.jsxs("mesh", {
            position: [0, centerY, 0],
            scale: [0.145, 0.805, 0.805],
            children: [
              t.jsx("sphereGeometry", { args: [1, 80, 64] }),
              t.jsx("meshPhysicalMaterial", {
                color: "#b2e4ff",
                transmission: 0.85,
                thickness: 0.3,
                ior: 1.5,
                roughness: 0.045,
                metalness: 0,
                clearcoat: 1,
                attenuationColor: "#58b4e8",
                attenuationDistance: 4,
              }),
            ],
          }),
          t.jsx(q, {
            points: Array.from({ length: 30 }, (_, idx) => {
              const theta = -0.75 + (idx / 29) * 1.8;
              return [-0.11, centerY + Math.sin(theta) * 0.65, Math.cos(theta) * 0.65];
            }),
            color: "#d3f3ff",
            transparent: true,
            opacity: 0.65,
            lineWidth: 2,
          }),
        ],
      }),
    ],
  });
}

export const Component = ConvexLens;
export default ConvexLens;
