import { Af, j } from "../../_shared/runtime.js";

export function OneWayCheckValve({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.55, flap = 0.35, ...rest }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.15, at[2]], rotation, scale },
    j.createElement(Af, { ...rest, radius, flap })
  );
}

export const Component = OneWayCheckValve;
export default OneWayCheckValve;
