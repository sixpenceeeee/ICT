import { vn, j } from "../../_shared/runtime.js";

export function ArrowVector({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, from = [-0.7,0.45,0], to = [0.8,0.45,0], color = "#f4bf6e", ...rest }) {
  const innerProps = { ...rest, from, to, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(vn, innerProps)
  );
}

export const Component = ArrowVector;
export default ArrowVector;
