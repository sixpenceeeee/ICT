import { Jw, j } from "../../_shared/runtime.js";

export function DeformablePressureSponge({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, depth = 0.25, footprint = [1.2,0.8], ...rest }) {
  const innerProps = { ...rest, depth, footprint };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Jw, innerProps)
  );
}

export const Component = DeformablePressureSponge;
export default DeformablePressureSponge;
