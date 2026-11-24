// 3D 交互场景组件：关节的结构 (bio-joint)
import { $0, B, Ce, Eu, Fr, I, Ke, Xe, Ye, _i, ae, j, oe, ps, ql, re, t, y, ys } from "../../../_shared/runtime.js";

function _1(e, s, r) {
  const o = e.getAttribute("position"),
    a = e.getAttribute("normal"),
    n = e.index,
    i = P => [o.getX(P), o.getY(P), o.getZ(P)],
    l = P => [a.getX(P), a.getY(P), a.getZ(P)],
    c = Float32Array.from({
      length: o.count
    }, (P, A) => s(i(A), l(A))),
    d = [],
    u = [],
    h = [],
    m = [],
    f = new Map(),
    x = new Map();
  function p(P, A) {
    const T = Math.min(P, A) * o.count + Math.max(P, A),
      F = x.get(T);
    if (F !== void 0) return F;
    const _ = i(P),
      z = i(A),
      L = l(P),
      $ = l(A),
      H = P === A ? 0 : c[P] / (c[P] - c[A]),
      X = _.map((xe, We) => xe + (z[We] - xe) * H),
      le = L.map((xe, We) => xe + ($[We] - xe) * H),
      ie = d.length;
    return d.push(X), u.push(new I(...le).normalize().toArray()), h.push(P === A ? Ce.lerp(.009, r(X, le), Ce.smoothstep(c[P], 0, .088)) : .009), x.set(T, ie), ie;
  }
  for (let P = 0; P < n.count; P += 3) {
    const A = [n.getX(P), n.getX(P + 1), n.getX(P + 2)];
    if (A.every(F => c[F] < 0)) continue;
    const T = [];
    for (let F = 0; F < 3; F++) {
      const _ = A[F],
        z = A[(F + 1) % 3],
        L = c[_] >= 0;
      L && T.push(p(_, _)), L !== c[z] >= 0 && T.push(p(_, z));
    }
    for (let F = 1; F < T.length - 1; F++) m.push(T[0], T[F], T[F + 1]);
    for (let F = 0; F < T.length; F++) {
      const _ = T[F],
        z = T[(F + 1) % T.length],
        L = Math.min(_, z) + ":" + Math.max(_, z);
      f.has(L) ? f.delete(L) : f.set(L, [_, z]);
    }
  }
  const g = d.length,
    b = [],
    v = [];
  for (const P of [1, 0]) for (let A = 0; A < g; A++) {
    const T = P ? h[A] : -.006;
    b.push(...d[A].map((F, _) => F + u[A][_] * T)), v.push(...u[A].map(F => P ? F : -F));
  }
  const M = m.slice();
  for (let P = 0; P < m.length; P += 3) M.push(m[P] + g, m[P + 2] + g, m[P + 1] + g);
  for (const [P, A] of f.values()) {
    const T = new I(...d[P]),
      F = new I(...d[A]),
      _ = new I(...u[P]),
      z = F.sub(T).cross(_).normalize().toArray(),
      L = b.length / 3;
    for (const $ of [P, A, P + g, A + g]) b.push(...b.slice($ * 3, $ * 3 + 3)), v.push(...z);
    M.push(L, L + 2, L + 1, L + 1, L + 2, L + 3);
  }
  const S = new Xe();
  return S.setAttribute("position", new re(b, 3)), S.setAttribute("normal", new re(v, 3)), S.setIndex(M), {
    geometry: S,
    contact: b.slice(0, g * 3)
  };
}
const {
  lerp: $l,
  smoothstep: Us
} = Ce;
const Ut = (e, s) => Math.exp(-((e / s) ** 2));
function sn(e, s, r) {
  const o = Math.max(0, r - Math.abs(e - s)) / r;
  return Math.min(e, s) - o * o * r * .25;
}
function ma(e, s, r, o, a, n) {
  return (Math.hypot(e / o, s / a, r / n) - 1) * Math.min(o, a, n);
}
function o5(e, s) {
  let r = 1;
  for (; r < e.length - 1 && s > e[r][0];) r++;
  const o = e[r - 1],
    a = e[r],
    n = e[Math.max(0, r - 2)],
    i = e[Math.min(e.length - 1, r + 1)],
    l = a[0] - o[0],
    c = Ce.clamp((s - o[0]) / l, 0, 1),
    d = c * c,
    u = d * c,
    h = m => {
      const f = (a[m] - n[m]) / (a[0] - n[0]),
        x = (i[m] - o[m]) / (i[0] - o[0]);
      return (2 * u - 3 * d + 1) * o[m] + (u - 2 * d + c) * f * l + (-2 * u + 3 * d) * a[m] + (u - d) * x * l;
    };
  return [h(1), h(2), Math.max(.025, h(3)), Math.max(.025, h(4))];
}
const a5 = [[.09, -.025, -.02, .67, .4], [.4, -.035, -.045, .78, .49], [.76, -.08, -.055, .65, .49], [1.15, -.12, -.075, .47, .38], [1.67, -.17, -.06, .39, .32], [2.3, -.18, -.005, .38, .31]];
const n5 = [[-2.32, -.11, -.11, .37, .31], [-1.81, -.06, -.14, .36, .33], [-1.42, -.01, -.1, .43, .38], [-1.01, 0, -.05, .55, .45], [-.6, .015, -.025, .69, .51], [-.24, .022, -.03, .88, .62], [.18, .025, -.045, .91, .66]];
const i5 = [[-2.32, .61, -.34, .13, .135], [-1.78, .64, -.34, .12, .13], [-1.32, .69, -.36, .135, .133], [-.88, .74, -.38, .15, .14], [-.61, .83, -.39, .207, .192], [-.45, .89, -.38, .219, .2], [-.28, .88, -.4, .127, .128], [-.21, .88, -.405, .041, .043]];
const xy = 2.3;
const hh = -2.32;
const py = [-.018, -.302, .014];
const gy = [.006, -.61, .626];
function mh(e, s, r, o, a) {
  const [n, i, l, c] = o5(o, s),
    d = (e - n) / l,
    u = (r - i) / c,
    h = Math.atan2(u, d);
  return (Math.pow(Math.abs(d) ** a + Math.abs(u) ** a, 1 / a) - 1 - .037 * Math.sin(h * 3 + s * .72) - .017 * Math.cos(h * 5 - s * 1.8)) * Math.min(l, c);
}
const l5 = (e, s, r) => s + .095 * e + .34 * r - xy;
function Xc(e, s, r) {
  const o = ma(e + .456 + .024 * r, s + .034, r + .065, .469, .648, .683),
    a = ma(e - .461 + .017 * r, s + .003, r + .054, .435, .61, .673),
    n = Math.max(mh(e, s, r, a5, 2.25), .09 - s),
    i = ma(e + .222, s - .278, r - .394, .352, .545, .356),
    l = ma(e - .253, s - .301, r - .426, .365, .574, .368),
    c = sn(sn(n, o, .22), a, .23),
    d = sn(c, sn(i, l, .16), .18),
    u = ma(e - .027, s + .4, r + .45, .22, .66, .62),
    h = .154 * Ut(e - .021, .118) * Us(r, .49, .76) * Us(s, -.48, -.18) * (1 - Us(s, .64, 1.01));
  return Math.max(Math.max(d + h, -u), l5(e, s, r));
}
function Zc(e, s) {
  const r = -.029 * Ut(e + .455, .28) * Ut(s - .024, .4) - .018 * Ut(e - .455, .3) * Ut(s + .034, .39),
    o = .138 * (.84 * Ut(e + .105, .085) * Ut(s + .033, .156) + .67 * Ut(e - .108, .079) * Ut(s - .047, .148)),
    a = .094 * Ut(e, .131) * Us(-s, .38, .65);
  return .004 - .068 * s - .06 * s * s + r + o - a + .012 * Math.sin(e * 3.9 + s * 2.3);
}
function jy(e, s, r) {
  const o = mh(e, s, r, n5, 2.48),
    a = ma(e + .007, s + .607, r - .473, .213, .334, .175),
    n = ma(e - .043, s + 1.37, r - .272, .167, .77, .105),
    i = Math.max(sn(sn(o, a, .099), n, .073), s - Zc(e, r));
  return Math.max(i, hh - s);
}
function by(e, s, r) {
  return Math.max(mh(e, s, r, i5, 2.34), s + .21, hh - s);
}
function vy(e, s, r) {
  const o = $l(.59, 1, Us(s, -.32, .125)),
    a = .318 * o,
    n = .052 * Ut(e + .036, .112) * Us(-r, .025, .135),
    i = ma(e + .028 * s, s - .017, r + n, a, .334, .168 + .022 * Ut(e - .1, .17));
  return Math.max(i, -.319 - s);
}
const yy = ([e, s, r], [, o, a]) => {
  const n = .07 + .16 * Ut(r - .31, .32) - .14 * Us(Math.abs(e), .62, .93) + .035 * Math.sin(r * 5 + e * 2),
    i = Math.min(n - s, .95 - Math.abs(e), .57 - o),
    l = .79 - .22 * Us(Math.abs(e), .3, .62) + .038 * Math.sin(e * 8),
    c = Math.min(r - .47, l - s, .66 - Math.abs(e), a - .12);
  return -sn(-i, -c, .134);
};
function c5(e, s) {
  const r = Math.hypot((Math.abs(e) - .469) / .426, (s + .036) / .59);
  return Math.min(1 - r, Math.abs(e) - .145);
}
function yl(e, s) {
  const r = e.getAttribute("position"),
    o = e.getAttribute("normal"),
    a = new Float32Array(r.count * 3),
    n = new Float32Array(r.count),
    i = new B("#d5bda3"),
    l = new B("#a98270"),
    c = new B("#e3c6aa"),
    d = new B("#a4775e"),
    u = new B();
  for (let h = 0; h < r.count; h++) {
    const m = r.getX(h),
      f = r.getY(h),
      x = r.getZ(h);
    if (s === "femur" ? l5(m, f, x) > -.016 && o.getY(h) > .82 : s !== "patella" && f < hh + .018 && o.getY(h) < -.8) {
      const g = s === "femur" ? a5 : s === "tibia" ? n5 : i5,
        [b, v, M, S] = o5(g, f),
        P = Math.hypot((m - b) / M, (x - v) / S);
      u.copy(d).lerp(c, Us(P + .034 * Math.sin(m * 29 + x * 11), .7, .89)), n[h] = 1 - Us(P, .73, .94);
    } else {
      const g = s === "tibia" ? Ut(f + .65, .3) * Ut(m, .23) * Us(x, .35, .63) : Ut(f - .18, .37) * Us(Math.abs(m), .48, .89),
        b = .17 + .13 * Math.sin(f * 1.7 + x * 3 - m * 2) + .12 * Ut(f + .23, .51) + .17 * g;
      u.copy(i).lerp(l, b);
    }
    u.multiplyScalar(.94 + .041 * Math.sin(m * 14 + f * 8) * Math.sin(x * 9 - f * 3) + .014 * Math.cos(x * 19 + m * 14)), u.toArray(a, h * 3);
  }
  return e.setAttribute("color", new re(a, 3)), e.setAttribute("boneCut", new re(n, 1)), e;
}
function My(e) {
  const s = .025 + .023 * (e - .3);
  let r = .4,
    o = 1.02;
  for (let a = 0; a < 19; a++) {
    const n = (r + o) * .5;
    Xc(s, e, n) < 0 ? r = n : o = n;
  }
  return [s, e, (r + o) * .5];
}
function wy() {
  const e = yl($0(Xc, [-1.05, -.81, -.86], [1.03, 2.6, .89], .026), "femur"),
    s = yl($0(jy, [-1.02, -2.42, -.83], [1.04, .24, .81], .028), "tibia"),
    r = yl($0(by, [.36, -2.42, -.67], [1.21, -.14, -.09], .021), "fibula"),
    o = yl($0(vy, [-.38, -.37, -.28], [.39, .4, .23], .017), "patella"),
    a = _1(e, yy, ([l, c]) => .022 + .027 * Ut(l, .61) * Ut(c - .23, .48)),
    n = _1(s, ([l,, c], [, d]) => Math.min(d - .65, c5(l, c)), ([l,, c]) => .029 + .006 * Ut(l, .64) + .002 * c),
    i = _1(o, ([l, c, d], [,, u]) => Math.min(-u - .49, -d - .069, c + .23, .275 - Math.abs(l)), () => .028);
  return {
    meshes: {
      femur: e,
      tibia: s,
      fibula: r,
      patella: o,
      condyles: a.geometry,
      plateau: n.geometry,
      patellar: i.geometry
    },
    contact: a.contact,
    patellarSurface: i.contact
  };
}
function Sy(e, s) {
  if (Math.abs(e) > .88 || s < -.62 || s > .55) return -1 / 0;
  const r = c5(e, s);
  return r < 0 && Math.abs(e) > .23 ? -1 / 0 : Zc(e, s) + (r >= 0 ? .028 + .007 * Ut(e, .64) : 0);
}
function d5(e, s, r, o, a) {
  const n = (s * 2 - 1) * (e < 0 ? 2.05 : 2.56) + .07,
    i = Math.pow(Math.sin(s * Math.PI), .49),
    l = (e < 0 ? .161 : .183) * i + .024,
    c = 1 - Us(Math.min(s, 1 - s), 0, .17),
    d = $l(.437 + .422 * Math.cos(n), s < .5 ? .126 : .17, c),
    u = $l(.015 + (e < 0 ? .527 : .464) * Math.sin(n), s < .5 ? -.352 : .287, c),
    h = Ke * r,
    m = l * (.5 + .5 * Math.cos(h)),
    f = e * (d - m * Math.cos(n)),
    x = u - m * Math.sin(n) - i * o * (e < 0 ? .043 : .077),
    g = .01 + (.081 + .022 * Math.sin(n - .43) ** 2) * i * (.95 - .13 * o) * Math.pow(1 - m / l, 1.17);
  return [f, Zc(f, x) + $l(.031, .004, c) + g * Us(Math.sin(h), -.65, .74) + a * .078, x];
}
function C2(e) {
  const s = Ye(32, 92, (a, n) => d5(e, n, a, 0, 0), e === 1),
    r = Array.from(s.index.array),
    o = 3036;
  for (let a = 1; a < 31; a++) r.push(...(e === 1 ? [0, a, a + 1, o, o + a + 1, o + a] : [0, a + 1, a, o, o + a, o + a + 1]));
  return s.setIndex(r), s.computeVertexNormals(), s;
}
function Cy(e, s, r, o) {
  const a = e.getAttribute("position"),
    n = e.getAttribute("uv");
  for (let i = 0; i < a.count; i++) a.setXYZ(i, ...d5(s, n.getY(i), n.getX(i), r, o));
  a.needsUpdate = !0, e.computeVertexNormals(), e.computeBoundingSphere();
}
function Py(e, [s, r, o]) {
  return new I(e(s + .007, r, o) - e(s - .007, r, o), e(s, r + .007, o) - e(s, r - .007, o), e(s, r, o + .007) - e(s, r, o - .007)).normalize();
}
const ky = Math.PI / 3;
const qc = e => Ce.clamp(e / ky, 0, 1);
function u5(e, s) {
  return s.setFromEuler(new _i(-e, .073 * qc(e), 0, "YXZ"));
}
function h5(e) {
  return .078 - .282 * (.66 * e + .34 * e * e);
}
function m5(e) {
  const s = My(.654 - .86 * e + .116 * e * e),
    r = Py(Xc, s),
    o = new ys().setFromEuler(new _i(Math.atan2(-r.y, r.z), -.07 + .11 * e, -.045, "YXZ"));
  return {
    origin: s,
    normal: r,
    rotation: o
  };
}
function Ay(e, s) {
  const r = new ys(),
    o = new I();
  return Array.from({
    length: 61
  }, (a, n) => {
    const i = n / 60,
      l = Ce.degToRad(n),
      c = h5(i);
    u5(l, r);
    let d = -1 / 0;
    for (let g = 0; g < e.length; g += 3) o.set(e[g], e[g + 1], e[g + 2]).applyQuaternion(r), !(o.y > .14) && (d = Math.max(d, Sy(o.x, o.z + c) - o.y));
    const {
        origin: u,
        normal: h,
        rotation: m
      } = m5(i),
      f = [];
    for (let g = 0; g < s.length; g += 3) o.fromArray(s, g).applyQuaternion(m), f.push(o.x + u[0], o.y + u[1], o.z + u[2]);
    let x = .19,
      p = .54;
    for (let g = 0; g < 10; g++) {
      const b = (x + p) * .5;
      let v = 1 / 0;
      for (let M = 0; M < f.length; M += 3) v = Math.min(v, Xc(f[M] + h.x * b, f[M + 1] + h.y * b, f[M + 2] + h.z * b));
      v < .027 ? x = b : p = b;
    }
    return {
      bearing: d + .012,
      patellarClearance: p
    };
  });
}
function Fy() {
  return {
    femur: new I(),
    femurRotation: new ys(),
    patella: new I(),
    patellaRotation: new ys()
  };
}
function Iy(e, s, r, o) {
  const a = qc(s),
    n = a * 60,
    i = Math.min(59, Math.floor(n)),
    l = o[i],
    c = o[i + 1],
    d = n - i;
  u5(s, e.femurRotation), e.femur.set(0, Ce.lerp(l.bearing, c.bearing, d) + r * .16, h5(a));
  const {
      origin: u,
      normal: h,
      rotation: m
    } = m5(a),
    f = Ce.lerp(l.patellarClearance, c.patellarClearance, d);
  return e.patella.set(...u).addScaledVector(h, f).applyQuaternion(e.femurRotation).add(e.femur), e.patella.x += .36 * r, e.patella.z += .23 * r, e.patellaRotation.copy(m).premultiply(e.femurRotation), e;
}
const P2 = (e, s) => [e, Zc(e, s) - .006, s];
const fh = {
  acl: {
    name: "前交叉韧带",
    top: [.242, -.171, -.43],
    bottom: P2(.062, .235),
    guide: [1, 0, .05],
    width: .076,
    depth: .048,
    bow: [.02, -.008, .047],
    relax: .027
  },
  pcl: {
    name: "后交叉韧带",
    top: [-.111, -.124, -.035],
    bottom: P2(-.066, -.6),
    guide: [1, 0, -.15],
    width: .092,
    depth: .056,
    bow: [-.023, -.015, -.077],
    relax: -.029
  },
  mcl: {
    name: "内侧副韧带",
    top: [-.89, .187, -.181],
    bottom: [-.49, -1.11, .14],
    guide: [0, .05, 1],
    width: .152,
    depth: .03,
    bow: [-.203, -.033, .029],
    relax: .072
  },
  lcl: {
    name: "外侧副韧带",
    top: [.872, .146, -.211],
    bottom: [.994, -.436, -.409],
    guide: [.22, 0, 1],
    width: .059,
    depth: .049,
    bow: [.069, -.022, -.012],
    relax: .062
  },
  patellarLigament: {
    name: "髌韧带",
    top: py,
    bottom: gy,
    guide: [1, 0, 0],
    width: .155,
    depth: .033,
    bow: [0, -.017, .087],
    relax: -.018
  }
};
const k2 = Object.keys(fh);
function Ey() {
  const e = Ye(22, 41, () => [0, 0, 0]);
  return e.getAttribute("position").setUsage(ql), e.getAttribute("normal").setUsage(ql), e;
}
const G1 = new I();
const A2 = new I();
const U1 = new I();
const F2 = new I();
const B1 = new I();
const Ml = new I();
const wl = new I();
const $1 = new I();
const H1 = new I();
const ra = new I();
function _y(e, s, r, o) {
  const a = fh[s],
    n = s === "patellarLigament";
  G1.fromArray(a.top).applyQuaternion(n ? r.patellaRotation : r.femurRotation).add(n ? r.patella : r.femur), A2.fromArray(a.bottom);
  const i = qc(o),
    l = 1 + Math.abs(a.relax) * i;
  U1.subVectors(A2, G1), B1.set(...a.bow).multiplyScalar(1 + Math.sign(a.relax) * .48 * i), H1.set(...a.guide).normalize();
  const c = e.getAttribute("position"),
    d = e.getAttribute("normal"),
    u = e.getAttribute("uv");
  for (let h = 0; h < c.count; h++) {
    const m = u.getY(h),
      f = Ke * u.getX(h);
    h % 23 === 0 && (F2.copy(G1).addScaledVector(U1, m).addScaledVector(B1, 4 * m * (1 - m)), Ml.copy(U1).addScaledVector(B1, 4 - 8 * m).normalize(), wl.copy(H1).addScaledVector(Ml, -H1.dot(Ml)).normalize(), $1.crossVectors(Ml, wl));
    const x = (.84 + .16 * Math.cos(Ke * m)) * (1 + .028 * Math.sin(8 * f + m * 5) * Math.sin(Math.PI * m)),
      p = a.width * x / l,
      g = a.depth * x / l,
      b = Math.cos(f),
      v = Math.sin(f);
    ra.copy(F2).addScaledVector(wl, p * b).addScaledVector($1, g * v), c.setXYZ(h, ra.x, ra.y, ra.z), ra.copy(wl).multiplyScalar(b / p).addScaledVector($1, v / g).normalize(), d.setXYZ(h, ra.x, ra.y, ra.z);
  }
  c.needsUpdate = !0, d.needsUpdate = !0, e.computeBoundingSphere();
}
const Oy = e => Ce.lerp(-.18, Math.PI + .2, e);
function W1(e, s, r) {
  const o = Oy(e),
    a = Math.sin(o),
    n = Math.cos(o),
    i = Math.sin(s * Math.PI),
    l = -.51 + 1.6 * s + .059 * Math.cos(o * 3) - .074 * (1 - i) * Math.sin(o),
    c = .02 * Math.sin(o * 23 + s * 3) * (.5 + .5 * i) + .008 * Math.sin(o * 45 - s * 5),
    d = n * (.72 + .273 * i + c + r),
    u = -a * (.54 + .295 * i + c + r) - .12 + .095 * Math.cos(s * Math.PI);
  return [d, l, u];
}
function Ry() {
  const e = Ye(100, 49, (o, a) => W1(o, a, .038)),
    s = Ye(100, 49, (o, a) => W1(o, a, .005), !0),
    r = o => Ye(5, 49, (a, n) => W1(o, n, .005 + .033 * a), o === 0);
  return {
    outer: e,
    lining: s,
    rimMedial: r(1),
    rimLateral: r(0)
  };
}
const $a = new I();
const Sl = new I();
function Ty(e, s, r, o) {
  const a = e.getAttribute("position");
  for (let n = 0; n < a.count; n++) {
    $a.fromArray(s, n * 3);
    const i = Ce.smoothstep($a.y, -.35, 1.12);
    Sl.copy($a), Sl.y -= o, Sl.applyQuaternion(r.femurRotation).add(r.femur), $a.lerp(Sl, i), a.setXYZ(n, $a.x, $a.y, $a.z);
  }
  a.needsUpdate = !0, e.computeVertexNormals(), e.computeBoundingSphere();
}
const zy = `
  float grain = kneeWave(local.x*44.0+local.y*28.0+sin(local.z*18.0)) * kneeWave(local.z*51.0-local.y*36.0);
  float pores = kneeWave(local.x*96.0+sin(local.z*57.0)*1.7)*kneeWave(local.z*93.0+sin(local.x*46.0)*1.5);
  float lamella = kneeWave(length(local.xz-vec2(.02,-.03))*91.0);
  float shade = .028*grain + cutWeight*(.06*lamella-.28*max(0.0,pores));
  float relief = .00082*grain + cutWeight*(.0016*pores+.00072*lamella);
`;
const I2 = `
  float cloudy = sin(local.x*8.2+sin(local.z*12.1)) * sin(local.y*7.6-local.z*11.0);
  float grain = kneeWave(local.x*56.0+local.y*72.0)*kneeWave(local.z*64.0-local.y*36.0);
  float shade = .071*cloudy + .019*grain;
  float relief = .00023*grain;
`;
const Ha = `
  float bundles = kneeWave(kneeUV.x*226.1947+1.9*sin(kneeUV.y*8.0)+.62*sin(kneeUV.y*23.0));
  float fibrils = kneeWave(kneeUV.x*471.2389+.85*sin(kneeUV.y*17.0));
  float crimp = kneeWave(kneeUV.y*152.0+kneeUV.x*37.6991);
  float shade = .106*bundles + .045*fibrils + .027*crimp;
  float relief = .0010*bundles + .00042*fibrils + .00026*crimp;
`;
function to(e, s, r, o = !1, a = !1, n = .04) {
  const i = new ps({
    metalness: 0,
    ior: 1.4,
    envMapIntensity: .75,
    ...s
  });
  return i.onBeforeCompile = l => {
    l.vertexShader = l.vertexShader.replace("#include <common>", `#include <common>
   varying vec3 kneeLocal;
   ${o ? "varying vec2 kneeUV;" : ""}
   ${a ? "attribute float boneCut; varying float cutWeight;" : ""}
  `).replace("#include <begin_vertex>", `#include <begin_vertex>
   kneeLocal = position;
   ${o ? "kneeUV = uv;" : ""}
   ${a ? "cutWeight = boneCut;" : ""}
  `), l.fragmentShader = l.fragmentShader.replace("#include <common>", `#include <common>
   varying vec3 kneeLocal;
   ${o ? "varying vec2 kneeUV;" : ""}
   ${a ? "varying float cutWeight;" : ""}
   float kneeWave(float phase) { return sin(phase)*exp(-0.32*pow(fwidth(phase),2.0)); }
  `).replace("#include <color_fragment>", `#include <color_fragment>
   vec3 local = kneeLocal;
   ${r}
   diffuseColor.rgb *= 1.0 + shade;
  `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
   roughnessFactor = clamp(roughnessFactor-.25*shade,.24,.88);
  `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
   vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
   vec3 rx = cross(sy,normal), ry = cross(normal,sx);
   float det = dot(sx,rx);
   normal = normalize(max(abs(det),1e-8)*normal-sign(det)*(dFdx(relief)*rx+dFdy(relief)*ry));
  `).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `
   vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
   float wrap = pow(1.0-abs(dot(normal,geometryViewDir)),2.5);
   outgoingLight += diffuseColor.rgb * (0.012+${n.toFixed(3)}*wrap);
  `);
  }, i.customProgramCacheKey = () => `knee-anatomy-r180-${e}`, i;
}
function V1(e, s) {
  const r = e.clone();
  return r.onBeforeCompile = e.onBeforeCompile, r.customProgramCacheKey = e.customProgramCacheKey, r.opacity = s, r.transparent = !0, r.depthWrite = !1, r.side = Eu, r;
}
function Ny() {
  const e = to("bone", {
      vertexColors: !0,
      roughness: .68,
      specularIntensity: .34
    }, zy, !1, !0, .045),
    s = to("cartilage", {
      color: "#c4c6b8",
      roughness: .37,
      specularIntensity: .48,
      clearcoat: .13,
      clearcoatRoughness: .4
    }, I2),
    r = to("ligament", {
      color: "#cba98d",
      roughness: .53,
      specularIntensity: .41,
      side: ae
    }, Ha, !0);
  return {
    bone: e,
    cartilage: s,
    ligament: r,
    boneContext: V1(e, .28),
    cartilageContext: V1(s, .18),
    ligamentContext: V1(r, .26),
    ligamentActive: to("ligament", {
      color: "#f1cf9d",
      roughness: .53,
      specularIntensity: .41,
      side: ae
    }, Ha, !0),
    medialMeniscus: to("meniscus", {
      color: "#b89581",
      roughness: .51,
      specularIntensity: .35,
      side: ae
    }, Ha, !0),
    lateralMeniscus: to("meniscus", {
      color: "#c2a38c",
      roughness: .52,
      specularIntensity: .35,
      side: ae
    }, Ha, !0),
    patellarLigament: to("ligament", {
      color: "#d3b59b",
      roughness: .55,
      specularIntensity: .39,
      side: ae
    }, Ha, !0),
    capsule: to("capsule", {
      color: "#a75e56",
      roughness: .65,
      specularIntensity: .29,
      opacity: .48,
      transparent: !0,
      depthWrite: !1,
      side: ae
    }, Ha, !0, !1, .064),
    synovium: to("synovium", {
      color: "#b27268",
      roughness: .49,
      specularIntensity: .38,
      opacity: .4,
      transparent: !0,
      depthWrite: !1,
      side: Eu
    }, I2, !1, !1, .055),
    cutEdge: to("edge", {
      color: "#c9957e",
      roughness: .58,
      specularIntensity: .33,
      side: ae
    }, Ha, !0)
  };
}
const Ly = (e, s, r) => [r.width / 2, r.height / 2];
const Y1 = [{
  label: "股骨",
  point: [-.63, 1.66, 0]
}, {
  label: "胫骨",
  point: [-.68, -1.55, .16]
}, {
  label: "腓骨",
  point: [1.12, -1.21, -.32]
}];
const E2 = new I();
function Zs({
  geometry: e,
  material: s,
  onSelect: r,
  transparent: o = !1
}) {
  return t.jsx("mesh", {
    geometry: e,
    material: s,
    castShadow: !o,
    receiveShadow: !o,
    userData: {
      excludeJuniorAO: o
    },
    dispose: null,
    onClick: r ? a => {
      a.stopPropagation(), r();
    } : void 0
  });
}
function Dy({
  p: e,
  guides: s,
  change: r
}) {
  const o = j.useMemo(() => {
    const {
        meshes: A,
        contact: T,
        patellarSurface: F
      } = wy(),
      _ = Ry(),
      z = k2.map(H => ({
        id: H,
        geometry: Ey()
      })),
      L = [{
        side: -1,
        geometry: C2(-1)
      }, {
        side: 1,
        geometry: C2(1)
      }],
      $ = Object.values(_).map(H => ({
        geometry: H,
        rest: H.getAttribute("position").array.slice()
      }));
    return {
      meshes: A,
      capsule: _,
      bands: z,
      menisci: L,
      shell: $,
      profile: Ay(T, F),
      materials: Ny()
    };
  }, []);
  j.useEffect(() => () => [...Object.values(o.meshes), ...o.shell.map(A => A.geometry), ...o.bands.map(A => A.geometry), ...o.menisci.map(A => A.geometry), ...Object.values(o.materials)].forEach(A => A.dispose()), [o]);
  const a = Ce.degToRad(e.angle),
    n = e.spread / 100,
    i = e.kneeDetail === 1,
    l = e.part === 4,
    c = e.part === 2,
    d = l ? e.kneeLigament ?? 0 : 0,
    u = j.useRef({
      angle: a,
      spread: n,
      zoom: i ? 1.18 : 1,
      capsuleOffset: 0,
      appliedAngle: 1 / 0,
      appliedSpread: 1 / 0,
      pose: Fy()
    }),
    h = j.useRef(null),
    m = j.useRef(null),
    f = j.useRef(null),
    x = j.useRef(null);
  j.useEffect(() => {
    u.current.appliedAngle = 1 / 0;
  }, [o]), oe((A, T) => {
    const F = u.current,
      _ = Math.min(T, .05),
      z = Ce.damp;
    if (F.angle = z(F.angle, a, 14, _), F.spread = z(F.spread, n, 13, _), F.zoom = z(F.zoom, i ? 1.18 : 1, 13, _), F.capsuleOffset = z(F.capsuleOffset, c ? 1 : 0, 12, _), x.current && x.current.scale.setScalar(F.zoom), f.current && f.current.position.set(-F.spread * .26 + F.capsuleOffset * .7, F.spread * .045, -F.spread * .66 - F.capsuleOffset * .21), Math.abs(F.angle - F.appliedAngle) + Math.abs(F.spread - F.appliedSpread) < 12e-5) return;
    F.appliedAngle = F.angle, F.appliedSpread = F.spread;
    const L = Iy(F.pose, F.angle, F.spread, o.profile),
      $ = qc(F.angle);
    x.current && (x.current.rotation.set(F.angle * .76, -F.angle * .35, 0, "YXZ"), E2.set(-F.spread * .075, -F.spread * .055, 0), x.current.position.copy(E2)), h.current && (h.current.position.copy(L.femur), h.current.quaternion.copy(L.femurRotation)), m.current && (m.current.position.copy(L.patella), m.current.quaternion.copy(L.patellaRotation));
    for (const {
      id: H,
      geometry: X
    } of o.bands) _y(X, H, L, F.angle);
    for (const {
      side: H,
      geometry: X
    } of o.menisci) Cy(X, H, $, F.spread);
    for (const {
      geometry: H,
      rest: X
    } of o.shell) Ty(H, X, L, o.profile[0].bearing);
  });
  const {
      meshes: p,
      materials: g
    } = o,
    b = A => r("part", A),
    v = l ? g.boneContext : g.bone,
    M = l ? g.cartilageContext : g.cartilage,
    S = () => r("angle", (e.angle + 15) % 75),
    P = s && e.part === 0;
  return t.jsxs("group", {
    position: [0, 2.72, 0],
    dispose: null,
    children: [t.jsxs("group", {
      ref: x,
      children: [t.jsxs("group", {
        ref: h,
        children: [t.jsx(Zs, {
          geometry: p.femur,
          material: v,
          transparent: l,
          onSelect: l ? void 0 : () => b(1)
        }), t.jsx(Zs, {
          geometry: p.condyles,
          material: M,
          transparent: l,
          onSelect: l ? void 0 : () => b(1)
        }), P && t.jsx(y, {
          at: Y1[0].point,
          children: Y1[0].label
        }), s && e.part === 1 && t.jsx(y, {
          at: [-1.26, .1, .23],
          children: "股骨髁 · 透明软骨"
        })]
      }), t.jsx(Zs, {
        geometry: p.tibia,
        material: v,
        transparent: l,
        onSelect: l ? void 0 : S
      }), t.jsx(Zs, {
        geometry: p.fibula,
        material: v,
        transparent: l,
        onSelect: l ? void 0 : S
      }), t.jsx(Zs, {
        geometry: p.plateau,
        material: M,
        transparent: l,
        onSelect: l ? void 0 : () => b(1)
      }), o.menisci.map(({
        side: A,
        geometry: T
      }) => t.jsx(Zs, {
        geometry: T,
        material: l ? g.cartilageContext : A < 0 ? g.medialMeniscus : g.lateralMeniscus,
        transparent: l,
        onSelect: l ? void 0 : () => b(1)
      }, A)), P && Y1.slice(1).map(A => t.jsx(y, {
        at: A.point,
        children: A.label
      }, A.label)), s && e.part === 1 && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-1.37, .13, .39],
          children: "内侧半月板"
        }), t.jsx(y, {
          at: [1.37, .08, .37],
          children: "外侧半月板"
        })]
      }), s && e.part === 3 && t.jsx(y, {
        at: [-1.15, .26, .35],
        children: "关节腔 · 滑液间隙"
      }), t.jsxs("group", {
        ref: m,
        children: [t.jsx(Zs, {
          geometry: p.patella,
          material: v,
          transparent: l,
          onSelect: l ? void 0 : () => b(1)
        }), t.jsx(Zs, {
          geometry: p.patellar,
          material: M,
          transparent: l,
          onSelect: l ? void 0 : () => b(1)
        }), P && t.jsx(y, {
          at: [.63, .27, .28],
          children: "髌骨"
        })]
      }), o.bands.map(({
        id: A,
        geometry: T
      }, F) => {
        const _ = d !== 0 && d !== F + 1,
          z = _ ? g.ligamentContext : d === F + 1 ? g.ligamentActive : A === "patellarLigament" ? g.patellarLigament : g.ligament;
        return t.jsx(Zs, {
          geometry: T,
          material: z,
          transparent: _,
          onSelect: () => {
            b(4), r("kneeLigament", F + 1);
          }
        }, A);
      }), t.jsxs("group", {
        ref: f,
        visible: !l,
        children: [t.jsx(Zs, {
          geometry: o.capsule.outer,
          material: g.capsule,
          transparent: !0,
          onSelect: () => b(2)
        }), t.jsx(Zs, {
          geometry: o.capsule.lining,
          material: g.synovium,
          transparent: !0,
          onSelect: () => b(2)
        }), t.jsx(Zs, {
          geometry: o.capsule.rimMedial,
          material: g.cutEdge,
          transparent: !0,
          onSelect: () => b(2)
        }), t.jsx(Zs, {
          geometry: o.capsule.rimLateral,
          material: g.cutEdge,
          transparent: !0,
          onSelect: () => b(2)
        }), s && c && t.jsx(y, {
          at: [1.12, .84, -.35],
          children: "关节囊 · 纤维层与滑膜"
        })]
      })]
    }), s && t.jsxs(Fr, {
      fullscreen: !0,
      calculatePosition: Ly,
      zIndexRange: [10, 0],
      style: {
        pointerEvents: "none"
      },
      children: [l && t.jsx("div", {
        className: "knee-ligament-controls",
        role: "group",
        "aria-label": "韧带观察",
        children: k2.map((A, T) => t.jsx("button", {
          className: "apparatus-action",
          "aria-pressed": d === T + 1,
          onClick: () => r("kneeLigament", d === T + 1 ? 0 : T + 1),
          children: fh[A].name
        }, A))
      }), t.jsxs("div", {
        className: "heart-scene-actions heart-scene-actions-right",
        children: [t.jsx("button", {
          className: "apparatus-action",
          "aria-pressed": i,
          onClick: () => r("kneeDetail", i ? 0 : 1),
          children: i ? "还原大小" : "局部放大"
        }), t.jsx("button", {
          className: "apparatus-action",
          onClick: S,
          children: "屈曲 +15°"
        })]
      })]
    })]
  });
}
const Scene = Dy;

export { Scene };
export default Scene;
