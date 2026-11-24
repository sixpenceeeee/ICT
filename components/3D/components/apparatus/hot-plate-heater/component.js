import { x0, j } from "../../_shared/runtime.js";

export function HotPlateHeater({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, on = true, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], on };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(x0, innerProps)
  );
}

export const Component = HotPlateHeater;
export default HotPlateHeater;
