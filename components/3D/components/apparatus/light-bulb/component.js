import { Mg, j } from "../../_shared/runtime.js";

export function LightBulb({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, brightness = 0.85, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], brightness };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Mg, innerProps)
  );
}

export const Component = LightBulb;
export default LightBulb;
