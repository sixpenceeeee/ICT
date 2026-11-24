// 3D 交互场景组件：比较酸、碱、盐的离子组成 (chem-acid-base-salt)
import { Dt, Mt, R, U, bn, j, t, y } from "../../../_shared/runtime.js";
import { T5 } from "./model.js";

function ZM({
  p: e,
  guides: s,
  change: r
}) {
  const o = T5(e),
    a = o.ions.flatMap(n => Array.from({
      length: Number(n[1])
    }, () => String(n[0])));
  return t.jsxs(Dt, {
    width: 8,
    children: [t.jsx(bn, {
      x: -1.9,
      fill: .65
    }), t.jsx(Mt, {
      at: [-3.2, 0, 0],
      text: o.solute.name,
      color: "#687e85",
      onClick: () => r("solute", (e.solute + 1) % 5)
    }), t.jsx(R, {
      at: [1.1, .15, 0],
      size: [3.2, .3, 1.8],
      color: "#465961"
    }), a.map((n, i) => {
      const l = e.view === 0 ? -2.2 + i % 2 * .52 : .1 + i * .85,
        c = e.view === 0 ? .6 + Math.floor(i / 2) * .45 : 1.7;
      return t.jsxs("group", {
        position: [l, c, 0],
        children: [t.jsxs("mesh", {
          children: [t.jsx("sphereGeometry", {
            args: [e.view === 0 ? .15 : .32, 32, 24]
          }), t.jsx("meshStandardMaterial", {
            color: n.includes("⁻") ? "#9fb6a6" : "#beab83",
            roughness: .3,
            metalness: .15
          })]
        }), s && t.jsx(y, {
          at: [0, .65, 0],
          children: n
        })]
      }, i);
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.9, 2.8, 0],
        children: "水溶液 · H⁺为水合质子简写"
      }), t.jsxs(y, {
        at: [1.2, 3.4, 0],
        children: [o.solute.name, " · ", o.solute.kind, " · 总电荷为零"]
      }), t.jsx(y, {
        at: [1.1, .6, 1.2],
        children: "离子组成，非真实尺寸与溶剂结构"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换物质",
      onClick: () => r("solute", (e.solute + 1) % 5)
    }), t.jsx(U, {
      at: [1.7, .08, 1.4],
      label: "溶液 / 化学式单位",
      onClick: () => r("view", 1 - e.view)
    })]
  });
}
const Scene = props => j.createElement(ZM, {
  ...props,
  kind: "chem-acid-base-salt"
});

export { Scene };
export default Scene;
