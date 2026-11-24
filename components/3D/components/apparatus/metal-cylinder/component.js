import { kt, j } from "../../_shared/runtime.js";

export function MetalCylinder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.2, length = 0.9, color = "#909ea4", ...rest }) {
  const innerProps = { ...rest, at: [0, length / 2, 0], radius, length, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(kt, innerProps)
  );
}

export const Component = MetalCylinder;
export default MetalCylinder;
