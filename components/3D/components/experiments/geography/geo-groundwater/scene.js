// 3D 交互场景组件：水循环与地下水 (geo-groundwater)
import { Ae, B, Cs, Et, Ss, Ur, Xe, ae, bi, cp, ct, hp, ic, is, j, l0, mp, oe, pr, q, re, t, y, yn } from "../../../_shared/runtime.js";
import { ip } from "./model.js";

const dn = e => 1.17 + .24 * Math.sin(e * 1.08) + .16 * Math.sin(e * 2.1 - .6);
const Bc = e => 1.04 - .055 * e;
const np = (e, s) => 1 - Math.exp(-(((e - dn(s)) / .98) ** 2));
function Jn(e, s) {
  const r = .98 + 1.12 * Math.exp(-(((e + 2.47) / 1.49) ** 2 + ((s + .85) / 1.83) ** 2)),
    o = .14 * yn(e * 2.3, s * 2.3, 83) + .046 * yn(e * 6, s * 6, 28);
  return Bc(s) + np(e, s) * (r + o);
}
function ei(e, s, r) {
  const o = Math.exp(-(((e + 2) / 1.85) ** 2 + ((s + .1) / 2.6) ** 2));
  return Bc(s) + np(e, s) * (.29 + .13 * o + r.recharge * .49 * o);
}
const lp = "#83dce8";
const H6 = new B("#4e674e");
const W6 = new B("#95835a");
const V6 = new B("#82745e");
const Q6 = (e, s, r) => {
  const o = Math.abs(e - dn(s)),
    a = .45 + .46 * yn(e * 2.7, s * 2.4, 82) + .21 * l0(e, s);
  r.copy(H6).lerp(W6, Math.max(0, a) * .74).lerp(V6, .55 * Math.exp(-o * 2.3));
};
const eb = Ur(70, e => {
  const s = -Et + 2 * Et * e;
  return {
    x: dn(s),
    z: s,
    radius: .182 + .039 * Math.sin(s * 2.2)
  };
});
const tb = (e, s) => Bc(s);
function sb({
  time: e,
  rain: s
}) {
  const r = j.useRef(null),
    o = j.useMemo(() => new Float32Array(1008), []),
    a = j.useMemo(() => Array.from({
      length: 168
    }, (n, i) => [-3.74 + 5.9 * Ae(i + 257), -1.95 + 3.91 * Ae(i + 582), Ae(i + 178)]), []);
  return oe(() => {
    const n = r.current;
    n && (a.forEach(([i, l, c], d) => {
      const u = (c + e.current * .9) % 1,
        h = Jn(i, l) + .05,
        m = h + (1 - u) * (3.9 - h),
        f = (.066 + .08 * c) * Math.min(1, s * 2);
      n.setXYZ(d * 2, i, m, l), n.setXYZ(d * 2 + 1, i - .02, m + f, l);
    }), n.needsUpdate = !0);
  }), t.jsxs("lineSegments", {
    frustumCulled: !1,
    raycast: () => null,
    children: [t.jsx("bufferGeometry", {
      children: t.jsx("bufferAttribute", {
        ref: r,
        attach: "attributes-position",
        args: [o, 3]
      })
    }), t.jsx("lineBasicMaterial", {
      color: "#bdd7f4",
      transparent: !0,
      opacity: .16 + .37 * s,
      depthWrite: !1
    })]
  });
}
function rb({
  state: e,
  z: s
}) {
  const {
    geometry: r,
    edge: o
  } = j.useMemo(() => {
    const a = [],
      n = [],
      i = Ur(78, c => {
        const d = (2 * c - 1) * pr,
          u = ei(d, s, e);
        return a.push(d, ic + .012, s, d, u, s), [d, u + .008, s + .006];
      });
    for (let c = 2; c < a.length / 3; c += 2) n.push(c - 2, c, c - 1, c - 1, c, c + 1);
    const l = new Xe();
    return l.setAttribute("position", new re(a, 3)), l.setIndex(n), {
      geometry: l,
      edge: i
    };
  }, [e, s]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsxs(t.Fragment, {
    children: [t.jsx("mesh", {
      geometry: r,
      raycast: () => null,
      children: t.jsx("meshBasicMaterial", {
        color: "#419cbf",
        transparent: !0,
        opacity: .39,
        side: ae,
        depthWrite: !1
      })
    }), t.jsx(q, {
      points: o,
      color: lp,
      lineWidth: 2.4,
      transparent: !0,
      opacity: .9,
      depthWrite: !1
    })]
  });
}
function ob({
  state: e,
  soil: s
}) {
  const r = (n, i) => `${(110 + n * 24).toFixed(1)},${(102 - i * 27).toFixed(1)}`,
    o = Ur(70, n => {
      const i = (n * 2 - 1) * pr;
      return r(i, Jn(i, Et));
    }).join(" "),
    a = Ur(70, n => {
      const i = (n * 2 - 1) * pr;
      return r(i, ei(i, Et, e));
    }).join(" ");
  return t.jsxs(Cs, {
    title: "流域剖面 · 地下水位",
    children: [t.jsxs("svg", {
      viewBox: "0 0 220 104",
      role: "img",
      "aria-label": "河道、含水层与地下水位剖面",
      children: [t.jsx("rect", {
        width: "220",
        height: "104",
        fill: "#162735"
      }), t.jsx("polygon", {
        points: o + " 209,95 11,95",
        fill: "#7d6a53"
      }), t.jsx("polygon", {
        points: a + " 209,95 11,95",
        fill: "#2a617a"
      }), t.jsx("polyline", {
        points: o,
        stroke: "#d8c89d",
        strokeWidth: "1.15",
        fill: "none"
      }), t.jsx("polyline", {
        points: a,
        stroke: lp,
        strokeWidth: "1.35",
        fill: "none"
      }), t.jsx("text", {
        x: "24",
        y: "89",
        fontSize: "8",
        fill: "#bce7f1",
        children: "饱和带"
      }), t.jsx("text", {
        x: 110 + dn(Et) * 24,
        y: "67",
        textAnchor: "middle",
        fontSize: "8",
        fill: "#d1f3f3",
        children: "河道"
      })]
    }), t.jsxs("small", {
      children: [s === 0 ? "较易入渗" : "较难入渗", " · 蓝线为水位示意"]
    })]
  });
}
function ab({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const n = j.useMemo(() => ip(e.progress, e.soil), [e.progress, e.soil]),
    i = is(e.progress, 0, 100, 430, "x", d => o("progress", d), a, 2),
    l = Et + .021,
    c = j.useMemo(() => {
      const d = n.rain > .02 ? [-.72, .72, 1.42].map(m => ({
          points: Ur(18, f => {
            const x = -2.5 + (dn(m) + 2.5) * f;
            return [x, Jn(x, m) + .065, m];
          }),
          color: "#9fe5eb",
          opacity: .48 + n.runoff * .5,
          speed: .21
        })) : [],
        u = e.section ? [-3.08, -1.85].map((m, f) => ({
          points: Ur(21, x => {
            const p = m + (dn(Et) - m) * x;
            return [p, ei(p, Et, n) - (.14 + f * .1) * (1 - x) + .016, l + .018];
          }),
          color: "#6bd7ee",
          opacity: .79,
          speed: .105
        })) : [],
        h = e.section && n.recharge > .02 ? [-2.78, -1.75].map(m => ({
          points: Ur(10, f => [m + .08 * f, (1 - f) * (Jn(m, Et) + .1) + f * (ei(m + .08, Et, n) - .035), l + .03]),
          color: "#c5d9fd",
          opacity: .33 + .54 * n.recharge,
          speed: .13
        })) : [];
      return [...d, ...u, ...h];
    }, [n, e.section, l]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(hp, {
      height: Jn,
      shade: Q6
    }), t.jsx(mp, {
      points: eb,
      height: tb,
      time: s,
      tint: "#4e9ca8"
    }), e.section === 1 && t.jsx(rb, {
      state: n,
      z: l
    }), n.rain > .02 && t.jsx(sb, {
      time: s,
      rain: n.rain
    }), t.jsx(bi, {
      routes: c,
      time: s,
      scale: .85
    }), t.jsx(ct, {
      points: cp,
      color: "#a6bdc7",
      opacity: .64
    }), t.jsx(Ss, {
      at: [-3.52 + e.progress / 100 * 7.04, .52, 2.52],
      label: "拖动降雨进程",
      show: r,
      events: i
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.8, Jn(-2.8, -.7) + .34, -.7],
        children: "坡地 · 降雨补给"
      }), t.jsx(y, {
        at: [dn(.22), Bc(.22) + .35, .22],
        children: "河道"
      }), e.section === 1 && t.jsx(y, {
        at: [-.42, ei(-.42, Et, n) - .22, l + .036],
        children: "地下水沿坡降流向河道"
      }), t.jsx(ob, {
        state: n,
        soil: e.soil
      })]
    })]
  });
}
const Scene = ab;

export { Scene };
export default Scene;
