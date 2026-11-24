// 3D 交互场景组件：滑动摩擦力与滚动摩擦力的比较 (rolling-friction)
import { $e, Cn, Me, Os, R, Si, Sn, U, Vo, e1, k, t, t1, u0, wi, y } from "../../../_shared/runtime.js";
import { Y5 } from "./model.js";

function P9({
  x: e,
  z: s,
  angle: r,
  locked: o,
  mass: a
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(R, {
      at: [0, .51, 0],
      size: [1, .2, .6],
      color: o ? "#768184" : "#7a9497"
    }), t.jsx(Vo, {
      at: [0, .635, 0],
      size: [.88, .05, .53]
    }), t.jsx(wi, {
      top: .66,
      grams: a - 500
    }), [-.33, .33].map(n => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [n, .36, 0],
        size: [.1, .14, .48]
      }), t.jsx(k, {
        from: [n, .3, -.39],
        to: [n, .3, .39],
        radius: .025
      }), [-.34, .34].map(i => t.jsxs("group", {
        position: [n, .3, i],
        rotation: [0, 0, o ? 0 : r],
        children: [t.jsxs("mesh", {
          rotation: [Math.PI / 2, 0, 0],
          castShadow: !0,
          children: [t.jsx("cylinderGeometry", {
            args: [.16, .16, .09, 40]
          }), t.jsx("meshStandardMaterial", {
            color: "#343b40",
            roughness: .85
          })]
        }), t.jsxs("mesh", {
          position: [0, 0, i > 0 ? .05 : -.05],
          children: [t.jsx("torusGeometry", {
            args: [.1, .015, 10, 32]
          }), t.jsx("meshStandardMaterial", {
            color: "#a8b3b5",
            metalness: .8,
            roughness: .25
          })]
        }), t.jsx(k, {
          from: [-.09, 0, i > 0 ? .055 : -.055],
          to: [.09, 0, i > 0 ? .055 : -.055],
          radius: .012,
          color: "#d7c08a"
        })]
      }, i))]
    }, n)), o && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [.33, .42, .3],
        size: [.18, .1, .14],
        color: "#9c4e3f"
      }), t.jsx(k, {
        from: [.33, .42, .3],
        to: [.33, .3, .3],
        radius: .024,
        color: "#9c4e3f"
      })]
    })]
  });
}
function k9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Y5(e.mass / 1e3, e.mu, e.crr, e.distance / 100),
    n = -1.5 + e.distance * .04,
    i = Sn(e.distance, l => (l.x - .5 + 1.5) / .04, l => r("distance", Math.round($e(l, 0, 40))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.6,
      depth: 4
    }), [-.85, .85].map((l, c) => {
      const d = [n + .68, .51, l],
        u = d[0] + 1.24 * Os;
      return t.jsxs("group", {
        children: [t.jsx(Vo, {
          at: [0, .07, l],
          size: [6.4, .14, .92],
          dark: c === 0
        }), t.jsx(e1, {
          min: -2.8,
          max: 3.4,
          y: .51,
          z: l - .58
        }), t.jsxs("group", {
          ...i,
          children: [t.jsx(P9, {
            x: n,
            z: l,
            angle: a.wheelAngle,
            locked: c === 0,
            mass: e.mass
          }), t.jsx(u0, {
            at: [n + .54, .51, l]
          }), t.jsx(k, {
            from: [n + .59, .51, l],
            to: d,
            radius: .012
          }), t.jsx(Cn, {
            hook: d,
            value: c === 0 ? a.sliding : a.rolling
          }), t.jsx(Si, {
            at: [u, .51, l],
            railZ: l - .58
          })]
        }), s && t.jsxs(y, {
          at: [n, 1.4, l],
          children: [c === 0 ? "锁轮滑动" : "自由滚动", " · ", (c === 0 ? a.sliding : a.rolling).toFixed(3), " N"]
        })]
      }, l);
    }), t.jsx(t1, {
      zero: -1.5,
      length: 1.6,
      max: 40,
      y: .175,
      z: 1.65,
      pointer: n
    }), t.jsx(k, {
      from: [n, .51, 1.15],
      to: [n, .375, 1.7],
      radius: .008,
      color: "#c25a45"
    }), t.jsx(U, {
      at: [2.65, .12, 1.7],
      label: "同程前移 5 cm",
      onClick: () => r("distance", Math.min(40, e.distance + 5))
    })]
  });
}
const Scene = k9;

export { Scene };
export default Scene;
