import { Ar, j } from "../../_shared/runtime.js";

export function Flame({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, on = true, size = 1.5, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ar, { ...rest, at: [0, 0.25, 0], time: time ?? localTime, on, size })
  );
}

export const Component = Flame;
export default Flame;
