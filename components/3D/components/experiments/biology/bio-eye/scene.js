// 3D 交互场景组件：眼球的结构及视觉的形成 (bio-eye)
import { B, Ce, Fe, Ie, Ke, Lt, Se, Ye, bs, ce, et, j, jc, nr, oe, pe, q, re, t, uh, va, y, ze } from "../../../_shared/runtime.js";

const pc = -1.025;
const Av = 1.556;
const h2 = 1.386;
const Fv = .055;
const gc = (e, s) => {
  const r = Math.hypot(e, s);
  return [e / r, s / r];
};
function lh(e) {
  return {
    front: Ce.lerp(.275, .343, e),
    back: Ce.lerp(.251, .297, e),
    radius: Ce.lerp(.563, .506, e)
  };
}
const Dp = e => Av * Math.sqrt(Math.max(0, 1 - (e / h2) ** 2)) + Fv * (e / h2) ** 2;
function Iv(e, s) {
  const {
      x: r,
      depth: o,
      radius: a,
      side: n
    } = s,
    [i, l] = e.point,
    [c, d] = e.direction,
    u = (c / o) ** 2 + (d / a) ** 2,
    h = 2 * ((i - r) * c / (o * o) + l * d / (a * a)),
    m = ((i - r) / o) ** 2 + (l / a) ** 2 - 1,
    f = h * h - 4 * u * m;
  if (f < 0) return null;
  for (const x of [(-h - Math.sqrt(f)) / (2 * u), (-h + Math.sqrt(f)) / (2 * u)]) {
    const p = i + c * x,
      g = l + d * x;
    if (x > 1e-6 && (p - r) * n > 0) return [p, g];
  }
  return null;
}
function Ev(e, s, r) {
  const o = Iv(e, s);
  if (!o) return null;
  let [a, n] = gc((o[0] - s.x) / s.depth ** 2, o[1] / s.radius ** 2);
  const [i, l] = e.direction;
  let c = -(a * i + n * l);
  c < 0 && (a = -a, n = -n, c = -c);
  const d = r / s.index,
    u = 1 - d * d * (1 - c * c);
  if (u < 0) return null;
  const h = d * c - Math.sqrt(u);
  return {
    point: o,
    direction: gc(d * i + h * a, d * l + h * n)
  };
}
function ch(e, s, r) {
  const o = lh(e),
    a = [{
      x: -1.34,
      depth: .55,
      radius: .879,
      side: -1,
      index: 1.376
    }, {
      x: -1.324,
      depth: .517,
      radius: .864,
      side: -1,
      index: 1.336
    }, {
      x: pc,
      depth: o.front,
      radius: o.radius,
      side: -1,
      index: r
    }, {
      x: pc,
      depth: o.back,
      radius: o.radius,
      side: 1,
      index: 1.336
    }],
    n = [s.point];
  let i = s,
    l = 1;
  for (const [c, d] of a.entries()) {
    if (c === 2) {
      const h = (-1.39 - i.point[0]) / i.direction[0];
      if (Math.abs(i.point[1] + i.direction[1] * h) > .292) return null;
    }
    const u = Ev(i, d, l);
    if (!u) return null;
    i = u, l = d.index, n.push(i.point);
  }
  return {
    points: n,
    ray: i
  };
}
function dh(e) {
  const [s, r] = e.point,
    [o, a] = e.direction;
  let n = .1,
    i = 3.5;
  for (let c = 0; c < 27; c++) {
    const d = (n + i) * .5;
    s + o * d < Dp(Math.abs(r + a * d)) ? n = d : i = d;
  }
  const l = (n + i) * .5;
  return [s + o * l, r + a * l];
}
function _v() {
  let e = 1.38,
    s = 1.56;
  for (let r = 0; r < 24; r++) {
    const o = (e + s) * .5,
      a = ch(0, {
        point: [-2.7, .085],
        direction: [1, 0]
      }, o);
    a && dh(a.ray)[1] > 0 ? e = o : s = o;
  }
  return (e + s) * .5;
}
const Gp = _v();
function Ov(e) {
  let s = 4,
    r = 200;
  for (let o = 0; o < 21; o++) {
    const a = (s + r) * .5,
      n = ch(e, {
        point: [-2.7, .085],
        direction: gc(a, .085)
      }, Gp);
    n && dh(n.ray)[1] > 0 ? s = a : r = a;
  }
  return (s + r) * .5;
}
function Rv(e) {
  const s = e < .015 ? 1 / 0 : Ov(e);
  return [-1, 1].map(r => [-.063, 0, .063].map(o => {
    const a = r * .138 + o,
      n = -r * .142 + (Number.isFinite(s) ? o / s : 0),
      i = ch(e, {
        point: [-2.7, a],
        direction: gc(1, n)
      }, Gp);
    return i ? [...i.points, dh(i.ray)].map(([l, c]) => [l, c, -.012]) : [];
  }));
}
const R1 = .62;
function jl(e, s, r) {
  const o = Math.sin(s) * (1.51 - r),
    a = -(1.68 - r) * Math.cos(s),
    n = .046 * Math.exp(-((s - 3.01) ** 2) / .007) * Math.exp(-((e - 1.2) ** 2) / .12),
    i = r >= .124 ? n : 0;
  return [a + .055 * Math.sin(s) ** 2 + i, o * Math.cos(e), -o * Math.sin(e) * .965];
}
function T1(e, s, r, o) {
  const a = c => s + (Math.PI - 5e-4 - s) * c,
    n = Ye(90, 58, (c, d) => jl(c * Math.PI, a(d), r), !0),
    i = Ye(90, 58, (c, d) => jl(c * Math.PI, a(d), o)),
    l = c => Ye(1, 58, (d, u) => jl(c, a(u), r + (o - r) * d), c === 0);
  return ce([ze(n, e), ze(i, e, 1), ...[0, Math.PI].map(c => ze(l(c), e, 2)), ze(Ye(90, 1, (c, d) => jl(c * Math.PI, s, r + (o - r) * d)), e, 4)]);
}
function z1(e, s, r) {
  const o = e * Math.PI,
    a = s * Math.PI / 2,
    n = .879 - r * .366;
  return [-1.34 - (.55 - r * .805) * Math.cos(a) + r * .39, n * Math.sin(a) * Math.cos(o), -n * Math.sin(a) * .965 * Math.sin(o)];
}
function Tv() {
  const e = [Ye(85, 42, (s, r) => z1(s, r, 0), !0), Ye(85, 42, (s, r) => z1(s, r, .041))];
  for (const s of [0, 1]) e.push(Ye(1, 42, (r, o) => z1(s, o, r * .041), s === 1));
  return ce(e.map(s => ze(s, "#a9d0cc")));
}
function Ul(e, s) {
  const r = Math.atan2(-s / .965, e),
    o = Math.PI - Math.asin(Math.min(.999, Math.hypot(e, s / .965) / 1.386)),
    a = .046 * Math.exp(-((o - 3.01) ** 2) / .007) * Math.exp(-((r - 1.2) ** 2) / .12);
  return [Dp(Math.hypot(e, s / .965)) + a - .014, e, s];
}
const Vd = Ul(-.23, -.51);
function zv() {
  const e = [];
  for (let o = 0; o < 5; o++) {
    const a = [-.63, .32, 1.17, 2.11, 2.75][o],
      n = Vd,
      i = Array.from({
        length: 13
      }, (l, c) => {
        const d = c / 12,
          u = d * (.46 + .19 * Fe(o));
        return Ul(n[1] + Math.sin(a + .18 * d) * u, Math.min(-.075, n[2] + Math.cos(a - .25 * d) * u));
      });
    e.push(Ie(i, l => .026 * (1 - .84 * l), o % 2 ? "#9e4e49" : "#b06555", 42, 10));
    for (const l of [-1, 1]) {
      const c = i[6 + +(l === 1) * 2];
      e.push(Ie(Array.from({
        length: 8
      }, (d, u) => {
        const h = u / 7,
          m = .24 * h;
        return Ul(c[1] + Math.sin(a + l * .65) * m, Math.min(-.065, c[2] + Math.cos(a + l * .65) * m));
      }), d => .014 * (1 - .85 * d), "#ac574d", 26, 7));
    }
  }
  const s = Se(Vd, [.085, .14, .1], "#e5ad78", 3, {
      detail: 28
    }),
    r = ze(Ye(45, 16, (o, a) => {
      const n = o * Ke,
        i = .093 * a,
        l = Ul(.065 + i * Math.cos(n), -.174 + i * Math.sin(n));
      return l[0] += .01, l;
    }), "#a36c54");
  return {
    vessels: ce(e),
    disc: s,
    fovea: r
  };
}
function Nv() {
  const e = (p, g) => {
      const b = p * Ke,
        v = .292 + (.579 + .014 * Math.sin(7 * b)) * g;
      return [-1.39 + .057 * g + .026 * Math.sin(Math.PI * g) + .008 * Math.sin(b * 19) * Math.sin(g * Math.PI), v * Math.cos(b), v * Math.sin(b)];
    },
    s = Ye(152, 25, e),
    r = [],
    o = s.getAttribute("uv"),
    a = new B(),
    n = new B("#393b31"),
    i = new B("#876b43"),
    l = new B("#737450");
  for (let p = 0; p < o.count; p++) {
    const g = o.getX(p) * Ke,
      b = o.getY(p),
      v = .5 + .22 * Math.cos(g * 48 + b * 7) + .12 * Math.sin(g * 91 + b * 9) + .09 * Math.cos(g * 13 - b * 16);
    a.copy(n).lerp(b < .36 ? i : l, v).multiplyScalar(.89 + .17 * Math.sin(b * Math.PI)), r.push(a.r, a.g, a.b);
  }
  s.setAttribute("color", new re(r, 3));
  const c = Ie(Array.from({
      length: 63
    }, (p, g) => e(g / 62, 0)), () => .012, "#504632", 102, 10),
    d = m2(0),
    u = m2(1);
  N1(d, u);
  const h = f2(0),
    m = f2(1);
  N1(h.ciliary, m.ciliary), N1(h.zonules, m.zonules);
  const f = [Vd, [1.74, -.29, -.62], [2.08, -.42, -.72], [2.51, -.46, -.82]],
    x = Array.from({
      length: 12
    }, (p, g) => {
      const b = g * 2.39996,
        v = .135 * Math.sqrt((g + .5) / 12),
        M = f.map(([S, P, A]) => [S + .015, P + v * Math.cos(b), A + v * Math.sin(b)]);
      return Ie(M, S => .024 + .009 * S, "#c7a27c", 34, 7);
    });
  return {
    sclera: T1("#ddcfb6", R1, 0, .067),
    choroid: T1("#784846", R1 + .06, .067, .099),
    retina: T1("#ce8d6d", R1 + .25, .099, .124),
    ...zv(),
    lens: d,
    cornea: Tv(),
    iris: ce([s, c]),
    ciliary: h.ciliary,
    zonules: h.zonules,
    nerve: ce([nr(f, p => [.19 - .024 * p, .167 - .01 * p], "#c4a180", {
      wall: .17
    }), ...x])
  };
}
function N1(e, s) {
  e.morphAttributes.position = [s.getAttribute("position")], e.morphAttributes.normal = [s.getAttribute("normal")], s.dispose();
}
function m2(e) {
  const {
    radius: s,
    front: r,
    back: o
  } = lh(e);
  return ze(Ye(92, 64, (a, n) => {
    const i = a * Ke,
      l = n * Math.PI,
      c = Math.cos(l),
      d = s * Math.sin(l);
    return [pc + c * (c < 0 ? r : o), d * Math.cos(i), d * Math.sin(i)];
  }, !0), "#d1d9c9");
}
function f2(e) {
  const {
      radius: s
    } = lh(e),
    r = [],
    o = [],
    a = .755 - .048 * e;
  for (let n = 0; n < 45; n++) {
    const i = (n + .5) / 45 * Math.PI,
      l = Math.cos(i),
      c = -Math.sin(i),
      d = .009 * Math.sin(n * 2.13);
    r.push(Ie([[-1.01, .96 * l, .96 * c], [-1.17, .88 * l, .88 * c], [-1.11, (a + d) * l, (a + d) * c]], u => .027 + .018 * Math.sin(Math.PI * u), "#84423b", 14, 8));
    for (const u of [-.037, .028]) {
      const h = s + (a - s) * .56;
      o.push(Ie([[-1.11, (a + d) * l, (a + d) * c], [-1.08, h * l, h * c + .022 * e], [pc + u, s * .989 * l, s * .989 * c]], () => .0038, "#d8c5a4", 11, 5));
    }
  }
  return {
    ciliary: ce(r),
    zonules: ce(o)
  };
}
function By({
  near: e
}) {
  const s = j.useMemo(() => Rv(e ? 1 : 0), [e]);
  return t.jsxs(t.Fragment, {
    children: [s.flatMap((r, o) => r.map((a, n) => a.length > 0 && t.jsx(q, {
      points: a,
      color: o === 0 ? "#edb976" : "#8bcad4",
      lineWidth: n === 1 ? 1.8 : .9,
      transparent: !0,
      opacity: n === 1 ? .88 : .42,
      depthWrite: !1
    }, o * 3 + n))), s.map((r, o) => {
      const a = r[1].at(-1);
      return a ? t.jsxs("mesh", {
        position: [a[0] - .012, a[1], a[2]],
        userData: {
          excludeJuniorAO: !0
        },
        children: [t.jsx("sphereGeometry", {
          args: [.026, 12, 8]
        }), t.jsx("meshBasicMaterial", {
          color: o === 0 ? "#ffd097" : "#a2e4ee",
          toneMapped: !1
        })]
      }, o) : null;
    })]
  });
}
function $y({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(Nv, []),
    a = uh(),
    n = e.spread / 100,
    i = e.eyeNear === 1,
    l = j.useRef(null),
    c = j.useRef(null),
    d = j.useRef(null),
    u = j.useRef(0),
    h = j.useRef(null),
    m = j.useRef(n);
  oe((x, p) => {
    u.current = Ce.damp(u.current, i ? 1 : 0, 11, Math.min(.05, p)), m.current = Ce.damp(m.current, n, 13, Math.min(.05, p)), h.current && (h.current.visible = m.current < .014 && Math.abs(u.current - Number(i)) < .036);
    for (const g of [l, c, d]) {
      const b = g.current?.morphTargetInfluences;
      b && (b[0] = u.current);
    }
  });
  const f = x => r("part", x);
  return t.jsxs("group", {
    position: [.05, 2.59, 0],
    rotation: [0, .045, .03],
    children: [t.jsxs(et, {
      at: [n * .29, 0, -n * .52],
      children: [t.jsx(pe, {
        geometry: o.sclera,
        material: a.sclera
      }), t.jsx(pe, {
        geometry: o.choroid,
        material: a.uvea
      }), t.jsx(pe, {
        geometry: o.retina,
        material: a.retina,
        onClick: () => f(3)
      }), t.jsx(pe, {
        geometry: o.vessels,
        material: a.vessel,
        detail: !0
      }), t.jsx(pe, {
        geometry: o.disc,
        material: a.nerve,
        onClick: () => f(4)
      }), t.jsx(pe, {
        geometry: o.fovea,
        material: a.retina,
        detail: !0,
        onClick: () => f(3)
      }), t.jsx(pe, {
        geometry: o.nerve,
        material: a.nerve,
        onClick: () => f(4)
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [.34, 1.64, -.17],
          children: "巩膜 / 脉络膜 / 视网膜"
        }), t.jsx(y, {
          at: [2.16, -.74, -.46],
          children: "视神经"
        }), e.part === 3 && t.jsx(y, {
          at: [1.67, .42, -.12],
          children: "黄斑区 · 中央凹"
        }), e.part === 4 && t.jsx(y, {
          at: [1.64, -.29, -.46],
          children: "视盘 · 视神经出眼处"
        })]
      })]
    }), t.jsxs(et, {
      at: [-n * .79, 0, n * .09],
      children: [t.jsx(pe, {
        geometry: o.cornea,
        material: a.cornea,
        onClick: () => f(1)
      }), t.jsx(pe, {
        geometry: o.iris,
        material: a.iris,
        onClick: () => f(1)
      }), t.jsx(bs, {
        show: s,
        at: [-1.91, .99, .09],
        text: "角膜 / 虹膜 / 瞳孔"
      })]
    }), t.jsxs(et, {
      at: [-n * .27, 0, n * .23],
      children: [t.jsx(pe, {
        geometry: o.ciliary,
        material: a.uvea,
        meshRef: c
      }), t.jsx(pe, {
        geometry: o.zonules,
        material: a.nerve,
        meshRef: d,
        detail: !0
      }), t.jsx(pe, {
        geometry: o.lens,
        material: a.lens,
        meshRef: l,
        onClick: () => f(2)
      }), t.jsx(bs, {
        show: s,
        at: [-1.04, -.88, .08],
        text: e.part === 2 ? "睫状体 · 悬韧带 · 晶状体" : "晶状体"
      })]
    }), s && n === 0 && t.jsx("group", {
      ref: h,
      children: t.jsx(By, {
        near: i
      })
    }), s && t.jsxs(jc, {
      note: n === 0 ? "蓝 / 金光束 · 对照物点和倒像" : void 0,
      children: [t.jsx(va, {
        onClick: () => r("eyeNear", i ? 0 : 1),
        children: i ? "切换看远" : "切换看近"
      }), t.jsx(va, {
        onClick: () => f(e.part % 4 + 1),
        children: "观察下一结构"
      })]
    })]
  });
}
const Scene = $y;

export { Scene };
export default Scene;
