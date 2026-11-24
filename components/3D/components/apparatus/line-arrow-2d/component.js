import { de, j } from "../../_shared/runtime.js";

export function LineArrow2D({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, from = [-0.8,0.5,0], to = [0.8,0.5,0], color = "#e6b965", ...rest }) {
  const innerProps = { ...rest, from, to, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(de, innerProps)
  );
}

export const Component = LineArrow2D;
export default LineArrow2D;
