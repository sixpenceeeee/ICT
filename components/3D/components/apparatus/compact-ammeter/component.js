import { mc, j } from "../../_shared/runtime.js";

export function CompactAmmeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, name = "AMMETER · A", value = "0.42 A", polarity = true, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, name, value, polarity };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(mc, innerProps)
  );
}

export const Component = CompactAmmeter;
export default CompactAmmeter;
