import { xn, j } from "../../_shared/runtime.js";

export function SpecimenNamePlate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, text = "生物显微切面", width = 1.5, height = 0.32, color = "#bfd8ce", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.25, 0], text, width, height, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(xn, innerProps)
  );
}

export const Component = SpecimenNamePlate;
export default SpecimenNamePlate;
