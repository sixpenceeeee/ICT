import { q4, j } from "../../_shared/runtime.js";

export function PendulumBobAssembly({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 1, angle = 0.25, guide = true, showBob = true, ...rest }) {
  const innerProps = { ...rest, length, angle, guide, showBob };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(q4, innerProps)
  );
}

export const Component = PendulumBobAssembly;
export default PendulumBobAssembly;
