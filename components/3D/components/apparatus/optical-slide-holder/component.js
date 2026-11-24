import { k1, j } from "../../_shared/runtime.js";

export function OpticalSlideHolder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const innerProps = { ...rest, x: 0 };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(k1, innerProps)
  );
}

export const Component = OpticalSlideHolder;
export default OpticalSlideHolder;
