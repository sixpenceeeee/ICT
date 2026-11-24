import { vM, j } from "../../_shared/runtime.js";

export function Thermometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, sensor = 0.5, top = 2.6, ...rest }) {
  const innerProps = { ...rest, x: 0, sensor, top };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(vM, innerProps)
  );
}

export const Component = Thermometer;
export default Thermometer;
