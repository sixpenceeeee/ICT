import { Tn, j } from "../../_shared/runtime.js";

export function WallSocketUnit({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.3, 0] };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Tn, innerProps)
  );
}

export const Component = WallSocketUnit;
export default WallSocketUnit;
