import { _p, j } from "../../_shared/runtime.js";

export function PlantCellModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 45, part = 0, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(_p, { ...rest, plant: true, p: { spread, part }, guides, change: change || (() => {}) })
  );
}

export const Component = PlantCellModel;
export default PlantCellModel;
