import { j, wt } from "../../_shared/runtime.js";

export function ParticleCloud({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, time, count = 36, color = "#9ee5f5", height = 1.6, radius = 0.35, kind = "bubbles", active = true, density = 1, ...rest }) {
  const localTime = j.useRef(0);
  const tRef = time ?? localTime;
  const activeFn = typeof active === "function" ? active : () => Boolean(active);
  const densityFn = typeof density === "function" ? density : () => Number(density);
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(wt, { ...rest, base: [0, 0.1, 0], time: tRef, count, color, height, radius, kind, active: activeFn, density: densityFn })
  );
}

export const Component = ParticleCloud;
export default ParticleCloud;
