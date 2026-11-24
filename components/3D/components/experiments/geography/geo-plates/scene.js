// 3D 交互场景组件：板块边界与火山、地震带 (geo-plates)
import { Ae, B, Cs, Gr, Ns, Ss, Xe, ae, ct, is, j, kn, qu, re, t, vn, y } from "../../../_shared/runtime.js";
import { Sd } from "./model.js";

function a8(e, s) {
  const r = Gr(s, 0, 100) / 100;
  return e === 0 ? {
    leftX: .65 * r,
    rightX: -.14 * r,
    leftZ: 0,
    rightZ: 0,
    subduction: r
  } : e === 1 ? {
    leftX: -.57 * r,
    rightX: .57 * r,
    leftZ: 0,
    rightZ: 0,
    subduction: 0
  } : {
    leftX: 0,
    rightX: 0,
    leftZ: .85 * r,
    rightZ: -.85 * r,
    subduction: 0
  };
}
const Zx = 2.14;
const x1 = ["#403740", "#65504f", "#886552", "#ab8164", "#c4a181"].map(e => new B(e));
const Am = new B("#527781");
const Fm = new B("#78876a");
const I8 = new B("#b2a081");
const E8 = e => e * e * (3 - 2 * e);
const To = e => Math.exp(-e * e);
function Im(e, s) {
  const r = [],
    o = [],
    a = [],
    n = [],
    i = new B(),
    l = (u, h, m, f) => {
      const x = e(u, h),
        p = .044 * Math.sin(u * 19 + h * 8) + .026 * Math.sin(u * 46 + h * 9);
      r.push(x.x, x.y - x.thickness * (1 - m) + p * Math.sin(Math.PI * m), x.z);
      const g = m + .038 * Math.sin(u * 13 - h * 9) + .024 * Math.sin(u * 29 + h * 15),
        b = Math.min(x1.length - 1, Math.max(0, Math.floor(g * x1.length)));
      f ? i.copy(s).lerp(I8, .22 + .16 * Math.sin(u * 17) * Math.cos(h * 8)) : i.copy(x1[b]), i.multiplyScalar(.9 + .13 * Ae(r.length) + .12 * Math.sin(u * 39 - h * 22 + m * 11)), o.push(i.r, i.g, i.b);
    },
    c = (u, h, m, f = !1, x = !1) => {
      const p = r.length / 3;
      for (let g = 0; g <= h; g++) for (let b = 0; b <= u; b++) l(...m(b / u, g / h), f), n.push(b / u * 2.4, g / h * (f ? 2.3 : .65));
      for (let g = 0; g < h; g++) for (let b = 0; b < u; b++) {
        const v = p + g * (u + 1) + b,
          M = v + 1,
          S = v + u + 1,
          P = S + 1;
        a.push(...(x ? [v, M, S, P, S, M] : [v, S, M, P, M, S]));
      }
    };
  c(72, 30, (u, h) => [u, h, 1], !0), c(72, 30, (u, h) => [u, h, 0], !1, !0), c(72, 24, (u, h) => [u, 1, h]), c(72, 24, (u, h) => [u, 0, h], !1, !0), c(30, 24, (u, h) => [0, u, h]), c(30, 24, (u, h) => [1, u, h], !1, !0);
  const d = new Xe();
  return d.setAttribute("position", new re(r, 3)), d.setAttribute("color", new re(o, 3)), d.setAttribute("uv", new re(n, 2)), d.setIndex(a), d.computeVertexNormals(), d;
}
function Pd(e, s, r) {
  const o = a8(e, s * 100),
    a = r === "left";
  return (n, i) => {
    const l = (i * 2 - 1) * Zx + (a ? o.leftZ : o.rightZ);
    if (e === 0) {
      if (a) {
        const b = -4.07 + (4.06 + 2.32 * s) * n + o.leftX * .24,
          v = Math.max(0, (b + .14) / 2.55),
          M = 1.27 * s * Math.pow(v, .78) + .36 * To((b + .2) / .48);
        return {
          x: b,
          y: 1.52 - M + .052 * Math.sin(l * 4 + n * 7),
          z: l,
          thickness: .43
        };
      }
      const h = -.12 + 4.23 * n + o.rightX,
        m = .35 + .28 * E8(n),
        f = (.79 + .33 * s) * To((h - 1.63) / .74) * (.72 + .28 * To((l + .22) / 1.03)),
        x = Math.hypot((h - 1.72) / .58, (l + .24) / .62),
        p = .54 * Math.max(0, 1 - x) ** 1.45 - .16 * To(x / .17),
        g = m + f + p + .084 * Math.sin(h * 6 + l * 2) * Math.sin(l * 3 - n * 2);
      return {
        x: h,
        y: 1.58 + g,
        z: l,
        thickness: .69 + f * .57
      };
    }
    const c = (a ? -4.07 + 4.07 * n : 4.07 * n) + (a ? o.leftX : o.rightX);
    if (e === 1) {
      const h = a ? 1 - n : n,
        m = .64 * To(h / .24) - .17 * To(h / .055);
      return {
        x: c,
        y: 1.33 + m + .075 * Math.cos(n * 21 + i * 8),
        z: l,
        thickness: .63
      };
    }
    const d = .26 * To((i - .49) / .093) + .22 * To((i - .7) / .16),
      u = a ? n : 1 - n;
    return {
      x: c,
      y: 1.63 + d + .15 * Math.sin(c * 1.1 + l) * Math.sin(l * .8) + .28 * To((u - .5) / .33),
      z: l,
      thickness: .95
    };
  };
}
function _8({
  mode: e,
  amount: s
}) {
  const r = j.useMemo(() => {
    const o = s / 100;
    return [Im(Pd(e, o, "left"), e === 2 ? Fm : Am), Im(Pd(e, o, "right"), e === 1 ? Am : Fm)];
  }, [e, s]);
  return j.useEffect(() => () => r.forEach(o => o.dispose()), [r]), t.jsx(t.Fragment, {
    children: r.map((o, a) => t.jsx("mesh", {
      geometry: o,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        vertexColors: !0,
        roughness: .88,
        side: ae,
        bumpMap: Ns,
        bumpScale: .045
      })
    }, a))
  });
}
function O8({
  mode: e,
  amount: s
}) {
  const r = s / 100,
    o = Pd(e, r, "left"),
    a = e === 0 ? 17 : 10,
    n = Array.from({
      length: a
    }, (i, l) => {
      const c = Ae(l + 32);
      if (e === 0) {
        const d = o(.66 + l / (a - 1) * .33, 1);
        return [d.x, d.y - .2 - (c - .5) * .16, Zx + .075];
      }
      return [e === 1 ? (c - .5) * 1.12 : (c - .5) * .11, e === 1 ? 1.58 : 2.01, (l / (a - 1) * 2 - 1) * 1.89];
    });
  return t.jsx(t.Fragment, {
    children: n.map((i, l) => t.jsxs("mesh", {
      position: i,
      raycast: () => null,
      children: [t.jsx("sphereGeometry", {
        args: [l % 4 === 0 ? .075 : .044, 12, 8]
      }), t.jsx("meshBasicMaterial", {
        color: l % 4 === 0 ? "#ffe4a9" : "#ff986d"
      })]
    }, l))
  });
}
function R8({
  p: e,
  change: s,
  guides: r,
  drag: o
}) {
  const a = e.amount,
    n = a / 100,
    i = e.mode,
    l = is(a, 0, 100, 375, "x", u => s("amount", u), o, 2),
    c = i === 1 ? [-.6, .6] : [.6, -.6],
    d = i === 1 ? "#a5e2f3" : "#f9ce8c";
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.66,
      depth: 6.05,
      top: .4,
      thickness: .42,
      color: "#2b3541"
    }), t.jsx(_8, {
      mode: i,
      amount: a
    }), t.jsxs("mesh", {
      position: [0, .77, -1.8],
      raycast: () => null,
      children: [t.jsx("boxGeometry", {
        args: [8.1, .72, .12]
      }), t.jsx("meshStandardMaterial", {
        color: "#45424d",
        roughness: .94
      })]
    }), i === 0 && t.jsxs("mesh", {
      position: [-2.19, 1.74, 0],
      rotation: [-Math.PI / 2, 0, 0],
      raycast: () => null,
      children: [t.jsx("planeGeometry", {
        args: [3.76, 4.26]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#3186af",
        transparent: !0,
        opacity: .3,
        roughness: .3,
        clearcoat: .5,
        depthWrite: !1,
        side: ae
      })]
    }), i === 1 && t.jsxs("mesh", {
      position: [0, 1.02, 0],
      children: [t.jsx("boxGeometry", {
        args: [.18 + 1.11 * n, .33, 4.13]
      }), t.jsx("meshStandardMaterial", {
        color: "#b45b37",
        emissive: "#a03b13",
        emissiveIntensity: .34,
        roughness: .88
      })]
    }), i === 2 && t.jsx(ct, {
      points: [0, 1.82, -2.37, 0, 1.82, 2.37],
      color: "#ffba84",
      opacity: .9
    }), e.quakes === 1 && t.jsx(O8, {
      mode: i,
      amount: a
    }), r && [-1, 1].map((u, h) => i === 2 ? t.jsx(vn, {
      from: [u * 1.44, 2.98, u * .88],
      to: [u * 1.44, 2.98, -u * .88],
      color: d
    }, u) : t.jsx(vn, {
      from: [u * 2.45 - c[h], i === 0 ? 3.28 : 2.63, .54],
      to: [u * 2.45 + c[h], i === 0 ? 3.28 : 2.63, .54],
      color: d
    }, u)), t.jsx(ct, {
      points: [-1.55, .77, 3.07, 1.55, .77, 3.07],
      color: "#b4bcc7",
      opacity: .63
    }), t.jsx(Ss, {
      at: [-1.55 + 3.1 * n, .77, 3.07],
      label: "左右拖动板块位移",
      show: r,
      events: l
    }), r && t.jsxs(t.Fragment, {
      children: [i === 0 && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.72, 1.96, -1.5],
          children: "海洋板块"
        }), t.jsx(y, {
          at: [1.61, 3.57, -.92],
          children: "大陆边缘 · 火山弧示意"
        })]
      }), i === 1 && t.jsx(y, {
        at: [0, 2.35, -1.03],
        children: "洋中脊 · 张裂"
      }), i === 2 && t.jsx(y, {
        at: [0, 2.51, -.74],
        children: "转换断层 · 水平相对运动"
      }), t.jsxs(Cs, {
        title: "现实地理案例",
        children: [t.jsxs("div", {
          className: "geo-map",
          children: [t.jsx("img", {
            src: qu,
            alt: "三个典型案例的位置"
          }), t.jsx("svg", {
            viewBox: "0 0 200 100",
            "aria-hidden": "true",
            children: [[-22, -72], [27, -43], [35, -120]].map(([u, h], m) => t.jsx("circle", {
              cx: (h + 180) / 1.8,
              cy: (90 - u) / 1.8,
              r: m === i ? 3.6 : 1.7,
              fill: m === i ? "#ffda91" : "#94b5ca",
              stroke: "#16212a",
              strokeWidth: ".7"
            }, m))
          })]
        }), t.jsxs("small", {
          children: [Sd[i], " · 剖面亮点表示典型震源"]
        })]
      })]
    })]
  });
}
const Scene = R8;

export { Scene };
export default Scene;
