import { t1, j } from "../../_shared/runtime.js";

export function MetricRailScale({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, zero = -1.4, length = 2.8, max = 100, y = 0.04, z = 0, pointer = 0.2, ...rest }) {
  const innerProps = { ...rest, zero, length, max, y, z, pointer };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(t1, innerProps)
  );
}

export const Component = MetricRailScale;
export default MetricRailScale;
