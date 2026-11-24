import { ws, j } from "../../_shared/runtime.js";

export function BrassWeight({ at = [0, 0, 0], rotation = [0, 0, 0], grams = 100, scale = 1.5, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], grams, scale };
  return j.createElement(
    "group",
    { position: at, rotation },
    j.createElement(ws, innerProps)
  );
}

export const Component = BrassWeight;
export default BrassWeight;
