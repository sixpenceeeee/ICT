import { Vw, j } from "../../_shared/runtime.js";

export function OpticalFlame({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -1.35, 0] }, j.createElement(Vw, {}))
  );
}

export const Component = OpticalFlame;
export default OpticalFlame;
