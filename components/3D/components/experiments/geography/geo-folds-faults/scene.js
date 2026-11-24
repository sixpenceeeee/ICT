// 3D 交互场景组件：褶皱与断层 (geo-folds-faults)
import { $t, Ae, B, Cs, Jo, Oi, Ss, Xe, Yo, ae, ct, is, j, kn, q, re, t, vn, y } from "../../../_shared/runtime.js";
import { N0 } from "./model.js";

const al = ["#5e5854", "#9d694d", "#c99d6a", "#6c8175", "#b19b79"];
const M0 = 3.43;
const Es = 1.62;
function xj(e, s) {
  const r = s / 100;
  return e === 1 ? [.38 * r, -.58 * r, 0] : e === 2 ? [-.38 * r, .58 * r, 0] : e === 3 ? [0, 0, 1.14 * r] : [0, 0, 0];
}
function pj(e, s, r, o, a, n) {
  const i = .4 + a * 1.72;
  if (e === 0) {
    const u = s / 100,
      h = (o * 2 - 1) * M0,
      m = h / M0,
      f = .7 * u * Math.sin(-m * Math.PI * 1.64) * (1 - .56 * m * m);
    return [h * (1 - .21 * u), i + f * (.28 + .72 * a), n];
  }
  const l = e === 3 ? 0 : (1.26 - i) * (.38 / .58),
    c = r < 0 ? -M0 + (l + M0) * o : l + (M0 - l) * o,
    d = xj(e, s);
  return [c + r * d[0] / 2, i + r * d[1] / 2, n + r * d[2] / 2];
}
const w0 = ["#594b43", "#a46d50", "#b78e62", "#637572", "#9d9074"].map(e => new B(e));
const op = .6;
function h6() {
  const s = new Uint8Array(262144),
    r = Math.PI * 2;
  for (let a = 0; a < 256; a++) for (let n = 0; n < 256; n++) {
    const i = r * n / 256,
      l = r * a / 256,
      c = .4 * Math.sin(i * 2) + .21 * Math.sin(i * 7 + l),
      d = Math.sin(l * 8 + c) + .4 * Math.sin(l * 21 + c * 1.8 + i),
      u = .55 * Math.sin(i * 43 + l * 67) + .45 * Math.sin(i * 87 - l * 39),
      h = (Ae(n + a * 256 + 387) - .5) * 31,
      m = Math.pow(Math.max(0, Math.sin(l * 3 - i * 2 + .28 * Math.sin(i * 5 + l * 3))), 18),
      f = Math.sin(i * 16 + l * 11) * Math.sin(i * 23 - l * 17),
      x = 201 + d * 15 + u * 10 + h + m * 12 + f * 9,
      p = (n + a * 256) * 4;
    s[p] = Math.min(255, x + 5), s[p + 1] = Math.min(255, x), s[p + 2] = Math.min(255, x - 5), s[p + 3] = 255;
  }
  const o = new Jo(s, 256, 256);
  return o.wrapS = o.wrapT = Yo, o.magFilter = $t, o.minFilter = Oi, o.generateMipmaps = !0, o.anisotropy = 4, o.needsUpdate = !0, o;
}
const Gm = h6();
function ap(e, s, r) {
  const [o, a, n] = e(s, 1, r),
    i = (r / Es + 1) / 2,
    l = Math.sin(Math.PI * s) * Math.sin(Math.PI * i),
    c = .03 * Math.sin(s * 32 + i * 13) * Math.cos(i * 21 - s * 9) + .024 * Math.sin(s * 74 + i * 39);
  return [o, a + l * c, n];
}
function m6(e) {
  const s = [],
    r = [],
    o = [],
    a = [],
    n = new B(),
    i = (c, d, u, h, m = !1) => {
      const f = s.length / 3;
      for (let x = 0; x <= d; x++) for (let p = 0; p <= c; p++) {
        const g = p / c,
          b = x / d,
          [v, M, S] = h(g, b);
        s.push(v, M, S), r.push(g * 2.1, b * .75 + u * .239);
        const P = .09 * Math.sin(v * 5.7 + S * 4.2 + M * 10.8) * Math.cos(S * 5.4 - M * 9.7),
          A = .12 * (Math.exp(-b * 18) + Math.exp((b - 1) * 24));
        n.copy(w0[u]).multiplyScalar(.94 + P - A + .12 * Ae(f + p + 17 * x)), o.push(n.r, n.g, n.b);
      }
      for (let x = 0; x < d; x++) for (let p = 0; p < c; p++) {
        const g = f + x * (c + 1) + p,
          b = g + 1,
          v = g + c + 1,
          M = v + 1;
        m ? a.push(g, b, v, v, b, M) : a.push(g, v, b, b, v, M);
      }
    };
  for (let c = 0; c < w0.length; c++) {
    const d = c / w0.length,
      u = 1 / w0.length;
    i(60, 5, c, (h, m) => e(h, d + m * u, Es), !0), i(60, 5, c, (h, m) => e(h, d + m * u, -Es)), i(23, 5, c, (h, m) => e(0, d + m * u, (h * 2 - 1) * Es), !0), i(23, 5, c, (h, m) => e(1, d + m * u, (h * 2 - 1) * Es));
  }
  i(60, 23, 0, (c, d) => e(c, 0, (d * 2 - 1) * Es), !0), i(60, 28, w0.length - 1, (c, d) => ap(e, c, (d * 2 - 1) * Es));
  const l = new Xe();
  return l.setAttribute("position", new re(s, 3)), l.setAttribute("color", new re(o, 3)), l.setAttribute("uv", new re(r, 2)), l.setIndex(a), l.computeVertexNormals(), l;
}
function f6({
  point: e
}) {
  const s = j.useMemo(() => m6(e), [e]);
  j.useEffect(() => () => s.dispose(), [s]);
  const r = j.useMemo(() => Array.from({
    length: 61
  }, (o, a) => {
    const [n, i, l] = e(a / 60, op, Es);
    return [n, i, l + .012];
  }), [e]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx("mesh", {
      geometry: s,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        vertexColors: !0,
        side: ae,
        roughness: .94,
        map: Gm,
        bumpMap: Gm,
        bumpScale: .045
      })
    }), t.jsx(q, {
      points: r,
      color: "#f9d99a",
      lineWidth: 1.25,
      transparent: !0,
      opacity: .79,
      depthWrite: !1
    })]
  });
}
function x6({
  mode: e,
  points: s
}) {
  const r = e === 3,
    o = ([n, i, l]) => [114 + n * 26, r ? 46 + l * 14 : 82 - i * 23],
    a = (n, i, l = !1) => Array.from({
      length: 41
    }, (c, d) => {
      const [u, h] = o(n(l ? 1 - d / 40 : d / 40, i, Es));
      return `${u.toFixed(2)} ${h.toFixed(2)}`;
    }).join("L");
  return t.jsxs(Cs, {
    title: r ? "断层俯视与地表标线" : "地层对照剖面",
    children: [t.jsxs("svg", {
      viewBox: "0 0 228 94",
      role: "img",
      "aria-label": r ? "走滑断层俯视图" : "地层变形剖面图",
      children: [t.jsx("rect", {
        width: "228",
        height: "94",
        fill: "#142732"
      }), t.jsx("path", {
        d: "M0 23H228M0 46H228M0 69H228M57 0V94M114 0V94M171 0V94",
        stroke: "#7ca0ad",
        opacity: ".23"
      }), s.map((n, i) => r ? t.jsxs("g", {
        children: [t.jsx("polygon", {
          points: [[0, -Es], [1, -Es], [1, Es], [0, Es]].map(([l, c]) => o(n(l, 1, c)).join(",")).join(" "),
          fill: al[4],
          stroke: "#152631",
          strokeWidth: ".8"
        }), t.jsx("polyline", {
          points: [0, 1].map(l => o(n(l, 1, -.2)).join(",")).join(" "),
          stroke: "#f8db9e",
          strokeWidth: "2.5"
        })]
      }, i) : t.jsxs("g", {
        children: [al.map((l, c) => t.jsx("path", {
          d: `M${a(n, (c + 1) / al.length)}L${a(n, c / al.length, !0)}Z`,
          fill: l,
          stroke: "#354143",
          strokeWidth: ".45"
        }, l)), t.jsx("path", {
          d: `M${a(n, op)}`,
          fill: "none",
          stroke: "#f8db9e",
          strokeWidth: "1.2"
        })]
      }, i))]
    }), t.jsxs("small", {
      children: [N0[e], " · ", r ? "金线为同一条地表标线" : "金线为同一岩层的界面"]
    })]
  });
}
function p6({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const {
      mode: a,
      amount: n
    } = e,
    i = a === 0,
    l = a === 3,
    c = is(n, 0, 100, 420, "x", m => r("amount", m), o, 2),
    d = j.useMemo(() => (i ? [0] : [-1, 1]).map(m => (f, x, p) => pj(a, n, m, f, x, p)), [a, n, i]),
    u = d.flatMap(m => (i ? [.24, .76] : [.47]).flatMap(f => [-.86, .9].map(x => m(f, 0, x)))),
    h = l ? [[[-1.4, 2.69, .5], [-1.4, 2.69, -.64]], [[1.4, 2.69, -.5], [1.4, 2.69, .64]]] : a === 1 ? [[[-2.72, 2.86, -.3], [-3.6, 2.86, -.3]], [[2.72, 2.86, -.3], [3.6, 2.86, -.3]]] : [[[-3.62, 2.96, -.5], [-2.68, 2.96, -.5]], [[3.62, 2.96, -.5], [2.68, 2.96, -.5]]];
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.41,
      depth: 4.97,
      top: .07,
      thickness: .29,
      color: "#39434b"
    }), u.map(([m, f, x], p) => t.jsxs("mesh", {
      position: [m, (f + .07) / 2, x],
      castShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: [.53, f - .07, .43]
      }), t.jsx("meshStandardMaterial", {
        color: "#2b3b45",
        roughness: .57,
        metalness: .37
      })]
    }, p)), d.map((m, f) => t.jsx(f6, {
      point: m
    }, f)), l && d.map((m, f) => t.jsx(q, {
      points: Array.from({
        length: 61
      }, (x, p) => {
        const [g, b, v] = ap(m, p / 60, -.2);
        return [g, b + .018, v];
      }),
      color: "#ffd699",
      lineWidth: 3.3
    }, f)), !i && s && d.map((m, f) => t.jsx(q, {
      points: [m(f === 0 ? 1 : 0, 0, Es + .022), m(f === 0 ? 1 : 0, 1, Es + .022)],
      color: "#96d5eb",
      lineWidth: 1.75,
      transparent: !0,
      opacity: .79
    }, f)), h.map(([m, f], x) => t.jsx(vn, {
      from: m,
      to: f,
      color: l ? "#a5dbe8" : "#ffd097"
    }, x)), t.jsx(ct, {
      points: [-2.28, .3, 2.7, 2.28, .3, 2.7],
      color: "#a4bcc3",
      opacity: .7
    }), t.jsx(Ss, {
      at: [-2.28 + 4.56 * n / 100, .42, 2.7],
      label: "拖动变形进度",
      show: s,
      events: c
    }), s && t.jsxs(t.Fragment, {
      children: [i && n >= 16 && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: d[0](.36, 1.11, .16),
          children: "背斜"
        }), t.jsx(y, {
          at: d[0](.64, 1.12, .16),
          children: "向斜"
        })]
      }), !i && !l && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: d[0](.53, 1.13, .18),
          children: "下盘"
        }), t.jsx(y, {
          at: d[1](.56, 1.13, .18),
          children: "上盘"
        })]
      }), t.jsx(x6, {
        mode: a,
        points: d
      })]
    })]
  });
}
const Scene = p6;

export { Scene };
export default Scene;
