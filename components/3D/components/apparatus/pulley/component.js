import { gu, j } from "../../_shared/runtime.js";

export function Pulley({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0.4, horizontal = false, moving = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.55, 0], angle, horizontal, moving };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(gu, innerProps)
  );
}

export const Component = Pulley;
export default Pulley;
