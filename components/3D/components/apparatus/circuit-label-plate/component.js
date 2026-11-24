import { Cc, j } from "../../_shared/runtime.js";

export function CircuitLabelPlate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, text = "R = 10 Ω", width = 1, height = 0.24, color = "#dfdfce", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.25, 0], text, width, height, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Cc, innerProps)
  );
}

export const Component = CircuitLabelPlate;
export default CircuitLabelPlate;
