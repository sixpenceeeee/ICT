import { V9, j } from "../../_shared/runtime.js";

export function ElectricKettle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, powered = true, toggle, onClick }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, -0.85, 0] }, j.createElement(V9, { kind: 1, x: 0, powered: Boolean(powered), toggle: toggle || onClick || (() => {}) }))
  );
}

export const Component = ElectricKettle;
export default ElectricKettle;
