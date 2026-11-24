// 3D 交互场景组件：从大陆架到深海：海底地形 (geo-ocean)
import { Cs, Ns, Q0, Ss, Wx, Xx, Yx, ae, bt, ct, ec, is, j, jt, q, t, tn, ua, y } from "../../../_shared/runtime.js";
import { wd } from "./model.js";

const f1 = ua(0);
function A8({
  x: e,
  z: s,
  profile: r,
  elevation: o
}) {
  const a = d => 75 - (d + 6500) / 7e3 * 67,
    n = Yx(r, -6500, 500),
    i = (e + 1) * 96,
    l = a(0),
    c = a(o);
  return t.jsxs(Cs, {
    title: "海底纵剖面",
    children: [t.jsxs("svg", {
      viewBox: "0 0 222 86",
      role: "img",
      "aria-label": "海底地形剖面图",
      children: [t.jsx("rect", {
        width: "222",
        height: "86",
        fill: "#112632"
      }), t.jsx("rect", {
        x: "30",
        y: l,
        width: "192",
        height: 86 - l,
        fill: "#164966"
      }), t.jsxs("g", {
        transform: "translate(30)",
        children: [t.jsx("path", {
          d: n + "L192 86H0Z",
          fill: "#415962"
        }), [0, -2e3, -4e3, -6e3].map(d => t.jsxs("g", {
          children: [t.jsx("path", {
            d: `M0 ${a(d)}H192`,
            stroke: "#8eafb9",
            opacity: d === 0 ? .8 : .42,
            strokeWidth: ".45",
            strokeDasharray: d === 0 ? void 0 : "2 2"
          }), t.jsxs("text", {
            x: "-3",
            y: a(d) + 2,
            textAnchor: "end",
            fill: "#b7d2de",
            fontSize: "6.3",
            children: [d, " m"]
          })]
        }, d)), t.jsx("path", {
          d: n,
          fill: "none",
          stroke: "#ade2ea",
          strokeWidth: "1.25"
        }), t.jsx("path", {
          d: `M${i} ${l}V${c}`,
          stroke: "#ffc775",
          strokeDasharray: "2 1"
        }), t.jsx("circle", {
          cx: i,
          cy: c,
          r: "2.7",
          fill: "#ffcc82",
          stroke: "#332e26",
          strokeWidth: ".55"
        })]
      })]
    }), t.jsxs("small", {
      children: [wd(e), " · ", o < 0 ? "水深" : "高出海面", " ", Math.round(Math.abs(o)), " m", t.jsx("br", {}), "剖面位置 ", Math.round(s * 100), "% · 垂直尺度夸张"]
    })]
  });
}
function F8({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.position / 50 - 1,
    n = e.section / 100,
    i = ua(tn(Q0, a, n)),
    l = is(e.position, 0, 100, 460, "x", f => r("position", f), o),
    c = is(e.section, -80, 80, 360, "y", f => r("section", f), o),
    d = j.useMemo(() => Xx(!0, n), [n]),
    u = d.map((f, x) => [(x / 64 - 1) * jt, ua(f) + .033, n * bt]),
    h = j.useMemo(() => [-500, -1e3, -2e3, -3e3, -4e3, -5e3].flatMap(f => ec(Q0, f).flatMap(x => x.flatMap(([p, g]) => [p * jt, ua(f) + .014, g * bt]))), []),
    m = Math.max(i + .36, f1 + .16);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Wx, {
      sea: !0
    }), e.water === 1 && t.jsxs("mesh", {
      position: [0, f1, 0],
      rotation: [-Math.PI / 2, 0, 0],
      raycast: () => null,
      children: [t.jsx("planeGeometry", {
        args: [jt * 2 + .04, bt * 2 + .04]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#268bc4",
        transparent: !0,
        opacity: .23,
        depthWrite: !1,
        roughness: .25,
        clearcoat: .65,
        bumpMap: Ns,
        bumpScale: .012,
        side: ae
      })]
    }), t.jsx(ct, {
      points: h,
      color: "#8bc8d6",
      opacity: .41
    }), t.jsx(q, {
      points: u,
      color: "#9ef4f8",
      lineWidth: 2.5
    }), t.jsx(ct, {
      points: [a * jt, i, n * bt, a * jt, m, n * bt],
      color: "#f8c67f"
    }), t.jsx(Ss, {
      at: [a * jt, m, n * bt],
      label: "沿海底横向拖动探头",
      show: s,
      events: l
    }), t.jsx(Ss, {
      at: [-jt - .32, f1 + .26, n * bt],
      label: "移动剖面线",
      show: s,
      color: "#88e8ef",
      events: c
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.65, ua(-110) + .38, -1.46],
        children: "大陆架"
      }), t.jsx(y, {
        at: [-.42, ua(-2100) + .24, -1.4],
        children: "大陆坡"
      }), t.jsx(y, {
        at: [1.57, ua(-4300) + .27, -1.65],
        children: "深海盆地"
      }), t.jsx(A8, {
        x: a,
        z: n,
        profile: d,
        elevation: tn(Q0, a, n)
      })]
    })]
  });
}
const Scene = F8;

export { Scene };
export default Scene;
