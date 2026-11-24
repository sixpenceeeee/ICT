import { Li, j } from "../../_shared/runtime.js";

export function GraduatedSyringe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, volume = 120, capacity = 300, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.7, 0], volume, capacity };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Li, innerProps)
  );
}

export const Component = GraduatedSyringe;
export default GraduatedSyringe;
