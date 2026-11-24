import { wb, j } from "../../_shared/runtime.js";

export function SlidingRheostat({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, load = 8, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-2.1, 0, 0.94] }, j.createElement(wb, { ...rest, load }))
  );
}

export const Component = SlidingRheostat;
export default SlidingRheostat;
