import { Le, j } from "../../_shared/runtime.js";

export function ScaleRuler({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 3.4, max = 50, unit = "cm", vertical = false, reverse = false, ...rest }) {
  const innerProps = { ...rest, at: [0, vertical ? length / 2 : 0.04, 0], length, max, unit, vertical, reverse };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Le, innerProps)
  );
}

export const Component = ScaleRuler;
export default ScaleRuler;
