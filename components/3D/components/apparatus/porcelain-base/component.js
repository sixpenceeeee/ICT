import { Nc, j } from "../../_shared/runtime.js";

export function PorcelainBase({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = [1.2,0.22,0.56], color = "#efede0", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.11, 0], size, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Nc, innerProps)
  );
}

export const Component = PorcelainBase;
export default PorcelainBase;
