import { tt, j } from "../../_shared/runtime.js";

export function LiquidFill({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.55, height = 1.4, fill = 0.7, color = "#78b5c5", ...rest }) {
  const innerProps = { ...rest, radius, height, fill, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(tt, innerProps)
  );
}

export const Component = LiquidFill;
export default LiquidFill;
