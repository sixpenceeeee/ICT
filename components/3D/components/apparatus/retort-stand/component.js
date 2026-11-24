import { Mo, j } from "../../_shared/runtime.js";

export function RetortStand({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 2.6, arm = 0.9, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, height, arm };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Mo, innerProps)
  );
}

export const Component = RetortStand;
export default RetortStand;
