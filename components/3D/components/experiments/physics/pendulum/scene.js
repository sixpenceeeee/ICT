// 3D 交互场景组件：探究单摆周期与摆长的关系 (pendulum)
import { Ce, Le, R, j, k, lr, oe, q, t, y, yx } from "../../../_shared/runtime.js";

function Nw(e, s, r, o) {
  return o * Math.PI / 180 * Math.cos(Math.sqrt(r / s) * e);
}
function Dw({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a,
  release: n
}) {
  const i = j.useRef(null),
    l = e.length * 1.4;
  oe(() => {
    i.current && (i.current.rotation.z = Nw(s.current, e.length, e.gravity, e.angle));
  });
  const c = lr(u => {
      const h = Ce.radToDeg(Math.atan2(u.x, 3.3 - u.y));
      o("angle", Math.round(Ce.clamp(h, -12, 12)));
    }, a, n),
    d = Array.from({
      length: 65
    }, (u, h) => {
      const m = (h / 64 - .5) * 24 * Math.PI / 180;
      return [Math.sin(m) * l, 3.3 - Math.cos(m) * l, 0];
    });
  return t.jsxs("group", {
    children: [t.jsx(yx, {
      at: [-.65, 0, 0],
      width: 2.5
    }), t.jsx(k, {
      from: [-1.55, .2, 0],
      to: [-1.55, 3.6, 0],
      radius: .045,
      color: "#adbac4"
    }), t.jsx(k, {
      from: [-1.7, 3.45, 0],
      to: [.3, 3.45, 0],
      radius: .04,
      color: "#adbac4"
    }), t.jsx(R, {
      at: [-1.55, 3.45, 0],
      size: [.19, .22, .2],
      color: "#49525d"
    }), t.jsx(k, {
      from: [-1.55, 3.45, .1],
      to: [-1.55, 3.45, .25],
      radius: .027
    }), t.jsx(R, {
      at: [-1.55, 3.45, .26],
      size: [.18, .065, .06],
      color: "#273944"
    }), t.jsx(R, {
      at: [0, 3.42, 0],
      size: [.14, .18, .16],
      color: "#b8a276"
    }), t.jsx(k, {
      from: [0, 3.42, 0],
      to: [0, 3.3, 0],
      radius: .025
    }), t.jsxs("mesh", {
      position: [0, 3.3, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.026, 20, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#273b42",
        metalness: .8,
        roughness: .25
      })]
    }), t.jsxs("group", {
      ref: i,
      position: [0, 3.3, 0],
      children: [t.jsx(k, {
        from: [0, 0, 0],
        to: [0, -l + .13, 0],
        radius: .005,
        color: "#f1ead9"
      }), t.jsxs("mesh", {
        position: [0, -l + .112, 0],
        children: [t.jsx("torusGeometry", {
          args: [.022, .006, 8, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#b38b43",
          metalness: .8,
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [0, -l, 0],
        castShadow: !0,
        ...c,
        children: [t.jsx("sphereGeometry", {
          args: [.1, 48, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#c5a05b",
          metalness: .78,
          roughness: .22
        })]
      })]
    }), [.5, 3.3].map(u => t.jsx(k, {
      from: [-1.55, u, -.16],
      to: [-.75, u, -.12],
      radius: .018
    }, u)), t.jsx(Le, {
      at: [-.75, 1.9, -.1],
      length: 2.8,
      max: 2,
      unit: "m",
      vertical: !0,
      reverse: !0
    }), r && t.jsxs(t.Fragment, {
      children: [[0, .5, 1, 1.5, 2].map(u => t.jsxs(y, {
        at: [-1, 3.3 - u * 1.4, 0],
        children: [u.toFixed(1), " m"]
      }, u)), t.jsx(q, {
        points: [[0, 3.3, 0], [0, 3.3 - l, .01]],
        color: "#687c91",
        dashed: !0,
        dashSize: .04,
        gapSize: .04
      }), t.jsx(q, {
        points: d,
        color: "#bc9657",
        lineWidth: 1.5
      }), t.jsx(q, {
        points: [[.5, 3.3, 0], [.5, 3.3 - l, 0]],
        color: "#a7bdc9"
      }), t.jsxs(y, {
        at: [.75, 3.3 - l / 2, 0],
        tone: "blue",
        children: ["L = ", e.length.toFixed(2), " m"]
      }), t.jsx(y, {
        at: [0, 3.7, 0],
        children: "悬点"
      }), t.jsx(y, {
        at: [0, 3.3 - l - .38, 0],
        children: "拖动摆球，松手释放"
      }), t.jsx(y, {
        at: [-.9, .25, .5],
        children: "刻度按摆长标定 · 摆长到球心"
      })]
    })]
  });
}
const Scene = Dw;

export { Scene };
export default Scene;
