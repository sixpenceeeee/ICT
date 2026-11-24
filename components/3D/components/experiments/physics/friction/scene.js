// 3D 交互场景组件：探究滑动摩擦力大小与哪些因素有关 (friction)
import { $e, Bs, Le, Me, U, de, k, lr, t, ws, y } from "../../../_shared/runtime.js";
import { Z0 } from "./model.js";

function dS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = -1.7 + e.distance * .035,
    n = Z0(e.mass / 1e3, e.coefficient, e.distance / 100),
    i = lr(l => r("distance", Math.round($e((l.x - .5 + 1.7) / .035, 0, 80))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.2,
      depth: 2.6
    }), t.jsxs("mesh", {
      position: [0, .12, 0],
      castShadow: !0,
      receiveShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: [6.8, .22, 1.25]
      }), t.jsx("meshStandardMaterial", {
        color: "#92774f",
        roughness: .83,
        metalness: 0
      })]
    }), Array.from({
      length: 35
    }, (l, c) => t.jsx(k, {
      from: [-2.9 + c * .17, .235, -.58],
      to: [-2.9 + c * .17, .235, .58],
      radius: .003 + e.coefficient * .007,
      color: e.coefficient > .4 ? "#afa192" : "#958574"
    }, c)), t.jsxs("group", {
      position: [a, .23, 0],
      ...i,
      children: [t.jsxs("mesh", {
        position: [0, .21, 0],
        castShadow: !0,
        receiveShadow: !0,
        children: [t.jsx("boxGeometry", {
          args: [.8, .42, .75]
        }), t.jsx("meshStandardMaterial", {
          color: "#bd9e66",
          roughness: .78,
          metalness: 0
        })]
      }), Array.from({
        length: Math.floor(e.mass / 200) - 1
      }, (l, c) => t.jsx(ws, {
        grams: 200,
        scale: .53,
        at: [(c % 3 - 1) * .255, .4094, Math.floor(c / 3) * .3 - .15]
      }, c)), t.jsxs("mesh", {
        position: [.44, .22, 0],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("torusGeometry", {
          args: [.06, .012, 8, 20]
        }), t.jsx("meshStandardMaterial", {
          color: "#afb7b9",
          metalness: .8
        })]
      })]
    }), t.jsx(k, {
      from: [a + .48, .45, 0],
      to: [a + .79, .45, 0],
      radius: .012,
      color: "#ddcda9"
    }), t.jsx("group", {
      position: [a + 1.95, .45, 0],
      rotation: [0, 0, -Math.PI / 2],
      children: t.jsx(Bs, {
        value: n.force,
        max: 10
      })
    }), t.jsx(Le, {
      at: [-.3, .1, .8],
      length: 2.8,
      max: 80,
      unit: "cm"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [a, 1.65, 0],
        children: "拖动木块 · 匀速滑动取样"
      }), t.jsxs(y, {
        at: [a + 1.4, .95, 0],
        children: ["测力计 ", n.force.toFixed(2), " N"]
      }), t.jsx(de, {
        from: [a, .65, .55],
        to: [a - .65, .65, .55],
        color: "#e6b169"
      }), t.jsx(de, {
        from: [a + .4, .65, .55],
        to: [a + 1.05, .65, .55],
        color: "#8dd3e0"
      })]
    }), t.jsx(U, {
      at: [-2.4, .4, .95],
      label: "更换接触面",
      onClick: () => r("coefficient", e.coefficient < .3 ? .4 : e.coefficient < .5 ? .6 : .2)
    })]
  });
}
const Scene = dS;

export { Scene };
export default Scene;
