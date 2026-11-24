// 3D 交互场景组件：小球与墙面、地面接触时的弹力 (elastic-contact)
import { $e, Lr, Ma, Me, R, U, ag, ig, k, ki, t, y } from "../../../_shared/runtime.js";
import { og } from "./model.js";

function X9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = og(e.mass / 1e3, e.offset / 1e3),
    n = -1.25,
    i = .22,
    l = ki * Lr,
    c = [n + a.centerX * Lr, i + a.centerY * Lr, 0],
    d = ag(e.offset / 1e3 * Lr, "x", u => r("offset", Math.round($e(u / Lr * 1e3, -10, 20))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.7,
      depth: 3.8
    }), t.jsx(R, {
      at: [.2, .11, 0],
      size: [5.7, .22, 2.6],
      color: "#879699"
    }), t.jsx(R, {
      at: [n - .12, 1.42, 0],
      size: [.24, 2.4, 2.6],
      color: "#6e838d"
    }), [-1, 1].map(u => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [n - .3, .32, u * 1.02],
        size: [.5, .2, .24],
        color: "#465c67"
      }), t.jsx(k, {
        from: [n - .45, .4, u * 1.02],
        to: [n - .16, .95, u * 1.02],
        radius: .035
      })]
    }, u)), t.jsx("group", {
      ...d,
      children: t.jsx(ig, {
        center: c,
        radius: l,
        planes: [{
          normal: [1, 0, 0],
          offset: n
        }, {
          normal: [0, 1, 0],
          offset: i
        }]
      })
    }), t.jsx(R, {
      at: [2.45, .42, 0],
      size: [.6, .4, .8],
      color: "#4f6570"
    }), t.jsx(k, {
      from: [2.45, .62, 0],
      to: [2.45, c[1], 0],
      radius: .07
    }), t.jsx(k, {
      from: [2.45, c[1], 0],
      to: [c[0] + l + .12, c[1], 0],
      radius: .045
    }), t.jsx(R, {
      at: [c[0] + l + .06, c[1], 0],
      size: [.12, .45, .6],
      color: "#6b7880"
    }), t.jsxs("mesh", {
      position: [2.7, c[1], 0],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("torusGeometry", {
        args: [.2, .025, 10, 32]
      }), t.jsx("meshStandardMaterial", {
        color: "#acac9c",
        metalness: .8,
        roughness: .3
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(Ma, {
        center: c,
        direction: [0, -1],
        value: a.weight,
        color: "#dc9675",
        label: "重力"
      }), t.jsx(Ma, {
        center: c,
        direction: [0, 1],
        value: a.floorForce,
        color: "#86cbd7",
        label: "地面弹力"
      }), t.jsx(Ma, {
        center: c,
        direction: [1, 0],
        value: a.wallForce,
        color: "#b1d184",
        label: "墙面弹力"
      }), t.jsx(Ma, {
        center: c,
        direction: [-1, 0],
        value: a.pusherForce,
        color: "#baacd8",
        label: "推杆力"
      }), t.jsxs(y, {
        at: [n - .3, 2.95, 0],
        children: ["左墙 ", a.wallForce.toFixed(2), " N"]
      }), t.jsx(y, {
        at: [2.35, 2.35, 0],
        children: "准静态推杆 · 保持平衡"
      }), t.jsxs(y, {
        at: [c[0], .1, 1.38],
        children: ["地面压缩 ", (a.floorCompression * 1e3).toFixed(2), " mm"]
      })]
    }), t.jsx(U, {
      at: [-1.7, .1, 1.65],
      label: "刚好接触墙面",
      onClick: () => r("offset", 0)
    }), t.jsx(U, {
      at: [.35, .1, 1.65],
      label: "压向墙面 6 mm",
      onClick: () => r("offset", -6)
    })]
  });
}
const Scene = X9;

export { Scene };
export default Scene;
