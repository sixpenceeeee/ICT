import { Gi, J, Ls, Ts, mb, t } from "../../_shared/runtime.js";

export function TickerTimer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [0.05, 0.12, 0.22, 0.35, 0.51, 0.7] }) {
  const end = -2.7 + (points.length ? points[points.length - 1] : 0) * 4;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsxs("group", {
        position: [1.4, -0.2, -0.48],
        children: [
          t.jsx(mb, { points, end }),
          t.jsx(J, { at: [-2.96, 0.326, 0.48], size: [0.3, 0.25, 0.38], color: "#314e59" }),
          t.jsx(J, { at: [-2.83, 0.253, 0.48], size: [0.15, 0.04, 0.25], color: "#a68352" }),
          t.jsx(Ls, { at: [-2.96, 0.462, 0.48] }),
        ],
      }),
      t.jsx(Ts, { at: [0, 0.02, 0.46], size: [1.8, 0.32], rotation: Gi, lines: ["TICKER TIMER  /  10 Hz", "Δt = 0.100 s"] }),
    ],
  });
}

export const Component = TickerTimer;
export default TickerTimer;
