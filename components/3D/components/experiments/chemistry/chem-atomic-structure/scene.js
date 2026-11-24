// 3D 交互场景组件：原子的结构 (chem-atomic-structure)
import { L5, R, U, j, k, ko, t, y } from "../../../_shared/runtime.js";
import { Fh } from "./model.js";

function a7({
  p: e,
  guides: s,
  change: r
}) {
  const o = Fh(e),
    a = o.massNumber,
    n = j.useMemo(() => Array.from({
      length: a
    }, (i, l) => {
      const c = 1 - 2 * (l + .5) / a,
        d = .46 * Math.cbrt((l + .5) / a),
        u = l * 2.399963;
      return [d * Math.sqrt(1 - c * c) * Math.cos(u), d * c, d * Math.sqrt(1 - c * c) * Math.sin(u)];
    }), [a]);
  return t.jsxs(ko, {
    width: 7.7,
    children: [t.jsx(R, {
      at: [0, .09, 0],
      size: [2, .18, 1.2],
      color: "#465d68"
    }), t.jsx(k, {
      from: [0, .18, 0],
      to: [0, 1.8, 0],
      radius: .04
    }), t.jsxs("group", {
      position: [0, 2.5, 0],
      onClick: L5(() => r("view", (e.view + 1) % 3)),
      children: [n.map((i, l) => {
        const c = l < o.z,
          d = c ? l : l - o.z,
          u = e.view === 2 ? [(c ? -1 : 1) + (d % 4 - 1.5) * .24, Math.floor(d / 4) * .24 - .4, 0] : e.view === 1 ? i.map(h => h * 2.15) : i;
        return t.jsxs("mesh", {
          position: u,
          scale: e.view === 1 ? 2.15 : 1,
          castShadow: !0,
          children: [t.jsx("sphereGeometry", {
            args: [.105, 20, 16]
          }), t.jsx("meshStandardMaterial", {
            color: c ? "#c7785e" : "#91b2bd",
            roughness: .4
          })]
        }, l);
      }), e.view === 0 && o.shells.map((i, l) => t.jsxs("group", {
        rotation: [Math.PI / 2 + .2, 0, l * .15],
        children: [t.jsxs("mesh", {
          children: [t.jsx("torusGeometry", {
            args: [.9 + l * .38, .008, 8, 90]
          }), t.jsx("meshStandardMaterial", {
            color: "#658793"
          })]
        }), Array.from({
          length: i
        }, (c, d) => {
          const u = d / i * Math.PI * 2,
            h = .9 + l * .38;
          return t.jsxs("mesh", {
            position: [h * Math.cos(u), h * Math.sin(u), 0],
            children: [t.jsx("sphereGeometry", {
              args: [.05, 16, 12]
            }), t.jsx("meshStandardMaterial", {
              color: "#c6e6e4"
            })]
          }, d);
        })]
      }, l))]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 4.5, 0],
        children: [o.symbol, " · Z = ", o.z, " · A = ", o.massNumber]
      }), t.jsxs(y, {
        at: [-1.65, 1.5, .3],
        children: ["质子 ", o.z, " · 决定元素"]
      }), t.jsxs(y, {
        at: [1.6, 1.5, .3],
        children: ["中子 ", o.n, " · 区分同位素"]
      }), t.jsx(y, {
        at: [0, 1, 1.35],
        children: "核尺寸教学放大 · 电子层不是轨迹"
      })]
    }), t.jsx(U, {
      at: [-1.8, .08, 1.1],
      label: "切换同位素",
      onClick: () => r("isotope", (e.isotope + 1) % 7)
    }), t.jsx(U, {
      at: [1.8, .08, 1.1],
      label: "整体 / 核 / 拆分",
      onClick: () => r("view", (e.view + 1) % 3)
    })]
  });
}
const Scene = a7;

export { Scene };
export default Scene;
