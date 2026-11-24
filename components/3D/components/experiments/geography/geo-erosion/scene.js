// 3D 交互场景组件：植被覆盖与水土流失 (geo-erosion)
import { Ae, B, Cs, Hr, Ns, Ss, Xe, _s, ae, is, j, k, kn, oe, ql, re, t, y } from "../../../_shared/runtime.js";
import { Dc } from "./model.js";

const Ga = 1.81;
const fo = -2.02;
const ar = 1.38;
const T8 = 2.12;
const p1 = 390;
const Em = 124;
function cn(e, s, r) {
  const o = Math.max(0, ar - s),
    a = .028 * Math.sin(14 * e + s * 3) * Math.sin(11 * s + 2 * e) + .016 * Math.sin(23 * e - 12 * s);
  return .76 + o * Math.tan(r * Math.PI / 180) * .72 + a;
}
function z8({
  p: e,
  time: s,
  covered: r
}) {
  const {
      slope: o
    } = e,
    a = j.useRef(null),
    n = j.useMemo(() => {
      const i = new Xe(),
        l = [],
        c = [],
        d = [],
        u = [],
        h = 55,
        m = new B("#573c2b"),
        f = new B("#9f784f"),
        x = new B("#3c2824"),
        p = new B("#536b39"),
        g = (v, M, S, P) => {
          const A = .48 + .18 * Math.sin(v * 24 + M * 13) * Math.cos(M * 17 - v * 9) + .22 * Ae(l.length),
            T = m.clone().lerp(f, A).lerp(x, 1 - P);
          r && P === 1 && Math.sin(v * 8 + M * 4) * Math.cos(M * 7) > .21 && T.lerp(p, .29), l.push(v, S, M), c.push(...T.toArray()), u.push((v + M * .17) * .8, P === 1 ? M * .74 : (M + S * .4) * .74);
        };
      for (let v = 0; v <= h; v++) for (let M = 0; M <= h; M++) {
        const S = (M / h * 2 - 1) * Ga,
          P = fo + v / h * (ar - fo);
        g(S, P, cn(S, P, o), 1);
      }
      for (let v = 0; v < h; v++) for (let M = 0; M < h; M++) {
        const S = v * (h + 1) + M,
          P = S + 1,
          A = S + h + 1;
        d.push(S, A, P, P, A, A + 1);
      }
      const b = [v => [-Ga, fo + v * (ar - fo)], v => [Ga, ar - v * (ar - fo)], v => [Ga - v * Ga * 2, fo], v => [-Ga + v * Ga * 2, ar]];
      for (const v of b) {
        const M = l.length / 3;
        for (let S = 0; S <= h; S++) {
          const [P, A] = v(S / h);
          if (g(P, A, .37, .1), g(P, A, cn(P, A, o), .77), S) {
            const T = M + S * 2;
            d.push(T - 2, T - 1, T, T, T - 1, T + 1);
          }
        }
      }
      return i.setAttribute("position", new re(l, 3)), i.setAttribute("color", new re(c, 3)), i.setAttribute("uv", new re(u, 2)), i.setIndex(d), i.computeVertexNormals(), i;
    }, [o, r]);
  return j.useEffect(() => () => n.dispose(), [n]), oe(() => {
    const i = a.current;
    if (!i) return;
    const {
      wet: l
    } = Dc(e.rain, e.cover, e.slope, s.current);
    i.color.setRGB(1 - l * .28, 1 - l * .33, 1 - l * .34), i.roughness = .94 - l * .26;
  }), t.jsx("mesh", {
    geometry: n,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshStandardMaterial", {
      ref: a,
      vertexColors: !0,
      roughness: .94,
      bumpMap: Ns,
      bumpScale: .069,
      side: ae
    })
  });
}
function N8({
  cover: e,
  slope: s
}) {
  const r = j.useRef(null),
    o = j.useMemo(() => {
      const a = new Xe(),
        n = [],
        i = [],
        l = [];
      for (let c = 0; c < 7; c++) {
        const d = c * 2.39996,
          u = .13 + Ae(c + 23) * .17,
          h = .045 + Ae(c + 18) * .1,
          m = Math.cos(d),
          f = Math.sin(d),
          x = .01 + Ae(c + 79) * .013,
          p = n.length / 3;
        for (let g = 0; g <= 4; g++) {
          const b = g / 4,
            v = b * b * h,
            M = x * Math.sin(.46 + b * 2.65);
          n.push(m * v - f * M, u * b, m * M + f * v, m * v + f * M, u * b, f * v - m * M);
          const S = .56 + .44 * b;
          if (l.push(S, S, S * .93, S, S, S * .93), g > 0) {
            const P = p + g * 2;
            i.push(P - 2, P - 1, P, P, P - 1, P + 1);
          }
        }
      }
      return a.setAttribute("position", new re(n, 3)), a.setAttribute("color", new re(l, 3)), a.setIndex(i), a.computeVertexNormals(), a;
    }, []);
  return j.useEffect(() => () => o.dispose(), [o]), j.useEffect(() => {
    const a = r.current;
    if (!a) return;
    const n = new Hr(),
      i = new B("#46713b"),
      l = new B("#a5b75e"),
      c = new B(),
      d = Math.floor(790 * e / 100);
    for (let u = 0; u < d; u++) {
      const h = (Ae(u + 13) * 2 - 1) * 1.75,
        m = fo + .06 + Ae(u + 482) * (ar - fo - .13);
      n.position.set(h, cn(h, m, s), m), n.rotation.set(0, Ae(u + 210) * Math.PI * 2, 0);
      const f = .83 + .17 * Math.sin(h * 5 + m * 2) * Math.cos(m * 4);
      n.scale.setScalar((.62 + Ae(u + 411) * .86) * f), n.updateMatrix(), a.setMatrixAt(u, n.matrix), a.setColorAt(u, c.copy(i).lerp(l, Ae(u + 381)));
    }
    a.count = d, a.instanceMatrix.needsUpdate = !0, a.instanceColor && (a.instanceColor.needsUpdate = !0);
  }, [e, s]), t.jsx("instancedMesh", {
    ref: r,
    args: [o, void 0, 790],
    frustumCulled: !1,
    children: t.jsx("meshPhysicalMaterial", {
      vertexColors: !0,
      color: "#e7f0d6",
      roughness: .78,
      sheen: .25,
      sheenColor: "#acc769",
      side: ae
    })
  });
}
function L8({
  p: e,
  time: s,
  right: r
}) {
  const o = j.useRef(null),
    a = j.useRef(null),
    n = j.useRef(null),
    i = j.useMemo(() => new _s(new Float32Array(p1 * 6), 3).setUsage(ql), []),
    l = j.useMemo(() => new _s(new Float32Array(Em * 6), 3).setUsage(ql), []),
    c = r ? e.cover : 0,
    d = j.useMemo(() => new B("#865331").lerp(new B("#65a8a7"), c / 100 * .87), [c]),
    u = j.useMemo(() => Array.from({
      length: p1
    }, (h, m) => ({
      x: (Ae(m + 49) * 2 - 1) * 1.71,
      z: fo + .075 + Ae(m + 117) * (ar - fo - .14),
      phase: Ae(m + 372)
    })), []);
  return oe(() => {
    const h = s.current,
      m = Dc(e.rain, e.cover, e.slope, h),
      f = h > .01 && h < 12;
    if (o.current && (o.current.visible = f, f)) {
      const x = Math.floor(p1 * e.rain / 3);
      for (let p = 0; p < x; p++) {
        const {
            x: g,
            z: b,
            phase: v
          } = u[p],
          M = cn(g, b, e.slope),
          S = (v + h * .86) % 1,
          P = 3.84 - S * (3.84 - M);
        i.setXYZ(p * 2, g, P, b), i.setXYZ(p * 2 + 1, g + .009, P + .12, b);
      }
      o.current.geometry.setDrawRange(0, x * 2), i.needsUpdate = !0;
    }
    if (a.current && (a.current.visible = f && h > .35, f)) {
      const x = Math.max(4, Math.round(Em * (r ? 1 - .46 * c / 100 : 1) * e.rain / 3));
      for (let p = 0; p < x; p++) {
        const g = u[p],
          b = (g.phase + h * (.26 + e.slope * .004)) % 1,
          v = g.z + (ar + .35 - g.z) * b,
          M = g.x * (1 - .58 * b) + .07 * Math.sin(b * 8 + p),
          S = v <= ar ? cn(M, v, e.slope) + .025 : .76 - (v - ar) * .84,
          P = v + .047 + g.phase * .064,
          A = P <= ar ? cn(M, P, e.slope) + .026 : .76 - (P - ar) * .84;
        l.setXYZ(p * 2, M, S, v), l.setXYZ(p * 2 + 1, M, A, P);
      }
      a.current.geometry.setDrawRange(0, x * 2), l.needsUpdate = !0;
    }
    if (n.current) {
      const p = (r ? m.coveredRunoff : m.bareRunoff) * .46;
      n.current.visible = p > .001, n.current.scale.y = Math.max(p, .001), n.current.position.y = .235 + p / 2;
    }
  }), t.jsxs(t.Fragment, {
    children: [t.jsxs("lineSegments", {
      ref: o,
      frustumCulled: !1,
      visible: !1,
      raycast: () => null,
      children: [t.jsx("bufferGeometry", {
        children: t.jsx("primitive", {
          object: i,
          attach: "attributes-position"
        })
      }), t.jsx("lineBasicMaterial", {
        color: "#bbdef3",
        transparent: !0,
        opacity: .58,
        depthWrite: !1
      })]
    }), t.jsxs("lineSegments", {
      ref: a,
      frustumCulled: !1,
      visible: !1,
      raycast: () => null,
      children: [t.jsx("bufferGeometry", {
        children: t.jsx("primitive", {
          object: l,
          attach: "attributes-position"
        })
      }), t.jsx("lineBasicMaterial", {
        color: r && c > 0 ? "#9bdbd5" : "#ddac7f",
        transparent: !0,
        opacity: .69,
        depthWrite: !1
      })]
    }), t.jsxs("mesh", {
      ref: n,
      position: [0, .235, 1.93],
      visible: !1,
      children: [t.jsx("boxGeometry", {
        args: [2.5, 1, .76]
      }), t.jsx("meshPhysicalMaterial", {
        color: d,
        roughness: .36,
        clearcoat: .32
      })]
    })]
  });
}
function D8() {
  const e = [[-1.28, .49, 1.93, .05, .53, .84], [1.28, .49, 1.93, .05, .53, .84], [0, .49, 2.35, 2.62, .53, .04], [0, .49, 1.51, 2.62, .53, .04]];
  return t.jsxs(t.Fragment, {
    children: [t.jsxs("mesh", {
      position: [0, .17, 1.93],
      children: [t.jsx("boxGeometry", {
        args: [2.64, .12, .89]
      }), t.jsx("meshStandardMaterial", {
        color: "#273943",
        roughness: .42,
        metalness: .46
      })]
    }), e.map(([s, r, o, a, n, i], l) => t.jsxs("mesh", {
      position: [s, r, o],
      children: [t.jsx("boxGeometry", {
        args: [a, n, i]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#abd1d9",
        transparent: !0,
        opacity: .25,
        roughness: .18,
        depthWrite: !1
      })]
    }, l))]
  });
}
function G8({
  p: e,
  time: s
}) {
  const [r, o] = j.useState(0),
    a = j.useRef(0);
  oe(() => {
    const c = Math.round(s.current * 5) / 5;
    c !== a.current && (a.current = c, o(c));
  });
  const n = Dc(e.rain, e.cover, e.slope, r),
    i = n.bareRunoff * 54,
    l = n.coveredRunoff * 54;
  return t.jsxs(Cs, {
    title: "集水槽 · 同场对照",
    children: [t.jsxs("svg", {
      viewBox: "0 0 200 104",
      role: "img",
      "aria-label": "裸土和植被覆盖组的集水槽对照",
      children: [t.jsx("rect", {
        width: "200",
        height: "104",
        fill: "#112732"
      }), [0, 1].map(c => {
        const d = 18 + c * 96,
          u = c === 0 ? i : l,
          h = c === 0 || e.cover === 0 ? "#ad764e" : "#67a9a6";
        return t.jsxs("g", {
          children: [t.jsx("path", {
            d: `M${d} 18v62h68V18`,
            fill: "#28404d",
            stroke: "#97bac8",
            strokeWidth: ".9"
          }), [33, 47, 61, 75].map(m => t.jsx("path", {
            d: `M${d + 57} ${m}h10`,
            stroke: "#7593a0",
            opacity: ".7"
          }, m)), t.jsx("rect", {
            x: d + 1,
            y: 79 - u,
            width: "66",
            height: u,
            fill: h,
            opacity: ".88"
          }), t.jsx("text", {
            x: d + 34,
            y: "94",
            textAnchor: "middle",
            fill: "#d2e4ea",
            fontSize: "9",
            children: c === 0 ? "裸土对照" : "右侧样地"
          })]
        }, c);
      })]
    }), t.jsxs("small", {
      children: ["右侧覆盖 ", e.cover, "% · 水位与色泽为定性示意"]
    })]
  });
}
function U8({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a,
  release: n
}) {
  const i = is(e.cover, 0, 100, 328, "x", l => o("cover", l), a, 5);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.29,
      depth: 5.26,
      top: .19,
      thickness: .3
    }), [-1, 1].map((l, c) => t.jsxs("group", {
      position: [l * T8, 0, 0],
      children: [t.jsx(z8, {
        p: e,
        time: s,
        covered: c === 1 && e.cover > 0
      }), c === 1 && t.jsx(N8, {
        slope: e.slope,
        cover: e.cover
      }), t.jsx(D8, {}), t.jsx(L8, {
        p: e,
        time: s,
        right: c === 1
      }), [-1.74, 1.74].map(d => t.jsx(k, {
        from: [d, .33, -1.88],
        to: [d, 3.85, -1.88],
        radius: .038,
        color: "#73838f"
      }, d)), t.jsx(k, {
        from: [-1.76, 3.88, -1.87],
        to: [1.76, 3.88, -1.87],
        radius: .075,
        color: "#718591"
      }), [-1.3, -.65, 0, .65, 1.3].map(d => t.jsxs("group", {
        children: [t.jsx(k, {
          from: [d, 3.88, -1.87],
          to: [d, 3.88, 1.2],
          radius: .024,
          color: "#4b6471"
        }), [.89, -.22, -1.26].map(u => t.jsxs("mesh", {
          position: [d, 3.83, u],
          onClick: h => {
            h.stopPropagation(), n();
          },
          children: [t.jsx("cylinderGeometry", {
            args: [.047, .067, .1, 15]
          }), t.jsx("meshStandardMaterial", {
            color: "#96bdc7",
            metalness: .55,
            roughness: .28
          })]
        }, u))]
      }, d)), r && t.jsx(y, {
        at: [0, .94, 2.36],
        children: c === 0 ? "裸土对照" : "覆盖组 · " + e.cover + "%"
      })]
    }, l)), t.jsx(Ss, {
      at: [2.95, cn(.83, 0, e.slope) + .32, 0],
      label: "左右拖动覆盖率",
      show: r,
      color: "#b8df94",
      events: i
    }), r && t.jsx(y, {
      at: [0, 4.14, -1.38],
      children: "同雨量 · 点击喷头开始降雨"
    }), r && t.jsx(G8, {
      p: e,
      time: s
    })]
  });
}
const Scene = U8;

export { Scene };
export default Scene;
