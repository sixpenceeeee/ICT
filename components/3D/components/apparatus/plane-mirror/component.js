import { R, ae, k, t, ui } from "../../_shared/runtime.js";

export function PlaneMirror({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.12, 0], size: [0.45, 0.24, 2.2], color: "#a58b60" }),
      t.jsx(k, { from: [0, 0.2, -0.9], to: [0, 2.65, -0.9], radius: 0.03 }),
      t.jsx(k, { from: [0, 0.2, 0.9], to: [0, 2.65, 0.9], radius: 0.03 }),
      [0.45, 2.65].map((yPos) => t.jsx(k, { from: [0, yPos, -0.9], to: [0, yPos, 0.9], radius: 0.022, color: "#adbdc2" }, yPos)),
      [-0.9, 0.9].map((zPos) => t.jsx(R, { at: [0, 0.42, zPos], size: [0.11, 0.14, 0.14], color: "#adbdc2" }, zPos)),
      t.jsxs("mesh", {
        position: [0, 1.55, 0],
        rotation: [0, -Math.PI / 2, 0],
        children: [
          t.jsx("planeGeometry", { args: [1.8, 2.2] }),
          t.jsx("meshPhysicalMaterial", { color: "#afd8e1", transparent: true, opacity: 0.24, metalness: 0.5, roughness: 0.13, side: ae, depthWrite: false }),
          t.jsx(ui, { color: "#cbd5cf" }),
        ],
      }),
    ],
  });
}

export const Component = PlaneMirror;
export default PlaneMirror;
