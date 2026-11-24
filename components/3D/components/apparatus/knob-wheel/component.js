import { rh, j } from "../../_shared/runtime.js";

export function KnobWheel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#2b3a43", radius = 0.24, axis = "y", index = 0, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.14, 0], color, radius, axis, index };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(rh, innerProps)
  );
}

export const Component = KnobWheel;
export default KnobWheel;
