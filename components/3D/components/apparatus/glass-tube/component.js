import { ye, j } from "../../_shared/runtime.js";

export function GlassTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [[-0.8,0.9,0],[-0.4,1.4,0],[0.4,1.4,0],[0.8,0.4,0]], radius = 0.045, color = "#afc9cd", ...rest }) {
  const innerProps = { ...rest, points, radius, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(ye, innerProps)
  );
}

export const Component = GlassTube;
export default GlassTube;
