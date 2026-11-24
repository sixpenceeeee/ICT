import { Mf, j } from "../../_shared/runtime.js";

export function PulleyYokeFrame({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, up = true, ...rest }) {
  const innerProps = { ...rest, x: 0, y: 0.3, up };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Mf, innerProps)
  );
}

export const Component = PulleyYokeFrame;
export default PulleyYokeFrame;
