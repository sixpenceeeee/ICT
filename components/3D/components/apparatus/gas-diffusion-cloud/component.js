import { Jl, j } from "../../_shared/runtime.js";

export function GasDiffusionCloud({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, amount = 1.5, color = "#a16fbe", height = 1.9, radius = 0.45, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Jl, { ...rest, at: [0, 0.2, 0], time: time ?? localTime, amount, color, height, radius })
  );
}

export const Component = GasDiffusionCloud;
export default GasDiffusionCloud;
