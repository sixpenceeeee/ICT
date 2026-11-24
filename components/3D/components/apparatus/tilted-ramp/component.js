import { oh, j } from "../../_shared/runtime.js";

export function TiltedRamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.14, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.45, 0], angle };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(oh, innerProps)
  );
}

export const Component = TiltedRamp;
export default TiltedRamp;
