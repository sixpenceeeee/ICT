import { Vu, j } from "../../_shared/runtime.js";

export function BioSpecimenBench({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 5.8, depth = 3, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], width, depth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Vu, innerProps)
  );
}

export const Component = BioSpecimenBench;
export default BioSpecimenBench;
