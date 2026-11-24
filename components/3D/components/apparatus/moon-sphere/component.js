import { Vm, j } from "../../_shared/runtime.js";

export function MoonSphere({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 1.65, light = [0.85,0.2,0.5], observer = false, ...rest }) {
  const innerProps = { ...rest, radius, light, observer };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Vm, innerProps)
  );
}

export const Component = MoonSphere;
export default MoonSphere;
