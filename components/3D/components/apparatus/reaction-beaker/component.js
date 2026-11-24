import { bn, j } from "../../_shared/runtime.js";

export function ReactionBeaker({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.55, color = "#9abec7", ...rest }) {
  const innerProps = { ...rest, x: 0, fill, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(bn, innerProps)
  );
}

export const Component = ReactionBeaker;
export default ReactionBeaker;
