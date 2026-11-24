// 3D 交互场景组件：测量滑轮组的机械效率 (pulley-efficiency)
import { $e, Bs, Le, Me, Mo, U, Vh, de, k, q, t, ws, y } from "../../../_shared/runtime.js";
import { Sg } from "./model.js";

function Iw(e) {
  const s = e * .02,
    r = .95 + s,
    o = 3.05 - 2 * s;
  return {
    rise: s,
    movingY: r,
    freeY: o,
    loadY: r - .8,
    gaugeY: o - .052
  };
}
function Rf({
  at: e,
  angle: s,
  moving: r = !1
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("group", {
      rotation: [0, 0, s],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.265, .265, .14, 48]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#c4a96c" : "#9faeb2",
          metalness: .8,
          roughness: .24
        })]
      }), [-.09, .09].map(o => t.jsxs("mesh", {
        position: [0, 0, o],
        children: [t.jsx("torusGeometry", {
          args: [.27, .018, 10, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#c8d0ce",
          metalness: .8,
          roughness: .2
        })]
      }, o)), [0, 1, 2].map(o => t.jsx("group", {
        rotation: [0, 0, o * Math.PI / 3],
        children: t.jsx(k, {
          from: [-.2, 0, .095],
          to: [.2, 0, .095],
          radius: .018,
          color: "#52696f"
        })
      }, o))]
    }), [-.13, .13].map(o => t.jsx(k, {
      from: [0, 0, o],
      to: [0, r ? -.38 : .38, o],
      radius: .022
    }, o)), t.jsx(k, {
      from: [0, r ? -.38 : .38, -.13],
      to: [0, r ? -.38 : .38, .13],
      radius: .022
    }), t.jsx(k, {
      from: [0, 0, -.17],
      to: [0, 0, .17],
      radius: .035,
      color: "#6b7778"
    })]
  });
}
function Ow({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Sg(e.mass / 1e3, e.pulleyMass / 1e3, e.loss, e.height / 100),
    n = Iw(e.height),
    i = n.rise,
    l = n.movingY,
    c = n.freeY,
    d = n.loadY,
    u = Vh(e.height, m => (3.05 - (m.y - .75 + .052)) / .04, m => r("height", Math.round($e(m, 0, 40))), o),
    h = [[-.98, 3.68, 0], [-.98, l, 0], ...Array.from({
      length: 25
    }, (m, f) => [-.7 - .28 * Math.cos(f * Math.PI / 24), l - .28 * Math.sin(f * Math.PI / 24), 0]), [-.42, 3.3, 0], ...Array.from({
      length: 25
    }, (m, f) => [-.14 - .28 * Math.cos(f * Math.PI / 24), 3.3 + .28 * Math.sin(f * Math.PI / 24), 0]), [.14, c, 0]];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5,
      depth: 2.6
    }), t.jsx(Mo, {
      x: -1.65,
      z: -.4,
      height: 3.8,
      arm: 2.3
    }), t.jsx(k, {
      from: [-.98, 3.68, -.4],
      to: [-.98, 3.68, 0],
      radius: .025
    }), t.jsx(k, {
      from: [-.14, 3.68, -.4],
      to: [-.14, 3.68, 0],
      radius: .025
    }), t.jsx(Rf, {
      at: [-.14, 3.3, 0],
      angle: -2 * i / .28
    }), t.jsx(Rf, {
      at: [-.7, l, 0],
      angle: i / .28,
      moving: !0
    }), t.jsx(q, {
      points: h,
      color: "#d9c9a4",
      lineWidth: 3
    }), t.jsx(k, {
      from: [-.7, l - .38, 0],
      to: [-.7, d + .33725, 0],
      radius: .018,
      color: "#babfb6"
    }), t.jsx(ws, {
      at: [-.7, d, 0],
      grams: e.mass,
      scale: .95
    }), t.jsx("group", {
      position: [.14, n.gaugeY, 0],
      scale: .65,
      ...u,
      children: t.jsx(Bs, {
        value: a.force,
        max: 10
      })
    }), t.jsx(Le, {
      at: [-1.15, .169 + .8 / 2, .45],
      vertical: !0,
      length: .8,
      max: 40,
      unit: "cm"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.7, l + .48, .1],
        children: ["动滑轮组件 ", e.pulleyMass, " g"]
      }), t.jsxs(y, {
        at: [1.15, c - .35, 0],
        children: ["向下拉 · ", a.force.toFixed(2), " N"]
      }), t.jsx(de, {
        from: [.55, c - .7, .1],
        to: [.55, c - 1.05, .1]
      }), t.jsx(y, {
        at: [-1.3, 3.95, 0],
        children: "两段绳承重 · s = 2h"
      })]
    }), t.jsx(U, {
      at: [1.25, .45, .8],
      label: "提升 10 cm",
      onClick: () => r("height", Math.min(40, e.height + 10))
    }), t.jsx(U, {
      at: [1.25, .1, .8],
      label: "回到起点",
      onClick: () => r("height", 0)
    })]
  });
}
const Scene = Ow;

export { Scene };
export default Scene;
