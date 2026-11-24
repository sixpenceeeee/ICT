import { k, j } from "../../_shared/runtime.js";

export function CylinderRod({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, from = [-0.7,0.25,0], to = [0.7,0.75,0], radius = 0.04, color = "#b2b7c1", ...rest }) {
  const innerProps = { ...rest, from, to, radius, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(k, innerProps)
  );
}

export const Component = CylinderRod;
export default CylinderRod;
