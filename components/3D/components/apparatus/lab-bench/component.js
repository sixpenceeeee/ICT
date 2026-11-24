import { Me, j } from "../../_shared/runtime.js";

export function LabBench({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 5.5, depth = 2.8, ...rest }) {
  const innerProps = { ...rest, width, depth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Me, innerProps)
  );
}

export const Component = LabBench;
export default LabBench;
