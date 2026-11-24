import { R, t, y } from "../../_shared/runtime.js";

export function BarMagnet({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, polarity = 0, showLabels = true, onClick }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    onClick: onClick ? (ev) => { ev.stopPropagation(); onClick(); } : undefined,
    children: [
      [-0.75, 0.75].map((x) => t.jsx(R, { at: [x, 0.075, 0], size: [0.25, 0.15, 0.5], color: "#333d41" }, x)),
      t.jsx(R, { at: [-0.5, 0.3, 0], size: [1, 0.3, 0.45], color: polarity ? "#447cb1" : "#ba4e46" }),
      t.jsx(R, { at: [0.5, 0.3, 0], size: [1, 0.3, 0.45], color: polarity ? "#ba4e46" : "#447cb1" }),
      showLabels && t.jsx(y, { at: [-0.7, 0.58, 0], children: polarity ? "S" : "N" }),
      showLabels && t.jsx(y, { at: [0.7, 0.58, 0], children: polarity ? "N" : "S" }),
    ],
  });
}

export const Component = BarMagnet;
export default BarMagnet;
