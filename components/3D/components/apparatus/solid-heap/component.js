import { Nt, j } from "../../_shared/runtime.js";

export function SolidHeap({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.45, color = "#69324f", amount = 1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.05, 0], radius, color, amount };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Nt, innerProps)
  );
}

export const Component = SolidHeap;
export default SolidHeap;
