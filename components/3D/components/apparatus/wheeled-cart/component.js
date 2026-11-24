import { W5, j } from "../../_shared/runtime.js";

export function WheeledCart({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, wheels, length = 0.45, width = 0.28, wheelRadius = 0.055, deck = 0.16, children, ...rest }) {
  const localRef = j.useRef([]);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(W5, { ...rest, wheels: wheels || localRef, length, width, wheelRadius, deck }, children)
  );
}

export const Component = WheeledCart;
export default WheeledCart;
