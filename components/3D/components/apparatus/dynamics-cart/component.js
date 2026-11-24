import { hc, j } from "../../_shared/runtime.js";

export function DynamicsCart({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fan = false, angle = 0, weights = 2, flag = true, travel = 0, ...rest }) {
  const innerProps = { ...rest, x: 0, fan, angle, weights, flag, travel };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(hc, innerProps)
  );
}

export const Component = DynamicsCart;
export default DynamicsCart;
