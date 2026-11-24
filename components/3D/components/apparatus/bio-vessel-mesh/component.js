import { j, me } from "../../_shared/runtime.js";

export function BioVesselMesh({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, geometry, kind = "vascular", transparent = false, onClick }) {
  return j.createElement(
    "group",
    { position: [at[0], at[1] + 0.55, at[2]], rotation, scale },
    geometry
      ? j.createElement(me, { geometry, kind, transparent, onClick })
      : j.createElement(
          "mesh",
          { castShadow: true },
          j.createElement("sphereGeometry", { args: [0.42, 32, 24] }),
          j.createElement("meshPhysicalMaterial", { color: kind === "bone" ? "#e5dec8" : "#88b679", roughness: 0.45, clearcoat: 0.15 })
        )
  );
}

export const Component = BioVesselMesh;
export default BioVesselMesh;
