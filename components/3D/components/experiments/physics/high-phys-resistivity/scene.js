// 3D 交互场景组件：测量金属丝的电阻率 (high-phys-resistivity)
import { $r, Br, Cb, Co, J, Le, Ls, Mn, Po, Rs, ba, k, mc, qt, s2, t, vp, y } from "../../../_shared/runtime.js";
import { cc, lc } from "./model.js";

function Pb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = cc(e.material, e.length, e.diameter, e.current),
    n = -2.55,
    i = n + e.length * .058,
    l = .25,
    c = lc[e.material].color,
    d = .026 + e.diameter * .033;
  return t.jsxs(Co, {
    depth: 4.12,
    children: [t.jsx(vp, {
      x: -2.59,
      z: -1.1,
      title: "CONSTANT CURRENT",
      value: e.current + " mA"
    }), t.jsx(mc, {
      x: -.69,
      z: -1.1,
      name: "AMMETER · mA",
      value: (a.current * 1e3).toFixed(1),
      polarity: !0
    }), t.jsx(mc, {
      x: 1.56,
      z: -1.1,
      name: "VOLTMETER · V",
      value: a.voltage.toFixed(3)
    }), t.jsx(J, {
      at: [0, .053, l],
      size: [5.96, .105, .92],
      color: "#354b54",
      metal: .37
    }), t.jsx(J, {
      at: [0, .111, l - .21],
      size: [5.67, .045, .071],
      color: "#9aaeb5"
    }), t.jsx(J, {
      at: [0, .111, l + .21],
      size: [5.67, .045, .071],
      color: "#9aaeb5"
    }), t.jsx(Le, {
      at: [n + 2.32, .08, l + .465],
      length: 4.64,
      max: 80
    }), t.jsx(k, {
      from: [n, .26, l],
      to: [2.77, .26, l],
      radius: d,
      color: "#777d77"
    }), t.jsx(k, {
      from: [n, .263, l],
      to: [i, .263, l],
      radius: d + .005,
      color: c
    }), t.jsx(s2, {
      x: n,
      z: l,
      color: "#a69976"
    }), t.jsx(s2, {
      x: i,
      z: l,
      color: "#d3ad76"
    }), t.jsx(J, {
      at: [2.77, .194, l],
      size: [.19, .26, .3],
      color: "#789096"
    }), t.jsx(Ls, {
      at: [2.77, .343, l]
    }), t.jsx(Cb, {
      diameter: e.diameter
    }), t.jsx(qt, {
      points: [[-2.17, .548, -.92], [-1.98, .22, -.67], [-1.53, .125, -.38], [-1.07, .15, -.704]],
      color: ba
    }), t.jsx(qt, {
      points: [[-.31, .15, -.704], [-.08, .14, -.53], [i + .29, .16, .05], [i, .262, l + .19]],
      color: ba
    }), t.jsx(qt, {
      points: [[-3.01, .548, -.92], [-3.3, .2, -.5], [-3.21, .1, .4], [n, .267, l + .19]],
      color: Mn
    }), t.jsx(qt, {
      points: [[1.18, .15, -.704], [.73, .11, -.44], [-1.84, .1, -.36], [n, .262, l + .19]],
      color: Mn
    }), t.jsx(qt, {
      points: [[1.94, .15, -.704], [2.32, .17, -.39], [i + .34, .235, .39], [i, .266, l + .19]],
      color: "#b7824e"
    }), t.jsx($r, {
      at: [i, .35, l],
      label: "拖动触点改变有效长度",
      value: e.length,
      min: 20,
      max: 80,
      step: 1,
      onChange: u => r("length", u),
      drag: o,
      size: [.39, .44, .45]
    }), s && t.jsxs(y, {
      at: [i, .64, l + .22],
      children: ["有效长度 ", e.length, " cm"]
    }), t.jsx(Po, {
      title: "同直径金属丝 · 电阻与长度",
      axes: ["L / cm", "R / Ω"],
      range: [0, 80, 0, 19],
      traces: [{
        points: [[0, 0], [80, cc(e.material, 80, e.diameter, e.current).resistance]],
        color: Br
      }, {
        points: [[e.length, a.resistance]],
        color: Rs
      }]
    })]
  });
}
const Scene = Pb;

export { Scene };
export default Scene;
