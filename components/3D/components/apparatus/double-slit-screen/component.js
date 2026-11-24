import { _b, j } from "../../_shared/runtime.js";

export function DoubleSlitScreen({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, separation = 0.2, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [0.94, -0.35, 0], rotation: [0, Math.PI / 2, 0] }, j.createElement(_b, { ...rest, separation }))
  );
}

export const Component = DoubleSlitScreen;
export default DoubleSlitScreen;
