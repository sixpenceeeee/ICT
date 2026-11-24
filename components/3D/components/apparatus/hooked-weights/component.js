import { fm, j } from "../../_shared/runtime.js";

export function HookedWeights({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, count = 3, ...rest }) {
  const innerProps = { ...rest, at: [0, 1.35, 0], count };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(fm, innerProps)
  );
}

export const Component = HookedWeights;
export default HookedWeights;
