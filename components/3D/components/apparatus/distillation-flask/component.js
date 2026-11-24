import { g5, j } from "../../_shared/runtime.js";

export function DistillationFlask({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.55, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.25, 0], fill };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(g5, innerProps)
  );
}

export const Component = DistillationFlask;
export default DistillationFlask;
