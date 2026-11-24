// 3D 交互场景组件：用定滑轮和动滑轮提升相同重物的对照 (pulley-comparison)
import { $e, Ai, Bs, I, Le, Me, Mo, Ms, U, de, jf, k, q, t, ws, y } from "../../../_shared/runtime.js";
import { dg } from "./model.js";

function sw(e) {
  const s = e * 2,
    r = .28,
    o = .35 + s,
    a = 3.1,
    n = 2.55 - s,
    i = 1.2 + s,
    l = 2 + 2 * s;
  return {
    rise: s,
    r,
    loadY: o,
    fixedY: a,
    fixedFreeY: n,
    movingY: i,
    movingFreeY: l,
    fixedRopeLength: a - o - .33725 + (a - n) + Math.PI * r,
    movingRopeLength: 3.88 - i + (l - i) + Math.PI * r
  };
}
function iw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = sw(e.height / 100),
    n = dg(e.mass / 1e3, e.height / 100),
    i = -1.65,
    l = 1.2,
    c = .55,
    d = Ai(new Ms(new I(0, 0, 1), 0), [.5 + i + a.r, .75 + a.fixedFreeY, 0], f => r("height", Math.round($e((2.55 - (f.y - .75)) / .02, 0, 30))), o),
    u = Ai(new Ms(new I(0, 0, 1), 0), [.5 + l + a.r, .75 + a.movingFreeY, 0], f => r("height", Math.round($e((f.y - .75 - 2) / .04, 0, 30))), o),
    h = [[i - a.r, a.loadY + .33725, 0], [i - a.r, a.fixedY, 0], ...Array.from({
      length: 25
    }, (f, x) => [i - a.r * Math.cos(x * Math.PI / 24), a.fixedY + a.r * Math.sin(x * Math.PI / 24), 0]), [i + a.r, a.fixedFreeY, 0]],
    m = [[l - a.r, 3.88, 0], [l - a.r, a.movingY, 0], ...Array.from({
      length: 25
    }, (f, x) => [l - a.r * Math.cos(x * Math.PI / 24), a.movingY - a.r * Math.sin(x * Math.PI / 24), 0]), [l + a.r, a.movingFreeY, 0]];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.6,
      depth: 3
    }), t.jsx(Mo, {
      x: -2.5,
      z: -.35,
      height: 3.6,
      arm: .85
    }), t.jsx(k, {
      from: [i, 3.48, -.35],
      to: [i, 3.48, 0],
      radius: .025
    }), t.jsx(Mo, {
      x: .3,
      z: -.35,
      height: 4,
      arm: .62
    }), t.jsx(k, {
      from: [l - a.r, 3.88, -.35],
      to: [l - a.r, 3.88, 0],
      radius: .025
    }), t.jsx(jf, {
      at: [i, a.fixedY, 0],
      angle: -a.rise / a.r
    }), t.jsx(jf, {
      at: [l, a.movingY, 0],
      angle: a.rise / a.r,
      moving: !0
    }), t.jsx(q, {
      points: h,
      color: "#decca4",
      lineWidth: 3
    }), t.jsx(q, {
      points: m,
      color: "#decca4",
      lineWidth: 3
    }), t.jsx(k, {
      from: [l, a.movingY - .38, 0],
      to: [l, a.loadY + .33725, 0],
      radius: .018
    }), t.jsx(ws, {
      at: [i - a.r, a.loadY, 0],
      grams: e.mass,
      scale: .95
    }), t.jsx(ws, {
      at: [l, a.loadY, 0],
      grams: e.mass,
      scale: .95
    }), t.jsx("group", {
      position: [i + a.r, a.fixedFreeY - .08 * c, 0],
      scale: c,
      ...d,
      children: t.jsx(Bs, {
        value: n.fixed.force,
        max: 10
      })
    }), t.jsx("group", {
      position: [l + a.r, a.movingFreeY + 1.16 * c, 0],
      scale: c,
      ...u,
      children: t.jsx(Bs, {
        value: n.moving.force,
        max: 10
      })
    }), t.jsx(Le, {
      at: [i - .75, .369 + .3, .38],
      vertical: !0,
      length: .6,
      max: 30,
      unit: "cm"
    }), t.jsx(Le, {
      at: [l - .5, .369 + .3, .38],
      vertical: !0,
      length: .6,
      max: 30,
      unit: "cm"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [i, 3.9, 0],
        children: "定滑轮 · 向下拉"
      }), t.jsx(y, {
        at: [l, 4.35, 0],
        children: "动滑轮 · 向上提"
      }), t.jsxs(y, {
        at: [i + .45, a.fixedFreeY - .7, .35],
        children: ["F = ", n.fixed.force.toFixed(3), " N · s = ", (n.fixed.distance * 100).toFixed(0), " cm"]
      }), t.jsxs(y, {
        at: [l + .65, a.movingFreeY + .8, .2],
        children: ["F = ", n.moving.force.toFixed(3), " N · s = ", (n.moving.distance * 100).toFixed(0), " cm"]
      }), t.jsx(q, {
        points: [[i - .9, a.loadY + .019, .4], [l + .3, a.loadY + .019, .4]],
        color: "#88bcc6",
        dashed: !0,
        dashSize: .07,
        gapSize: .05
      }), t.jsxs(y, {
        at: [-.2, a.loadY - .05, .65],
        children: ["两物体均提升 ", e.height, " cm"]
      }), t.jsx(de, {
        from: [i + .65, a.fixedFreeY - .3, .15],
        to: [i + .65, a.fixedFreeY - .65, .15]
      }), t.jsx(de, {
        from: [l + .65, a.movingFreeY + .3, .15],
        to: [l + .65, a.movingFreeY + .65, .15]
      })]
    }), t.jsx(U, {
      at: [-1.7, .1, 1.12],
      label: "同步提升 5 cm",
      onClick: () => r("height", Math.min(30, e.height + 5))
    }), t.jsx(U, {
      at: [1.2, .1, 1.12],
      label: "回到零高度",
      onClick: () => r("height", 0)
    })]
  });
}
const Scene = iw;

export { Scene };
export default Scene;
