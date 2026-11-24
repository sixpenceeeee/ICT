import { D9, j } from "../../_shared/runtime.js";

export function PerforatedPressureColumn({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 0.7, holes = [1.1, 2.4, 3.8], ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [1.75, -0.17, 0] }, j.createElement(D9, { ...rest, holes }))
  );
}

export const Component = PerforatedPressureColumn;
export default PerforatedPressureColumn;
