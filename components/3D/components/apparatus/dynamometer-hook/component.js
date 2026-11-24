import { Cn, j } from "../../_shared/runtime.js";

export function DynamometerHook({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 4.2, max = 10, direction = 1, ...rest }) {
  const innerProps = { ...rest, hook: [0, 0.25, 0], value, max, direction };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Cn, innerProps)
  );
}

export const Component = DynamometerHook;
export default DynamometerHook;
