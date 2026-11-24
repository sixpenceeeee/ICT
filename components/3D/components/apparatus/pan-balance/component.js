import { $f, R, Ve, k, t, ws } from "../../_shared/runtime.js";

export function PanBalance({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, mass = 120, weights = 120, rider = 0 }) {
  const diff = (weights + rider - mass) / 25;
  const tilt = Math.max(-0.14, Math.min(0.14, diff * 0.08));
  const arm = 1.4;
  const pivotY = 1.5;
  const lowerPivotY = 0.94;
  const riderX = -1.2 + (rider / 5) * 2.4;
  return t.jsxs("group", {
    position: at,
    rotation,
    scale,
    children: [
      t.jsx(R, { at: [0, 0.16, 0], size: [1.5, 0.3, 0.92], color: "#214e4a" }),
      [-0.55, 0.55].map((x) =>
        t.jsxs("mesh", { position: [x, 0.035, 0.26], children: [t.jsx("cylinderGeometry", { args: [0.095, 0.105, 0.08, 24] }), t.jsx("meshStandardMaterial", { color: "#151c1c", roughness: 0.8 })] }, x)
      ),
      t.jsx(R, { at: [0, 0.86, -0.13], size: [0.28, 1.2, 0.26], color: "#33645b" }),
      [pivotY, lowerPivotY].map((yPos) =>
        t.jsxs("mesh", { position: [0, yPos, 0.13], rotation: [Math.PI / 2, 0, 0], children: [t.jsx("cylinderGeometry", { args: [0.1, 0.1, 0.28, 40] }), t.jsx("meshStandardMaterial", { color: "#c3a572", metalness: 0.82, roughness: 0.24 })] }, yPos)
      ),
      t.jsx("group", {
        position: [0, lowerPivotY, 0],
        rotation: [0, 0, -tilt],
        children: t.jsx(R, { size: [2 * arm, 0.06, 0.1], color: "#78948b" }),
      }),
      t.jsxs("group", {
        position: [0, pivotY, 0],
        rotation: [0, 0, -tilt],
        children: [
          t.jsx(R, { size: [2 * arm + 0.1, 0.12, 0.17], color: "#bcc5c4" }),
          t.jsx(R, { at: [0, -0.22, 0.22], size: [2.48, 0.3, 0.075], color: "#b6b9ac" }),
          t.jsx("group", { position: [0, -0.22, 0.261], children: t.jsx($f, {}) }),
          t.jsx(k, { from: [-1.2, -0.03, 0.2], to: [1.2, -0.03, 0.2], radius: 0.022, color: "#bdc6c4" }),
          t.jsxs("group", {
            position: [riderX, -0.025, 0.31],
            children: [
              t.jsx(R, { size: [0.09, 0.2, 0.13], color: "#c5a264" }),
              t.jsx(Ve, { position: [0, -0.13, 0.085], size: [0.012, 0.16, 0.012], color: "#982f22" }),
            ],
          }),
          t.jsx(k, { from: [0, 0.035, 0.34], to: [0, 0.84, 0.34], radius: 0.012, color: "#a62f2b" }),
        ],
      }),
      [-1, 1].map((side) =>
        t.jsxs("group", {
          position: [side * arm * Math.cos(tilt), pivotY - side * arm * Math.sin(tilt), 0],
          children: [
            t.jsx(k, { from: [0, lowerPivotY - pivotY, 0], to: [0, 0.25, 0], radius: 0.034, color: "#abb8b5" }),
            t.jsxs("mesh", { position: [0, 0.27, 0], castShadow: true, receiveShadow: true, children: [t.jsx("cylinderGeometry", { args: [0.63, 0.54, 0.075, 64] }), t.jsx("meshStandardMaterial", { color: "#b8c3bf", metalness: 0.86, roughness: 0.29 })] }),
            side < 0
              ? t.jsx(R, { at: [0, 0.54, 0], size: [0.48, 0.44, 0.48], color: "#607c86" })
              : Array.from({ length: Math.max(0, Math.ceil(weights / 50)) }, (_, idx) =>
                  t.jsx(ws, { at: [(idx % 3 - 1) * 0.32, 0.31, Math.floor(idx / 3) * 0.33 - 0.15], grams: Math.min(50, weights - idx * 50), scale: 0.68 }, idx)
                ),
          ],
        }, side)
      ),
      t.jsx(k, { from: [0, 1.45, -0.16], to: [0, 2.3, -0.16], radius: 0.025 }),
      t.jsx(R, { at: [0, 2.29, 0.14], size: [0.68, 0.32, 0.045], color: "#597066" }),
      t.jsx("group", { position: [0, 2.29, 0.166], children: t.jsx($f, { dial: true }) }),
    ],
  });
}

export const Component = PanBalance;
export default PanBalance;
