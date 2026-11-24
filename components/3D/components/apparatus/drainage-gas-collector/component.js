import { Wj, j } from "../../_shared/runtime.js";

export function DrainageGasCollector({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, volume = 90, active = true, ...rest }) {
  const localTime = j.useRef(0);
  const volFn = typeof volume === "function" ? volume : () => Number(volume);
  const actFn = typeof active === "function" ? active : () => Boolean(active);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Wj, { ...rest, x: 0, volume: volFn, time: time ?? localTime, active: actFn })
  );
}

export const Component = DrainageGasCollector;
export default DrainageGasCollector;
