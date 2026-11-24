import { Wh, j } from "../../_shared/runtime.js";

export function KnifeSwitch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, closed = 0, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], closed, onClick: rest.onClick || (() => {}) };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Wh, innerProps)
  );
}

export const Component = KnifeSwitch;
export default KnifeSwitch;
