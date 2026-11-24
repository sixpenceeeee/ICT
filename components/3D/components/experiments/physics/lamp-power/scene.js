// 3D 交互场景组件：测量灯泡的电功率 (lamp-power)
import { $e, $h, Cc, Hh, Me, Mg, Of, R, Sa, Wh, an, j, k, lr, or, t, y } from "../../../_shared/runtime.js";

function Pw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = $h(e.voltage, e.rheostat, !!e.closed),
    n = .5 + e.rheostat / 20 * 1.4,
    i = lr(m => r("rheostat", Math.round($e((m.x - .5 - .5) / 1.4 * 20, 0, 20) * 2) / 2), o),
    l = j.useMemo(() => Array.from({
      length: 721
    }, (m, f) => [.5 + f / 720 * 1.4, .33 + Math.sin(f / 720 * Math.PI * 80) * .13, .85 + Math.cos(f / 720 * Math.PI * 80) * .13]), []),
    c = [-1, .9, -1],
    d = [1.15, .9, -1],
    u = [2.1, .16, .4],
    h = [2.8, .16, .4];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.4,
      depth: 3.6
    }), t.jsx(Hh, {
      at: [-2.7, 0, .1],
      voltage: e.voltage
    }), t.jsx(Wh, {
      at: [-1.3, 0, .95],
      closed: !!e.closed,
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(Mg, {
      at: [2.45, 0, .25],
      brightness: a.brightness
    }), [-1, 1.15].map(m => t.jsx(R, {
      at: [m, .1, -1.05],
      size: [1.3, .2, .75],
      color: "#263940"
    }, m)), t.jsx(Of, {
      at: [-1, .2, -1],
      value: a.current,
      max: .6,
      unit: "A",
      title: "电流表 · 串联"
    }), t.jsx(Of, {
      at: [1.15, .2, -1],
      value: a.voltage,
      max: 3,
      unit: "V",
      title: "电压表 · 并联"
    }), t.jsx(R, {
      at: [1.2, .07, .85],
      size: [2, .14, .7],
      color: "#56605b"
    }), t.jsx(k, {
      from: [.5, .33, .85],
      to: [1.9, .33, .85],
      radius: .12,
      color: "#c7c0a5"
    }), t.jsx(or, {
      points: l,
      color: "#9b7352",
      radius: .008
    }), [-1, 1].map(m => t.jsx(R, {
      at: [1.2 + m * .82, .27, .85],
      size: [.15, .4, .28],
      color: "#a9ada4"
    }, m)), t.jsx(k, {
      from: [.38, .58, .85],
      to: [2.02, .58, .85],
      radius: .022
    }), t.jsxs("group", {
      ...i,
      position: [n, .56, .85],
      children: [t.jsx(R, {
        size: [.14, .2, .18],
        color: "#af9c6b"
      }), t.jsx(k, {
        from: [0, 0, 0],
        to: [0, -.1, -.02],
        radius: .025
      }), t.jsxs("mesh", {
        position: [0, .16, 0],
        children: [t.jsx("boxGeometry", {
          args: [.22, .16, .2]
        }), t.jsx("meshStandardMaterial", {
          color: "#713a30"
        })]
      })]
    }), t.jsx(k, {
      from: [.38, .33, .85],
      to: [.5, .33, .85],
      radius: .025,
      color: "#bdac7c"
    }), t.jsx(or, {
      points: [[2.02, .58, .85], [2.02, .13, 1.4], [2.7, .1, 1.3], u]
    }), t.jsx(or, {
      points: [[.38, .33, .85], [.25, .1, .5], [-1.8, .15, -.4], [c[0] - .4, .58, -.816]],
      color: "#273a48"
    }), t.jsx(or, {
      points: [[c[0] + .4, .58, -.816], [-.5, .12, -.5], [-.85, .24, .95]]
    }), t.jsx(or, {
      points: [[-3.15, .22, .6], [-3.2, .1, 1.4], [-2, .1, 1.5], [-1.75, .24, .95]]
    }), t.jsx(or, {
      points: [h, [3.2, .1, -1.45], [-2.2, .1, -1.45], [-2.25, .22, .6]],
      color: "#273a48"
    }), t.jsx(or, {
      points: [u, [2.15, .1, -.45], [d[0] + .4, .58, -.816]],
      radius: .018
    }), t.jsx(or, {
      points: [h, [2.9, .12, -1.35], [.65, .12, -1.4], [d[0] - .4, .58, -.816]],
      color: "#253a48",
      radius: .018
    }), t.jsx(an, {
      at: u,
      positive: !0
    }), t.jsx(an, {
      at: h
    }), t.jsx(an, {
      at: [-3.15, .12, .6],
      positive: !0
    }), t.jsx(an, {
      at: [-2.25, .12, .6]
    }), [2.1, 2.8].map(m => t.jsx(Sa, {
      at: [m, .11, .4],
      width: .22,
      depth: .3
    }, m)), t.jsx(Sa, {
      at: [-3.15, .07, .55],
      depth: .3
    }), t.jsx(Sa, {
      at: [-2.25, .07, .55],
      depth: .3
    }), t.jsx(Cc, {
      text: "0 Ω                         20 Ω",
      at: [1.2, .12, 1.21],
      width: 1.7,
      height: .11
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [1.15, 1.05, 1.12],
        children: ["拖动滑片 · 接入 ", e.rheostat.toFixed(1), " Ω"]
      }), t.jsxs(y, {
        at: [2.45, 1.35, .25],
        children: [a.power.toFixed(3), " W"]
      }), t.jsxs(y, {
        at: [-1.3, .87, 1.1],
        children: ["点击开关 · ", e.closed ? "闭合" : "断开"]
      })]
    })]
  });
}
const Scene = Pw;

export { Scene };
export default Scene;
