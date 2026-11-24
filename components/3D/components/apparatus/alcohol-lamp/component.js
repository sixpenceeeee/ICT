import { f0, j } from "../../_shared/runtime.js";

export function AlcoholLamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, on = true, onClick, ...rest }) {
  const localTime = j.useRef(0);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(f0, { ...rest, at: [0, 0, 0], time: time ?? localTime, on, onClick })
  );
}

export const Component = AlcoholLamp;
export default AlcoholLamp;
