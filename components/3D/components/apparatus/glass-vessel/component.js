import { Pe, j } from "../../_shared/runtime.js";

export function GlassVessel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.65, height = 1.7, closedTop = false, ...rest }) {
  const innerProps = { ...rest, at: [0, height / 2, 0], radius, height, closedTop };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Pe, innerProps)
  );
}

export const Component = GlassVessel;
export default GlassVessel;
