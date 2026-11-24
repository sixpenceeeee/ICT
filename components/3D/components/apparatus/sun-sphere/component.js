import { $x, j } from "../../_shared/runtime.js";

export function SunSphere({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = 1.5, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], size };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement($x, innerProps)
  );
}

export const Component = SunSphere;
export default SunSphere;
