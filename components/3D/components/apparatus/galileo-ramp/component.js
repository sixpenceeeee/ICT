import { j, p9 } from "../../_shared/runtime.js";

const DEFAULT_RAMP_PTS = Array.from({ length: 37 }, (_, i) => {
  const t = -1.2 + (i / 36) * 2.4;
  const y = 0.1 + 0.32 * t * t;
  const angle = Math.atan(0.64 * t);
  return { surfaceX: t, surfaceY: y, angle };
});

export function GalileoRamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = DEFAULT_RAMP_PTS, width = 0.3, thickness = 0.025, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(p9, { ...rest, points, width, thickness })
  );
}

export const Component = GalileoRamp;
export default GalileoRamp;
