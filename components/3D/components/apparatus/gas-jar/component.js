import { Nx, j } from "../../_shared/runtime.js";

export function GasJar({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.75, fill = 0.5, color = "#9ebfca", ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], radius, fill, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Nx, innerProps)
  );
}

export const Component = GasJar;
export default GasJar;
