// 3D 交互场景组件：等高线地形与剖面 (geo-contours)
import { Cs, Ss, Un, Wx, Xx, Yx, ae, bt, ct, ec, fi, is, j, jt, q, t } from "../../../_shared/runtime.js";

const Cd = (e, s) => [(e + 1) * 96, (s + 1) * 42];
const Vx = e => e.map(([s, r]) => {
  const [o, a] = Cd(s[0], s[1]),
    [n, i] = Cd(r[0], r[1]);
  return `M${o.toFixed(2)},${a.toFixed(2)}L${n.toFixed(2)},${i.toFixed(2)}`;
}).join("");
const C8 = [100, 200, 300, 400, 500, 600, 700, 800].map(e => Vx(ec(fi, e)));
function P8({
  level: e,
  z: s,
  outline: r,
  profile: o
}) {
  const a = Yx(o, 100, 900),
    n = 75 - (e - 100) / 800 * 67;
  return t.jsx(Cs, {
    title: "同一地形 · 俯视与剖面",
    children: t.jsxs("div", {
      className: "geo-profile-pair",
      children: [t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 192 84",
          role: "img",
          "aria-label": "等高线图",
          children: [t.jsx("rect", {
            width: "192",
            height: "84",
            fill: "#1f3638"
          }), C8.map((i, l) => t.jsx("path", {
            d: i,
            fill: "none",
            stroke: "#9ab69b",
            strokeWidth: ".5"
          }, l)), t.jsx("path", {
            d: Vx(r),
            fill: "none",
            stroke: "#ffd284",
            strokeWidth: "1.35"
          }), t.jsx("path", {
            d: `M0,${Cd(0, s)[1]}H192`,
            stroke: "#88e8ef",
            strokeWidth: "1.1",
            strokeDasharray: "4 2"
          })]
        }), t.jsx("figcaption", {
          children: "俯视图 · 青色为剖切位置"
        })]
      }), t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 192 84",
          role: "img",
          "aria-label": "地形剖面图",
          children: [t.jsx("rect", {
            width: "192",
            height: "84",
            fill: "#122630"
          }), [200, 400, 600, 800].map(i => {
            const l = 75 - (i - 100) / 800 * 67;
            return t.jsx("path", {
              d: `M0 ${l}H192`,
              stroke: "#7696a0",
              opacity: ".34",
              strokeWidth: ".4"
            }, i);
          }), t.jsx("path", {
            d: a + "L192,75H0Z",
            fill: "#46715b",
            opacity: ".65"
          }), t.jsx("path", {
            d: a,
            fill: "none",
            stroke: "#a2e0bc",
            strokeWidth: "1.25"
          }), t.jsx("path", {
            d: `M0 ${n}H192`,
            stroke: "#ffd284",
            strokeDasharray: "3 2",
            strokeWidth: ".8"
          })]
        }), t.jsxs("figcaption", {
          children: ["纵剖面 · 金色为 ", e, " m"]
        })]
      })]
    })
  });
}
function k8({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.transect / 100,
    n = Un(e.level),
    i = is(e.level, 150, 850, 380, "y", f => r("level", f), o, 10),
    l = is(e.transect, -90, 90, 320, "y", f => r("transect", f), o, 2),
    c = j.useMemo(() => Xx(!1, a), [a]),
    d = j.useMemo(() => ec(fi, e.level), [e.level]),
    u = j.useMemo(() => d.flatMap(f => f.map(([x, p]) => [x * jt, n + .023, p * bt])), [d, n]),
    h = j.useMemo(() => [200, 300, 400, 500, 600, 700, 800].flatMap(f => ec(fi, f).flatMap(x => x.flatMap(([p, g]) => [p * jt, Un(f) + .012, g * bt]))), []),
    m = c.map((f, x) => [(x / 64 - 1) * jt, Un(f) + .026, a * bt]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Wx, {
      sea: !1
    }), t.jsx(ct, {
      points: h,
      color: "#d1e0a6",
      opacity: .46
    }), u.length > 0 && t.jsx(q, {
      points: u,
      segments: !0,
      color: "#ffcb72",
      lineWidth: 2.6
    }), t.jsx(q, {
      points: m,
      color: "#74e2ef",
      lineWidth: 2.2
    }), t.jsxs("mesh", {
      position: [0, n, 0],
      rotation: [-Math.PI / 2, 0, 0],
      raycast: () => null,
      children: [t.jsx("planeGeometry", {
        args: [jt * 2 + .33, bt * 2 + .26]
      }), t.jsx("meshBasicMaterial", {
        color: "#fbc667",
        transparent: !0,
        opacity: .1,
        depthWrite: !1,
        side: ae
      })]
    }), t.jsx(ct, {
      points: [-jt, n, -bt, jt, n, -bt, jt, n, -bt, jt, n, bt, jt, n, bt, -jt, n, bt, -jt, n, bt, -jt, n, -bt],
      color: "#e6b471",
      opacity: .65
    }), t.jsx(ct, {
      points: [jt + .38, .54, bt, jt + .38, Un(850) + .13, bt],
      color: "#f5ce8e",
      opacity: .52
    }), t.jsx(Ss, {
      at: [jt + .38, n, bt],
      label: "上下拖动切片",
      show: s,
      events: i
    }), t.jsx(Ss, {
      at: [-jt - .21, Un(c[0]) + .18, a * bt],
      label: "移动剖面线",
      show: s,
      events: l,
      color: "#88e8ef"
    }), s && t.jsx(P8, {
      level: e.level,
      z: a,
      outline: d,
      profile: c
    })]
  });
}
const Scene = k8;

export { Scene };
export default Scene;
