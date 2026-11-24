import { s2, j } from "../../_shared/runtime.js";

export function ResistanceWirePost({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#b79c72", ...rest }) {
  const innerProps = { ...rest, x: 0, z: 0, color };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(s2, innerProps)
  );
}

export const Component = ResistanceWirePost;
export default ResistanceWirePost;
