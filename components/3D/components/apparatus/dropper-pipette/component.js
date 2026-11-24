import { Pn, j } from "../../_shared/runtime.js";

export function DropperPipette({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.55, 0] };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Pn, innerProps)
  );
}

export const Component = DropperPipette;
export default DropperPipette;
