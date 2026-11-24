import { Ls, j } from "../../_shared/runtime.js";

export function SupportBracket({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, front = false, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.08, 0], front };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ls, innerProps)
  );
}

export const Component = SupportBracket;
export default SupportBracket;
