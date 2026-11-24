import { f9, j } from "../../_shared/runtime.js";

export function MaxwellFlywheel({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.36, axle = 0.032, rotor, ...rest }) {
  const localRotor = j.useRef(null);
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.45, at[2]], rotation, scale },
    j.createElement(f9, { ...rest, radius, axle, rotor: rotor || localRotor })
  );
}

export const Component = MaxwellFlywheel;
export default MaxwellFlywheel;
