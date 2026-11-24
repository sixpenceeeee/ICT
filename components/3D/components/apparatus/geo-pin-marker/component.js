import { f8, j } from "../../_shared/runtime.js";

export function GeoPinMarker({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, lat = 39.9, lon = 116.4, radius = 1.82, ...rest }) {
  const innerProps = { ...rest, lat, lon, radius };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(f8, innerProps)
  );
}

export const Component = GeoPinMarker;
export default GeoPinMarker;
