import { SM, j } from "../../_shared/runtime.js";

export function SoapFoamColumn({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, amount = 1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.2, 0], amount };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(SM, innerProps)
  );
}

export const Component = SoapFoamColumn;
export default SoapFoamColumn;
