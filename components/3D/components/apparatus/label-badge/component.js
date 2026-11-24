import { y, j } from "../../_shared/runtime.js";

export function LabelBadge({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, children = "3D 空间标注示例", tone = "neutral", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.55, 0], children, tone };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(y, innerProps)
  );
}

export const Component = LabelBadge;
export default LabelBadge;
