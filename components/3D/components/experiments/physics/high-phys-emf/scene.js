// 3D 交互场景组件：测量电源的电动势和内阻 (high-phys-emf)
import { $r, Br, Co, Mn, Po, Rs, U, ba, mc, qt, t, vp, wb, yp } from "../../../_shared/runtime.js";
import { fp, ja } from "./model.js";

function Sb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = ja(e.emf, e.internal, e.load, !!e.closed),
    n = ja(e.emf, e.internal, 3),
    i = ja(e.emf, e.internal, 12),
    l = fp(n, i),
    c = -.82,
    d = -1.1,
    u = e.emf / (2 + e.internal);
  return t.jsxs(Co, {
    depth: 4.22,
    children: [t.jsx(vp, {
      x: -2.51,
      z: -.95,
      title: "DC CELL",
      value: e.closed ? "LOAD" : "OPEN CIRCUIT"
    }), t.jsx(yp, {
      x: c,
      z: d,
      closed: !!e.closed
    }), t.jsx(mc, {
      x: .58,
      z: -.83,
      name: "AMMETER · A",
      value: a.current.toFixed(3),
      polarity: !0
    }), t.jsx(mc, {
      x: -.85,
      z: .84,
      name: "VOLTMETER · V",
      value: a.voltage.toFixed(3)
    }), t.jsx(wb, {
      load: e.load
    }), t.jsx(qt, {
      points: [[-2.09, .548, -.77], [-1.92, .23, -.77], [-1.39, .13, -1.17], [-1.21, .212, -.97]],
      color: ba
    }), t.jsx(qt, {
      points: [[-.43, .211, -.97], [-.21, .13, -.64], [.05, .13, -.32], [.2, .151, -.435]],
      color: ba
    }), t.jsx(qt, {
      points: [[.96, .151, -.435], [1.17, .14, -.29], [2.39, .09, -.48], [2.73, .215, -.7]],
      color: ba
    }), t.jsx(qt, {
      points: [[1.47, .215, -.7], [1.66, .13, -1.67], [-1.48, .12, -1.68], [-2.97, .27, -1.49], [-2.93, .548, -.77]],
      color: Mn
    }), t.jsx(qt, {
      points: [[-1.23, .151, 1.236], [-1.6, .1, 1.33], [-2.81, .11, .44], [-3.18, .25, -.32], [-2.93, .548, -.77]],
      color: Mn
    }), t.jsx(qt, {
      points: [[-.47, .151, 1.236], [-.21, .095, .64], [-.76, .11, .22], [-1.94, .11, -.13], [-2.09, .548, -.77]],
      color: ba
    }), t.jsx($r, {
      at: [2.1 - .45 + (e.load - 2) / 16 * .9, .77, -.94],
      label: "拖动滑片改变负载",
      value: e.load,
      min: 2,
      max: 18,
      step: .5,
      onChange: h => r("load", h),
      drag: o,
      size: [.37, .39, .37]
    }), s && t.jsx(U, {
      at: [c, .7, d],
      label: e.closed ? "断开开关" : "闭合开关",
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(Po, {
      title: "端电压—电流 · 两点法",
      axes: ["I / A", "U / V"],
      range: [0, 3, 0, 6.3],
      traces: [{
        points: [[0, l.emf], [u, ja(e.emf, e.internal, 2).voltage]],
        color: Br
      }, {
        points: [[n.current, n.voltage], [i.current, i.voltage]],
        color: "#b6c9d0",
        dots: !0,
        line: !1
      }, {
        points: [[a.current, a.voltage]],
        color: Rs
      }]
    })]
  });
}
const Scene = Sb;

export { Scene };
export default Scene;
