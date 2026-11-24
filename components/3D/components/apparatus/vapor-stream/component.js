import { j, su } from "../../_shared/runtime.js";

export function VaporStream({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, from = [-1.0, 0.9, 0], to = [1.0, 0.9, 0], active = true, count = 10, ...rest }) {
  const localTime = j.useRef(0);
  const activeFn = typeof active === "function" ? active : () => Boolean(active);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(su, { ...rest, time: time ?? localTime, from, to, active: activeFn, count })
  );
}

export const Component = VaporStream;
export default VaporStream;
