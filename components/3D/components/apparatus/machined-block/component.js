import { J, j } from "../../_shared/runtime.js";

export function MachinedBlock({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, size = [0.95,0.4,0.7], color = "#6e7e86", metal = 0.72, rough = 0.29, ...rest }) {
  const innerProps = { ...rest, at: [0, (size?.[1] ?? 0.4) / 2, 0], size, color, metal, rough };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(J, innerProps)
  );
}

export const Component = MachinedBlock;
export default MachinedBlock;
