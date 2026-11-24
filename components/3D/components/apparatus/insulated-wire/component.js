import { qt, j } from "../../_shared/runtime.js";

export function InsulatedWire({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [[-0.9,0.12,0.2],[-0.2,0.32,-0.2],[0.4,0.22,0.25],[0.95,0.12,0]], color = "#263642", radius = 0.027, ...rest }) {
  const innerProps = { ...rest, points, color, radius };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(qt, innerProps)
  );
}

export const Component = InsulatedWire;
export default InsulatedWire;
