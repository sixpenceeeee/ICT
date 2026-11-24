import { Gc, j } from "../../_shared/runtime.js";

export function EarthGlobe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 1.8, light = [0.85,0.35,0.42], daylit = true, ...rest }) {
  const innerProps = { ...rest, radius, light, daylit };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Gc, innerProps)
  );
}

export const Component = EarthGlobe;
export default EarthGlobe;
