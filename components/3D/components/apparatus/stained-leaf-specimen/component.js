import { j, zc } from "../../_shared/runtime.js";

export function StainedLeafSpecimen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#4c8b3d", covered = 0.45, stained = true, positive = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0, 1.4, 0] }, j.createElement(zc, { ...rest, color, covered, stained, positive }))
  );
}

export const Component = StainedLeafSpecimen;
export default StainedLeafSpecimen;
