// 3D 交互场景组件：比较上下两个接触面的滑动摩擦力 (friction-stack)
import { $e, Bh, Cn, Me, Os, Si, Sn, U, Vo, Z5, de, e1, k, t, t1, u0, wi, y } from "../../../_shared/runtime.js";
import { V5 } from "./model.js";

function C9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = V5(e.topMass / 1e3, e.bottomMass / 1e3, e.topMu, e.baseMu, e.distance / 100),
    n = Bh("stack", e.distance / 100),
    i = .88,
    l = .48,
    c = [-.62, i, 0],
    d = [n.boardX + 1.78, l, 0],
    u = d[0] + 1.24 * Os,
    h = Sn(e.distance, m => (m.x - .5 + .4) / .04, m => r("distance", Math.round($e(m, 0, 20))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 8.5,
      depth: 3.6
    }), t.jsx(Vo, {
      at: [0, .14, 0],
      size: [6.8, .28, 1.6],
      dark: !0
    }), t.jsxs("group", {
      ...h,
      children: [t.jsx(Vo, {
        at: [n.boardX, .48, 0],
        size: [3.2, .4, 1.25]
      }), t.jsx(wi, {
        x: n.boardX + 1.05,
        top: .68,
        grams: e.bottomMass - 300
      }), t.jsx(u0, {
        at: [n.boardX + 1.65, l, 0]
      }), t.jsx(k, {
        from: [n.boardX + 1.7, l, 0],
        to: d,
        radius: .012
      }), t.jsx(Cn, {
        hook: d,
        value: a.pull,
        max: 20
      }), t.jsx(Si, {
        at: [u, l, 0],
        railZ: -1.25
      })]
    }), t.jsx(Vo, {
      at: [0, .88, 0],
      size: [.8, .4, .8]
    }), t.jsx(wi, {
      top: 1.08,
      grams: e.topMass - 200
    }), t.jsx(u0, {
      at: [-.45, i, 0]
    }), t.jsx(k, {
      from: [-.5, i, 0],
      to: c,
      radius: .012
    }), t.jsx(Cn, {
      hook: c,
      value: a.topTension,
      direction: -1
    }), t.jsx(Z5, {
      at: [c[0] - 1.24 * Os, i, 0],
      z: -1.1
    }), t.jsx(e1, {
      min: .9,
      max: 3.65,
      y: l,
      z: -1.25
    }), t.jsx(t1, {
      zero: -.4,
      length: .8,
      max: 20,
      y: .175,
      z: 1.2,
      pointer: n.boardX
    }), t.jsx(k, {
      from: [n.boardX, .375, .625],
      to: [n.boardX, .375, 1.25],
      radius: .008,
      color: "#c25a45"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(de, {
        from: [-.15, .73, .73],
        to: [.45, .73, .73],
        color: "#91c4cb"
      }), t.jsx(de, {
        from: [.35, .6, .73],
        to: [-.25, .6, .73],
        color: "#91c4cb"
      }), t.jsx(de, {
        from: [n.boardX, .31, .85],
        to: [n.boardX - .65, .31, .85],
        color: "#d39779"
      }), t.jsxs(y, {
        at: [-1.1, 1.65, 0],
        children: ["上层固定：", a.topTension.toFixed(3), " N"]
      }), t.jsxs(y, {
        at: [2.2, 1.2, 0],
        children: ["下层总牵引：", a.pull.toFixed(3), " N"]
      })]
    }), t.jsx(U, {
      at: [2.8, .12, 1.45],
      label: "抽动下滑座 5 cm",
      onClick: () => r("distance", Math.min(20, e.distance + 5))
    })]
  });
}
const Scene = C9;

export { Scene };
export default Scene;
