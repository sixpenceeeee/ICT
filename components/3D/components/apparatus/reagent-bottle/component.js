import { Mt, j } from "../../_shared/runtime.js";

export function ReagentBottle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, text = "HCl", color = "#715b39", ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], text, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Mt, innerProps)
  );
}

export const Component = ReagentBottle;
export default ReagentBottle;
