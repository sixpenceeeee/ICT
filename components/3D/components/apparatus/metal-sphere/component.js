import { $d, j } from "../../_shared/runtime.js";

export function MetalSphere({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#b7c4cc", r = 0.22, metalness = 0.87, ...rest }) {
  const innerProps = { ...rest, at: [0, r, 0], color, r, metalness };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement($d, innerProps)
  );
}

export const Component = MetalSphere;
export default MetalSphere;
