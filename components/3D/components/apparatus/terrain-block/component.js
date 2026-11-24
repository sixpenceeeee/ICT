import { kn, j } from "../../_shared/runtime.js";

export function TerrainBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 4.5, depth = 2.8, top = 0.4, thickness = 0.5, color = "#203745", ...rest }) {
  const innerProps = { ...rest, width, depth, top, thickness, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(kn, innerProps)
  );
}

export const Component = TerrainBlock;
export default TerrainBlock;
