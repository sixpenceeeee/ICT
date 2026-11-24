// 3D 交互场景组件：探究液体压强与哪些因素有关 (pressure)
import { $e, Ac, Hu, Le, Me, Mo, U, de, jn, k, kc, lr, t, y } from "../../../_shared/runtime.js";

function hS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const n = 2.5 - e.depth * .055,
    i = kc(e.density, e.depth / 100),
    l = lr(d => r("depth", Math.round($e((2.5 - (d.y - .75)) / .055, 0, 40))), o),
    c = e.orientation * Math.PI / 180;
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.8,
      depth: 3
    }), t.jsx(jn, {
      at: [-1, 0, 0],
      width: 1.85,
      height: 2.8,
      depth: 1.4,
      level: 2.5
    }), t.jsx(Le, {
      at: [-2.03, 1.4, .73],
      vertical: !0,
      reverse: !0,
      length: 2.2,
      max: 40,
      unit: "cm"
    }), t.jsx(Ac, {
      points: [[-1 - Math.sin(c) * .13, n, -Math.cos(c) * .13], [-.6, 2.95, -.2], [.4, 3.05, -.2], [1.65, 2.6, .2], [1.65, 2.45, .2]]
    }), t.jsxs("group", {
      ...l,
      position: [-1, n, 0],
      rotation: [0, c, 0],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.26, .26, .1, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#9eafb3",
          metalness: .8,
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, .06],
        children: [t.jsx("circleGeometry", {
          args: [.22, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#273f48"
        })]
      }), t.jsx(k, {
        from: [0, 0, -.05],
        to: [0, 0, -.13],
        radius: .04,
        color: "#ab9670"
      })]
    }), t.jsx(Mo, {
      x: 1.65,
      height: 1.65,
      arm: .2
    }), t.jsx(Hu, {
      at: [1.65, 1.85, .2],
      value: i / 1e3,
      max: 6,
      unit: "kPa",
      title: "液体表压",
      size: 1.1,
      terminals: !1
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1, 3.25, 0],
        children: "水面 · 表压零点"
      }), t.jsxs(y, {
        at: [-1, n, .75],
        children: ["中心深度 ", e.depth, " cm · 拖动探头"]
      }), e.depth > 0 && t.jsx(de, {
        from: [-.25, 2.5, .75],
        to: [-.25, n, .75],
        color: "#93d7e8"
      })]
    }), t.jsx(U, {
      at: [1.65, .2, .7],
      label: "转动探头 90°",
      onClick: () => r("orientation", (e.orientation + 90) % 360)
    })]
  });
}
const Scene = hS;

export { Scene };
export default Scene;
