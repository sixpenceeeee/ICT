// 3D 交互场景组件：测量斜面的机械效率 (inclined-plane)
import { $e, Bs, Le, Me, R, U, Vh, de, k, t, y } from "../../../_shared/runtime.js";
import { wg } from "./model.js";

function _w({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.angle * Math.PI / 180,
    n = .35 + e.distance * .04,
    i = wg(e.mass / 1e3, e.angle, e.coefficient, e.distance / 100),
    l = Vh(e.distance, d => ((d.x - .5 + 1.7) * Math.cos(a) + (d.y - .75 - .2) * Math.sin(a) - .35) / .04, d => r("distance", Math.round($e(d, 0, 50))), o),
    c = [-1.7 + 3.2 * Math.cos(a), .2 + 3.2 * Math.sin(a), 0];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 2.7
    }), t.jsx(R, {
      at: [-1.7, .1, 0],
      size: [.6, .2, 1.2],
      color: "#536c6b"
    }), t.jsx(R, {
      at: [c[0], .07, 0],
      size: [.7, .14, 1.15],
      color: "#536c6b"
    }), [-.37, .37].map(d => t.jsx(k, {
      from: [c[0], .14, d],
      to: [c[0], c[1] - .05, d],
      radius: .035
    }, d)), t.jsxs("group", {
      position: [-1.7, .2, 0],
      rotation: [0, 0, a],
      children: [t.jsxs("mesh", {
        position: [1.6, 0, 0],
        castShadow: !0,
        receiveShadow: !0,
        children: [t.jsx("boxGeometry", {
          args: [3.4, .08, .95]
        }), t.jsx("meshStandardMaterial", {
          color: "#92734b",
          roughness: .8
        })]
      }), [-.43, .43].map(d => t.jsx(k, {
        from: [-.1, .05, d],
        to: [3.3, .05, d],
        radius: .018,
        color: "#a68c62"
      }, d)), t.jsx(Le, {
        at: [1.75, -.06, .51],
        length: 2.8,
        max: 70,
        unit: "cm"
      }), t.jsxs("group", {
        position: [n, .18, 0],
        ...l,
        children: [t.jsxs("mesh", {
          castShadow: !0,
          receiveShadow: !0,
          children: [t.jsx("boxGeometry", {
            args: [.5, .28, .64]
          }), t.jsx("meshStandardMaterial", {
            color: "#b69c71",
            roughness: .76
          })]
        }), t.jsx(R, {
          at: [0, .18, 0],
          size: [.3, .08, .4],
          color: "#8b9694"
        })]
      }), t.jsx(k, {
        from: [n + .25, .18, 0],
        to: [n + .362, .18, 0],
        radius: .012,
        color: "#d1c29d"
      }), t.jsx("group", {
        position: [n + 1, .18, 0],
        rotation: [0, 0, -Math.PI / 2],
        scale: .55,
        ...l,
        children: t.jsx(Bs, {
          value: i.force,
          max: 20
        })
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsxs(y, {
          at: [n, .65, 0],
          children: ["沿斜面移动 ", e.distance, " cm"]
        }), t.jsx(de, {
          from: [n + .3, .38, .4],
          to: [n + .85, .38, .4],
          color: "#93d7e0"
        }), e.coefficient > 0 && t.jsx(de, {
          from: [n - .25, .12, .4],
          to: [n - .7, .12, .4],
          color: "#e9ac69"
        })]
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.6, .45, .8],
        children: ["倾角 ", e.angle, "°"]
      }), t.jsxs(y, {
        at: [.7, 3.1, 0],
        children: ["匀速上拉 · ", i.force.toFixed(2), " N"]
      })]
    }), t.jsx(U, {
      at: [-1.3, .1, 1],
      label: "上移 10 cm",
      onClick: () => r("distance", Math.min(50, e.distance + 10))
    }), t.jsx(U, {
      at: [1, .1, 1],
      label: "回到起点",
      onClick: () => r("distance", 0)
    })]
  });
}
const Scene = _w;

export { Scene };
export default Scene;
