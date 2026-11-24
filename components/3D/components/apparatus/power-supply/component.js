import { Hh, j } from "../../_shared/runtime.js";

export function PowerSupply({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, voltage = 6, currentMode = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], voltage, currentMode };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hh, innerProps)
  );
}

export const Component = PowerSupply;
export default PowerSupply;
