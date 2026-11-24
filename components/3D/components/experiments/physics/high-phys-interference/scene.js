// 3D 交互场景组件：用双缝干涉实验测量光的波长 (high-phys-interference)
import { $r, Co, J, Le, Ls, Ob, Po, Rs, Sp, Ts, _b, gp, k, k1, kt, q, qa, t, tr, wp, xp, y } from "../../../_shared/runtime.js";
import { Gd, uc } from "./model.js";

const r2 = [0, 0, Math.PI / 2];
const Ib = [-Math.PI / 2, 0, 0];
function Rb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Gd(e.color, e.separation, e.length, e.order, e.reading),
    n = uc[e.color].color,
    i = qa + e.length * 2.79,
    l = e.reading / xp * wp / 2,
    c = -2.54;
  return t.jsxs(Co, {
    depth: 3.8,
    children: [[-.21, .21].map(d => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [.05, .059, d],
        size: [6.59, .119, .13],
        color: "#4c5559"
      }), t.jsx(k, {
        from: [-3.24, .115, d],
        to: [3.32, .115, d],
        radius: .034,
        color: "#b0a990"
      })]
    }, d)), [-3.13, 3.22].map(d => t.jsx(J, {
      at: [d, .102, 0],
      size: [.29, .2, .82],
      color: "#917c56"
    }, d)), t.jsx(k1, {
      x: c
    }), t.jsx(k1, {
      x: qa
    }), t.jsx(k1, {
      x: i
    }), t.jsx(J, {
      at: [c, tr, 0],
      size: [1.16, .5, .52],
      color: "#34434c",
      metal: .46
    }), t.jsx(kt, {
      at: [c + .51, tr, 0],
      radius: .2,
      length: .29,
      color: "#b79d71",
      rotation: r2
    }), t.jsx(kt, {
      at: [c + .665, tr, 0],
      radius: .125,
      length: .023,
      color: "#202833",
      rotation: r2
    }), t.jsxs("mesh", {
      position: [c + .686, tr, 0],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("circleGeometry", {
        args: [.037, 28]
      }), t.jsx("meshBasicMaterial", {
        color: n,
        toneMapped: !1
      })]
    }), t.jsx(Ts, {
      at: [c, tr, .268],
      size: [.88, .295],
      lines: ["COHERENT LIGHT", "LASER MODULE"]
    }), t.jsx(_b, {
      separation: e.separation
    }), t.jsxs("group", {
      position: [i, tr, 0],
      rotation: Sp,
      children: [t.jsx(J, {
        size: [1.84, 1.14, .131],
        color: "#a4a395"
      }), t.jsx(J, {
        at: [0, 0, .067],
        size: [1.74, .94, .016],
        color: "#343b3e",
        metal: .15
      }), t.jsx(Ob, {
        spacing: a.spacing,
        color: e.color
      }), t.jsx(J, {
        at: [l, -.448, .089],
        size: [.09, .078, .025],
        color: "#d7a65f"
      }), t.jsx(J, {
        at: [l, .464, .089],
        size: [.09, .078, .025],
        color: "#d7a65f"
      }), t.jsx(q, {
        points: [[l, -.405, .08], [l, .407, .08]],
        color: Rs,
        lineWidth: .9
      }), t.jsx(Ts, {
        at: [0, -.503, .076],
        size: [.76, .136],
        lines: [e.reading.toFixed(2) + " mm"]
      }), [-1, 1].map(d => t.jsx(Ls, {
        at: [d * .85, .503, .074],
        front: !0
      }, d))]
    }), t.jsx(Le, {
      at: [qa + 2.79 * .7, .06, .56],
      length: 2.79 * 1.4,
      max: 140
    }), t.jsx(Ts, {
      at: [-1.67, .014, 1.15],
      size: [2.06, .4],
      rotation: Ib,
      lines: ["INTERFERENCE BENCH", "FAR-FIELD OPTICS"]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[c + .67, tr, 0], [qa - .05, tr, 0]],
        color: n,
        lineWidth: 2,
        transparent: !0,
        opacity: .8
      }), t.jsx(q, {
        points: [[qa + .06, tr, 0], [i - .065, tr, 0]],
        color: "#9bb1bd",
        lineWidth: 1,
        dashed: !0,
        dashSize: .11,
        gapSize: .12,
        transparent: !0,
        opacity: .56
      }), t.jsx(y, {
        at: [qa, 1.71, .1],
        children: "双缝板 · 缝距放大示意"
      })]
    }), t.jsx($r, {
      at: [i, .16, .3],
      label: "拖动滑座改变屏距",
      value: e.length,
      min: .6,
      max: 1.4,
      step: .05,
      onChange: d => r("length", d),
      drag: o,
      size: [.65, .33, .65]
    }), t.jsx($r, {
      at: [i - .14, tr, l],
      label: "拖动读数游标",
      value: e.reading,
      min: 0,
      max: 10,
      step: .01,
      onChange: d => r("reading", d),
      drag: o,
      size: [.25, .82, .28]
    }), t.jsx(Po, {
      title: "屏上干涉条纹 · 游标读数",
      axes: ["屏上位置 / mm", "相对光强"],
      range: [-10, 10, 0, 1],
      traces: [{
        points: Array.from({
          length: 321
        }, (d, u) => {
          const h = -10 + u / 16;
          return [h, gp(h, a.spacing)];
        }),
        color: n
      }, {
        points: [[e.reading, 0], [e.reading, 1]],
        color: Rs
      }]
    })]
  });
}
const Scene = Rb;

export { Scene };
export default Scene;
