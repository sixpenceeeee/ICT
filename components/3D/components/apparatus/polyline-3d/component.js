import { q, j } from "../../_shared/runtime.js";

export function Polyline3D({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [[-0.8,0.2,0.2],[-0.2,0.65,-0.15],[0.4,0.35,0.15],[0.85,0.75,0]], color = "#ffcf65", lineWidth = 2.5, ...rest }) {
  const innerProps = { ...rest, points, color, lineWidth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(q, innerProps)
  );
}

export const Component = Polyline3D;
export default Polyline3D;
