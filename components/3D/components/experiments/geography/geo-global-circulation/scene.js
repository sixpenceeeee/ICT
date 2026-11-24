// 3D 交互场景组件：三圈环流与气压带、风带 (geo-global-circulation)
import { Cs, Gc, Gs, Ju, Ss, ae, bi, ct, is, j, oc, q, t, th, y } from "../../../_shared/runtime.js";
import { gi, rc } from "./model.js";

const S0 = (e, s, r = .4) => [s * Math.cos(e * oc), s * Math.sin(e * oc), r];
const _n = 1.72;
const dl = 1.82;
const _d = [-1, 1];
const Hm = e => e === 0 ? "赤道" : Math.abs(e) + "°" + (e < 0 ? "S" : "N");
const Wm = (e, s) => Array.from({
  length: 101
}, (r, o) => Gs(e, o * 3.6, s));
function w6({
  latitude: e
}) {
  const s = rc(e),
    r = o => 63 - o * .58;
  return t.jsxs(Cs, {
    title: "气压带与近地面风向",
    children: [t.jsxs("svg", {
      viewBox: "0 0 222 126",
      role: "img",
      "aria-label": "南北半球气压带和风带纬度对照",
      children: [t.jsx("rect", {
        width: "222",
        height: "126",
        fill: "#111f32"
      }), _d.flatMap(o => gi.map((a, n) => {
        const i = r(30 * n * o),
          l = r(30 * (n + 1) * o),
          c = (i + l) / 2,
          d = a.zonal > 0 ? 54 : 176,
          u = a.zonal > 0 ? 176 : 54;
        return t.jsxs("g", {
          children: [t.jsx("rect", {
            x: "34",
            y: Math.min(i, l),
            width: "166",
            height: Math.abs(i - l),
            fill: a.color,
            opacity: s.cell === n && s.hemisphere === o ? .27 : .12
          }), t.jsx("path", {
            d: `M${d} ${c}H${u}M${u - a.zonal * 6} ${c - 3}L${u} ${c}l${-a.zonal * 6} 3`,
            stroke: a.wind,
            fill: "none",
            strokeWidth: "1.6"
          })]
        }, o + ":" + n);
      })), [-90, -60, -30, 0, 30, 60, 90].map(o => t.jsxs("g", {
        children: [t.jsx("path", {
          d: `M34 ${r(o)}H200`,
          stroke: "#7893b0",
          opacity: ".55"
        }), t.jsx("text", {
          x: "28",
          y: r(o) + 2.7,
          textAnchor: "end",
          fontSize: "7.4",
          fill: "#b2cadc",
          children: Hm(o)
        }), t.jsx("text", {
          x: "208",
          y: r(o) + 3,
          fontSize: "8",
          fill: Math.abs(o) % 60 === 0 && Math.abs(o) !== 90 ? "#f4b08a" : "#9dd8ed",
          children: Math.abs(o) % 60 === 0 ? "低" : "高"
        })]
      }, o)), t.jsx("path", {
        d: `M34 ${r(e)}H200`,
        stroke: "#ffe4a0",
        strokeWidth: "1.5",
        strokeDasharray: "3 2"
      }), t.jsx("circle", {
        cx: "34",
        cy: r(e),
        r: "3.4",
        fill: "#ffe4a0"
      })]
    }), t.jsxs("small", {
      children: [Hm(e), " · ", s.pressure, " · ", s.wind]
    })]
  });
}
function S6({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const {
      latitude: n,
      layer: i
    } = e,
    l = rc(n),
    c = is(n, -90, 90, 460, "x", p => o("latitude", p), a, 2),
    d = j.useMemo(() => _d.flatMap(p => gi.map((g, b) => ({
      points: Array.from({
        length: 49
      }, (M, S) => {
        const P = S / 48 * th,
          A = ((g.from + g.to) / 2 + (g.to - g.from) * .49 * Math.sin(P)) * p,
          T = .1 + (.48 + b * .027) * (1 - Math.cos(P)) * .5;
        return S0(A, _n + T);
      }),
      color: g.color,
      opacity: l.hemisphere === p && l.cell === b ? .94 : .51,
      speed: .14
    }))), [l.hemisphere, l.cell]),
    u = j.useMemo(() => _d.flatMap(p => gi.flatMap((g, b) => [-100, -35, 30, 95, 160].map(v => {
      const M = (b * 30 + (g.from < g.to ? 8 : 22)) * p,
        S = (b * 30 + (g.from < g.to ? 22 : 8)) * p;
      return {
        points: Array.from({
          length: 10
        }, (P, A) => Gs(M + (S - M) * A / 9, v + g.zonal * 38 * A / 9, dl + .095)),
        color: g.wind,
        opacity: .68,
        arrows: C6(v),
        speed: .17
      };
    }))), []),
    h = j.useMemo(() => Array.from({
      length: 81
    }, (p, g) => S0(-90 + 180 * g / 80, _n)), []),
    m = j.useMemo(() => [-60, -30, 0, 30, 60].map(p => Wm(p, dl + .015)), []),
    f = j.useMemo(() => Wm(n, dl + .042), [n]),
    x = S0(n, _n + .095);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Ju, {}), t.jsxs("group", {
      position: [-2.38, 2.55, 0],
      children: [t.jsx(Gc, {
        radius: dl,
        light: [-.6, .45, .65]
      }), m.map((p, g) => t.jsx(q, {
        points: p,
        color: g % 2 === 0 ? "#f2ad87" : "#8fcaea",
        lineWidth: 1.15,
        transparent: !0,
        opacity: .47
      }, g)), Math.abs(n) < 90 && t.jsx(q, {
        points: f,
        color: "#ffe3a5",
        lineWidth: 2.1,
        transparent: !0,
        opacity: .91
      }), i !== 1 && t.jsx(bi, {
        routes: u,
        time: s,
        scale: .7
      }), r && t.jsx(y, {
        at: [0, -2.07, .48],
        children: "地球表面 · 气压带与风带"
      })]
    }), i !== 2 && t.jsxs("group", {
      position: [1.04, 2.55, 0],
      children: [t.jsxs("mesh", {
        position: [0, 0, .22],
        children: [t.jsx("circleGeometry", {
          args: [_n, 86, -Math.PI / 2, Math.PI]
        }), t.jsx("meshBasicMaterial", {
          color: "#1c3e56",
          transparent: !0,
          opacity: .47,
          side: ae,
          depthWrite: !1
        })]
      }), t.jsx(q, {
        points: h,
        color: "#66bbd7",
        lineWidth: 2.1,
        transparent: !0,
        opacity: .75
      }), [-90, -60, -30, 0, 30, 60, 90].map(p => t.jsx(q, {
        points: [S0(p, _n, .35), S0(p, _n + .6, .35)],
        color: Math.abs(p) % 60 === 0 ? "#efb494" : "#97d2ee",
        lineWidth: 1,
        dashed: !0,
        dashSize: .055,
        gapSize: .06,
        transparent: !0,
        opacity: .64
      }, p)), t.jsx(bi, {
        routes: d,
        time: s
      }), t.jsxs("mesh", {
        position: x,
        children: [t.jsx("sphereGeometry", {
          args: [.062, 15, 10]
        }), t.jsx("meshBasicMaterial", {
          color: "#ffe3a4"
        })]
      }), r && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-.14, 1.81, .4],
          children: "北极"
        }), t.jsx(y, {
          at: [-.15, -1.51, .4],
          children: "南极"
        }), t.jsx(y, {
          at: [2.5, .02, .41],
          children: "赤道"
        }), t.jsx(y, {
          at: [.7, -.02, .35],
          children: "子午剖面 · 高度夸张"
        })]
      })]
    }), t.jsx(ct, {
      points: [.29, .21, 1.22, 3.89, .21, 1.22],
      color: "#81aabf",
      opacity: .7
    }), t.jsx(Ss, {
      at: [.29 + (n + 90) / 180 * 3.6, .25, 1.22],
      label: "拖动纬度",
      show: r,
      events: c
    }), r && t.jsx(w6, {
      latitude: n
    })]
  });
}
function C6(e) {
  return e === -100 || e === 30 || e === 160;
}
const Scene = S6;

export { Scene };
export default Scene;
