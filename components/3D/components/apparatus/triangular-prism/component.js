import { Mr, R, j, k, t, ui } from "../../_shared/runtime.js";

export function TriangularPrism({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ior = 1.52 }) {
  const shape = j.useMemo(() => {
    const s = new Mr();
    s.moveTo(0, 1.2);
    s.lineTo(-1.0392, -0.6);
    s.lineTo(1.0392, -0.6);
    s.closePath();
    return s;
  }, []);
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.12, 0], size: [2.3, 0.24, 1.3], color: "#263b4e" }),
      t.jsx(k, { from: [0, 0.24, 0], to: [0, 1.06, 0], radius: 0.055 }),
      t.jsx(R, { at: [0, 1.07, 0], size: [2.18, 0.06, 0.9], color: "#71828b" }),
      [-0.98, 0.98].map((x) => t.jsx(R, { at: [x, 1.11, 0], size: [0.07, 0.12, 0.94], color: "#b09b6e" }, x)),
      t.jsxs("mesh", {
        position: [0, 1.7, -0.4],
        castShadow: true,
        children: [
          t.jsx("extrudeGeometry", { args: [shape, { depth: 0.8, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, steps: 1 }] }),
          t.jsx("meshPhysicalMaterial", { color: "#b7e3ef", transmission: 0.8, thickness: 0.8, roughness: 0.07, ior, transparent: true, opacity: 0.65, depthWrite: false }),
          t.jsx(ui, { color: "#b0d5dd" }),
        ],
      }),
    ],
  });
}

export const Component = TriangularPrism;
export default TriangularPrism;
