import { j } from "../../_shared/runtime.js";

export function SuspensionLine({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, length = 0.55, radius = 0.012 }) {
  return j.createElement("group", { position: at, rotation, scale },
    j.createElement("mesh", { position: [0, -length / 2, 0] },
      j.createElement("cylinderGeometry", { args: [radius, radius, length, 16] }),
      j.createElement("meshStandardMaterial", { color: 0xb9c5c7, metalness: 0.7, roughness: 0.25 })
    ),
    j.createElement("mesh", { position: [0, 0, 0], rotation: [Math.PI / 2, 0, 0] },
      j.createElement("torusGeometry", { args: [0.055, 0.012, 10, 24] }),
      j.createElement("meshStandardMaterial", { color: 0xcbd5d5, metalness: 0.65, roughness: 0.25 })
    ),
    j.createElement("mesh", { position: [0, -length, 0], rotation: [Math.PI / 2, 0, 0] },
      j.createElement("torusGeometry", { args: [0.06, 0.013, 10, 24] }),
      j.createElement("meshStandardMaterial", { color: 0xcbd5d5, metalness: 0.65, roughness: 0.25 })
    )
  );
}

export const Component = SuspensionLine;
export default SuspensionLine;
