import { R, j } from "../../_shared/runtime.js";

export function MetalBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = [0.9,0.55,0.65], color = "#65717c", ...rest }) {
  const innerProps = { ...rest, at: [0, (size?.[1] ?? 0.55) / 2, 0], size, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(R, innerProps)
  );
}

export const Component = MetalBlock;
export default MetalBlock;
