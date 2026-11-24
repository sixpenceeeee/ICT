// 3D 交互场景组件：均匀方柱的自重压强 (prism-pressure)
import { $e, Be, Ci, Kt, Me, Pi, R, U, fn, k, o1, qo, r1, s1, t, vs, xn, y } from "../../../_shared/runtime.js";

function T9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = fn(e.density, e.area / 1e4, e.height / 100),
    n = vs + a.height * Be,
    i = s1(e.height, l => (l - qo - vs) / Be * 100, l => r("height", Math.round($e(l, 10, 30))), o);
  return t.jsxs("group", {
    position: [.5, qo, 0],
    children: [t.jsx(Me, {
      width: 6.3,
      depth: 3.8
    }), t.jsx(r1, {
      x: -.65,
      force: a.force
    }), t.jsxs("group", {
      ...i,
      children: [t.jsx(Ci, {
        x: -.65,
        area: a.area,
        height: a.height
      }), t.jsxs("mesh", {
        position: [-.65, n, .35],
        children: [t.jsx("sphereGeometry", {
          args: [.085, 20, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#e8b367",
          metalness: .5,
          roughness: .25
        })]
      })]
    }), t.jsx(Pi, {
      x: -.65,
      area: a.area
    }), t.jsx(o1, {
      x: -2,
      z: .6
    }), t.jsx(k, {
      from: [-1.85, n, .63],
      to: [-.65, n, .63],
      radius: .008,
      color: "#d5905e"
    }), t.jsx(R, {
      at: [1.5, .65, .4],
      size: [1.6, 1.1, .22],
      color: "#314751"
    }), t.jsx(k, {
      from: [1.5, 0, .4],
      to: [1.5, .2, .4],
      radius: .06
    }), t.jsx(xn, {
      at: [1.5, .92, .52],
      text: "均匀方柱 · g = 9.81 m/s²",
      width: 1.45,
      height: .17
    }), t.jsx(xn, {
      at: [1.5, .65, .52],
      text: `底压 ${Kt(a.pressure / 1e3, 3)} kPa`,
      width: 1.45,
      height: .23
    }), t.jsx(xn, {
      at: [1.5, .36, .52],
      text: `质量 ${Kt(a.mass, 3)} kg`,
      width: 1.45,
      height: .17
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.65, n + .33, 0],
        children: ["拖动顶部 · 高 ", e.height, " cm"]
      }), t.jsxs(y, {
        at: [-.65, .57, 1.05],
        children: ["底面积 ", e.area, " cm²"]
      }), t.jsx(y, {
        at: [1.5, 1.5, .35],
        children: "同密度同高度，改变底面积"
      })]
    }), t.jsx(U, {
      at: [-1.5, .05, 1.48],
      label: "底面积 +10 cm²",
      onClick: () => r("area", e.area >= 160 ? 40 : e.area + 10)
    }), t.jsx(U, {
      at: [1, .05, 1.48],
      label: "高度恢复 20 cm",
      onClick: () => r("height", 20)
    })]
  });
}
const Scene = T9;

export { Scene };
export default Scene;
