import { Yw, j } from "../../_shared/runtime.js";

export function OpticalCandle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.55, 0] }, j.createElement(Yw, {}))
  );
}

export const Component = OpticalCandle;
export default OpticalCandle;
