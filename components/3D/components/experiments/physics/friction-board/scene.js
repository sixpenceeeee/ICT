// 3D 交互场景组件：抽动木板测量滑动摩擦力 (friction-board)
import { $e, Bh, Cn, Me, Os, R, Sn, U, Uh, Vo, Z5, de, k, t, t1, u0, wi, y } from "../../../_shared/runtime.js";

function S9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Uh(e.mass / 1e3, e.mu, e.distance / 100, !0),
    n = Bh("board", e.distance / 100),
    i = .54,
    l = [-.72, i, 0],
    c = l[0] - 1.24 * Os,
    d = Sn(e.distance, u => (u.x - .5 + 1) / .04, u => r("distance", Math.round($e(u, 0, 40))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 8,
      depth: 3.3
    }), t.jsxs("group", {
      ...d,
      children: [t.jsx(Vo, {
        at: [n.boardX, .14, 0],
        size: [4.6, .28, 1.3]
      }), t.jsx(R, {
        at: [n.boardX + 2.3, .14, 0],
        size: [.12, .18, .55],
        color: "#997a43"
      }), t.jsx(u0, {
        at: [n.boardX + 2.4, .14, 0]
      })]
    }), t.jsx(Vo, {
      at: [0, .48, 0],
      size: [1, .4, .8]
    }), t.jsx(wi, {
      top: .68,
      grams: e.mass - 200
    }), t.jsx(u0, {
      at: [-.54, i, 0]
    }), t.jsx(k, {
      from: [-.59, i, 0],
      to: l,
      radius: .012
    }), t.jsx(Cn, {
      hook: l,
      value: a.tension,
      direction: -1
    }), t.jsx(Z5, {
      at: [c, i, 0]
    }), t.jsx(t1, {
      zero: -1,
      length: 1.6,
      max: 40,
      y: .175,
      z: 1.02,
      pointer: n.boardX
    }), t.jsx(k, {
      from: [n.boardX, .28, .65],
      to: [n.boardX, .375, 1.07],
      radius: .008,
      color: "#c25a45"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(de, {
        from: [0, .34, .58],
        to: [.65, .34, .58],
        color: "#82bacc"
      }), t.jsx(de, {
        from: [0, .83, .58],
        to: [-.65, .83, .58],
        color: "#dcb87d"
      }), t.jsxs(y, {
        at: [-1.4, 1.12, 0],
        children: ["测力计固定 · ", a.tension.toFixed(3), " N"]
      }), t.jsx(y, {
        at: [.65, 1.2, 0],
        children: "木盒不动 · 摩擦力向右"
      }), t.jsxs(y, {
        at: [n.boardX + 1.5, .5, .9],
        children: ["拖动长木板向右 · ", e.distance, " cm"]
      })]
    }), t.jsx(U, {
      at: [2.5, .14, 1.25],
      label: "抽板 5 cm",
      onClick: () => r("distance", Math.min(40, e.distance + 5))
    })]
  });
}
const Scene = S9;

export { Scene };
export default Scene;
