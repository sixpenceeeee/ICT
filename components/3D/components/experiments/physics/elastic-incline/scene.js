// 3D 交互场景组件：斜面与顶板对小球的弹力 (elastic-incline)
import { $e, Lr, Ma, Me, R, U, Ve, ag, ig, k, ki, t, y } from "../../../_shared/runtime.js";
import { fu } from "./model.js";

function Z9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = fu(e.mass / 1e3, e.angle, e.offset / 1e3),
    n = e.angle * Math.PI / 180,
    i = a.tangent,
    l = a.normal,
    c = ki * Lr,
    d = [-1.9, .25, 0],
    u = 2.25,
    h = [d[0] + i[0] * u + l[0] * .016, d[1] + i[1] * u + l[1] * .016, 0],
    m = [h[0] + l[0] * a.normalDistance * Lr, h[1] + l[1] * a.normalDistance * Lr, 0],
    f = m[1] + c + e.offset / 1e3 * Lr,
    x = d[0] * l[0] + d[1] * l[1],
    p = fu(e.mass / 1e3, e.angle, 0),
    g = h[1] + l[1] * p.normalDistance * Lr + c,
    b = ag(f, "y", M => {
      const S = M - g,
        P = S / (Lr * (S < 0 ? 1 + l[1] * l[1] : 1));
      r("offset", Math.round($e(P * 1e3, -6, 20)));
    }, o),
    v = [m[0] + i[0] * 1.85, m[1] + i[1] * 1.85, 1.1];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.2,
      depth: 3.7
    }), t.jsxs("group", {
      position: d,
      rotation: [0, 0, n],
      children: [t.jsx(R, {
        at: [2.1, -.1, 0],
        size: [4.2, .2, 2.15],
        color: "#718892"
      }), t.jsx(Ve, {
        position: [2.1, .008, 0],
        size: [4.2, .016, 2.1],
        color: "#aabbbc"
      })]
    }), t.jsx(R, {
      at: [-1.9, .12, 0],
      size: [.65, .24, 2.4],
      color: "#334d59"
    }), t.jsx(R, {
      at: [d[0] + i[0] * 3.85, (d[1] + i[1] * 3.85 - .1) / 2, 0],
      size: [.35, d[1] + i[1] * 3.85 - .1, 1.7],
      color: "#4a626d"
    }), t.jsx(ig, {
      center: m,
      radius: c,
      planes: [{
        normal: [l[0], l[1], 0],
        offset: x + .016
      }, {
        normal: [0, -1, 0],
        offset: -f
      }]
    }), [-2.9, 2.9].map(M => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [M, .07, -.65],
        size: [.65, .14, .7],
        color: "#304953"
      }), t.jsx(k, {
        from: [M, .14, -.65],
        to: [M, 4.25, -.65],
        radius: .055
      }), t.jsx(R, {
        at: [M, f + .06, -.65],
        size: [.2, .25, .2],
        color: "#b7a77a"
      })]
    }, M)), t.jsxs("group", {
      ...b,
      children: [t.jsx(R, {
        at: [0, f + .06, 0],
        size: [5.8, .12, 1.55],
        color: "#9fa8a6"
      }), t.jsx(k, {
        from: [-2.9, f + .07, -.65],
        to: [2.9, f + .07, -.65],
        radius: .035
      })]
    }), t.jsx(k, {
      from: [m[0], m[1], -1.1],
      to: [m[0], m[1], 1.1],
      radius: .035
    }), [-1, 1].map(M => t.jsxs("group", {
      children: [t.jsxs("mesh", {
        position: [m[0], m[1], M * 1.1],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.08, .08, .04, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#c6aa70",
          metalness: .8
        })]
      }), t.jsx(k, {
        from: [m[0], m[1], M * 1.1],
        to: [v[0], v[1], M * 1.1],
        radius: .016,
        color: "#d8c695"
      }), t.jsx(R, {
        at: [v[0], v[1], M * 1.1],
        size: [.25, .25, .28],
        color: "#657a83"
      }), t.jsx(k, {
        from: [v[0], .14, M * 1.35],
        to: [v[0], v[1], M * 1.35],
        radius: .045
      }), t.jsx(k, {
        from: [v[0], v[1], M * 1.35],
        to: [v[0], v[1], M * 1.1],
        radius: .03
      }), t.jsx(R, {
        at: [v[0], .07, M * 1.35],
        size: [.6, .14, .5],
        color: "#344c58"
      })]
    }, M)), s && t.jsxs(t.Fragment, {
      children: [t.jsx(Ma, {
        center: m,
        direction: [0, -1],
        value: a.weight,
        color: "#dc9675",
        label: "重力"
      }), t.jsx(Ma, {
        center: m,
        direction: [l[0], l[1]],
        value: a.normalForce,
        color: "#86cbd7",
        label: "斜面弹力"
      }), t.jsx(Ma, {
        center: m,
        direction: [i[0], i[1]],
        value: a.holdingForce,
        color: "#baacd8",
        label: "约束拉力"
      }), a.topForce > 0 && t.jsx(Ma, {
        center: [m[0] + .35, m[1], 0],
        direction: [0, -1],
        value: a.topForce,
        color: "#b1d184",
        label: "顶板弹力"
      }), t.jsxs(y, {
        at: [-1.9, f + .43, 0],
        children: ["水平顶板 · ", a.topForce.toFixed(2), " N"]
      }), t.jsx(y, {
        at: [v[0], v[1] + .4, .9],
        children: "平行斜面的约束"
      })]
    }), t.jsx(U, {
      at: [-1.9, .1, 1.7],
      label: "顶板刚好接触",
      onClick: () => r("offset", 0)
    }), t.jsx(U, {
      at: [.25, .1, 1.7],
      label: "顶板压下 6 mm",
      onClick: () => r("offset", -6)
    })]
  });
}
const Scene = Z9;

export { Scene };
export default Scene;
