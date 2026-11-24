import { Ww, j } from "../../_shared/runtime.js";

export function OpticalBench({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const innerProps = { ...rest };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ww, innerProps)
  );
}

export const Component = OpticalBench;
export default OpticalBench;
