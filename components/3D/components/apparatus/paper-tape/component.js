import { mb, j } from "../../_shared/runtime.js";

export function PaperTape({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [0.1,0.22,0.38,0.58,0.82], end = 0.58, ...rest }) {
  const innerProps = { ...rest, points, end };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(mb, innerProps)
  );
}

export const Component = PaperTape;
export default PaperTape;
