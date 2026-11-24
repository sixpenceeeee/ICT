// 3D 交互场景组件：探究产生感应电流的条件 (high-phys-induction)
import { $r, Ab, Bn, Br, Co, J, Mn, Mp, Po, Rs, Ts, U, ba, bp, k, kt, q, qt, t, wo, yp } from "../../../_shared/runtime.js";
import { dc } from "./model.js";

const kb = .082;
function Fb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = dc(e.distance, e.speed, e.turns, e.pole, !!e.closed),
    n = Mp - e.distance * kb,
    i = a.current * 1e3,
    l = Math.PI / 2 - Math.max(-1, Math.min(1, i / 22)) * 1.06;
  return t.jsxs(Co, {
    depth: 3.83,
    children: [t.jsx(J, {
      at: [-1.45, .07, 0],
      size: [3.67, .14, 1.02],
      color: "#39515a"
    }), [-.215, .215].map(c => t.jsx(k, {
      from: [-3.19, .3, c],
      to: [.27, .3, c],
      radius: .037
    }, c)), [-3.16, -.18].map(c => t.jsx(J, {
      at: [c, .23, 0],
      size: [.24, .32, .58],
      color: "#59727b"
    }, c)), t.jsx(Ab, {
      turns: e.turns
    }), t.jsx(J, {
      at: [n, .37, 0],
      size: [.39, .17, .55],
      color: "#425b61"
    }), t.jsx(J, {
      at: [n, .625, 0],
      size: [.13, .48, .15],
      color: "#768d91"
    }), t.jsx(J, {
      at: [n - .22, Bn, 0],
      size: [.45, .27, .32],
      color: e.pole === 0 ? "#4c8aa7" : "#a95548",
      metal: .44
    }), t.jsx(J, {
      at: [n + .22, Bn, 0],
      size: [.45, .27, .32],
      color: e.pole === 0 ? "#a95548" : "#4c8aa7",
      metal: .44
    }), t.jsx(Ts, {
      at: [n - .22, Bn, .164],
      size: [.22, .19],
      background: e.pole === 0 ? "#386d8b" : "#8f493d",
      lines: [e.pole === 0 ? "S" : "N"]
    }), t.jsx(Ts, {
      at: [n + .22, Bn, .164],
      size: [.22, .19],
      background: e.pole === 0 ? "#8f493d" : "#386d8b",
      lines: [e.pole === 0 ? "N" : "S"]
    }), t.jsx(J, {
      at: [2.15, .5, -.38],
      size: [1.75, .99, .65],
      color: "#374b53"
    }), t.jsx(J, {
      at: [2.15, .6, -.047],
      size: [1.55, .65, .03],
      color: "#ddd5bc",
      metal: 0
    }), t.jsxs("group", {
      position: [2.15, .363, -.021],
      children: [Array.from({
        length: 19
      }, (c, d) => {
        const u = Math.PI / 2 + (d - 9) / 9 * 1.1;
        return t.jsx(q, {
          points: [[.455 * Math.cos(u), .455 * Math.sin(u), 0], [(d % 3 === 0 ? .395 : .423) * Math.cos(u), (d % 3 === 0 ? .395 : .423) * Math.sin(u), 0]],
          color: "#3a484d",
          lineWidth: 1.1
        }, d);
      }), t.jsx(q, {
        points: [[0, 0, .009], [.414 * Math.cos(l), .414 * Math.sin(l), .009]],
        color: "#b44f41",
        lineWidth: 2.3
      }), t.jsx(kt, {
        at: [0, 0, .014],
        radius: .036,
        length: .016,
        color: "#515959",
        rotation: bp
      })]
    }), t.jsx(Ts, {
      at: [2.15, .466, -.022],
      size: [.4, .113],
      lines: ["−  0  +   mA"],
      color: "#374244",
      background: "#ddd5bc"
    }), t.jsx(wo, {
      at: [1.55, .191, -.045],
      front: !0
    }), t.jsx(wo, {
      at: [2.75, .191, -.045],
      positive: !0,
      front: !0
    }), t.jsx(yp, {
      x: 1.42,
      z: 1.02,
      closed: !!e.closed
    }), t.jsx(qt, {
      points: [[.18, .165, .45], [.14, .125, .75], [.65, .12, 1.37], [1.03, .215, 1.15]],
      color: Mn
    }), t.jsx(qt, {
      points: [[1.81, .215, 1.15], [2.16, .13, .94], [2.04, .14, .27], [1.55, .191, .013]],
      color: Mn
    }), t.jsx(qt, {
      points: [[1.02, .165, .45], [1.08, .14, .53], [2.43, .16, .49], [2.75, .191, .013]],
      color: ba
    }), t.jsx($r, {
      at: [n, Bn, 0],
      label: "拖动磁体观察位置",
      value: e.distance,
      min: 6,
      max: 40,
      step: 1,
      pixels: -315,
      onChange: c => r("distance", c, {
        speed: 0
      }),
      drag: o,
      size: [.91, .46, .5]
    }), s && t.jsx(U, {
      at: [1.42, .66, 1.02],
      label: e.closed ? "断开开关" : "闭合开关",
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(Po, {
      title: "磁体位置与感应电动势",
      axes: ["中心距离 / cm", "ε / mV"],
      range: [6, 40, -430, 430],
      traces: [{
        points: Array.from({
          length: 35
        }, (c, d) => [d + 6, dc(d + 6, e.speed, e.turns, e.pole, !1).emf * 1e3]),
        color: Br
      }, {
        points: [[e.distance, a.emf * 1e3]],
        color: Rs
      }]
    })]
  });
}
const Scene = Fb;

export { Scene };
export default Scene;
