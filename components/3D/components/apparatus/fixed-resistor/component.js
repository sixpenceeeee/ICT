import { Cc, R, k, t, wo } from "../../_shared/runtime.js";

export function FixedResistor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ohms = 10 }) {
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.13, 0], size: [0.72, 0.25, 1.48], color: "#3b4f59" }),
      t.jsx(k, { from: [0, 0.4, 0.45], to: [0, 0.4, -0.45], radius: 0.13, color: "#c5c4ad" }),
      [0.45, -0.45].map((z) => t.jsx(k, { from: [0, 0.25, z], to: [0, 0.4, z], radius: 0.065, color: "#a5b1b3" }, z)),
      Array.from({ length: 24 }, (_, idx) => t.jsxs("mesh", {
        position: [0, 0.4, -0.4 + idx * 0.034],
        rotation: [Math.PI / 2, 0, 0],
        children: [
          t.jsx("torusGeometry", { args: [0.14, 0.009, 6, 20] }),
          t.jsx("meshStandardMaterial", { color: "#9f7851", metalness: 0.6, roughness: 0.4 }),
        ],
      }, idx)),
      t.jsx(wo, { at: [0, 0.25, 0.66], positive: true }),
      t.jsx(wo, { at: [0, 0.25, -0.66], positive: false }),
      t.jsx(k, { from: [0, 0.4, 0.45], to: [0, 0.3, 0.64], radius: 0.025, color: "#c6af78" }),
      t.jsx(k, { from: [0, 0.4, -0.45], to: [0, 0.3, -0.64], radius: 0.025, color: "#c6af78" }),
      t.jsx(Cc, { text: ohms + " Ω", at: [0, 0.14, 0.76], width: 0.56, height: 0.16 }),
    ],
  });
}

export const Component = FixedResistor;
export default FixedResistor;
