import { j } from "../../_shared/runtime.js";

export function IronClamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const metal = { color: 0x8b6a35, metalness: 0.62, roughness: 0.3 };
  return j.createElement("group", { position: at, rotation, scale },
    j.createElement("mesh", { position: [0, 0, 0] }, j.createElement("boxGeometry", { args: [0.22, 0.12, 0.26] }), j.createElement("meshStandardMaterial", metal)),
    j.createElement("mesh", { position: [0.12, -0.15, 0] }, j.createElement("boxGeometry", { args: [0.08, 0.28, 0.12] }), j.createElement("meshStandardMaterial", metal))
  );
}
export const Component = IronClamp;
export default IronClamp;
