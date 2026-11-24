// 3D 交互场景组件：测量滑动摩擦力 (friction-measure)
import { $e, Bh, Cn, Me, Os, Si, Sn, U, Uh, Vo, de, e1, k, t, t1, u0, wi, y } from "../../../_shared/runtime.js";

function w9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Uh(e.mass / 1e3, e.mu, e.distance / 100),
    n = Bh("ordinary", e.distance / 100),
    i = .54,
    l = [n.blockX + .69, i, 0],
    c = l[0] + 1.24 * Os,
    d = Sn(e.distance, u => (u.x - .5 + 1.5) / .04, u => r("distance", Math.round($e(u, 0, 40))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.7,
      depth: 3.2
    }), t.jsx(Vo, {
      at: [0, .14, 0],
      size: [6.4, .28, 1.3]
    }), t.jsx(e1, {
      min: -2.8,
      max: 3.4,
      y: i,
      z: -.95
    }), t.jsxs("group", {
      ...d,
      children: [t.jsx(Vo, {
        at: [n.blockX, .48, 0],
        size: [1, .4, .8]
      }), t.jsx(wi, {
        x: n.blockX,
        top: .68,
        grams: e.mass - 200
      }), t.jsx(u0, {
        at: [n.blockX + .54, i, 0]
      }), t.jsx(k, {
        from: [n.blockX + .59, i, 0],
        to: l,
        radius: .012
      }), t.jsx(Cn, {
        hook: l,
        value: a.tension
      }), t.jsx(Si, {
        at: [c, i, 0],
        railZ: -.95
      })]
    }), t.jsx(t1, {
      zero: -1.5,
      length: 1.6,
      max: 40,
      y: .175,
      z: 1.02,
      pointer: n.blockX
    }), t.jsx(k, {
      from: [n.blockX, .375, .4],
      to: [n.blockX, .375, 1.07],
      radius: .008,
      color: "#c25a45"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(de, {
        from: [n.blockX, .8, .6],
        to: [n.blockX + .65, .8, .6],
        color: "#dcb87d"
      }), t.jsx(de, {
        from: [n.blockX, .33, .6],
        to: [n.blockX - .65, .33, .6],
        color: "#82bacc"
      }), t.jsxs(y, {
        at: [n.blockX, 1.65, 0],
        children: ["木盒 200 g + 配重 ", e.mass - 200, " g"]
      }), t.jsxs(y, {
        at: [c, 1.15, 0],
        children: ["水平匀速牵引 · ", a.tension.toFixed(3), " N"]
      })]
    }), t.jsx(U, {
      at: [2.4, .15, 1.25],
      label: "前移 5 cm",
      onClick: () => r("distance", Math.min(40, e.distance + 5))
    })]
  });
}
const Scene = w9;

export { Scene };
export default Scene;
