import { j, vb } from "../../_shared/runtime.js";

export function ProjectileLauncher({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, height = 1.5, ready = true, ...rest }) {
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement("group", { position: [2.85, 0, 0] }, j.createElement(vb, { ...rest, height, ready }))
  );
}

export const Component = ProjectileLauncher;
export default ProjectileLauncher;
