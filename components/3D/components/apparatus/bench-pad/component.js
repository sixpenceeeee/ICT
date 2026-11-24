import { Vo, j } from "../../_shared/runtime.js";

export function BenchPad({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = [1.8,1], dark = true, ...rest }) {
  const innerProps = { ...rest, at: [0, 0.02, 0], size, dark };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Vo, innerProps)
  );
}

export const Component = BenchPad;
export default BenchPad;
