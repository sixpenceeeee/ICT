// 3D 交互场景组件：冲积扇形成 (geo-alluvial-fan)
import { Ae, B, Cs, Et, Hr, Qu, Ss, Ur, bi, cp, ct, hp, is, j, l0, mp, t, y, yn } from "../../../_shared/runtime.js";
import { eh } from "./model.js";

const wr = -.72;
function Id(e, s, r) {
  const o = Math.hypot(e, s - wr),
    a = Math.atan2(e, s - wr),
    n = o / r.length;
  if (n >= 1 || Math.abs(a) >= r.spread) return {
    height: 0,
    grain: 1
  };
  const i = 1 - Qu(Math.abs(a) / r.spread),
    l = .88 + .12 * Math.cos(a * 21 + n * 7);
  return {
    height: r.deposit * (1 - n) ** 1.18 * Math.min(1, i * 4) * l,
    grain: n
  };
}
const B6 = new B("#536448");
const dp = new B("#7d6550");
const $6 = new B("#ac804c");
const up = new B("#d9b980");
const Od = (e, s) => {
  const r = (l, c, d, u) => Math.exp(-(((e - l) / d) ** 2 + ((s - c) / u) ** 2)),
    o = 1.8 * r(-2.82, -1.69, 1.43, .81) + 1.08 * r(-1.21, -1.51, .74, .68),
    a = 1.68 * r(2.67, -1.54, 1.4, .92) + .78 * r(1.2, -1.87, .73, .67),
    n = 1 - Math.exp(-(e * e) / .43),
    i = .89 + .3 * yn(e * 2.7, s * 2.2, 33) + .17 * l0(e, s);
  return .46 + .36 * Math.max(0, wr - s) + (o + a) * n * i + .027 * l0(e, s);
};
function q6({
  state: e,
  height: s
}) {
  const r = j.useRef(null);
  return j.useEffect(() => {
    const o = r.current;
    if (!o) return;
    const a = new Hr(),
      n = new B(),
      i = Math.ceil(e.t * 190);
    for (let l = 0; l < i; l++) {
      const c = .07 + .87 * Ae(l + 93) ** 1.65,
        d = (Ae(l + 427) * 2 - 1) * e.spread * .88,
        u = Math.sin(d) * c * e.length,
        h = wr + Math.cos(d) * c * e.length,
        m = (.033 + .052 * Ae(l + 114)) * (1 - .66 * c);
      a.position.set(u, s(u, h) + m * .49, h), a.scale.set(m, m * .66, m * .84), a.rotation.set(Ae(l + 91), Ae(l + 539) * 6.2, Ae(l + 15)), a.updateMatrix(), o.setMatrixAt(l, a.matrix), o.setColorAt(l, n.copy(dp).lerp(up, .15 + .57 * Ae(l + 82)));
    }
    o.count = i, o.instanceMatrix.needsUpdate = !0, o.instanceColor && (o.instanceColor.needsUpdate = !0);
  }, [e, s]), t.jsxs("instancedMesh", {
    ref: r,
    args: [void 0, void 0, 190],
    frustumCulled: !1,
    raycast: () => null,
    children: [t.jsx("icosahedronGeometry", {
      args: [1, 0]
    }), t.jsx("meshStandardMaterial", {
      roughness: .92
    })]
  });
}
function J6({
  state: e,
  supply: s,
  paths: r
}) {
  const o = (c, d) => [110 + c * 27, 8 + (d + Et) * 20],
    [a, n] = o(0, wr),
    i = Ur(44, c => {
      const d = (2 * c - 1) * e.spread,
        u = e.length;
      return o(Math.sin(d) * u, wr + Math.cos(d) * u).join(",");
    }).join(" "),
    l = c => Ur(55, d => {
      const u = wr + (Et - wr) * d,
        h = Od(0, u) + Id(0, u, c).height;
      return (12 + d * 197).toFixed(1) + "," + (91 - (h - .4) * 121).toFixed(1);
    }).join(" ");
  return t.jsx(Cs, {
    title: "扇面俯视与扇轴剖面",
    children: t.jsxs("div", {
      className: "geo-profile-pair",
      children: [t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 220 106",
          role: "img",
          "aria-label": "冲积扇俯视和分流路径",
          children: [t.jsx("rect", {
            width: "220",
            height: "106",
            fill: "#192831"
          }), t.jsx("path", {
            d: "M0 4H220V35L158 39L125 27L112 37L99 26L65 43L0 36Z",
            fill: "#465244"
          }), e.t > 0 && t.jsx("polygon", {
            points: `${a},${n} ${i}`,
            fill: "#ae8757",
            stroke: "#d9b67a",
            strokeWidth: "1.0"
          }), r.map((c, d) => t.jsx("polyline", {
            points: c.map(({
              x: u,
              z: h
            }) => o(u, h).join(",")).join(" "),
            fill: "none",
            stroke: "#96d8dc",
            strokeWidth: d === 0 ? 1.8 : 1.05
          }, d)), t.jsx("circle", {
            cx: a,
            cy: n,
            r: "2.7",
            fill: "#ffe1a0"
          }), t.jsx("text", {
            x: a + 5,
            y: n - 3,
            fill: "#ffe5ad",
            fontSize: "8",
            children: "谷口"
          })]
        }), t.jsx("figcaption", {
          children: "俯视 · 谷口与分流"
        })]
      }), t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 220 106",
          role: "img",
          "aria-label": "沿冲积扇中轴的沉积剖面",
          children: [t.jsx("rect", {
            width: "220",
            height: "106",
            fill: "#192831"
          }), [1, .66, .33, 0].map((c, d) => t.jsx("polygon", {
            points: l(eh(e.t * 100 * c, s)) + " 209,96 12,96",
            fill: ["#dfc28a", "#b28b57", "#98734a", "#54634c"][d],
            stroke: "#ddc59a",
            strokeWidth: ".53"
          }, c)), t.jsx("text", {
            x: "12",
            y: "102",
            fill: "#c7d5d7",
            fontSize: "7",
            children: "扇顶"
          }), t.jsx("text", {
            x: "193",
            y: "102",
            fill: "#c7d5d7",
            fontSize: "7",
            children: "扇缘"
          })]
        }), t.jsx("figcaption", {
          children: "纵剖面 · 沉积逐步加厚"
        })]
      })]
    })
  });
}
function K6({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const n = j.useMemo(() => eh(e.progress, e.supply), [e.progress, e.supply]),
    i = is(e.progress, 0, 100, 430, "x", h => o("progress", h), a, 2),
    l = j.useMemo(() => (h, m) => Od(h, m) + Id(h, m, n).height, [n]),
    c = j.useMemo(() => (h, m, f) => {
      const x = .24 * yn(h * 2.8, m * 2.3, 291) + .16 * l0(h, m);
      f.copy(B6).lerp(dp, Math.min(.9, (Od(h, m) - .4) * .41 + .26 + x));
      const p = Id(h, m, n);
      p.height > 0 && f.lerp($6, .86 * Math.min(1, p.height * 35)).lerp(up, p.grain * .7 * Math.min(1, p.height * 40)), f.multiplyScalar(.96 + .17 * l0(h, m));
    }, [n]),
    d = j.useMemo(() => [Ur(30, m => ({
      x: .12 * Math.sin(m * Math.PI),
      z: -Et + (wr + Et) * m,
      radius: .108 - .013 * m
    })), ...[-.68, -.25, .16, .64].map((m, f) => Ur(30, x => {
      const p = x * n.length * .93,
        g = m * n.spread * x + .07 * x * Math.sin(x * 10 + f * 1.7);
      return {
        x: p * Math.sin(g),
        z: wr + p * Math.cos(g),
        radius: (.042 - .015 * x) * (.81 + f * .04)
      };
    }))], [n]),
    u = j.useMemo(() => d.map((h, m) => ({
      points: h.map(({
        x: f,
        z: x
      }) => [f, l(f, x) + .064, x]),
      color: m === 0 ? "#a4e7e6" : "#e8d3a4",
      opacity: m === 0 ? .72 : .55,
      arrows: m === 0,
      speed: .21
    })), [d, l]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(hp, {
      height: l,
      shade: c
    }), d.map((h, m) => t.jsx(mp, {
      points: h,
      height: l,
      time: s,
      tint: m === 0 ? "#418b92" : "#629e9c"
    }, m)), t.jsx(bi, {
      routes: u,
      time: s,
      scale: .78
    }), t.jsx(q6, {
      state: n,
      height: l
    }), t.jsx(ct, {
      points: cp,
      color: "#a6bdc7",
      opacity: .64
    }), t.jsx(Ss, {
      at: [-3.52 + 7.04 * n.t, .52, 2.52],
      label: "拖动沉积进度",
      show: r,
      events: i
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, l(0, wr) + .45, wr],
        children: "谷口 · 坡度转缓"
      }), n.t > .18 && t.jsx(y, {
        at: [.64, l(.64, 1.3) + .36, 1.3],
        children: "扇面 · 分流与沉积"
      }), t.jsx(J6, {
        state: n,
        supply: e.supply,
        paths: d
      })]
    })]
  });
}
const Scene = K6;

export { Scene };
export default Scene;
