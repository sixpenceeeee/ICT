import { Cb, j } from "../../_shared/runtime.js";

export function Micrometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, diameter = 0.45, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-2.72, 0, -1.05] }, j.createElement(Cb, { ...rest, diameter }))
  );
}

export const Component = Micrometer;
export default Micrometer;
