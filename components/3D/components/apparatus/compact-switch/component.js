import { yp, j } from "../../_shared/runtime.js";

export function CompactSwitch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, closed = 1, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, closed };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(yp, innerProps)
  );
}

export const Component = CompactSwitch;
export default CompactSwitch;
