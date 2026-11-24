import { vp, j } from "../../_shared/runtime.js";

export function DCSourceBox({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, title = "DC CELL", value = "3.0 V", ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, title, value };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(vp, innerProps)
  );
}

export const Component = DCSourceBox;
export default DCSourceBox;
