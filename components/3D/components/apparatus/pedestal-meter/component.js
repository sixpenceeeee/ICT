import { Of, j } from "../../_shared/runtime.js";

export function PedestalMeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 2.5, max = 3, unit = "V", title = "直流电压表", ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], value, max, unit, title };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Of, innerProps)
  );
}

export const Component = PedestalMeter;
export default PedestalMeter;
