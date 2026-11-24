import { U, j } from "../../_shared/runtime.js";

export function ActionButton({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, label = "点击交互动作", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.4, 0], label, onClick: rest.onClick || (() => {}) };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(U, innerProps)
  );
}

export const Component = ActionButton;
export default ActionButton;
