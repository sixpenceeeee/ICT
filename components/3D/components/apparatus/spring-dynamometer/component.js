import { Bs, j } from "../../_shared/runtime.js";

export function SpringDynamometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 4.5, max = 10, ...rest }) {
  const innerProps = { ...rest, at: [0, 1.3, 0], value, max };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Bs, innerProps)
  );
}

export const Component = SpringDynamometer;
export default SpringDynamometer;
