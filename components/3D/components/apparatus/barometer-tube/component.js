import { kw, j } from "../../_shared/runtime.js";

export function BarometerTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 1.8, angle = 0, ...rest }) {
  const innerProps = { ...rest, length, angle };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(kw, innerProps)
  );
}

export const Component = BarometerTube;
export default BarometerTube;
