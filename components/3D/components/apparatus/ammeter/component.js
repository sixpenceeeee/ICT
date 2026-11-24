import { Hu, j } from "../../_shared/runtime.js";

export function Ammeter({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 0.36, max = 0.6, title = "直流电流表", size = 1.1, terminals = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Hu, { ...rest, at: [0, 0.55, 0], value, max, unit: "A", title, size, terminals })
  );
}

export const Component = Ammeter;
export default Ammeter;
