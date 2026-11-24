import { mc, j } from "../../_shared/runtime.js";

export function CompactVoltmeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, name = "VOLTMETER · V", value = "2.45 V", polarity = true, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, name, value, polarity };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(mc, innerProps)
  );
}

export const Component = CompactVoltmeter;
export default CompactVoltmeter;
