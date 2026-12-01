import { R, ae, t, ui } from "../../_shared/runtime.js";

export function OpticalScreen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.1, 0], size: [0.55, 0.2, 1.6], color: "#b6bcb9" }),
      t.jsx(R, { at: [0.035, 1.5, 0], size: [0.06, 2.85, 1.35], color: "#9aa9ae" }),
      t.jsxs("mesh", {
        position: [0, 1.5, 0],
        rotation: [0, -Math.PI / 2, 0],
        children: [
          t.jsx("planeGeometry", { args: [1.3, 2.8] }),
          t.jsx("meshStandardMaterial", { color: "#e6e4d6", side: ae }),
          t.jsx(ui, { color: "#abb7bb" }),
        ],
      }),
    ],
  });
}

export const Component = OpticalScreen;
export default OpticalScreen;
