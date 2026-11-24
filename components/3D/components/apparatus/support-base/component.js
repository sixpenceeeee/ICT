import { yx, j } from "../../_shared/runtime.js";

export function SupportBase({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], width };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(yx, innerProps)
  );
}

export const Component = SupportBase;
export default SupportBase;
