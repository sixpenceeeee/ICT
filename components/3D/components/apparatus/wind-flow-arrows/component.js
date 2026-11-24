import { bi, j } from "../../_shared/runtime.js";

const DEFAULT_ROUTES = [
  { points: [[-1.8, 0.35, 0.5], [-0.5, 0.95, 0.1], [0.9, 0.7, -0.3], [1.9, 0.2, -0.6]], color: "#79d8f0", speed: 0.25 },
  { points: [[1.9, 1.1, 0.4], [0.5, 0.4, 0.1], [-0.8, 0.65, -0.2], [-1.8, 1.2, -0.5]], color: "#ffab70", speed: 0.22 },
];

export function WindFlowArrows({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1.4, time, routes = DEFAULT_ROUTES, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation },
    j.createElement(bi, { ...rest, routes, time: time ?? localTime, scale })
  );
}

export const Component = WindFlowArrows;
export default WindFlowArrows;
