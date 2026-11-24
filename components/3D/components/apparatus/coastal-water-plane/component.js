import { ep, j } from "../../_shared/runtime.js";

export function CoastalWaterPlane({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.7, time, coast = true, daylight = 1, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(ep, { ...rest, time: time ?? localTime, coast, daylight })
  );
}

export const Component = CoastalWaterPlane;
export default CoastalWaterPlane;
