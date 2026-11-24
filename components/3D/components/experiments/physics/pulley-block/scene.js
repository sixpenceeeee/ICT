// 3D 交互场景组件：滑轮组的绕绳方式与承重段数 (pulley-block)
import { $e, Bs, Le, Me, Mf, Mo, R, Sc, U, ci, de, gu, k, q, t, ws, y } from "../../../_shared/runtime.js";
import { hg } from "./model.js";

const Il = (e, s, r, o) => Array.from({
  length: 49
}, (a, n) => [e - r * Math.cos(n * Math.PI / 48), s + (o ? 1 : -1) * r * Math.sin(n * Math.PI / 48), 0]);
function cw(e, s) {
  const r = ci,
    o = s * .024,
    a = e === 3,
    n = 1.1 + o,
    i = 3.55,
    l = a ? .21 : -.35,
    c = a ? -.35 : .21,
    d = .49,
    u = a ? 2 + 3 * o : 3.2 - 2 * o,
    h = a ? [-.63, n + .35, 0] : [-.63, 3.93, 0],
    m = a ? [h, [-.63, i, 0], ...Il(c, i, r, !0), [-.07, n, 0], ...Il(l, n, r, !1), [d, u, 0]] : [h, [-.63, n, 0], ...Il(l, n, r, !1), [-.07, i, 0], ...Il(c, i, r, !0), [d, u, 0]];
  return {
    rise: o,
    movingY: n,
    movingX: l,
    fixedX: c,
    topY: i,
    freeX: d,
    freeY: u,
    anchor: h,
    points: m,
    loadX: a ? (-.63 + 2 * l) / 3 : l,
    loadY: n - .78,
    markerY: n - .78 + .018,
    movingAngle: (a ? 2 : 1) * o / r,
    fixedAngle: -(a ? 1 : 2) * o / r,
    gaugeY: u + (a ? 1.16 * .55 : -.08 * .55)
  };
}
function uw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.strands === 0 ? 2 : 3,
    n = cw(a, e.height),
    i = hg(e.mass / 1e3, a, e.height / 100),
    l = u => r("height", Math.round($e(u, 0, 25))),
    c = Sc(e.height, u => (u.y - .75 - (a === 3 ? 2 + 1.16 * .55 : 3.2 - .08 * .55)) / (a === 3 ? .072 : -.048), l, o),
    d = Sc(e.height, u => (u.y - .75 - .32) / .024, l, o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 2.7
    }), t.jsx(Mo, {
      x: -1.65,
      z: -.42,
      height: 4.05,
      arm: 2.4
    }), t.jsx(k, {
      from: [n.fixedX, 3.93, -.42],
      to: [n.fixedX, 3.93, 0],
      radius: .028
    }), t.jsx(Mf, {
      x: n.fixedX,
      y: n.topY,
      up: !0
    }), t.jsx(gu, {
      at: [n.fixedX, n.topY, 0],
      angle: n.fixedAngle
    }), t.jsx(gu, {
      at: [n.movingX, n.movingY, 0],
      angle: n.movingAngle,
      moving: !0
    }), t.jsx(Mf, {
      x: n.movingX,
      y: n.movingY
    }), a === 2 ? t.jsx(k, {
      from: [-.63, 3.93, -.42],
      to: [-.63, 3.93, 0],
      radius: .025
    }) : t.jsxs(t.Fragment, {
      children: [t.jsx(k, {
        from: [-.63, n.movingY + .35, 0],
        to: [-.63, n.movingY + .35, -.2],
        radius: .025
      }), t.jsx(k, {
        from: [-.63, n.movingY + .35, -.2],
        to: [n.movingX, n.movingY + .35, -.2],
        radius: .03
      }), t.jsx(k, {
        from: [n.movingX, n.movingY + .35, -.2],
        to: [n.movingX, n.movingY, -.16],
        radius: .025
      })]
    }), t.jsx(q, {
      points: n.points,
      color: "#dfcda5",
      lineWidth: 3.2
    }), a === 3 && t.jsx(k, {
      from: [n.movingX, n.movingY - .38, 0],
      to: [n.loadX, n.movingY - .38, 0],
      radius: .026
    }), t.jsx(k, {
      from: [n.loadX, n.movingY - .38, 0],
      to: [n.loadX, n.loadY + .3195, 0],
      radius: .02
    }), t.jsx("group", {
      ...d,
      children: t.jsx(ws, {
        at: [n.loadX, n.loadY, 0],
        grams: e.mass,
        scale: .9
      })
    }), t.jsx("group", {
      position: [n.freeX, n.gaugeY, 0],
      scale: .55,
      ...c,
      children: t.jsx(Bs, {
        value: i.force,
        max: 10
      })
    }), t.jsx(R, {
      at: [-1.1, .09, .18],
      size: [.45, .18, .4]
    }), t.jsx(Le, {
      at: [-1.1, .338 + .3, .4],
      vertical: !0,
      length: .6,
      max: 25,
      unit: "cm"
    }), t.jsx(k, {
      from: [-1.1, .18, .18],
      to: [-1.1, 1, .18],
      radius: .025
    }), [.44, .86].map(u => t.jsxs("group", {
      children: [t.jsx(k, {
        from: [-1.1, u, .18],
        to: [-1.1, u, .34],
        radius: .015
      }), t.jsx(R, {
        at: [-1.1, u, .36],
        size: [.1, .075, .04]
      })]
    }, u)), t.jsx(k, {
      from: [n.loadX, n.markerY, 0],
      to: [n.loadX, n.markerY, .46],
      radius: .008,
      color: "#bd5940"
    }), t.jsx(k, {
      from: [n.loadX, n.markerY, .46],
      to: [-.95, n.markerY, .46],
      radius: .008,
      color: "#bd5940"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-1.1, n.markerY, .46], [n.loadX, n.markerY, .46]],
        color: "#d5b36e",
        dashed: !0,
        dashSize: .05,
        gapSize: .04
      }), t.jsxs(y, {
        at: [-.7, 4.35, 0],
        children: [a, " 段承重 · ", a === 2 ? "绳端固定在上架" : "绳端固定在随动架"]
      }), t.jsxs(y, {
        at: [1.1, n.gaugeY - .2, 0],
        children: ["拉力 ", i.force.toFixed(2), " N"]
      }), t.jsx(de, {
        from: [.88, n.freeY, .1],
        to: [.88, n.freeY + (a === 3 ? .4 : -.4), .1]
      }), t.jsxs(y, {
        at: [n.loadX, n.loadY - .1, .7],
        children: ["提升 ", e.height, " cm · 拉绳 ", i.distance * 100, " cm"]
      })]
    }), t.jsx(U, {
      at: [1.4, .5, .8],
      label: a === 2 ? "换成 3 段承重" : "换成 2 段承重",
      onClick: () => r("strands", e.strands ? 0 : 1)
    }), t.jsx(U, {
      at: [1.4, .1, .8],
      label: "提升 5 cm",
      onClick: () => r("height", Math.min(25, e.height + 5))
    })]
  });
}
const Scene = uw;

export { Scene };
export default Scene;
