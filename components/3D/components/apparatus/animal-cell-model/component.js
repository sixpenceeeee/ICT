import { _p, j } from "../../_shared/runtime.js";

export function AnimalCellModel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 45, part = 0, guides = false, change, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(_p, { ...rest, plant: false, p: { spread, part }, guides, change: change || (() => {}) })
  );
}

export const Component = AnimalCellModel;
export default AnimalCellModel;
