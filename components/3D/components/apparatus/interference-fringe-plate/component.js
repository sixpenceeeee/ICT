import { J, Ob, t } from "../../_shared/runtime.js";

export function InterferenceFringePlate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spacing = 0.25, color = 1, ...rest }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(J, { at: [0, 0.08, 0], size: [1.85, 0.16, 0.3], color: "#3d4c55" }),
      t.jsx(J, { at: [0, 0.56, -0.01], size: [1.82, 0.94, 0.11], color: "#2b3842" }),
      t.jsx("group", { position: [0, 0.56, 0], children: t.jsx(Ob, { ...rest, spacing, color }) }),
    ],
  });
}

export const Component = InterferenceFringePlate;
export default InterferenceFringePlate;
