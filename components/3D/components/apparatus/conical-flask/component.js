import { Xo, j } from "../../_shared/runtime.js";

export function ConicalFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.55, color = "#9cc4d1", ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], fill, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Xo, innerProps)
  );
}

export const Component = ConicalFlask;
export default ConicalFlask;
