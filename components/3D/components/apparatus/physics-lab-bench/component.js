import { Co, j } from "../../_shared/runtime.js";

export function PhysicsLabBench({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 6.4, depth = 3, ...rest }) {
  const innerProps = { ...rest, width, depth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Co, innerProps)
  );
}

export const Component = PhysicsLabBench;
export default PhysicsLabBench;
