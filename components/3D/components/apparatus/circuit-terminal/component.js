import { an, j } from "../../_shared/runtime.js";

export function CircuitTerminal({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, positive = true, selected = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.15, 0], positive, selected };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(an, innerProps)
  );
}

export const Component = CircuitTerminal;
export default CircuitTerminal;
