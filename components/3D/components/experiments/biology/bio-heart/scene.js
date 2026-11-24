// 3D 交互场景组件：心脏的结构和功能 (bio-heart)
import { B, Ce, Fr, Fu, Hr, I, P3, Tc, Xe, __resolvePublicAsset, _s, ae, j, js, kr, oe, ot, ps, re, t, y, ys } from "../../../_shared/runtime.js";

const Hv = 2.52;
const Yc = (e, s = 0, r = 1) => Math.min(r, Math.max(s, e));
const oi = (e, s, r) => {
  const o = Yc((r - e) / (s - e));
  return o * o * (3 - 2 * o);
};
const gs = (e, s, r) => {
  const o = Math.max(r - Math.abs(e - s), 0) / r;
  return Math.min(e, s) - o * o * r * .25;
};
function c0(e, s, r, o, a, n) {
  const i = e / o,
    l = s / a,
    c = r / n;
  return (Math.sqrt(i * i + l * l + c * c) - 1) * Math.min(o, a, n);
}
function Xd(e, s, r, o) {
  const a = Yc((s + .43) / 1.65, -1, 1),
    n = e - (.65 - .57 * a),
    i = r - (-.3 - .43 * a),
    l = .94 + .13 * a;
  return c0(n, s + (o ? .35 : .45), i, (o ? .65 : 1.06) * l, o ? 1.23 : 1.72, (o ? .64 : 1.01) * l);
}
function Bp(e, s, r, o) {
  const a = Yc((s + .26) / 1.43, -1, 1),
    n = e - (-.41 - .42 * a),
    i = r - (.57 - .13 * a),
    l = .88 + .21 * a;
  return c0(n, s + (o ? .2 : .29), i, (o ? 1 : 1.24) * l, o ? 1.12 : 1.43, (o ? .58 : .81) * l);
}
const $p = (e, s, r, o) => c0(e + 1.03, s - 1.06, r - .18, o ? .52 : .71, o ? .59 : .76, o ? .54 : .72);
const Hp = (e, s, r, o) => c0(e - .46, s - 1.04, r + .83, o ? .66 : .84, o ? .49 : .68, o ? .54 : .71);
const Wv = [[.05, .71, 0], [.14, .31, 0], [.29, -.15, 0], [.52, -.67, 0], [.79, -1.13, 0], [1.08, -1.62, 0], [1.19, -1.91, 0]];
const Vv = e => .52 + .12 * e;
function Yv(e, s, r) {
  const o = .23 - .38 * s + .032 * s * s,
    a = (e - o) / .115,
    n = (s - Vv(e)) / .105;
  return Math.max(Math.exp(-a * a) * oi(-.18, .68, r) * oi(.78, .42, s), Math.exp(-n * n) * .66 * oi(.36, 1.12, Math.abs(e)));
}
function j2(e, s, r) {
  let o = gs(Xd(e, s, r, !1), Bp(e, s, r, !1), .37);
  return o = gs(o, $p(e, s, r, !1), .23), o = gs(o, Hp(e, s, r, !1), .23), o = gs(o, c0(e + .66, s - 1.33 + .22 * (e + .66), r - .6, .39, .26, .35), .16), o = gs(o, c0(e - 1.07, s - 1.27 - .33 * (e - 1.07), r + .2, .43, .24, .3), .15), o + .026 * Yv(e, s, r) + .006 * (Math.sin(e * 11 + s * 7 + r * 3) + .52 * Math.sin(r * 17 - e * 9 + s * 5));
}
function Wp(e, s, r) {
  const o = (s + .5) / 1.1,
    a = (e + .55) / .8,
    n = (c, d, u, h) => Math.exp(-(((e - c) / u) ** 2 + ((s - d) / h) ** 2)),
    i = -.23 - .47 * e + .22 * Math.exp(-(((s + .52) / .95) ** 2)) + .31 * Math.exp(-a * a - o * o) + 1.64 * oi(1.31, 1.99, s) + .97 * n(-.26, 1.2, .29, .6) + .29 * n(.22, .99, .2, .54) + .15 * n(-.94, .55, .42, .43),
    l = oi(-.89, -1.7, s);
  return r - (i * (1 - l) + 1.05 * l);
}
const Vp = [[-1.03, 1.04, .25, .31], [-.91, .56, .43, .34], [-.72, .14, .59, .32], [-.53, -.52, .73, .3]];
const Yp = [[.45, 1.01, -.83, .3], [.65, .48, -.61, .34], [.77, 0, -.4, .32], [.91, -.67, -.15, .31]];
const Xp = [[-1.16, 1.12, .06, .31], [-1.35, 1.68, -.04, .29], [-1.39, 2.11, -.11, .27], [-1.43, 2.59, -.14, .25]];
const Xv = [[-1.22, .8, -.07, .32], [-1.38, .42, -.4, .3], [-1.44, -.02, -.57, .29], [-1.48, -.45, -.66, .28]];
const Zp = [[-.57, -.42, .68, .3], [-.52, .25, .83, .3], [-.38, .74, .94, .27], [-.24, 1.16, .92, .28], [-.05, 1.64, .76, .3], [.03, 2.03, .53, .29], [.08, 2.11, .43, .265]];
const qp = [[.05, 2.04, .37, .25], [.65, 2.09, .19, .23], [1.24, 1.98, -.02, .21], [1.81, 1.83, -.18, .185]];
const Zv = [[.08, 2.11, .43, .235], [.49, 2.04, .29, .23], [.67, 1.92, -.18, .23], [.52, 1.92, -.66, .23], [.21, 1.96, -.95, .23], [-.58, 1.98, -.96, .22], [-1.25, 1.94, -.92, .2], [-1.91, 1.9, -.79, .185]];
const Jp = [[.71, -.28, -.25, .28], [.48, .4, -.18, .28], [.22, .96, .02, .265], [-.06, 1.6, -.1, .29], [.08, 2.25, -.28, .3], [.43, 2.68, -.55, .31], [.96, 2.65, -.91, .29], [1.28, 2.27, -1.2, .27], [1.35, 1.73, -1.31, .245]];
const qv = [[[.09, 2.3, -.32, .16], [-.1, 2.67, -.35, .145], [-.37, 3.09, -.31, .13]], [[.44, 2.64, -.56, .125], [.41, 2.92, -.61, .105], [.36, 3.21, -.63, .095]], [[.82, 2.64, -.78, .135], [.86, 2.91, -.9, .12], [.95, 3.11, -.97, .1]]];
const Kp = [[[.65, 1.2, -.88, .23], [1.2, 1.39, -1.11, .205], [1.79, 1.47, -1.25, .168]], [[.7, .9, -.94, .22], [1.28, .89, -1.24, .18], [1.77, .85, -1.34, .15]], [[.21, 1.21, -1, .22], [-.49, 1.46, -1.39, .195], [-1.22, 1.56, -1.54, .16]], [[.22, .88, -1.04, .2], [-.49, .88, -1.43, .174], [-1.21, .79, -1.55, .15]]];
function Jv(e) {
  return new ot(e.map(([s, r, o]) => new I(s, r, o)), !1, "centripetal");
}
function jo(e, s, r = !0) {
  const o = Jv(e),
    a = Math.max(8, Math.ceil(o.getLength() * 9)),
    n = [];
  for (let m = 0; m <= a; m++) {
    const f = m / a,
      x = f * (e.length - 1),
      p = Math.min(e.length - 2, Math.floor(x)),
      g = o.getPoint(f);
    n.push([g.x, g.y, g.z, e[p][3] + (e[p + 1][3] - e[p][3]) * (x - p)]);
  }
  const i = (m, f) => m.slice(1).map((x, p) => {
      const g = m[p],
        b = x[0] - g[0],
        v = x[1] - g[1],
        M = x[2] - g[2];
      return [g[0], g[1], g[2], b, v, M, 1 / (b * b + v * v + M * M), g[3] - f, x[3] - g[3]];
    }),
    l = n.at(-1),
    c = o.getTangent(1),
    d = c.clone().multiplyScalar(l[3] + .09),
    u = [...n, [l[0] + d.x, l[1] + d.y, l[2] + d.z, l[3]]],
    h = [0, 1, 2].flatMap(m => [Math.min(...u.map(f => f[m] - f[3])) - .24, Math.max(...u.map(f => f[m] + f[3])) + .24]);
  return {
    outer: i(n, 0),
    inner: i(r ? u : n, s),
    bounds: h,
    end: l,
    axis: c,
    opening: r
  };
}
const Qp = [jo(Jp, .065), ...qv.map(e => jo(e, .052)), ...Kp.map(e => jo(e, .054))];
const e5 = [jo(Xp, .055), jo(Xv, .055), jo(Zp, .059, !1), jo(qp, .054), jo(Zv, .054)];
const b2 = [jo(Vp, .015, !1), jo(Yp, .015, !1)];
[...Qp.map((e, s) => ({
  name: ["降主动脉", "头臂干", "左颈总动脉", "左锁骨下动脉", "左上肺静脉", "左下肺静脉", "右上肺静脉", "右下肺静脉"][s],
  side: "left",
  duct: e
})), ...[0, 1, 3, 4].map((e, s) => ({
  name: ["上腔静脉", "下腔静脉", "左肺动脉", "右肺动脉"][s],
  side: "right",
  duct: e5[e]
}))].map(({
  name: e,
  side: s,
  duct: r
}) => ({
  name: e,
  side: s,
  center: r.end.slice(0, 3),
  axis: r.axis.toArray()
}));
function Zd(e, s, r, o, a) {
  const n = e.bounds;
  if (s < n[0] || s > n[1] || r < n[2] || r > n[3] || o < n[4] || o > n[5]) return .5;
  let i = 1 / 0;
  for (const l of e.inner) {
    const c = s - l[0],
      d = r - l[1],
      u = o - l[2],
      h = Yc((c * l[3] + d * l[4] + u * l[5]) * l[6]),
      m = c - l[3] * h,
      f = d - l[4] * h,
      x = u - l[5] * h;
    i = Math.min(i, Math.sqrt(m * m + f * f + x * x) - l[7] - l[8] * h);
  }
  return i;
}
function v2(e, s, r, o, a) {
  let n = .5;
  for (const i of e) n = gs(n, Zd(i, s, r, o), .065);
  return n;
}
function Kv(e, s, r) {
  const o = .49 + .14 * (e - .65) - .12 * (r + .61),
    a = .56 + .17 * (e + .91) - .12 * (r - .43),
    n = .011 * Math.sin(e * 17 + s * 8 + r * 5) * Math.sin(r * 13 - s * 7) + .007 * Math.sin(e * 29 - r * 23 + s * 9),
    i = -gs(-Xd(e, s, r, !0) - n, o - .028 - s, .077),
    l = -gs(-Math.max(Bp(e, s, r, !0) + n * 1.45, -(Xd(e, s, r, !0) - .145)), a - .026 - s, .075);
  return {
    lv: i,
    rv: l,
    ra: -gs(-$p(e, s, r, !0), s - a - .024, .068),
    la: -gs(-Hp(e, s, r, !0), s - o - .024, .068)
  };
}
function Qv(e, s, r) {
  const {
      lv: o,
      rv: a,
      ra: n,
      la: i
    } = Kv(e, s, r),
    l = gs(gs(i, o, .08), Zd(b2[1], e, s, r), .09),
    c = gs(gs(n, a, .07), Zd(b2[0], e, s, r), .09);
  return {
    left: gs(l, v2(Qp, e, s, r), .087),
    right: gs(c, v2(e5, e, s, r), .085)
  };
}
const Ba = e => e.map(([s, r, o]) => [s, r, o]);
const ey = [{
  side: "right",
  phase: "fill",
  points: [...Ba(Xp).reverse(), ...Ba(Vp)]
}, {
  side: "right",
  phase: "eject",
  points: [...Ba(Zp).slice(0, -1), ...Ba(qp)]
}, {
  side: "left",
  phase: "fill",
  points: [...Ba(Kp[0]).reverse(), ...Ba(Yp)]
}, {
  side: "left",
  phase: "eject",
  points: Ba(Jp)
}];
const ty = [{
  id: "tricuspid",
  center: [-.91, .56, .43],
  axis: [.32, -.89, .33],
  radius: .331,
  cusps: 3,
  semilunar: !1
}, {
  id: "mitral",
  center: [.65, .48, -.61],
  axis: [.25, -.9, .35],
  radius: .331,
  cusps: 2,
  semilunar: !1
}, {
  id: "pulmonary",
  center: [-.24, 1.16, .92],
  axis: [.37, .9, -.22],
  radius: .238,
  cusps: 3,
  semilunar: !0
}, {
  id: "aortic",
  center: [.22, .96, .02],
  axis: [-.4, .91, .04],
  radius: .217,
  cusps: 3,
  semilunar: !0
}];
function sy(e, s, r = !0) {
  const o = r ? 1 : -1;
  let a = o * 1.8;
  for (let n = 1; n <= 85; n++) {
    const i = o * (1.8 - n * .043);
    if (j2(e, s, i) <= 0) {
      let l = a,
        c = i;
      for (let d = 0; d < 16; d++) {
        const u = (l + c) * .5;
        j2(e, s, u) > 0 ? l = u : c = u;
      }
      return [e, s, (l + c) * .5];
    }
    a = i;
  }
  throw Error("Coronary point falls outside myocardium: " + e + ", " + s);
}
function br(e, s, r = 0, o = 28, a = 8) {
  const n = new ot(e, !1, "centripetal"),
    i = new kr(n, o, s, a, !1),
    l = i.getAttribute("position"),
    c = new I();
  if (r) for (let d = 0; d <= o; d++) {
    const u = d / o,
      h = n.getPointAt(u),
      m = 1 - u * u * r;
    for (let f = 0; f <= a; f++) {
      const x = d * (a + 1) + f;
      c.fromBufferAttribute(l, x).sub(h).multiplyScalar(m).add(h), l.setXYZ(x, c.x, c.y, c.z);
    }
  }
  return i;
}
function Hn(e) {
  const s = Tc(e);
  if (e.forEach(r => r.dispose()), !s) throw Error("Incompatible heart detail geometries");
  return s;
}
const it = (e, s, r = !0) => new I(...sy(e, s, r)).add(new I(0, 0, r ? .007 : -.007));
function ry() {
  const e = Wv.map(([d, u]) => it(d, u)),
    s = new I(.23, .94, .24),
    r = [br([s, it(.3, 1.02), it(.22, .84), e[0]], .037, .12), br(e, .038, .88, 66), br([it(.22, .84), it(.58, .77), it(.91, .71), it(1.14, .6), it(1.27, .4)], .034, .78, 44)],
    o = [br([s, it(-.48, .87), it(-.87, .66), it(-1.3, .51), it(-1.51, .3)], .034, .71, 47), br([it(-1.3, .51), it(-1.4, .13), it(-1.29, -.31), it(-.98, -.69)], .024, .82)],
    a = (d, u) => {
      const h = new ot(d.map(([m, f]) => new I(m, f, 0)), !1, "centripetal");
      return br(h.getPoints(24).map(m => it(m.x, m.y)), u, .88, 34, 7);
    };
  r.push(a([[.14, .31], [.54, .17], [.96, -.04], [1.42, -.25]], .024), a([[.29, -.15], [.66, -.31], [1.16, -.58], [1.48, -.79]], .019), a([[.52, -.67], [.27, -.89], [.03, -1.04], [-.14, -1.18]], .017), a([[.79, -1.13], [1.09, -1.2], [1.36, -1.45]], .014)), o.push(a([[-1.3, .51], [-1.04, .24], [-.99, -.12], [-.75, -.55]], .021), a([[-.87, .66], [-.62, .37], [-.48, .08]], .016));
  const n = [br([it(1.14, .6, !1), it(1.27, .4, !1), it(1.13, .39, !1), it(.66, .44, !1), it(.04, .5, !1), it(-.45, .48, !1)], .034, .62, 52), br([it(.04, .5, !1), it(.22, .03, !1), it(.48, -.52, !1), it(.74, -1.05, !1), it(.98, -1.49, !1)], .025, .83, 48)],
    i = Hn([...r, ...o, ...n]),
    l = y2(i, 1),
    c = y2(i, -1);
  return {
    exterior: i,
    posterior: l,
    anterior: c
  };
}
function y2(e, s) {
  const r = [[], [], []],
    o = ["position", "normal", "uv"].map(c => e.getAttribute(c)),
    a = e.getIndex(),
    n = c => o.flatMap(d => Array.from({
      length: d.itemSize
    }, (u, h) => d.getComponent(c, h))),
    i = c => {
      r[0].push(...c.slice(0, 3)), r[1].push(...c.slice(3, 6)), r[2].push(...c.slice(6, 8));
    };
  for (let c = 0; c < a.count; c += 3) {
    const d = [n(a.getX(c)), n(a.getX(c + 1)), n(a.getX(c + 2))],
      u = [],
      h = d.map(m => s * Wp(m[0], m[1], m[2]));
    for (let m = 0; m < 3; m++) {
      const f = (m + 1) % 3;
      if (h[m] <= 0 && u.push(d[m]), h[m] <= 0 != h[f] <= 0) {
        const x = h[m] / (h[m] - h[f]);
        u.push(d[m].map((p, g) => p + (d[f][g] - p) * x));
      }
    }
    for (let m = 1; m + 1 < u.length; m++) i(u[0]), i(u[m]), i(u[m + 1]);
  }
  const l = new Xe();
  return l.setAttribute("position", new re(r[0], 3)), l.setAttribute("normal", new re(r[1], 3)), l.setAttribute("uv", new re(r[2], 2)), l;
}
const oy = new I(0, 1, 0);
function t5(e) {
  return {
    c: new I(...e.center),
    q: new ys().setFromUnitVectors(oy, new I(...e.axis).normalize())
  };
}
function s5(e, s, r, o, a, n) {
  return new I(Math.cos(s) * e.radius * r, o * e.radius, Math.sin(s) * e.radius * r).applyQuaternion(n).add(a);
}
function r5(e, s, r, o, a, n, i) {
  const l = Math.sin(o * Math.PI),
    c = (r + o) / e.cusps * Math.PI * 2 + .18,
    d = (e.semilunar ? .72 : .64) * (e.cusps === 2 && r === 0 ? .86 : 1),
    u = 1 - a * (s ? (1 - d) * Math.pow(l, .61) : .985),
    h = e.semilunar ? (s ? .59 : .28) * a * (s ? l : .75 + .25 * l) - .24 * Math.sin(a * Math.PI) * l : (s ? .89 : .32) * a * (s ? l : .81 + .19 * l) + .12 * Math.sin(a * Math.PI) * (s ? 1 : l);
  return s5(e, c, u, h, n, i);
}
function M2(e, s) {
  const {
      c: r,
      q: o
    } = t5(e),
    a = [],
    n = [],
    i = [],
    l = 12,
    c = 22;
  for (let u = 0; u < e.cusps; u++) {
    const h = a.length / 3;
    for (let m = 0; m <= l; m++) for (let f = 0; f <= c; f++) {
      const x = m / l,
        p = f / c,
        g = r5(e, s, u, p, x, r, o);
      a.push(g.x, g.y, g.z), n.push(p, x);
    }
    for (let m = 0; m < l; m++) for (let f = 0; f < c; f++) {
      const x = h + m * (c + 1) + f,
        p = x + c + 1;
      i.push(x, p, x + 1, p, p + 1, x + 1);
    }
  }
  const d = new Xe();
  return d.setAttribute("position", new re(a, 3)), d.setAttribute("uv", new re(n, 2)), d.setIndex(i), d.computeVertexNormals(), d;
}
function w2(e, s) {
  return e.morphAttributes.position = [s.getAttribute("position")], e.morphAttributes.normal = [s.getAttribute("normal")], e;
}
const ay = [[[-.89, -.49, .34], [-.3, -.62, .33], [-.58, -.31, .28]], [[.52, -.65, -.49], [1.09, -.63, -.61]]];
function Bl(e, s) {
  const r = Qv(s.x, s.y, s.z);
  return e === 0 ? r.right : r.left;
}
function S2(e, s, r) {
  const o = s.clone();
  for (let a = 0; a < 35; a++) if (o.addScaledVector(r, .025), Bl(e, o) > .026) return o;
  return o;
}
function ny() {
  const e = [],
    s = [],
    r = [],
    o = ty.map((a, n) => {
      const {
        c: i,
        q: l
      } = t5(a);
      e.push(br(Array.from({
        length: 65
      }, (d, u) => s5(a, u / 64 * Math.PI * 2, 1, 0, i, l)), a.semilunar ? .019 : .023, 0, 70, 8));
      const c = d => ay[n].flatMap((u, h) => {
        const m = new I(...u);
        if (d) {
          const f = S2(n, m, new I(h % 2 ? .42 : -.43, -.35, -.7).normalize());
          s.push(br([f, f.clone().lerp(m, .42), m], .084, .62, 20, 10));
        }
        return Array.from({
          length: 5
        }, (f, x) => {
          const p = r5(a, d, h, .26 + x * .12, 1, i, l);
          return br([m, m.clone().lerp(p, .48).add(new I(0, .019, -.029)), p], .0075, .18, 14, 6);
        });
      });
      return {
        leaf: w2(M2(a, !0), M2(a, !1)),
        cord: n < 2 ? w2(Hn(c(!0)), Hn(c(!1))) : null
      };
    });
  for (let a = 0; a < 2; a++) for (let n = 0; n < 29; n++) {
    const i = n / 28,
      l = -1.17 + .93 * i,
      c = a === 0 ? -.64 + .26 * (1 - i) : .79 + .26 * (1 - i),
      d = a === 0 ? .52 : -.37,
      u = new I(c + .17 * Math.sin(n * 2.23), l, d + .07 * Math.sin(n * 3.12));
    if (Bl(a, u) > -.04) continue;
    const h = new I(.62 * Math.sin(n * 2.21), .13 * Math.cos(n * 3), -1).normalize(),
      m = S2(a, u, h);
    if (Wp(m.x, m.y, m.z) > .01) continue;
    const f = m.clone().addScaledVector(h, -.053),
      x = f.clone().add(new I(.046 * Math.cos(n * 2.5), .092 + .043 * Math.sin(n * 2), .027)),
      p = x.clone().add(new I(.044 * Math.sin(n * 3), .105, -.028));
    Bl(a, x) > .025 || Bl(a, p) > .045 || r.push(br([m, f, x, p], .021 + (a === 0 ? .015 : .006) * Math.sin(n * 3.4) ** 2, .73, 15, 7));
  }
  return {
    valves: o,
    rings: Hn(e),
    papillary: Hn(s),
    trabeculae: Hn(r)
  };
}
function iy() {
  const e = new ps({
    vertexColors: !0,
    roughness: .57,
    specularIntensity: .4,
    ior: 1.39,
    clearcoat: .08,
    clearcoatRoughness: .49,
    envMapIntensity: .78
  });
  e.onBeforeCompile = c => {
    c.vertexShader = c.vertexShader.replace("#include <common>", `#include <common>
   attribute vec3 heartTissue;
   varying vec3 vHeartTissue;
   varying vec3 vHeartPosition;`).replace("#include <begin_vertex>", `#include <begin_vertex>
   vHeartTissue=heartTissue;
   vHeartPosition=position;`), c.fragmentShader = c.fragmentShader.replace("#include <common>", `#include <common>
   varying vec3 vHeartTissue;
   varying vec3 vHeartPosition;
   float heartWave(float q){return sin(q)*exp(-.30*pow(fwidth(q),2.0));}
   `).replace("#include <color_fragment>", `#include <color_fragment>
   vec3 hp=vHeartPosition;
   float helix=hp.y*23.0+hp.x*8.0+hp.z*9.0+2.0*sin(hp.x*4.0-hp.y*2.0);
   float fibres=heartWave(helix+1.1*sin(hp.z*18.0+hp.y*6.0));
   float weave=heartWave(hp.x*78.0-hp.y*46.0+hp.z*66.0)*heartWave(hp.y*91.0+hp.z*37.0);
   float mottling=sin(hp.x*15.0+hp.y*11.0)*sin(hp.y*14.0-hp.z*13.0);
   diffuseColor.rgb*=1.0+.042*mottling+(.022+.041*vHeartTissue.x)*fibres+.019*weave;
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.04,.98,.97),vHeartTissue.y*.36);
   `).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.13*vHeartTissue.x-.11*vHeartTissue.y-.072*vHeartTissue.z+.048*mottling+.022*fibres,.35,.82);
   `).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
   float relief=.00078*fibres+.00037*weave;
   vec3 surfaceX=dFdx(-vViewPosition),surfaceY=dFdy(-vViewPosition);
   vec3 rX=cross(surfaceY,normal),rY=cross(normal,surfaceX);
   float det=dot(surfaceX,rX);
   normal=normalize(max(abs(det),1e-8)*normal-sign(det)*(dFdx(relief)*rX+dFdy(relief)*rY));
   `).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
   float softEdge=pow(1.0-abs(dot(normal,geometryViewDir)),2.8);
   outgoingLight+=diffuseColor.rgb*(.015+.048*softEdge)*(1.0-.62*vHeartTissue.x);
   `);
  }, e.customProgramCacheKey = () => "heart-tissue-r180-v1";
  const s = new ps({
      color: "#873c35",
      roughness: .48,
      specularIntensity: .39,
      clearcoat: .08,
      envMapIntensity: .65
    }),
    r = e.clone(),
    o = s.clone();
  r.onBeforeCompile = e.onBeforeCompile, r.customProgramCacheKey = e.customProgramCacheKey;
  for (const c of [r, o]) c.transparent = !0, c.depthWrite = !1, c.opacity = 0;
  const a = new ps({
      color: "#9f4c40",
      roughness: .59,
      specularIntensity: .33,
      envMapIntensity: .55
    }),
    n = new ps({
      color: "#e1bca5",
      roughness: .62,
      specularIntensity: .31,
      side: ae,
      ior: 1.39,
      envMapIntensity: .56
    }),
    i = new ps({
      color: "#ba8a72",
      roughness: .64,
      specularIntensity: .28,
      envMapIntensity: .56
    }),
    l = new ps({
      color: "#d5a685",
      roughness: .66,
      specularIntensity: .23,
      envMapIntensity: .54
    });
  return {
    tissue: e,
    coronary: s,
    lid: r,
    lidVessel: o,
    muscle: a,
    leaflet: n,
    annulus: i,
    chord: l
  };
}
function ly(e) {
  return new js({
    uniforms: {
      flowColor: {
        value: new B(e)
      },
      alpha: {
        value: 0
      },
      phase: {
        value: 0
      }
    },
    transparent: !0,
    depthWrite: !1,
    vertexShader: `varying vec2 flowUv;
   void main(){flowUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `uniform vec3 flowColor;
   uniform float phase;
   uniform float alpha;
   varying vec2 flowUv;
   void main(){
    float endFade=smoothstep(0.0,.07,flowUv.x)*(1.0-smoothstep(.94,1.0,flowUv.x));
    float trace=.44+.56*pow(.5+.5*cos(6.2831853*(flowUv.x*6.0-phase*6.0)),3.0);
    gl_FragColor=vec4(flowColor,alpha*endFade*trace*.32);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
  });
}
let D1;
function cy() {
  return D1 ??= new Promise((e, s) => {
    const r = new Worker(new URL(__resolvePublicAsset("/assets/heart-volume.worker-DbPF_SIE.js"), import.meta.url), {
      type: "module"
    });
    r.onmessage = o => {
      r.terminate(), o.data.data ? e(o.data.data) : (D1 = void 0, s(new Error(o.data.error ?? "Heart geometry worker failed")));
    }, r.onerror = o => {
      r.terminate(), D1 = void 0, s(new Error(o.message));
    };
  });
}
function dy(e) {
  const s = r => {
    const o = new Xe();
    return o.setAttribute("position", new _s(r.position, 3)), o.setAttribute("normal", new _s(r.normal, 3)), o.setAttribute("color", new _s(r.color, 3)), o.setAttribute("heartTissue", new _s(r.tissue, 3)), o.setIndex(new _s(r.index, 1)), o.computeBoundingSphere(), o;
  };
  return {
    intact: s(e.intact),
    cut: s(e.cut),
    lid: s(e.lid)
  };
}
const qd = (e, s, r) => Ce.smoothstep(r, e, s);
const uy = new I(0, 1, 0);
const hy = (e, s, r) => [r.width / 2, r.height / 2];
function my({
  route: e
}) {
  const s = j.useRef(null),
    r = j.useRef(0),
    o = j.useRef(0),
    a = j.useMemo(() => {
      const n = ey[e],
        i = n.side === "right" ? "#78dbf0" : "#ffb18c",
        l = new ot(n.points.map(d => new I(...d)), !1, "centripetal"),
        c = new P3(.049, .142, 9, 1, !1);
      return c.translate(0, -.035, 0), {
        c: l,
        cone: c,
        mark: new Fu({
          color: i,
          transparent: !0,
          opacity: 0,
          depthWrite: !1
        }),
        trace: new kr(l, 100, .024, 7, !1),
        flow: ly(i),
        cursor: new Hr(),
        p: new I(),
        t: new I()
      };
    }, [e]);
  return j.useEffect(() => () => {
    a.cone.dispose(), a.mark.dispose(), a.trace.dispose(), a.flow.dispose();
  }, [a]), oe((n, i) => {
    if (!s.current || document.hidden) return;
    r.current = (r.current + Math.min(i, .05) * .26) % 1, o.current = Ce.damp(o.current, 1, 9, i);
    const {
      c: l,
      p: c,
      t: d,
      cursor: u,
      flow: h,
      mark: m
    } = a;
    h.uniforms.alpha.value = o.current, h.uniforms.phase.value = r.current, m.opacity = .92 * o.current;
    for (let f = 0; f < 7; f++) {
      const x = (r.current + f / 7) % 1;
      l.getPointAt(x, c), l.getTangentAt(x, d);
      const p = qd(0, .07, x) * (1 - qd(.93, 1, x));
      u.position.copy(c), u.quaternion.setFromUnitVectors(uy, d), u.scale.setScalar(Math.max(.001, p)), u.updateMatrix(), s.current.setMatrixAt(f, u.matrix);
    }
    s.current.instanceMatrix.needsUpdate = !0;
  }), t.jsxs("group", {
    dispose: null,
    children: [t.jsx("mesh", {
      geometry: a.trace,
      material: a.flow,
      renderOrder: 3
    }), t.jsx("instancedMesh", {
      ref: s,
      args: [a.cone, a.mark, 7],
      frustumCulled: !1,
      renderOrder: 4
    })]
  });
}
function fy({
  p: e,
  guides: s,
  change: r
}) {
  const o = j.use(cy()),
    a = j.useRef(null),
    n = j.useRef(null),
    i = j.useRef(null),
    l = j.useRef([]),
    c = j.useRef([]),
    d = j.useRef(0),
    u = j.useRef(0),
    h = Math.max(0, e.part - 1),
    m = !!e.heartExterior && e.part === 0 && e.spread === 0,
    f = m ? 0 : e.spread / 100,
    x = j.useMemo(() => ({
      volumes: dy(o),
      details: ny(),
      coronaries: ry(),
      m: iy()
    }), [o]);
  j.useEffect(() => () => {
    Object.values(x.volumes).forEach(S => S.dispose()), Object.values(x.coronaries).forEach(S => S.dispose()), x.details.rings.dispose(), x.details.papillary.dispose(), x.details.trabeculae.dispose(), x.details.valves.forEach(S => {
      S.leaf.dispose(), S.cord?.dispose();
    }), Object.values(x.m).forEach(S => S.dispose());
  }, [x]), oe((S, P) => {
    const A = Math.min(P, .06),
      T = (L, $, H = 8) => Ce.damp(L, $, H, A),
      F = f,
      _ = F > .001;
    if (a.current && a.current.scale.setScalar(T(a.current.scale.x, 1 - .175 * F)), n.current && (n.current.position.x = T(n.current.position.x, -1.13 * F)), i.current) {
      i.current.position.x = T(i.current.position.x, _ ? 3 + .28 * F : 3), i.current.position.z = T(i.current.position.z, _ ? -.13 + .31 * F : -.13), i.current.position.y = T(i.current.position.y, .13 + .28 * F), i.current.rotation.y = T(i.current.rotation.y, -.39 * F), i.current.rotation.z = T(i.current.rotation.z, -.14 * F), u.current = T(u.current, _ ? qd(0, .43, F) : 0, 10), i.current.visible = u.current > .009 && !m;
      for (const L of [x.m.lid, x.m.lidVessel]) {
        const $ = u.current < .98;
        L.opacity = $ ? u.current : 1, L.transparent !== $ && (L.transparent = $, L.depthWrite = !$, L.needsUpdate = !0);
      }
    }
    const z = h % 2 === 1;
    d.current = T(d.current, z ? 1 : 0, 12);
    for (let L = 0; L < 4; L++) {
      const $ = l.current[L]?.morphTargetInfluences;
      $ && ($[0] = L < 2 ? d.current : 1 - d.current);
      const H = c.current[L]?.morphTargetInfluences;
      H && (H[0] = d.current);
    }
  });
  const p = () => r("part", e.part % 4 + 1),
    {
      volumes: g,
      details: b,
      coronaries: v,
      m: M
    } = x;
  return t.jsxs("group", {
    position: [0, Hv, 0],
    dispose: null,
    children: [t.jsxs("group", {
      ref: a,
      children: [t.jsxs("group", {
        ref: n,
        children: [t.jsx("mesh", {
          geometry: m ? g.intact : g.cut,
          material: M.tissue,
          castShadow: !0,
          receiveShadow: !0,
          onClick: S => {
            S.stopPropagation(), p();
          }
        }), t.jsx("mesh", {
          geometry: m ? v.exterior : v.posterior,
          material: M.coronary,
          userData: {
            excludeJuniorAO: !0
          }
        }), !m && t.jsxs(t.Fragment, {
          children: [t.jsx("mesh", {
            geometry: b.rings,
            material: M.annulus
          }), t.jsx("mesh", {
            geometry: b.papillary,
            material: M.muscle
          }), t.jsx("mesh", {
            geometry: b.trabeculae,
            material: M.muscle
          }), b.valves.map((S, P) => t.jsxs("group", {
            children: [t.jsx("mesh", {
              ref: A => {
                l.current[P] = A;
              },
              args: [S.leaf, M.leaflet],
              receiveShadow: !0
            }), S.cord && t.jsx("mesh", {
              ref: A => {
                c.current[P] = A;
              },
              args: [S.cord, M.chord]
            })]
          }, P)), s && t.jsx(my, {
            route: h
          }, h)]
        }), s && t.jsxs(t.Fragment, {
          children: [m ? t.jsxs(t.Fragment, {
            children: [t.jsx(y, {
              at: [.54, -.48, 1.22],
              children: "前室间沟 · 冠状动脉"
            }), t.jsx(y, {
              at: [1.53, -1.45, .54],
              children: "心尖 · 朝左前下"
            })]
          }) : t.jsxs(t.Fragment, {
            children: [t.jsx(y, {
              at: [-1.94, 1.02, .42],
              children: "人体右侧 · 右心房"
            }), t.jsx(y, {
              at: [-1.62, -.4, .72],
              children: "右心室 · 薄壁"
            }), t.jsx(y, {
              at: [1.41, 1.03, -.44],
              children: "左心房"
            }), t.jsx(y, {
              at: [1.95, -.87, .06],
              children: "左心室 · 厚壁"
            }), t.jsx(y, {
              at: [.15, -.65, .55],
              children: "室间隔"
            })]
          }), t.jsx(y, {
            at: [.72, 2.81, -.42],
            children: "主动脉弓"
          }), t.jsx(y, {
            at: [-1.64, 2.15, .04],
            children: "上腔静脉"
          }), t.jsx(y, {
            at: [1.69, 1.98, .32],
            children: "肺动脉"
          })]
        })]
      }), t.jsxs("group", {
        ref: i,
        position: [3, .13, -.13],
        visible: !1,
        children: [t.jsx("mesh", {
          geometry: g.lid,
          material: M.lid,
          receiveShadow: !0
        }), t.jsx("mesh", {
          geometry: v.anterior,
          material: M.lidVessel,
          userData: {
            excludeJuniorAO: !0
          }
        }), s && f > .44 && t.jsx(y, {
          at: [.24, -1.83, 1],
          children: "前壁 · 展开观察"
        })]
      })]
    }), s && t.jsxs(Fr, {
      fullscreen: !0,
      calculatePosition: hy,
      zIndexRange: [10, 0],
      style: {
        pointerEvents: "none"
      },
      children: [t.jsxs("div", {
        className: "heart-scene-actions",
        children: [!m && t.jsxs("span", {
          className: "apparatus-label " + (h < 2 ? "blue" : "amber"),
          children: [h < 2 ? "低含氧血" : "高含氧血", " · 方向示意"]
        }), t.jsx("button", {
          className: "apparatus-action",
          onClick: p,
          children: "追踪下一段血流"
        })]
      }), e.part === 0 && e.spread === 0 && t.jsx("div", {
        className: "heart-scene-actions heart-scene-actions-right",
        children: t.jsx("button", {
          className: "apparatus-action",
          onClick: () => r("heartExterior", m ? 0 : 1),
          children: m ? "查看四腔剖面" : "查看完整外形"
        })
      })]
    })]
  });
}
const Scene = fy;

export { Scene };
export default Scene;
