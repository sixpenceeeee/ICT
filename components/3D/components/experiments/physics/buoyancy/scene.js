// 3D 交互场景组件：探究浮力的大小与排开液体所受重力的关系 (buoyancy)
import { $e, Ac, Bs, Le, Me, Mo, R, U, de, jn, k, lr, t, y } from "../../../_shared/runtime.js";
import { Ag } from "./model.js";

function aS(e, s) {
  const o = Math.cbrt(e) * .1,
    a = 1.4,
    n = e * s / 100;
  return {
    worldPerCm: .1,
    side: o,
    surface: a,
    centerY: a + o / 2 - o * s / 100,
    receiverWidth: 8 * .1,
    receiverLevel: n / 64 * .1
  };
}
function uS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = aS(e.volume, e.immersion),
    n = a.side,
    i = a.surface,
    l = a.centerY,
    c = l + n / 2,
    d = c + 1.41,
    u = Ag(e.mass / 1e3, e.volume / 1e6, e.immersion / 100, e.density),
    h = lr(m => r("immersion", Math.round($e((i + n / 2 - (m.y - .75)) / n * 100, 0, 100))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 2.8
    }), t.jsx(Mo, {
      x: -1.8,
      z: -.45,
      height: 3.85,
      arm: 1.1
    }), t.jsx(jn, {
      at: [-.7, 0, 0],
      width: 1.6,
      height: 1.9,
      level: i
    }), t.jsx("group", {
      ...h,
      children: t.jsx(R, {
        at: [-.7, l, 0],
        size: [n, n, n],
        color: "#bba46e"
      })
    }), t.jsx(k, {
      from: [-.7, c, 0],
      to: [-.7, c + .25, 0],
      radius: .012,
      color: "#ccd8d9"
    }), t.jsx(Bs, {
      at: [-.7, d, 0],
      value: u.tension,
      max: 15
    }), t.jsx(R, {
      at: [-1.8, d + .08, -.45],
      size: [.17, .18, .18],
      color: "#b29764"
    }), t.jsx(k, {
      from: [-1.8, d + .08, -.45],
      to: [-.7, d + .08, -.45],
      radius: .025
    }), t.jsx(k, {
      from: [-.7, d + .08, -.45],
      to: [-.7, d + .08, 0],
      radius: .025
    }), t.jsx(Ac, {
      points: [[.1, i + .055, .1], [.36, i + .055, .1], [.65, 1.32, .1], [1.35, 1.18, .1], [1.55, 1.08, .1]],
      radius: .055,
      glass: !0
    }), t.jsxs("mesh", {
      position: [.1, i + .055, .1],
      rotation: [0, 0, Math.PI / 2],
      children: [t.jsx("cylinderGeometry", {
        args: [.075, .075, .12, 24, 1, !0]
      }), t.jsx("meshStandardMaterial", {
        color: "#9faeaa",
        metalness: .6,
        roughness: .25
      })]
    }), t.jsx(Le, {
      at: [2.1, .12 + .78125 / 2, .47],
      length: .78125,
      max: 500,
      unit: "mL",
      vertical: !0
    }), t.jsx(R, {
      at: [1.55, .06, 0],
      size: [1.3, .12, 1.3],
      color: "#344c54"
    }), t.jsx(jn, {
      at: [1.55, .12, 0],
      width: a.receiverWidth + .055,
      depth: a.receiverWidth + .055,
      height: .94,
      level: a.receiverLevel
    }), t.jsxs(y, {
      at: [1.55, .2, .8],
      children: ["本次排液 ", Math.round(u.displaced * 1e6), " mL"]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.7, 4, 0],
        children: ["悬挂读数 ", u.tension.toFixed(2), " N"]
      }), t.jsxs(y, {
        at: [1.55, 1.85, 0],
        children: ["排液重 ", u.buoyancy.toFixed(2), " N"]
      }), t.jsx(y, {
        at: [-.7, .35, .95],
        children: "拖动物块改变浸入比例"
      }), u.buoyancy > 0 && t.jsx(de, {
        from: [-.7, l, .55],
        to: [-.7, l + u.buoyancy / 6.3765 * .7, .55],
        color: "#8adbe0"
      })]
    }), t.jsx(U, {
      at: [1.55, .08, 1.1],
      label: "完全浸没 / 提出",
      onClick: () => r("immersion", e.immersion === 100 ? 0 : 100)
    })]
  });
}
const Scene = uS;

export { Scene };
export default Scene;
