import { m8, j } from "../../_shared/runtime.js";

export function GraticuleGlobe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 1.85, full = true, ...rest }) {
  const innerProps = { ...rest, radius, full };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(m8, innerProps)
  );
}

export const Component = GraticuleGlobe;
export default GraticuleGlobe;
