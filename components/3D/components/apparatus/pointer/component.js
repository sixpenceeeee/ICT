import { j } from "../../_shared/runtime.js";
export function Pointer({ at = [0, 0, 0], rotation = [0, 0, Math.PI / 2], scale = 1 }) {
  return j.createElement("group", { position: at, rotation, scale }, j.createElement("mesh", null, j.createElement("cylinderGeometry", { args: [0.018, 0.018, 0.5, 16] }), j.createElement("meshStandardMaterial", { color: 0xb94a3a, metalness: 0.55, roughness: 0.3 })));
}
export const Component = Pointer;
export default Pointer;
