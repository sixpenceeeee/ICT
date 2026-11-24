import { or, j } from "../../_shared/runtime.js";

export function CopperWire({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [[-0.9,0.15,0.2],[-0.3,0.35,-0.1],[0.4,0.28,0.25],[0.95,0.15,0]], color = "#b34837", radius = 0.025, ...rest }) {
  const innerProps = { ...rest, points, color, radius };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(or, innerProps)
  );
}

export const Component = CopperWire;
export default CopperWire;
