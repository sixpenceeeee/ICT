// 3D 交互场景组件：铁丝在氧气中燃烧 (chem-iron-burn)
import { Ao, Ar, Ge, Mt, Nt, Pe, Qo, So, U, j, k, oe, q, t, tt, wt, y } from "../../../_shared/runtime.js";
import { ph } from "./model.js";

function O7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = Math.cbrt((e.oxygen + 5) / 205),
    i = 2.6 * n,
    l = .72 * n,
    c = j.useRef(null),
    d = j.useRef(null),
    u = j.useRef(null),
    h = () => ph(e, s.current),
    m = h(),
    f = i + .13 - .32 * Math.min(1, m.progress * 5) - .72 * m.remainingIron / e.mass,
    x = j.useMemo(() => Array.from({
      length: 150
    }, (p, g) => [Math.cos(g / 149 * Math.PI * 15) * .095, -g / 149 * .72, Math.sin(g / 149 * Math.PI * 15) * .095]), []);
  return oe(() => {
    const p = h();
    c.current && (c.current.position.y = i + .13 - .32 * Math.min(1, p.progress * 5)), d.current && (d.current.visible = p.remainingIron > 1e-7, d.current.scale.y = Math.max(.001, p.remainingIron / e.mass)), u.current && u.current.scale.setScalar(Math.max(.001, p.oxide / (e.mass * 1.4)));
  }), t.jsxs(Ao, {
    width: 6.3,
    children: [t.jsx(Pe, {
      at: [0, i / 2, 0],
      radius: l,
      height: i,
      onClick: a
    }), t.jsx("group", {
      position: [0, .03, 0],
      children: t.jsx(tt, {
        radius: l - .04,
        height: .09 / n ** 2,
        fill: 1
      })
    }), t.jsx(Ge, {
      x: -1.25,
      z: -.65,
      height: i + .7,
      clampAt: i + .3,
      arm: 1.25
    }), t.jsx(k, {
      from: [0, i + .3, -.05],
      to: [0, i - .22, 0],
      radius: .025
    }), t.jsxs("group", {
      ref: c,
      position: [0, i + .13, 0],
      onClick: So(a),
      children: [t.jsx("group", {
        ref: d,
        children: t.jsx(q, {
          points: x,
          color: "#9a9e97",
          lineWidth: Math.max(2, e.mass * 7)
        })
      }), t.jsx(k, {
        from: [0, .3, 0],
        to: [0, 0, 0],
        radius: .018,
        color: "#c5c9c3"
      })]
    }), t.jsx(wt, {
      time: s,
      base: [0, f - .7, 0],
      radius: l * .65,
      height: .7,
      color: "#ffdc76",
      kind: "sparks",
      count: 55,
      active: () => h().burning
    }), t.jsx(Ar, {
      at: [0, f - .15, 0],
      time: s,
      size: .7,
      on: () => h().burning
    }), t.jsx("group", {
      ref: u,
      position: [0, .035, 0],
      scale: .001,
      children: t.jsx(Nt, {
        color: "#252b2b",
        radius: .38
      })
    }), t.jsx(Mt, {
      at: [1.65, 0, -.1],
      text: "O₂",
      color: "#4d727b",
      onClick: () => o("oxygen", e.oxygen >= 300 ? 100 : e.oxygen + 50)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, i + .85, 0],
        children: ["螺旋铁丝 · ", e.mass.toFixed(1), " g"]
      }), t.jsx(y, {
        at: [0, .34, .78],
        children: "瓶底少量水 · 承接灼热产物"
      }), t.jsxs(y, {
        at: [1.8, 1.5, 0],
        children: ["纯氧 · ", e.oxygen, " mL"]
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "引燃并伸入瓶中",
      x: 1.2
    }), t.jsx(U, {
      at: [-1.35, .08, 1.25],
      label: e.ignite === 1 ? "引燃条件：已具备" : "设置未引燃对照",
      onClick: () => o("ignite", 1 - e.ignite)
    })]
  });
}
const Scene = O7;

export { Scene };
export default Scene;
