import { zx, j } from "../../_shared/runtime.js";

export function BottleLabel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, text = "NaOH 溶液", width = 0.9, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.35, 0], text, width };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(zx, innerProps)
  );
}

export const Component = BottleLabel;
export default BottleLabel;
