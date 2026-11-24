import { Uj, j } from "../../_shared/runtime.js";

export function SublimationDish({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ice = true, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.25, 0], ice };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Uj, innerProps)
  );
}

export const Component = SublimationDish;
export default SublimationDish;
