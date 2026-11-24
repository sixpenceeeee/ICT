import { jn, j } from "../../_shared/runtime.js";

export function GlassTank({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width = 1.8, height = 1.6, depth = 1.3, level = 1.1, ...rest }) {
  const innerProps = { ...rest, at: [0, 0, 0], width, height, depth, level };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(jn, innerProps)
  );
}

export const Component = GlassTank;
export default GlassTank;
