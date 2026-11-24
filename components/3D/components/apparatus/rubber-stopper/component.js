import { dt, j } from "../../_shared/runtime.js";

export function RubberStopper({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.35, height = 0.2, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.1, 0], radius, height };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(dt, innerProps)
  );
}

export const Component = RubberStopper;
export default RubberStopper;
