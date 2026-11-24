import { J4, j } from "../../_shared/runtime.js";

export function LeverBeam({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, leftMass = 2, rightMass = 2, leftArm = 0.6, rightArm = 0.6, tilt = 0, ...rest }) {
  const innerProps = { ...rest, leftMass, rightMass, leftArm, rightArm, tilt };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(J4, innerProps)
  );
}

export const Component = LeverBeam;
export default LeverBeam;
