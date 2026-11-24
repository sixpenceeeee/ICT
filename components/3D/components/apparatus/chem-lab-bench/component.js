import { Dt, j } from "../../_shared/runtime.js";

export function ChemLabBench({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 7.4, depth = 3.2, ...rest }) {
  const innerProps = { ...rest, width, depth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Dt, innerProps)
  );
}

export const Component = ChemLabBench;
export default ChemLabBench;
