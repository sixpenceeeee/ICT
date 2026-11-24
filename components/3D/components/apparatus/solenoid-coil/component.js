import { Ab, j } from "../../_shared/runtime.js";

export function SolenoidCoil({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, turns = 360, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [-0.6, 0, 0] }, j.createElement(Ab, { ...rest, turns }))
  );
}

export const Component = SolenoidCoil;
export default SolenoidCoil;
