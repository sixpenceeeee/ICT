// 3D 交互场景组件：比较原子与离子的组成 (chem-elements)
import { Ao, R, So, U, j, k, t, y } from "../../../_shared/runtime.js";
import { yh } from "./model.js";

function L7({
  p: e,
  guides: s,
  change: r
}) {
  const o = yh(e),
    a = o.protons + o.neutrons,
    n = [0, 2.45, 0],
    i = j.useMemo(() => Array.from({
      length: a
    }, (l, c) => {
      const d = .37 * Math.cbrt((c + .5) / a),
        u = c * 2.39996,
        h = 1 - 2 * (c + .5) / a;
      return [d * Math.sqrt(1 - h * h) * Math.cos(u), d * h, d * Math.sqrt(1 - h * h) * Math.sin(u)];
    }), [a]);
  return t.jsxs(Ao, {
    width: 6.6,
    depth: 3.4,
    children: [t.jsx(R, {
      at: [0, .08, 0],
      size: [1.2, .16, 1],
      color: "#5c6c72"
    }), t.jsx(k, {
      from: [0, .16, 0],
      to: [0, 1.95, 0],
      radius: .035,
      color: "#4d6a77"
    }), t.jsxs("group", {
      position: n,
      onClick: So(() => r("view", 1 - e.view)),
      children: [i.map((l, c) => t.jsxs("mesh", {
        position: l,
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [.09, 16, 16]
        }), t.jsx("meshStandardMaterial", {
          color: c < o.protons ? "#cb7761" : "#91a9b1",
          roughness: .36,
          metalness: .25
        })]
      }, c)), e.view === 0 && o.shells.map((l, c) => t.jsxs("group", {
        rotation: [Math.PI / 2 + .17, c * .2, 0],
        children: [t.jsxs("mesh", {
          children: [t.jsx("torusGeometry", {
            args: [.78 + c * .47, .006, 6, 100]
          }), t.jsx("meshStandardMaterial", {
            color: "#597b8c"
          })]
        }), Array.from({
          length: l
        }, (d, u) => {
          const h = u / l * Math.PI * 2 + c * .2,
            m = .78 + c * .47;
          return t.jsxs("mesh", {
            position: [Math.cos(h) * m, Math.sin(h) * m, 0],
            children: [t.jsx("sphereGeometry", {
              args: [.048, 16, 16]
            }), t.jsx("meshStandardMaterial", {
              color: "#9dd5dc",
              emissive: "#27515b",
              emissiveIntensity: .25
            })]
          }, u);
        })]
      }, c))]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 4.55, 0],
        children: [o.symbol, " · ", o.name]
      }), t.jsxs(y, {
        at: [-1.65, 1.2, .3],
        children: ["质子 ", o.protons, " · 中子 ", o.neutrons]
      }), t.jsxs(y, {
        at: [1.5, 1.45, .3],
        children: ["电子 ", o.electrons, " · ", o.shells.join(" / ") || "无电子"]
      }), t.jsx(y, {
        at: [0, .16, 1.3],
        children: "电子层示意 · 圆环不是电子真实轨迹"
      })]
    }), t.jsx(U, {
      at: [-1.8, .08, 1.1],
      label: "Na → Na⁺",
      onClick: () => r("species", e.species === 5 ? 6 : 5)
    }), t.jsx(U, {
      at: [1.8, .08, 1.1],
      label: "Cl → Cl⁻",
      onClick: () => r("species", e.species === 7 ? 8 : 7)
    })]
  });
}
const Scene = L7;

export { Scene };
export default Scene;
