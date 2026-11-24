import { Hu, j } from "../../_shared/runtime.js";

export function DCMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 0.45, max = 1, unit = "A", title = "直流电表", size = 1.1, terminals = true, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.55, 0], value, max, unit, title, size, terminals };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hu, innerProps)
  );
}

export const Component = DCMeter;
export default DCMeter;
