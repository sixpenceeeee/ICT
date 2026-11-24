// 3D 交互场景组件：验证机械能守恒定律 (high-phys-energy)
import { $d, $r, Bd, Br, Co, J, Le, Po, Rs, Ts, Ud, jp, k, kt, q, t } from "../../../_shared/runtime.js";
import { Nd } from "./model.js";

const fl = 1.98;
const C1 = .22;
function jb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Nd(e.mass, e.height, e.progress),
    n = C1 + a.remaining * fl,
    i = C1 + e.height * fl,
    l = 1.61;
  return t.jsxs(Co, {
    width: 5.9,
    depth: 3.4,
    children: [t.jsx(jp, {
      at: [-.36, 0, .03],
      size: [1.45, .13, 1.36]
    }), [-1.06, .73].map(c => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [c, .09, -.43],
        size: [.5, .17, .83],
        color: "#3f5360"
      }), t.jsx(k, {
        from: [c, .15, -.43],
        to: [c, 3.2, -.43],
        radius: .054
      })]
    }, c)), t.jsx(J, {
      at: [-.165, 3.125, -.43],
      size: [2.18, .15, .23],
      color: "#657a86"
    }), t.jsx(J, {
      at: [.73, i + .26, -.43],
      size: [.29, .21, .23],
      color: "#a88e63"
    }), t.jsx(k, {
      from: [.73, i + .26, -.43],
      to: [-.36, i + .26, -.43],
      radius: .035
    }), t.jsx(J, {
      at: [-.36, i + .26, -.18],
      size: [.32, .2, .58],
      color: "#293d49"
    }), t.jsx(kt, {
      at: [-.36, i + .141, .03],
      radius: .127,
      length: .086,
      color: "#9ba9ad"
    }), t.jsx(Le, {
      at: [-1.06, C1 + 65 * fl / 100, -.2],
      vertical: !0,
      length: 1.3 * fl,
      max: 130
    }), t.jsx(J, {
      at: [.31, l, -.14],
      size: [.45, .14, .49],
      color: "#2e5865"
    }), t.jsx(J, {
      at: [-.36, l, -.36],
      size: [1.76, .11, .18],
      color: "#2e5865"
    }), t.jsx(J, {
      at: [-1.03, l, -.14],
      size: [.39, .14, .49],
      color: "#2e5865"
    }), [-.78, .06].map(c => t.jsx(kt, {
      at: [c, l, .07],
      radius: .043,
      length: .12,
      color: "#c66641",
      rotation: Ud
    }, c)), s && t.jsx(q, {
      points: [[-.76, l, .07], [.04, l, .07]],
      color: "#e99969",
      lineWidth: 1.15,
      transparent: !0,
      opacity: .55
    }), t.jsx($d, {
      at: [-.36, n, .03],
      color: "#d6b08b"
    }), t.jsx(J, {
      at: [1.49, .225, .47],
      size: [1.2, .45, .48],
      color: "#263e48",
      metal: .4
    }), t.jsx(Ts, {
      at: [1.49, .235, .713],
      size: [1.07, .32],
      bright: !0,
      lines: ["v   /   m/s", a.velocity.toFixed(2)]
    }), t.jsx($r, {
      at: [-.36, n, .03],
      label: "拖动钢球查看下落",
      value: e.progress,
      min: 0,
      max: 100,
      step: 2,
      axis: "y",
      pixels: -340,
      onChange: c => r("progress", c),
      drag: o
    }), t.jsx(Po, {
      title: "重力势能与动能",
      axes: ["下落进度 / %", "E / J"],
      range: [0, 100, 0, 5.2],
      traces: [{
        points: [[0, a.initial], [e.progress, a.initial]],
        color: "#a0bbc5"
      }, {
        points: Bd(21, c => [e.progress * c / 20, a.initial * (1 - (e.progress * c / 2e3) ** 2)]),
        color: Br
      }, {
        points: Bd(21, c => [e.progress * c / 20, a.initial * (e.progress * c / 2e3) ** 2]),
        color: Rs
      }],
      children: t.jsx("small", {
        children: "蓝 · 势能　橙 · 动能　浅色 · 总能"
      })
    })]
  });
}
const Scene = jb;

export { Scene };
export default Scene;
