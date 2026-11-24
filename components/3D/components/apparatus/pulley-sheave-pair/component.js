import { jf, j } from "../../_shared/runtime.js";

export function PulleySheavePair({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4, moving = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.55, 0], angle, moving };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(jf, innerProps)
  );
}

export const Component = PulleySheavePair;
export default PulleySheavePair;
