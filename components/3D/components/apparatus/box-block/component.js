import { Ve, j } from "../../_shared/runtime.js";

export function BoxBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = [0.8,0.5,0.6], color = "#9c7b56", ...rest }) {
  const innerProps = { ...rest, position: [0, (size?.[1] ?? 0.5) / 2, 0], size, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ve, innerProps)
  );
}

export const Component = BoxBlock;
export default BoxBlock;
