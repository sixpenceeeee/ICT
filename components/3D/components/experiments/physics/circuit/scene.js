// 3D 交互场景组件：组装电路 (circuit)
import { Fr, Hh, Me, Mg, Sa, U, Wh, an, j, or, t, y } from "../../../_shared/runtime.js";
import { vg } from "./model.js";

const Ja = [[-2.7, .22, .7], [-.8, .24, .75], [.1, .24, .75], [1.45, .15, .6], [2.15, .15, .6], [-1.8, .22, .7]];
const El = ["电源 +", "开关左端", "开关右端", "灯座 +", "灯座 −", "电源 −"];
const Sw = [[Ja[0], [-2.8, .12, 1.25], [-1.5, .1, 1.35], Ja[1]], [Ja[2], [.55, .12, 1.1], [1.15, .1, .95], Ja[3]], [Ja[4], [2.55, .12, -.65], [-1.65, .12, -.8], Ja[5]]];
function Cw({
  p: e,
  guides: s,
  change: r
}) {
  const [o, a] = j.useState(null);
  j.useEffect(() => a(null), [e]);
  const n = vg(e.voltage, e.wires, e.closed),
    i = l => {
      if (e.closed || e.wires >= 3) return;
      const c = e.wires * 2,
        d = c + 1;
      if (!(l !== c && l !== d)) {
        if (o === null || o === l) {
          a(l);
          return;
        }
        r("wires", e.wires + 1), a(null);
      }
    };
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.6,
      depth: 3.3
    }), t.jsx(Hh, {
      at: [-2.25, 0, .2],
      voltage: e.voltage
    }), t.jsx(Wh, {
      at: [-.35, 0, .75],
      closed: !!e.closed,
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(Mg, {
      at: [1.8, 0, .45],
      brightness: n.brightness
    }), t.jsx(Sa, {
      at: [-2.7, .17, .65],
      depth: .3
    }), t.jsx(Sa, {
      at: [-1.8, .17, .65],
      depth: .3
    }), [1.45, 2.15].map(l => t.jsx(Sa, {
      at: [l, .1, .6],
      width: .22,
      depth: .3
    }, l)), Sw.slice(0, e.wires).map((l, c) => t.jsx(or, {
      points: l,
      color: c === 2 ? "#273a48" : "#b34837"
    }, c)), Ja.map((l, c) => t.jsxs("group", {
      children: [t.jsx(an, {
        at: l,
        positive: c < 4,
        selected: o === c,
        onClick: () => i(c)
      }), s && e.wires < 3 && c >= e.wires * 2 && c < e.wires * 2 + 2 && t.jsx(Fr, {
        position: [l[0], l[1] + .42, l[2]],
        center: !0,
        zIndexRange: [10, 0],
        children: t.jsxs("button", {
          className: "apparatus-action",
          disabled: !!e.closed,
          "aria-label": `连接${El[c]}`,
          onClick: () => i(c),
          children: [o === c ? "已选 · " : "", El[c]]
        })
      })]
    }, c)), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-.2, 1.65, -.35],
        children: e.wires < 3 ? `第 ${e.wires + 1} 段 · ${El[e.wires * 2]} → ${El[e.wires * 2 + 1]}` : n.conducting ? "闭合回路 · 灯丝发光" : "接线完成 · 点击开关闭合"
      }), t.jsxs(y, {
        at: [1.8, 1.25, .45],
        children: ["灯泡 ", n.voltage.toFixed(2), " V · ", n.current.toFixed(3), " A"]
      })]
    }), t.jsx(U, {
      at: [-.35, .05, 1.45],
      label: e.closed ? "断开开关" : "闭合开关",
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(U, {
      at: [1.6, .05, 1.45],
      label: "拆下最后一段导线",
      onClick: () => {
        r("closed", 0), r("wires", Math.max(0, e.wires - 1));
      }
    })]
  });
}
const Scene = Cw;

export { Scene };
export default Scene;
