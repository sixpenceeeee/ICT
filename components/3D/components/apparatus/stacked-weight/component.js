import { wi, j } from "../../_shared/runtime.js";

export function StackedWeight({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, top = 0, grams = 200, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, top, grams };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(wi, innerProps)
  );
}

export const Component = StackedWeight;
export default StackedWeight;
