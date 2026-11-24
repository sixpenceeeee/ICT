import { j, yu } from "../../_shared/runtime.js";

export function BrassOpticalStand({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, top = 1.4 }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.5, 0] }, j.createElement(yu, { top }))
  );
}

export const Component = BrassOpticalStand;
export default BrassOpticalStand;
