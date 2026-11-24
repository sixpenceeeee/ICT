import { Ge, j } from "../../_shared/runtime.js";

export function ChemStand({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 3.2, clampAt = 1.8, arm = 0.8, ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, height, clampAt, arm };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ge, innerProps)
  );
}

export const Component = ChemStand;
export default ChemStand;
