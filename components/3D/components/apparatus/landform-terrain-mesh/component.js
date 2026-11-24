import { hp, j } from "../../_shared/runtime.js";

const DEFAULT_HEIGHT_FN = (x, z) => 0.4 + 1.35 * Math.exp(-(x * x * 0.25 + z * z * 0.4));

export function LandformTerrainMesh({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.65, height = DEFAULT_HEIGHT_FN, shade = 0.65, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(hp, { ...rest, height, shade })
  );
}

export const Component = LandformTerrainMesh;
export default LandformTerrainMesh;
