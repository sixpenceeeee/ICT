import { Ac, j } from "../../_shared/runtime.js";

export function GlassSiphonTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, points = [[-0.7,0.5,0],[-0.3,1.3,0],[0.3,1.3,0],[0.7,0.2,0]], radius = 0.045, glass = true, water = true, ...rest }) {
  const innerProps = { ...rest, points, radius, glass, water };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Ac, innerProps)
  );
}

export const Component = GlassSiphonTube;
export default GlassSiphonTube;
