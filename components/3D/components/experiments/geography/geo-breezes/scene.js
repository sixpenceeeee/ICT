// 3D 交互场景组件：热力环流与海陆风 (geo-breezes)
import { Cs, Ns, Ss, Zo, ct, ep, is, j, mx, rp, sp, t, tp, y } from "../../../_shared/runtime.js";
import { fd } from "./model.js";

function c6({
  hour: e,
  state: s
}) {
  const {
      direction: r,
      contrast: o
    } = s,
    a = r > 0 ? "M26 69H177L192 55V29L175 15H41L26 30V61" : "M192 69H43L26 55V29L43 15H177L192 30V61";
  return t.jsxs(Cs, {
    title: "海陆温差与风向剖面",
    children: [t.jsxs("svg", {
      viewBox: "0 0 220 107",
      role: "img",
      "aria-label": "海陆风垂直环流剖面",
      children: [t.jsx("rect", {
        width: "220",
        height: "107",
        fill: "#142a39"
      }), t.jsx("rect", {
        x: "0",
        y: "75",
        width: "110",
        height: "32",
        fill: o < 0 ? "#99684f" : "#245975"
      }), t.jsx("rect", {
        x: "110",
        y: "75",
        width: "110",
        height: "32",
        fill: o > 0 ? "#99684f" : "#415965"
      }), r !== 0 && t.jsxs(t.Fragment, {
        children: [t.jsx("path", {
          d: a,
          fill: "none",
          stroke: "#aeddeb",
          strokeWidth: "1.8",
          strokeDasharray: "4 2"
        }), t.jsx("path", {
          d: r > 0 ? "M108 65l8 4-8 4" : "M116 65l-8 4 8 4",
          fill: "none",
          stroke: "#ffcc95",
          strokeWidth: "2"
        }), t.jsx("path", {
          d: r > 0 ? "M116 11l-8 4 8 4" : "M108 11l8 4-8 4",
          fill: "none",
          stroke: "#aeddeb",
          strokeWidth: "2"
        }), t.jsx("text", {
          x: r > 0 ? 185 : 34,
          y: "48",
          fill: "#f4c692",
          textAnchor: "middle",
          fontSize: "8",
          children: "上升"
        })]
      }), t.jsx("text", {
        x: "55",
        y: "94",
        fill: "#d9eaf2",
        textAnchor: "middle",
        fontSize: "9",
        children: "海洋"
      }), t.jsx("text", {
        x: "165",
        y: "94",
        fill: "#d9eaf2",
        textAnchor: "middle",
        fontSize: "9",
        children: "陆地"
      })]
    }), t.jsxs("small", {
      children: [String(e).padStart(2, "0"), ":00 · ", s.wind]
    })]
  });
}
function d6({
  day: e
}) {
  return t.jsxs("group", {
    position: e ? [-2.64, 3.25, -1.52] : [-2.31, 3.17, -1.52],
    children: [e && t.jsx(mx, {
      children: t.jsxs("mesh", {
        raycast: () => null,
        children: [t.jsx("planeGeometry", {
          args: [1.78, 1.78]
        }), t.jsx("shaderMaterial", {
          transparent: !0,
          depthWrite: !1,
          vertexShader: "varying vec2 glowUv;void main(){glowUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
          fragmentShader: `
            varying vec2 glowUv;
            void main(){
              float radius=length(glowUv-.5)*2.0;
              float halo=exp(-5.8*radius*radius)*(1.0-smoothstep(.67,1.0,radius));
              gl_FragColor=vec4(.94,.47,.16,halo*.55);
              #include <colorspace_fragment>
            }`
        })]
      })
    }), t.jsxs("mesh", {
      children: [t.jsx("sphereGeometry", {
        args: [e ? .259 : .218, 32, 24]
      }), t.jsx("meshStandardMaterial", {
        color: e ? "#ffd69a" : "#bac7d1",
        emissive: e ? "#ffb65c" : "#557292",
        emissiveIntensity: e ? 1.46 : .2,
        roughness: .91,
        bumpMap: Ns,
        bumpScale: e ? .006 : .028
      })]
    })]
  });
}
function u6({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const n = fd(e.hour),
    {
      direction: i,
      contrast: l
    } = n,
    c = is(e.hour, 0, 24, 420, "x", f => o("hour", f), a),
    d = j.useMemo(() => {
      const f = [-.26, .26, .76, 1.26, 1.74];
      return [0, -.68, .73].flatMap((x, p) => f.slice(0, -1).map((g, b) => ({
        path: Array.from({
          length: 9
        }, (M, S) => {
          const P = (g + (f[b + 1] - g) * S / 8) * Math.PI * i,
            A = (3.33 - .25 * p) * Math.sin(P),
            T = 1.83 - (.91 - p * .09) * Math.cos(P) + .08 * Math.sin(P * 2 + p),
            F = .32 + x + .19 * Math.sin(P * 2 + p);
          return [A, T, F];
        }),
        accent: p === 0,
        color: b < 2 ? tp : sp,
        phase: b * .21 + p * .17
      })));
    }, [i]),
    u = e.hour >= 6 && e.hour < 18,
    h = .29 + .71 * Math.max(0, Math.sin((e.hour - 6) * Math.PI / 12)),
    m = .48 + .52 * Math.abs(l);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(ep, {
      coast: !0,
      time: s,
      daylight: h
    }), t.jsx(d6, {
      day: u
    }), i !== 0 && d.map((f, x) => t.jsx(rp, {
      ...f,
      time: s,
      strength: m
    }, x)), t.jsx(ct, {
      points: [-3.08, .43, 2.58, 3.08, .43, 2.58],
      color: "#a4bcc3",
      opacity: .7
    }), t.jsx(Ss, {
      at: [-3.08 + e.hour / 24 * 6.16, .54, 2.58],
      label: "拖动时刻",
      show: r,
      events: c
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-2.38, .71, -1.18],
        children: ["海洋", i < 0 ? " · 较暖" : i > 0 ? " · 较冷" : ""]
      }), t.jsxs(y, {
        at: [2.48, Zo(2.48, -1.21, !0) + .24, -1.21],
        children: ["陆地", i > 0 ? " · 较暖" : i < 0 ? " · 较冷" : ""]
      }), t.jsx(c6, {
        hour: e.hour,
        state: n
      })]
    })]
  });
}
const Scene = u6;

export { Scene };
export default Scene;
