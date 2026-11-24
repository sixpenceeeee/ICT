import { Sa, j } from "../../_shared/runtime.js";

export function TerminalBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 0.45, depth = 0.55, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.05, 0], width, depth };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Sa, innerProps)
  );
}

export const Component = TerminalBlock;
export default TerminalBlock;
