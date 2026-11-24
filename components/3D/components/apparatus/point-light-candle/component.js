import { mm, j } from "../../_shared/runtime.js";

export function PointLightCandle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 1.1, ...rest }) {
  const innerProps = { ...rest, x: 0, height };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(mm, innerProps)
  );
}

export const Component = PointLightCandle;
export default PointLightCandle;
