import { j } from "../../_shared/runtime.js";

export function GraduatedCylinder({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, radius = 0.42, height = 1.55, capacity = 200, fill = 0.72, gasVolume = 0, inverted = false }) {
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const y = 0.12 + (height * 0.76 * i) / 10;
    const major = i % 5 === 0;
    return j.createElement("mesh", { key: `tick-${i}`, position: [-radius * 0.62, y, radius + 0.012] },
      j.createElement("boxGeometry", { args: [major ? radius * 0.55 : radius * 0.32, 0.012, 0.012] }),
      j.createElement("meshStandardMaterial", { color: 0xcfd9d7, metalness: 0.3, roughness: 0.38 })
    );
  });
  const level = Math.max(0.08, Math.min(0.92, fill));
  const waterHeight = height * level;
  const gasRatio = Math.max(0, Math.min(0.92, Number(gasVolume || 0) / Math.max(1, Number(capacity || 200))));
  const gasHeight = height * gasRatio;
  const gasY = height - gasHeight / 2;
  const effectiveRotation = Array.isArray(rotation) ? rotation.slice() : [0, 0, 0];
  if (inverted) effectiveRotation[0] += Math.PI;
  return j.createElement("group", { position: at, rotation: effectiveRotation, scale },
    j.createElement("mesh", { position: [0, height / 2, 0] },
      j.createElement("cylinderGeometry", { args: [radius, radius, height, 48, 1, true] }),
      j.createElement("meshPhysicalMaterial", { color: 0xcfe6e7, transparent: true, opacity: 0.28, roughness: 0.12, side: 2 })
    ),
    j.createElement("mesh", { position: [0, height / 2, 0] },
      j.createElement("cylinderGeometry", { args: [radius + 0.012, radius + 0.012, height, 48, 1, true] }),
      j.createElement("meshStandardMaterial", { color: 0xe0ecea, transparent: true, opacity: 0.34, metalness: 0.35, roughness: 0.22, side: 2 })
    ),
    j.createElement("mesh", { position: [0, waterHeight / 2 + 0.025, 0] },
      j.createElement("cylinderGeometry", { args: [radius * 0.86, radius * 0.86, waterHeight, 40] }),
      j.createElement("meshStandardMaterial", { color: 0x21869a, transparent: true, opacity: 0.58, roughness: 0.18 })
    ),
    gasHeight > 0.001 && j.createElement("mesh", { position: [0, gasY, 0] },
      j.createElement("cylinderGeometry", { args: [radius * 0.82, radius * 0.82, gasHeight, 40] }),
      j.createElement("meshStandardMaterial", { color: 0xd9f3f6, transparent: true, opacity: 0.12, roughness: 0.1 })
    ),
    j.createElement("mesh", { position: [0, height + 0.018, 0] },
      j.createElement("torusGeometry", { args: [radius, 0.025, 10, 48] }),
      j.createElement("meshStandardMaterial", { color: 0xd9e5e3, metalness: 0.55, roughness: 0.22 })
    ),
    j.createElement("mesh", { position: [0, 0.045, 0] },
      j.createElement("cylinderGeometry", { args: [radius * 0.98, radius * 1.04, 0.09, 48] }),
      j.createElement("meshStandardMaterial", { color: 0xb9c5c3, metalness: 0.42, roughness: 0.3 })
    ),
    j.createElement("group", { children: ticks })
  );
}

export const Component = GraduatedCylinder;
export default GraduatedCylinder;
