import { Hu, j } from "../../_shared/runtime.js";

export function Voltmeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 1.8, max = 3, title = "直流电压表", size = 1.1, terminals = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hu, { ...rest, at: [0, 0.55, 0], value, max, unit: "V", title, size, terminals })
  );
}

export const Component = Voltmeter;
export default Voltmeter;
