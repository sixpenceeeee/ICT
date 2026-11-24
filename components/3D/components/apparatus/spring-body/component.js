import { j } from "../../_shared/runtime.js";

const mesh = (geometry, args, material, props = {}) => j.createElement(
  "mesh", props,
  j.createElement(geometry, { args }),
  j.createElement("meshStandardMaterial", { color: material, metalness: 0.78, roughness: 0.28 })
);

export function SpringBody({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stretch = 0.35, radius = 0.16, coils = 14 }) {
  const length = 1.05 + Math.max(0, Math.min(1.2, Number(stretch) || 0)) * 0.8;
  const rings = [];
  for (let i = 0; i < coils; i += 1) {
    const y = length / 2 - (i / Math.max(1, coils - 1)) * length;
    rings.push(mesh("torusGeometry", [radius, 0.022, 10, 32], 0xc7d0d6, {
      key: `spring-ring-${i}`, position: [0, y, 0], rotation: [Math.PI / 2, 0, 0]
    }));
  }
  return j.createElement("group", { position: at, rotation, scale }, rings);
}

export const Component = SpringBody;
export default SpringBody;
