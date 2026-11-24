// Auto-generated shared 3D runtime & R3F primitives extracted from lab-workspace-Cy8SAFjC.js
import { c as Rg, k as Tg, j as t, X as zg } from "./vendor-index.js";
import { b as j } from "./vendor/react-core-Dpr9Zc_A.js";
import { u as rt, a as oe, b as gn, e as Yf, c as Ng, d as od, S as Lg, C as Dg } from "./vendor-scene-boundary.js";
import { V as I, D as ae, a as Re, P as e0, O as nn, R as Xf, B as _s, M as Ia, I as Zf, S as js, b as qh, Q as ys, c as Fn, T as In, d as Gg, e as Ms, f as qf, H as Yt, F as Ho, g as Yn, L as $t, h as yo, i as Ug, j as Bg, k as re, l as ad, m as Xn, W as $g, n as Pu, o as Jf, U as Go, p as Jh, q as Pa, r as Hg, s as Wo, t as Ce, C as B, u as ku, v as ka, E as Wg, N as zr, w as Vs, x as Pr, y as Fc, z as Vg, A as Xe, G as Kf, J as Qf, K as Yg, X as Xg, Y as Mr, Z as xa, _ as Ea, $ as Zl, a0 as Zg, a1 as Jo, a2 as Au, a3 as Fu, a4 as qg, a5 as Jg, a6 as Kg, a7 as Qg, a8 as n0, a9 as e3, aa as t3, ab as Kh, ac as zt, ad as Tl, ae as s3, af as r3, ag as o3, ah as a3, ai as n3, aj as i3, ak as l3, al as Yo, am as c3, an as Yi, ao as Xi, ap as Qh, aq as em, ar as d3, as as u3, at as h3, au as tm, av as m3, aw as f3, ax as x3, ay as p3, az as g3, aA as j3, aB as ex, aC as b3, aD as v3, aE as y3, aF as M3, aG as w3, aH as es, aI as Ii, aJ as i0, aK as kr, aL as ot, aM as Ei, aN as _i, aO as ps, aP as Oi, aQ as Hr, aR as tx, aS as Iu, aT as Ic, aU as ql, aV as sx, aW as Eu, aX as S3, aY as C3, aZ as P3, a_ as nd, a$ as k3, b0 as A3 } from "./vendor/three-core-Bg346pBp.js";
const F3 = Rg("Maximize2", [["polyline", {
  points: "15 3 21 3 21 9",
  key: "mznyad"
}], ["polyline", {
  points: "9 21 3 21 3 15",
  key: "1avn1i"
}], ["line", {
  x1: "21",
  x2: "14",
  y1: "3",
  y2: "10",
  key: "ota7mn"
}], ["line", {
  x1: "3",
  x2: "10",
  y1: "21",
  y2: "14",
  key: "1atl0r"
}]]);
function zs() {
  return zs = Object.assign ? Object.assign.bind() : function (e) {
    for (var s = 1; s < arguments.length; s++) {
      var r = arguments[s];
      for (var o in r) ({}).hasOwnProperty.call(r, o) && (e[o] = r[o]);
    }
    return e;
  }, zs.apply(null, arguments);
}
const Ri = new I();
const _u = new I();
const I3 = new I();
const sm = new Re();
function E3(e, s, r) {
  const o = Ri.setFromMatrixPosition(e.matrixWorld);
  o.project(s);
  const a = r.width / 2,
    n = r.height / 2;
  return [o.x * a + a, -(o.y * n) + n];
}
function _3(e, s) {
  const r = Ri.setFromMatrixPosition(e.matrixWorld),
    o = _u.setFromMatrixPosition(s.matrixWorld),
    a = r.sub(o),
    n = s.getWorldDirection(I3);
  return a.angleTo(n) > Math.PI / 2;
}
function O3(e, s, r, o) {
  const a = Ri.setFromMatrixPosition(e.matrixWorld),
    n = a.clone();
  n.project(s), sm.set(n.x, n.y), r.setFromCamera(sm, s);
  const i = r.intersectObjects(o, !0);
  if (i.length) {
    const l = i[0].distance;
    return a.distanceTo(r.ray.origin) < l;
  }
  return !0;
}
function R3(e, s) {
  if (s instanceof nn) return s.zoom;
  if (s instanceof e0) {
    const r = Ri.setFromMatrixPosition(e.matrixWorld),
      o = _u.setFromMatrixPosition(s.matrixWorld),
      a = s.fov * Math.PI / 180,
      n = r.distanceTo(o);
    return 1 / (2 * Math.tan(a / 2) * n);
  } else return 1;
}
function T3(e, s, r) {
  if (s instanceof e0 || s instanceof nn) {
    const o = Ri.setFromMatrixPosition(e.matrixWorld),
      a = _u.setFromMatrixPosition(s.matrixWorld),
      n = o.distanceTo(a),
      i = (r[1] - r[0]) / (s.far - s.near),
      l = r[1] - i * s.far;
    return Math.round(i * n + l);
  }
}
const id = e => Math.abs(e) < 1e-10 ? 0 : e;
function rx(e, s, r = "") {
  let o = "matrix3d(";
  for (let a = 0; a !== 16; a++) o += id(s[a] * e.elements[a]) + (a !== 15 ? "," : ")");
  return r + o;
}
const z3 = (e => s => rx(s, e))([1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1, 1, -1, 1, 1]);
const N3 = (e => (s, r) => rx(s, e(r), "translate(-50%,-50%)"))(e => [1 / e, 1 / e, 1 / e, 1, -1 / e, -1 / e, -1 / e, -1, 1 / e, 1 / e, 1 / e, 1, 1, 1, 1, 1]);
function L3(e) {
  return e && typeof e == "object" && "current" in e;
}
const D3 = j.forwardRef(({
  children: e,
  eps: s = .001,
  style: r,
  className: o,
  prepend: a,
  center: n,
  fullscreen: i,
  portal: l,
  distanceFactor: c,
  sprite: d = !1,
  transform: u = !1,
  occlude: h,
  onOcclude: m,
  castShadow: f,
  receiveShadow: x,
  material: p,
  geometry: g,
  zIndexRange: b = [16777271, 0],
  calculatePosition: v = E3,
  as: M = "div",
  wrapperClass: S,
  pointerEvents: P = "auto",
  ...A
}, T) => {
  const {
      gl: F,
      camera: _,
      scene: z,
      size: L,
      raycaster: $,
      events: H,
      viewport: X
    } = rt(),
    [le] = j.useState(() => document.createElement(M)),
    ie = j.useRef(null),
    xe = j.useRef(null),
    We = j.useRef(0),
    Ee = j.useRef([0, 0]),
    we = j.useRef(null),
    Ze = j.useRef(null),
    ke = l?.current || H.connected || F.domElement.parentNode,
    ge = j.useRef(null),
    Te = j.useRef(!1),
    qe = j.useMemo(() => h && h !== "blending" || Array.isArray(h) && h.length && L3(h[0]), [h]);
  j.useLayoutEffect(() => {
    const xt = F.domElement;
    h && h === "blending" ? (xt.style.zIndex = `${Math.floor(b[0] / 2)}`, xt.style.position = "absolute", xt.style.pointerEvents = "none") : (xt.style.zIndex = null, xt.style.position = null, xt.style.pointerEvents = null);
  }, [h]), j.useLayoutEffect(() => {
    if (xe.current) {
      const xt = ie.current = Tg.createRoot(le);
      if (z.updateMatrixWorld(), u) le.style.cssText = "position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else {
        const Je = v(xe.current, _, L);
        le.style.cssText = `position:absolute;top:0;left:0;transform:translate3d(${Je[0]}px,${Je[1]}px,0);transform-origin:0 0;`;
      }
      return ke && (a ? ke.prepend(le) : ke.appendChild(le)), () => {
        ke && ke.removeChild(le), xt.unmount();
      };
    }
  }, [ke, u]), j.useLayoutEffect(() => {
    S && (le.className = S);
  }, [S]);
  const _e = j.useMemo(() => u ? {
      position: "absolute",
      top: 0,
      left: 0,
      width: L.width,
      height: L.height,
      transformStyle: "preserve-3d",
      pointerEvents: "none"
    } : {
      position: "absolute",
      transform: n ? "translate3d(-50%,-50%,0)" : "none",
      ...(i && {
        top: -L.height / 2,
        left: -L.width / 2,
        width: L.width,
        height: L.height
      }),
      ...r
    }, [r, n, i, L, u]),
    Ft = j.useMemo(() => ({
      position: "absolute",
      pointerEvents: P
    }), [P]);
  j.useLayoutEffect(() => {
    if (Te.current = !1, u) {
      var xt;
      (xt = ie.current) == null || xt.render(j.createElement("div", {
        ref: we,
        style: _e
      }, j.createElement("div", {
        ref: Ze,
        style: Ft
      }, j.createElement("div", {
        ref: T,
        className: o,
        style: r,
        children: e
      }))));
    } else {
      var Je;
      (Je = ie.current) == null || Je.render(j.createElement("div", {
        ref: T,
        style: _e,
        className: o,
        children: e
      }));
    }
  });
  const ut = j.useRef(!0);
  oe(xt => {
    if (xe.current) {
      _.updateMatrixWorld(), xe.current.updateWorldMatrix(!0, !1);
      const Je = u ? Ee.current : v(xe.current, _, L);
      if (u || Math.abs(We.current - _.zoom) > s || Math.abs(Ee.current[0] - Je[0]) > s || Math.abs(Ee.current[1] - Je[1]) > s) {
        const ls = _3(xe.current, _);
        let Ht = !1;
        qe && (Array.isArray(h) ? Ht = h.map(cs => cs.current) : h !== "blending" && (Ht = [z]));
        const As = ut.current;
        if (Ht) {
          const cs = O3(xe.current, _, $, Ht);
          ut.current = cs && !ls;
        } else ut.current = !ls;
        As !== ut.current && (m ? m(!ut.current) : le.style.display = ut.current ? "block" : "none");
        const $s = Math.floor(b[0] / 2),
          Fo = h ? qe ? [b[0], $s] : [$s - 1, 0] : b;
        if (le.style.zIndex = `${T3(xe.current, _, Fo)}`, u) {
          const [cs, Ir] = [L.width / 2, L.height / 2],
            cr = _.projectionMatrix.elements[5] * Ir,
            {
              isOrthographicCamera: Wr,
              top: Io,
              left: Vr,
              bottom: dr,
              right: Hs
            } = _,
            Er = z3(_.matrixWorldInverse),
            Eo = Wr ? `scale(${cr})translate(${id(-(Hs + Vr) / 2)}px,${id((Io + dr) / 2)}px)` : `translateZ(${cr}px)`;
          let ds = xe.current.matrixWorld;
          d && (ds = _.matrixWorldInverse.clone().transpose().copyPosition(ds).scale(xe.current.scale), ds.elements[3] = ds.elements[7] = ds.elements[11] = 0, ds.elements[15] = 1), le.style.width = L.width + "px", le.style.height = L.height + "px", le.style.perspective = Wr ? "" : `${cr}px`, we.current && Ze.current && (we.current.style.transform = `${Eo}${Er}translate(${cs}px,${Ir}px)`, Ze.current.style.transform = N3(ds, 1 / ((c || 10) / 400)));
        } else {
          const cs = c === void 0 ? 1 : R3(xe.current, _) * c;
          le.style.transform = `translate3d(${Je[0]}px,${Je[1]}px,0) scale(${cs})`;
        }
        Ee.current = Je, We.current = _.zoom;
      }
    }
    if (!qe && ge.current && !Te.current) if (u) {
      if (we.current) {
        const Je = we.current.children[0];
        if (Je != null && Je.clientWidth && Je != null && Je.clientHeight) {
          const {
            isOrthographicCamera: ls
          } = _;
          if (ls || g) A.scale && (Array.isArray(A.scale) ? A.scale instanceof I ? ge.current.scale.copy(A.scale.clone().divideScalar(1)) : ge.current.scale.set(1 / A.scale[0], 1 / A.scale[1], 1 / A.scale[2]) : ge.current.scale.setScalar(1 / A.scale));else {
            const Ht = (c || 10) / 400,
              As = Je.clientWidth * Ht,
              $s = Je.clientHeight * Ht;
            ge.current.scale.set(As, $s, 1);
          }
          Te.current = !0;
        }
      }
    } else {
      const Je = le.children[0];
      if (Je != null && Je.clientWidth && Je != null && Je.clientHeight) {
        const ls = 1 / X.factor,
          Ht = Je.clientWidth * ls,
          As = Je.clientHeight * ls;
        ge.current.scale.set(Ht, As, 1), Te.current = !0;
      }
      ge.current.lookAt(xt.camera.position);
    }
  });
  const ks = j.useMemo(() => ({
    vertexShader: u ? void 0 : `
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,
    fragmentShader: `
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `
  }), [u]);
  return j.createElement("group", zs({}, A, {
    ref: xe
  }), h && !qe && j.createElement("mesh", {
    castShadow: f,
    receiveShadow: x,
    ref: ge
  }, g || j.createElement("planeGeometry", null), p || j.createElement("shaderMaterial", {
    side: ae,
    vertexShader: ks.vertexShader,
    fragmentShader: ks.fragmentShader
  })));
});
const Ec = parseInt(Xf.replace(/\D+/g, ""));
const ox = Ec >= 125 ? "uv1" : "uv2";
function G3(e, s = Math.PI / 3) {
  const r = Math.cos(s),
    o = (1 + 1e-10) * 100,
    a = [new I(), new I(), new I()],
    n = new I(),
    i = new I(),
    l = new I(),
    c = new I();
  function d(p) {
    const g = ~~(p.x * o),
      b = ~~(p.y * o),
      v = ~~(p.z * o);
    return `${g},${b},${v}`;
  }
  const u = e.index ? e.toNonIndexed() : e,
    h = u.attributes.position,
    m = {};
  for (let p = 0, g = h.count / 3; p < g; p++) {
    const b = 3 * p,
      v = a[0].fromBufferAttribute(h, b + 0),
      M = a[1].fromBufferAttribute(h, b + 1),
      S = a[2].fromBufferAttribute(h, b + 2);
    n.subVectors(S, M), i.subVectors(v, M);
    const P = new I().crossVectors(n, i).normalize();
    for (let A = 0; A < 3; A++) {
      const T = a[A],
        F = d(T);
      F in m || (m[F] = []), m[F].push(P);
    }
  }
  const f = new Float32Array(h.count * 3),
    x = new _s(f, 3, !1);
  for (let p = 0, g = h.count / 3; p < g; p++) {
    const b = 3 * p,
      v = a[0].fromBufferAttribute(h, b + 0),
      M = a[1].fromBufferAttribute(h, b + 1),
      S = a[2].fromBufferAttribute(h, b + 2);
    n.subVectors(S, M), i.subVectors(v, M), l.crossVectors(n, i).normalize();
    for (let P = 0; P < 3; P++) {
      const A = a[P],
        T = d(A),
        F = m[T];
      c.set(0, 0, 0);
      for (let _ = 0, z = F.length; _ < z; _++) {
        const L = F[_];
        l.dot(L) > r && c.add(L);
      }
      c.normalize(), x.setXYZ(b + P, c.x, c.y, c.z);
    }
  }
  return u.setAttribute("normal", x), u;
}
var yr = Uint8Array;
var pa = Uint16Array;
var ld = Uint32Array;
var ax = new yr([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]);
var nx = new yr([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]);
var U3 = new yr([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var ix = function (e, s) {
  for (var r = new pa(31), o = 0; o < 31; ++o) r[o] = s += 1 << e[o - 1];
  for (var a = new ld(r[30]), o = 1; o < 30; ++o) for (var n = r[o]; n < r[o + 1]; ++n) a[n] = n - r[o] << 5 | o;
  return [r, a];
};
var lx = ix(ax, 2);
var cx = lx[0];
var B3 = lx[1];
cx[28] = 258, B3[258] = 28;
var $3 = ix(nx, 0);
var H3 = $3[0];
var cd = new pa(32768);
for (var Pt = 0; Pt < 32768; ++Pt) {
  var sa = (Pt & 43690) >>> 1 | (Pt & 21845) << 1;
  sa = (sa & 52428) >>> 2 | (sa & 13107) << 2, sa = (sa & 61680) >>> 4 | (sa & 3855) << 4, cd[Pt] = ((sa & 65280) >>> 8 | (sa & 255) << 8) >>> 1;
}
var q0 = function (e, s, r) {
  for (var o = e.length, a = 0, n = new pa(s); a < o; ++a) ++n[e[a] - 1];
  var i = new pa(s);
  for (a = 0; a < s; ++a) i[a] = i[a - 1] + n[a - 1] << 1;
  var l;
  if (r) {
    l = new pa(1 << s);
    var c = 15 - s;
    for (a = 0; a < o; ++a) if (e[a]) for (var d = a << 4 | e[a], u = s - e[a], h = i[e[a] - 1]++ << u, m = h | (1 << u) - 1; h <= m; ++h) l[cd[h] >>> c] = d;
  } else for (l = new pa(o), a = 0; a < o; ++a) e[a] && (l[a] = cd[i[e[a] - 1]++] >>> 15 - e[a]);
  return l;
};
var Ti = new yr(288);
for (var Pt = 0; Pt < 144; ++Pt) Ti[Pt] = 8;
for (var Pt = 144; Pt < 256; ++Pt) Ti[Pt] = 9;
for (var Pt = 256; Pt < 280; ++Pt) Ti[Pt] = 7;
for (var Pt = 280; Pt < 288; ++Pt) Ti[Pt] = 8;
var dx = new yr(32);
for (var Pt = 0; Pt < 32; ++Pt) dx[Pt] = 5;
var W3 = q0(Ti, 9, 1);
var V3 = q0(dx, 5, 1);
var a1 = function (e) {
  for (var s = e[0], r = 1; r < e.length; ++r) e[r] > s && (s = e[r]);
  return s;
};
var Rr = function (e, s, r) {
  var o = s / 8 | 0;
  return (e[o] | e[o + 1] << 8) >> (s & 7) & r;
};
var n1 = function (e, s) {
  var r = s / 8 | 0;
  return (e[r] | e[r + 1] << 8 | e[r + 2] << 16) >> (s & 7);
};
var Y3 = function (e) {
  return (e / 8 | 0) + (e & 7 && 1);
};
var X3 = function (e, s, r) {
  (r == null || r > e.length) && (r = e.length);
  var o = new (e instanceof pa ? pa : e instanceof ld ? ld : yr)(r - s);
  return o.set(e.subarray(s, r)), o;
};
var Z3 = function (e, s, r) {
  var o = e.length;
  if (!o || r && !r.l && o < 5) return s || new yr(0);
  var a = !s || r,
    n = !r || r.i;
  r || (r = {}), s || (s = new yr(o * 3));
  var i = function (_e) {
      var Ft = s.length;
      if (_e > Ft) {
        var ut = new yr(Math.max(Ft * 2, _e));
        ut.set(s), s = ut;
      }
    },
    l = r.f || 0,
    c = r.p || 0,
    d = r.b || 0,
    u = r.l,
    h = r.d,
    m = r.m,
    f = r.n,
    x = o * 8;
  do {
    if (!u) {
      r.f = l = Rr(e, c, 1);
      var p = Rr(e, c + 1, 3);
      if (c += 3, p) {
        if (p == 1) u = W3, h = V3, m = 9, f = 5;else if (p == 2) {
          var M = Rr(e, c, 31) + 257,
            S = Rr(e, c + 10, 15) + 4,
            P = M + Rr(e, c + 5, 31) + 1;
          c += 14;
          for (var A = new yr(P), T = new yr(19), F = 0; F < S; ++F) T[U3[F]] = Rr(e, c + F * 3, 7);
          c += S * 3;
          for (var _ = a1(T), z = (1 << _) - 1, L = q0(T, _, 1), F = 0; F < P;) {
            var $ = L[Rr(e, c, z)];
            c += $ & 15;
            var g = $ >>> 4;
            if (g < 16) A[F++] = g;else {
              var H = 0,
                X = 0;
              for (g == 16 ? (X = 3 + Rr(e, c, 3), c += 2, H = A[F - 1]) : g == 17 ? (X = 3 + Rr(e, c, 7), c += 3) : g == 18 && (X = 11 + Rr(e, c, 127), c += 7); X--;) A[F++] = H;
            }
          }
          var le = A.subarray(0, M),
            ie = A.subarray(M);
          m = a1(le), f = a1(ie), u = q0(le, m, 1), h = q0(ie, f, 1);
        } else throw "invalid block type";
      } else {
        var g = Y3(c) + 4,
          b = e[g - 4] | e[g - 3] << 8,
          v = g + b;
        if (v > o) {
          if (n) throw "unexpected EOF";
          break;
        }
        a && i(d + b), s.set(e.subarray(g, v), d), r.b = d += b, r.p = c = v * 8;
        continue;
      }
      if (c > x) {
        if (n) throw "unexpected EOF";
        break;
      }
    }
    a && i(d + 131072);
    for (var xe = (1 << m) - 1, We = (1 << f) - 1, Ee = c;; Ee = c) {
      var H = u[n1(e, c) & xe],
        we = H >>> 4;
      if (c += H & 15, c > x) {
        if (n) throw "unexpected EOF";
        break;
      }
      if (!H) throw "invalid length/literal";
      if (we < 256) s[d++] = we;else if (we == 256) {
        Ee = c, u = null;
        break;
      } else {
        var Ze = we - 254;
        if (we > 264) {
          var F = we - 257,
            ke = ax[F];
          Ze = Rr(e, c, (1 << ke) - 1) + cx[F], c += ke;
        }
        var ge = h[n1(e, c) & We],
          Te = ge >>> 4;
        if (!ge) throw "invalid distance";
        c += ge & 15;
        var ie = H3[Te];
        if (Te > 3) {
          var ke = nx[Te];
          ie += n1(e, c) & (1 << ke) - 1, c += ke;
        }
        if (c > x) {
          if (n) throw "unexpected EOF";
          break;
        }
        a && i(d + 131072);
        for (var qe = d + Ze; d < qe; d += 4) s[d] = s[d - ie], s[d + 1] = s[d + 1 - ie], s[d + 2] = s[d + 2 - ie], s[d + 3] = s[d + 3 - ie];
        d = qe;
      }
    }
    r.l = u, r.p = Ee, r.b = d, u && (l = 1, r.m = m, r.d = h, r.n = f);
  } while (!l);
  return d == s.length ? s : X3(s, 0, d);
};
var J3 = function (e) {
  if ((e[0] & 15) != 8 || e[0] >>> 4 > 7 || (e[0] << 8 | e[1]) % 31) throw "invalid zlib data";
  if (e[1] & 32) throw "invalid zlib data: preset dictionaries not supported";
};
function Zi(e, s) {
  return Z3((J3(e), e.subarray(2, -4)), s);
}
const e4 = e => e && e.isCubeTexture;
class t4 extends Ia {
  constructor(s, r) {
    var o, a;
    const n = e4(s),
      l = ((a = n ? (o = s.image[0]) == null ? void 0 : o.width : s.image.width) != null ? a : 1024) / 4,
      c = Math.floor(Math.log2(l)),
      d = Math.pow(2, c),
      u = 3 * Math.max(d, 112),
      h = 4 * d,
      m = [n ? "#define ENVMAP_TYPE_CUBE" : "", `#define CUBEUV_TEXEL_WIDTH ${1 / u}`, `#define CUBEUV_TEXEL_HEIGHT ${1 / h}`, `#define CUBEUV_MAX_MIP ${c}.0`],
      f = `
        varying vec3 vWorldPosition;
        void main() 
        {
            vec4 worldPosition = ( modelMatrix * vec4( position, 1.0 ) );
            vWorldPosition = worldPosition.xyz;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
        }
        `,
      x = m.join(`
`) + `
        #define ENVMAP_TYPE_CUBE_UV
        varying vec3 vWorldPosition;
        uniform float radius;
        uniform float height;
        uniform float angle;
        #ifdef ENVMAP_TYPE_CUBE
            uniform samplerCube map;
        #else
            uniform sampler2D map;
        #endif
        // From: https://www.shadertoy.com/view/4tsBD7
        float diskIntersectWithBackFaceCulling( vec3 ro, vec3 rd, vec3 c, vec3 n, float r ) 
        {
            float d = dot ( rd, n );
            
            if( d > 0.0 ) { return 1e6; }
            
            vec3  o = ro - c;
            float t = - dot( n, o ) / d;
            vec3  q = o + rd * t;
            
            return ( dot( q, q ) < r * r ) ? t : 1e6;
        }
        // From: https://www.iquilezles.org/www/articles/intersectors/intersectors.htm
        float sphereIntersect( vec3 ro, vec3 rd, vec3 ce, float ra ) 
        {
            vec3 oc = ro - ce;
            float b = dot( oc, rd );
            float c = dot( oc, oc ) - ra * ra;
            float h = b * b - c;
            
            if( h < 0.0 ) { return -1.0; }
            
            h = sqrt( h );
            
            return - b + h;
        }
        vec3 project() 
        {
            vec3 p = normalize( vWorldPosition );
            vec3 camPos = cameraPosition;
            camPos.y -= height;
            float intersection = sphereIntersect( camPos, p, vec3( 0.0 ), radius );
            if( intersection > 0.0 ) {
                
                vec3 h = vec3( 0.0, - height, 0.0 );
                float intersection2 = diskIntersectWithBackFaceCulling( camPos, p, h, vec3( 0.0, 1.0, 0.0 ), radius );
                p = ( camPos + min( intersection, intersection2 ) * p ) / radius;
            } else {
                p = vec3( 0.0, 1.0, 0.0 );
            }
            return p;
        }
        #include <common>
        #include <cube_uv_reflection_fragment>
        void main() 
        {
            vec3 projectedWorldPosition = project();
            
            #ifdef ENVMAP_TYPE_CUBE
                vec3 outcolor = textureCube( map, projectedWorldPosition ).rgb;
            #else
                vec3 direction = normalize( projectedWorldPosition );
                vec2 uv = equirectUv( direction );
                vec3 outcolor = texture2D( map, uv ).rgb;
            #endif
            gl_FragColor = vec4( outcolor, 1.0 );
            #include <tonemapping_fragment>
            #include <${Ec >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
        }
        `,
      p = {
        map: {
          value: s
        },
        height: {
          value: r?.height || 15
        },
        radius: {
          value: r?.radius || 100
        }
      },
      g = new Zf(1, 16),
      b = new js({
        uniforms: p,
        fragmentShader: x,
        vertexShader: f,
        side: ae
      });
    super(g, b);
  }
  set radius(s) {
    this.material.uniforms.radius.value = s;
  }
  get radius() {
    return this.material.uniforms.radius.value;
  }
  set height(s) {
    this.material.uniforms.height.value = s;
  }
  get height() {
    return this.material.uniforms.height.value;
  }
}
var s4 = Object.defineProperty;
var r4 = (e, s, r) => s in e ? s4(e, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[s] = r;
var o4 = (e, s, r) => (r4(e, s + "", r), r);
class a4 {
  constructor() {
    o4(this, "_listeners");
  }
  addEventListener(s, r) {
    this._listeners === void 0 && (this._listeners = {});
    const o = this._listeners;
    o[s] === void 0 && (o[s] = []), o[s].indexOf(r) === -1 && o[s].push(r);
  }
  hasEventListener(s, r) {
    if (this._listeners === void 0) return !1;
    const o = this._listeners;
    return o[s] !== void 0 && o[s].indexOf(r) !== -1;
  }
  removeEventListener(s, r) {
    if (this._listeners === void 0) return;
    const a = this._listeners[s];
    if (a !== void 0) {
      const n = a.indexOf(r);
      n !== -1 && a.splice(n, 1);
    }
  }
  dispatchEvent(s) {
    if (this._listeners === void 0) return;
    const o = this._listeners[s.type];
    if (o !== void 0) {
      s.target = this;
      const a = o.slice(0);
      for (let n = 0, i = a.length; n < i; n++) a[n].call(this, s);
      s.target = null;
    }
  }
}
var n4 = Object.defineProperty;
var i4 = (e, s, r) => s in e ? n4(e, s, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: r
}) : e[s] = r;
var be = (e, s, r) => (i4(e, typeof s != "symbol" ? s + "" : s, r), r);
const qi = new Gg();
const rm = new Ms();
const l4 = Math.cos(70 * (Math.PI / 180));
const om = (e, s) => (e % s + s) % s;
let c4 = class extends a4 {
  constructor(s, r) {
    super(), be(this, "object"), be(this, "domElement"), be(this, "enabled", !0), be(this, "target", new I()), be(this, "minDistance", 0), be(this, "maxDistance", 1 / 0), be(this, "minZoom", 0), be(this, "maxZoom", 1 / 0), be(this, "minPolarAngle", 0), be(this, "maxPolarAngle", Math.PI), be(this, "minAzimuthAngle", -1 / 0), be(this, "maxAzimuthAngle", 1 / 0), be(this, "enableDamping", !1), be(this, "dampingFactor", .05), be(this, "enableZoom", !0), be(this, "zoomSpeed", 1), be(this, "enableRotate", !0), be(this, "rotateSpeed", 1), be(this, "enablePan", !0), be(this, "panSpeed", 1), be(this, "screenSpacePanning", !0), be(this, "keyPanSpeed", 7), be(this, "zoomToCursor", !1), be(this, "autoRotate", !1), be(this, "autoRotateSpeed", 2), be(this, "reverseOrbit", !1), be(this, "reverseHorizontalOrbit", !1), be(this, "reverseVerticalOrbit", !1), be(this, "keys", {
      LEFT: "ArrowLeft",
      UP: "ArrowUp",
      RIGHT: "ArrowRight",
      BOTTOM: "ArrowDown"
    }), be(this, "mouseButtons", {
      LEFT: Fn.ROTATE,
      MIDDLE: Fn.DOLLY,
      RIGHT: Fn.PAN
    }), be(this, "touches", {
      ONE: In.ROTATE,
      TWO: In.DOLLY_PAN
    }), be(this, "target0"), be(this, "position0"), be(this, "zoom0"), be(this, "_domElementKeyEvents", null), be(this, "getPolarAngle"), be(this, "getAzimuthalAngle"), be(this, "setPolarAngle"), be(this, "setAzimuthalAngle"), be(this, "getDistance"), be(this, "getZoomScale"), be(this, "listenToKeyEvents"), be(this, "stopListenToKeyEvents"), be(this, "saveState"), be(this, "reset"), be(this, "update"), be(this, "connect"), be(this, "dispose"), be(this, "dollyIn"), be(this, "dollyOut"), be(this, "getScale"), be(this, "setScale"), this.object = s, this.domElement = r, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this.getPolarAngle = () => u.phi, this.getAzimuthalAngle = () => u.theta, this.setPolarAngle = O => {
      let W = om(O, 2 * Math.PI),
        ne = u.phi;
      ne < 0 && (ne += 2 * Math.PI), W < 0 && (W += 2 * Math.PI);
      let Ne = Math.abs(W - ne);
      2 * Math.PI - Ne < Ne && (W < ne ? W += 2 * Math.PI : ne += 2 * Math.PI), h.phi = W - ne, o.update();
    }, this.setAzimuthalAngle = O => {
      let W = om(O, 2 * Math.PI),
        ne = u.theta;
      ne < 0 && (ne += 2 * Math.PI), W < 0 && (W += 2 * Math.PI);
      let Ne = Math.abs(W - ne);
      2 * Math.PI - Ne < Ne && (W < ne ? W += 2 * Math.PI : ne += 2 * Math.PI), h.theta = W - ne, o.update();
    }, this.getDistance = () => o.object.position.distanceTo(o.target), this.listenToKeyEvents = O => {
      O.addEventListener("keydown", ur), this._domElementKeyEvents = O;
    }, this.stopListenToKeyEvents = () => {
      this._domElementKeyEvents.removeEventListener("keydown", ur), this._domElementKeyEvents = null;
    }, this.saveState = () => {
      o.target0.copy(o.target), o.position0.copy(o.object.position), o.zoom0 = o.object.zoom;
    }, this.reset = () => {
      o.target.copy(o.target0), o.object.position.copy(o.position0), o.object.zoom = o.zoom0, o.object.updateProjectionMatrix(), o.dispatchEvent(a), o.update(), c = l.NONE;
    }, this.update = (() => {
      const O = new I(),
        W = new I(0, 1, 0),
        ne = new ys().setFromUnitVectors(s.up, W),
        Ne = ne.clone().invert(),
        Z = new I(),
        Gt = new ys(),
        Xr = 2 * Math.PI;
      return function () {
        const Wi = o.object.position;
        ne.setFromUnitVectors(s.up, W), Ne.copy(ne).invert(), O.copy(Wi).sub(o.target), O.applyQuaternion(ne), u.setFromVector3(O), o.autoRotate && c === l.NONE && X($()), o.enableDamping ? (u.theta += h.theta * o.dampingFactor, u.phi += h.phi * o.dampingFactor) : (u.theta += h.theta, u.phi += h.phi);
        let _r = o.minAzimuthAngle,
          Or = o.maxAzimuthAngle;
        isFinite(_r) && isFinite(Or) && (_r < -Math.PI ? _r += Xr : _r > Math.PI && (_r -= Xr), Or < -Math.PI ? Or += Xr : Or > Math.PI && (Or -= Xr), _r <= Or ? u.theta = Math.max(_r, Math.min(Or, u.theta)) : u.theta = u.theta > (_r + Or) / 2 ? Math.max(_r, u.theta) : Math.min(Or, u.theta)), u.phi = Math.max(o.minPolarAngle, Math.min(o.maxPolarAngle, u.phi)), u.makeSafe(), o.enableDamping === !0 ? o.target.addScaledVector(f, o.dampingFactor) : o.target.add(f), o.zoomToCursor && _ || o.object.isOrthographicCamera ? u.radius = ge(u.radius) : u.radius = ge(u.radius * m), O.setFromSpherical(u), O.applyQuaternion(Ne), Wi.copy(o.target).add(O), o.object.matrixAutoUpdate || o.object.updateMatrix(), o.object.lookAt(o.target), o.enableDamping === !0 ? (h.theta *= 1 - o.dampingFactor, h.phi *= 1 - o.dampingFactor, f.multiplyScalar(1 - o.dampingFactor)) : (h.set(0, 0, 0), f.set(0, 0, 0));
        let za = !1;
        if (o.zoomToCursor && _) {
          let Na = null;
          if (o.object instanceof e0 && o.object.isPerspectiveCamera) {
            const La = O.length();
            Na = ge(La * m);
            const An = La - Na;
            o.object.position.addScaledVector(T, An), o.object.updateMatrixWorld();
          } else if (o.object.isOrthographicCamera) {
            const La = new I(F.x, F.y, 0);
            La.unproject(o.object), o.object.zoom = Math.max(o.minZoom, Math.min(o.maxZoom, o.object.zoom / m)), o.object.updateProjectionMatrix(), za = !0;
            const An = new I(F.x, F.y, 0);
            An.unproject(o.object), o.object.position.sub(An).add(La), o.object.updateMatrixWorld(), Na = O.length();
          } else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), o.zoomToCursor = !1;
          Na !== null && (o.screenSpacePanning ? o.target.set(0, 0, -1).transformDirection(o.object.matrix).multiplyScalar(Na).add(o.object.position) : (qi.origin.copy(o.object.position), qi.direction.set(0, 0, -1).transformDirection(o.object.matrix), Math.abs(o.object.up.dot(qi.direction)) < l4 ? s.lookAt(o.target) : (rm.setFromNormalAndCoplanarPoint(o.object.up, o.target), qi.intersectPlane(rm, o.target))));
        } else o.object instanceof nn && o.object.isOrthographicCamera && (za = m !== 1, za && (o.object.zoom = Math.max(o.minZoom, Math.min(o.maxZoom, o.object.zoom / m)), o.object.updateProjectionMatrix()));
        return m = 1, _ = !1, za || Z.distanceToSquared(o.object.position) > d || 8 * (1 - Gt.dot(o.object.quaternion)) > d ? (o.dispatchEvent(a), Z.copy(o.object.position), Gt.copy(o.object.quaternion), za = !1, !0) : !1;
      };
    })(), this.connect = O => {
      o.domElement = O, o.domElement.style.touchAction = "none", o.domElement.addEventListener("contextmenu", Yr), o.domElement.addEventListener("pointerdown", Vr), o.domElement.addEventListener("pointercancel", Hs), o.domElement.addEventListener("wheel", ds);
    }, this.dispose = () => {
      var O, W, ne, Ne, Z, Gt;
      o.domElement && (o.domElement.style.touchAction = "auto"), (O = o.domElement) == null || O.removeEventListener("contextmenu", Yr), (W = o.domElement) == null || W.removeEventListener("pointerdown", Vr), (ne = o.domElement) == null || ne.removeEventListener("pointercancel", Hs), (Ne = o.domElement) == null || Ne.removeEventListener("wheel", ds), (Z = o.domElement) == null || Z.ownerDocument.removeEventListener("pointermove", dr), (Gt = o.domElement) == null || Gt.ownerDocument.removeEventListener("pointerup", Hs), o._domElementKeyEvents !== null && o._domElementKeyEvents.removeEventListener("keydown", ur);
    };
    const o = this,
      a = {
        type: "change"
      },
      n = {
        type: "start"
      },
      i = {
        type: "end"
      },
      l = {
        NONE: -1,
        ROTATE: 0,
        DOLLY: 1,
        PAN: 2,
        TOUCH_ROTATE: 3,
        TOUCH_PAN: 4,
        TOUCH_DOLLY_PAN: 5,
        TOUCH_DOLLY_ROTATE: 6
      };
    let c = l.NONE;
    const d = 1e-6,
      u = new qh(),
      h = new qh();
    let m = 1;
    const f = new I(),
      x = new Re(),
      p = new Re(),
      g = new Re(),
      b = new Re(),
      v = new Re(),
      M = new Re(),
      S = new Re(),
      P = new Re(),
      A = new Re(),
      T = new I(),
      F = new Re();
    let _ = !1;
    const z = [],
      L = {};
    function $() {
      return 2 * Math.PI / 60 / 60 * o.autoRotateSpeed;
    }
    function H() {
      return Math.pow(.95, o.zoomSpeed);
    }
    function X(O) {
      o.reverseOrbit || o.reverseHorizontalOrbit ? h.theta += O : h.theta -= O;
    }
    function le(O) {
      o.reverseOrbit || o.reverseVerticalOrbit ? h.phi += O : h.phi -= O;
    }
    const ie = (() => {
        const O = new I();
        return function (ne, Ne) {
          O.setFromMatrixColumn(Ne, 0), O.multiplyScalar(-ne), f.add(O);
        };
      })(),
      xe = (() => {
        const O = new I();
        return function (ne, Ne) {
          o.screenSpacePanning === !0 ? O.setFromMatrixColumn(Ne, 1) : (O.setFromMatrixColumn(Ne, 0), O.crossVectors(o.object.up, O)), O.multiplyScalar(ne), f.add(O);
        };
      })(),
      We = (() => {
        const O = new I();
        return function (ne, Ne) {
          const Z = o.domElement;
          if (Z && o.object instanceof e0 && o.object.isPerspectiveCamera) {
            const Gt = o.object.position;
            O.copy(Gt).sub(o.target);
            let Xr = O.length();
            Xr *= Math.tan(o.object.fov / 2 * Math.PI / 180), ie(2 * ne * Xr / Z.clientHeight, o.object.matrix), xe(2 * Ne * Xr / Z.clientHeight, o.object.matrix);
          } else Z && o.object instanceof nn && o.object.isOrthographicCamera ? (ie(ne * (o.object.right - o.object.left) / o.object.zoom / Z.clientWidth, o.object.matrix), xe(Ne * (o.object.top - o.object.bottom) / o.object.zoom / Z.clientHeight, o.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), o.enablePan = !1);
        };
      })();
    function Ee(O) {
      o.object instanceof e0 && o.object.isPerspectiveCamera || o.object instanceof nn && o.object.isOrthographicCamera ? m = O : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), o.enableZoom = !1);
    }
    function we(O) {
      Ee(m / O);
    }
    function Ze(O) {
      Ee(m * O);
    }
    function ke(O) {
      if (!o.zoomToCursor || !o.domElement) return;
      _ = !0;
      const W = o.domElement.getBoundingClientRect(),
        ne = O.clientX - W.left,
        Ne = O.clientY - W.top,
        Z = W.width,
        Gt = W.height;
      F.x = ne / Z * 2 - 1, F.y = -(Ne / Gt) * 2 + 1, T.set(F.x, F.y, 1).unproject(o.object).sub(o.object.position).normalize();
    }
    function ge(O) {
      return Math.max(o.minDistance, Math.min(o.maxDistance, O));
    }
    function Te(O) {
      x.set(O.clientX, O.clientY);
    }
    function qe(O) {
      ke(O), S.set(O.clientX, O.clientY);
    }
    function _e(O) {
      b.set(O.clientX, O.clientY);
    }
    function Ft(O) {
      p.set(O.clientX, O.clientY), g.subVectors(p, x).multiplyScalar(o.rotateSpeed);
      const W = o.domElement;
      W && (X(2 * Math.PI * g.x / W.clientHeight), le(2 * Math.PI * g.y / W.clientHeight)), x.copy(p), o.update();
    }
    function ut(O) {
      P.set(O.clientX, O.clientY), A.subVectors(P, S), A.y > 0 ? we(H()) : A.y < 0 && Ze(H()), S.copy(P), o.update();
    }
    function ks(O) {
      v.set(O.clientX, O.clientY), M.subVectors(v, b).multiplyScalar(o.panSpeed), We(M.x, M.y), b.copy(v), o.update();
    }
    function xt(O) {
      ke(O), O.deltaY < 0 ? Ze(H()) : O.deltaY > 0 && we(H()), o.update();
    }
    function Je(O) {
      let W = !1;
      switch (O.code) {
        case o.keys.UP:
          We(0, o.keyPanSpeed), W = !0;
          break;
        case o.keys.BOTTOM:
          We(0, -o.keyPanSpeed), W = !0;
          break;
        case o.keys.LEFT:
          We(o.keyPanSpeed, 0), W = !0;
          break;
        case o.keys.RIGHT:
          We(-o.keyPanSpeed, 0), W = !0;
          break;
      }
      W && (O.preventDefault(), o.update());
    }
    function ls() {
      if (z.length == 1) x.set(z[0].pageX, z[0].pageY);else {
        const O = .5 * (z[0].pageX + z[1].pageX),
          W = .5 * (z[0].pageY + z[1].pageY);
        x.set(O, W);
      }
    }
    function Ht() {
      if (z.length == 1) b.set(z[0].pageX, z[0].pageY);else {
        const O = .5 * (z[0].pageX + z[1].pageX),
          W = .5 * (z[0].pageY + z[1].pageY);
        b.set(O, W);
      }
    }
    function As() {
      const O = z[0].pageX - z[1].pageX,
        W = z[0].pageY - z[1].pageY,
        ne = Math.sqrt(O * O + W * W);
      S.set(0, ne);
    }
    function $s() {
      o.enableZoom && As(), o.enablePan && Ht();
    }
    function Fo() {
      o.enableZoom && As(), o.enableRotate && ls();
    }
    function cs(O) {
      if (z.length == 1) p.set(O.pageX, O.pageY);else {
        const ne = ea(O),
          Ne = .5 * (O.pageX + ne.x),
          Z = .5 * (O.pageY + ne.y);
        p.set(Ne, Z);
      }
      g.subVectors(p, x).multiplyScalar(o.rotateSpeed);
      const W = o.domElement;
      W && (X(2 * Math.PI * g.x / W.clientHeight), le(2 * Math.PI * g.y / W.clientHeight)), x.copy(p);
    }
    function Ir(O) {
      if (z.length == 1) v.set(O.pageX, O.pageY);else {
        const W = ea(O),
          ne = .5 * (O.pageX + W.x),
          Ne = .5 * (O.pageY + W.y);
        v.set(ne, Ne);
      }
      M.subVectors(v, b).multiplyScalar(o.panSpeed), We(M.x, M.y), b.copy(v);
    }
    function cr(O) {
      const W = ea(O),
        ne = O.pageX - W.x,
        Ne = O.pageY - W.y,
        Z = Math.sqrt(ne * ne + Ne * Ne);
      P.set(0, Z), A.set(0, Math.pow(P.y / S.y, o.zoomSpeed)), we(A.y), S.copy(P);
    }
    function Wr(O) {
      o.enableZoom && cr(O), o.enablePan && Ir(O);
    }
    function Io(O) {
      o.enableZoom && cr(O), o.enableRotate && cs(O);
    }
    function Vr(O) {
      var W, ne;
      o.enabled !== !1 && (z.length === 0 && ((W = o.domElement) == null || W.ownerDocument.addEventListener("pointermove", dr), (ne = o.domElement) == null || ne.ownerDocument.addEventListener("pointerup", Hs)), p0(O), O.pointerType === "touch" ? hr(O) : Er(O));
    }
    function dr(O) {
      o.enabled !== !1 && (O.pointerType === "touch" ? _o(O) : Eo(O));
    }
    function Hs(O) {
      var W, ne, Ne;
      Oo(O), z.length === 0 && ((W = o.domElement) == null || W.releasePointerCapture(O.pointerId), (ne = o.domElement) == null || ne.ownerDocument.removeEventListener("pointermove", dr), (Ne = o.domElement) == null || Ne.ownerDocument.removeEventListener("pointerup", Hs)), o.dispatchEvent(i), c = l.NONE;
    }
    function Er(O) {
      let W;
      switch (O.button) {
        case 0:
          W = o.mouseButtons.LEFT;
          break;
        case 1:
          W = o.mouseButtons.MIDDLE;
          break;
        case 2:
          W = o.mouseButtons.RIGHT;
          break;
        default:
          W = -1;
      }
      switch (W) {
        case Fn.DOLLY:
          if (o.enableZoom === !1) return;
          qe(O), c = l.DOLLY;
          break;
        case Fn.ROTATE:
          if (O.ctrlKey || O.metaKey || O.shiftKey) {
            if (o.enablePan === !1) return;
            _e(O), c = l.PAN;
          } else {
            if (o.enableRotate === !1) return;
            Te(O), c = l.ROTATE;
          }
          break;
        case Fn.PAN:
          if (O.ctrlKey || O.metaKey || O.shiftKey) {
            if (o.enableRotate === !1) return;
            Te(O), c = l.ROTATE;
          } else {
            if (o.enablePan === !1) return;
            _e(O), c = l.PAN;
          }
          break;
        default:
          c = l.NONE;
      }
      c !== l.NONE && o.dispatchEvent(n);
    }
    function Eo(O) {
      if (o.enabled !== !1) switch (c) {
        case l.ROTATE:
          if (o.enableRotate === !1) return;
          Ft(O);
          break;
        case l.DOLLY:
          if (o.enableZoom === !1) return;
          ut(O);
          break;
        case l.PAN:
          if (o.enablePan === !1) return;
          ks(O);
          break;
      }
    }
    function ds(O) {
      o.enabled === !1 || o.enableZoom === !1 || c !== l.NONE && c !== l.ROTATE || (O.preventDefault(), o.dispatchEvent(n), xt(O), o.dispatchEvent(i));
    }
    function ur(O) {
      o.enabled === !1 || o.enablePan === !1 || Je(O);
    }
    function hr(O) {
      switch (Wt(O), z.length) {
        case 1:
          switch (o.touches.ONE) {
            case In.ROTATE:
              if (o.enableRotate === !1) return;
              ls(), c = l.TOUCH_ROTATE;
              break;
            case In.PAN:
              if (o.enablePan === !1) return;
              Ht(), c = l.TOUCH_PAN;
              break;
            default:
              c = l.NONE;
          }
          break;
        case 2:
          switch (o.touches.TWO) {
            case In.DOLLY_PAN:
              if (o.enableZoom === !1 && o.enablePan === !1) return;
              $s(), c = l.TOUCH_DOLLY_PAN;
              break;
            case In.DOLLY_ROTATE:
              if (o.enableZoom === !1 && o.enableRotate === !1) return;
              Fo(), c = l.TOUCH_DOLLY_ROTATE;
              break;
            default:
              c = l.NONE;
          }
          break;
        default:
          c = l.NONE;
      }
      c !== l.NONE && o.dispatchEvent(n);
    }
    function _o(O) {
      switch (Wt(O), c) {
        case l.TOUCH_ROTATE:
          if (o.enableRotate === !1) return;
          cs(O), o.update();
          break;
        case l.TOUCH_PAN:
          if (o.enablePan === !1) return;
          Ir(O), o.update();
          break;
        case l.TOUCH_DOLLY_PAN:
          if (o.enableZoom === !1 && o.enablePan === !1) return;
          Wr(O), o.update();
          break;
        case l.TOUCH_DOLLY_ROTATE:
          if (o.enableZoom === !1 && o.enableRotate === !1) return;
          Io(O), o.update();
          break;
        default:
          c = l.NONE;
      }
    }
    function Yr(O) {
      o.enabled !== !1 && O.preventDefault();
    }
    function p0(O) {
      z.push(O);
    }
    function Oo(O) {
      delete L[O.pointerId];
      for (let W = 0; W < z.length; W++) if (z[W].pointerId == O.pointerId) {
        z.splice(W, 1);
        return;
      }
    }
    function Wt(O) {
      let W = L[O.pointerId];
      W === void 0 && (W = new Re(), L[O.pointerId] = W), W.set(O.pageX, O.pageY);
    }
    function ea(O) {
      const W = O.pointerId === z[0].pointerId ? z[1] : z[0];
      return L[W.pointerId];
    }
    this.dollyIn = (O = H()) => {
      Ze(O), o.update();
    }, this.dollyOut = (O = H()) => {
      we(O), o.update();
    }, this.getScale = () => m, this.setScale = O => {
      Ee(O), o.update();
    }, this.getZoomScale = () => H(), r !== void 0 && this.connect(r), this.update();
  }
};
const d4 = {
  uniforms: {
    tDiffuse: {
      value: null
    },
    h: {
      value: 1 / 512
    }
  },
  vertexShader: `
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `
};
const u4 = {
  uniforms: {
    tDiffuse: {
      value: null
    },
    v: {
      value: 1 / 512
    }
  },
  vertexShader: `
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,
  fragmentShader: `

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `
};
class h4 extends qf {
  constructor(s) {
    super(s), this.type = Yt;
  }
  parse(s) {
    const i = function (F, _) {
        switch (F) {
          case 1:
            throw new Error("THREE.RGBELoader: Read Error: " + (_ || ""));
          case 2:
            throw new Error("THREE.RGBELoader: Write Error: " + (_ || ""));
          case 3:
            throw new Error("THREE.RGBELoader: Bad File Format: " + (_ || ""));
          default:
          case 4:
            throw new Error("THREE.RGBELoader: Memory Error: " + (_ || ""));
        }
      },
      h = function (F, _, z) {
        _ = _ || 1024;
        let $ = F.pos,
          H = -1,
          X = 0,
          le = "",
          ie = String.fromCharCode.apply(null, new Uint16Array(F.subarray($, $ + 128)));
        for (; 0 > (H = ie.indexOf(`
`)) && X < _ && $ < F.byteLength;) le += ie, X += ie.length, $ += 128, ie += String.fromCharCode.apply(null, new Uint16Array(F.subarray($, $ + 128)));
        return -1 < H ? (F.pos += X + H + 1, le + ie.slice(0, H)) : !1;
      },
      m = function (F) {
        const _ = /^#\?(\S+)/,
          z = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,
          L = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,
          $ = /^\s*FORMAT=(\S+)\s*$/,
          H = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,
          X = {
            valid: 0,
            string: "",
            comments: "",
            programtype: "RGBE",
            format: "",
            gamma: 1,
            exposure: 1,
            width: 0,
            height: 0
          };
        let le, ie;
        for ((F.pos >= F.byteLength || !(le = h(F))) && i(1, "no header found"), (ie = le.match(_)) || i(3, "bad initial token"), X.valid |= 1, X.programtype = ie[1], X.string += le + `
`; le = h(F), le !== !1;) {
          if (X.string += le + `
`, le.charAt(0) === "#") {
            X.comments += le + `
`;
            continue;
          }
          if ((ie = le.match(z)) && (X.gamma = parseFloat(ie[1])), (ie = le.match(L)) && (X.exposure = parseFloat(ie[1])), (ie = le.match($)) && (X.valid |= 2, X.format = ie[1]), (ie = le.match(H)) && (X.valid |= 4, X.height = parseInt(ie[1], 10), X.width = parseInt(ie[2], 10)), X.valid & 2 && X.valid & 4) break;
        }
        return X.valid & 2 || i(3, "missing format specifier"), X.valid & 4 || i(3, "missing image size specifier"), X;
      },
      f = function (F, _, z) {
        const L = _;
        if (L < 8 || L > 32767 || F[0] !== 2 || F[1] !== 2 || F[2] & 128) return new Uint8Array(F);
        L !== (F[2] << 8 | F[3]) && i(3, "wrong scanline width");
        const $ = new Uint8Array(4 * _ * z);
        $.length || i(4, "unable to allocate buffer space");
        let H = 0,
          X = 0;
        const le = 4 * L,
          ie = new Uint8Array(4),
          xe = new Uint8Array(le);
        let We = z;
        for (; We > 0 && X < F.byteLength;) {
          X + 4 > F.byteLength && i(1), ie[0] = F[X++], ie[1] = F[X++], ie[2] = F[X++], ie[3] = F[X++], (ie[0] != 2 || ie[1] != 2 || (ie[2] << 8 | ie[3]) != L) && i(3, "bad rgbe scanline format");
          let Ee = 0,
            we;
          for (; Ee < le && X < F.byteLength;) {
            we = F[X++];
            const ke = we > 128;
            if (ke && (we -= 128), (we === 0 || Ee + we > le) && i(3, "bad scanline data"), ke) {
              const ge = F[X++];
              for (let Te = 0; Te < we; Te++) xe[Ee++] = ge;
            } else xe.set(F.subarray(X, X + we), Ee), Ee += we, X += we;
          }
          const Ze = L;
          for (let ke = 0; ke < Ze; ke++) {
            let ge = 0;
            $[H] = xe[ke + ge], ge += L, $[H + 1] = xe[ke + ge], ge += L, $[H + 2] = xe[ke + ge], ge += L, $[H + 3] = xe[ke + ge], H += 4;
          }
          We--;
        }
        return $;
      },
      x = function (F, _, z, L) {
        const $ = F[_ + 3],
          H = Math.pow(2, $ - 128) / 255;
        z[L + 0] = F[_ + 0] * H, z[L + 1] = F[_ + 1] * H, z[L + 2] = F[_ + 2] * H, z[L + 3] = 1;
      },
      p = function (F, _, z, L) {
        const $ = F[_ + 3],
          H = Math.pow(2, $ - 128) / 255;
        z[L + 0] = Yn.toHalfFloat(Math.min(F[_ + 0] * H, 65504)), z[L + 1] = Yn.toHalfFloat(Math.min(F[_ + 1] * H, 65504)), z[L + 2] = Yn.toHalfFloat(Math.min(F[_ + 2] * H, 65504)), z[L + 3] = Yn.toHalfFloat(1);
      },
      g = new Uint8Array(s);
    g.pos = 0;
    const b = m(g),
      v = b.width,
      M = b.height,
      S = f(g.subarray(g.pos), v, M);
    let P, A, T;
    switch (this.type) {
      case Ho:
        T = S.length / 4;
        const F = new Float32Array(T * 4);
        for (let z = 0; z < T; z++) x(S, z * 4, F, z * 4);
        P = F, A = Ho;
        break;
      case Yt:
        T = S.length / 4;
        const _ = new Uint16Array(T * 4);
        for (let z = 0; z < T; z++) p(S, z * 4, _, z * 4);
        P = _, A = Yt;
        break;
      default:
        throw new Error("THREE.RGBELoader: Unsupported type: " + this.type);
    }
    return {
      width: v,
      height: M,
      data: P,
      header: b.string,
      gamma: b.gamma,
      exposure: b.exposure,
      type: A
    };
  }
  setDataType(s) {
    return this.type = s, this;
  }
  load(s, r, o, a) {
    function n(i, l) {
      switch (i.type) {
        case Ho:
        case Yt:
          "colorSpace" in i ? i.colorSpace = "srgb-linear" : i.encoding = 3e3, i.minFilter = $t, i.magFilter = $t, i.generateMipmaps = !1, i.flipY = !0;
          break;
      }
      r && r(i, l);
    }
    return super.load(s, n, o, a);
  }
}
const v0 = Ec >= 152;
class m4 extends qf {
  constructor(s) {
    super(s), this.type = Yt;
  }
  parse(s) {
    const _ = Math.pow(2.7182818, 2.2);
    function z(w, C) {
      for (var E = 0, N = 0; N < 65536; ++N) (N == 0 || w[N >> 3] & 1 << (N & 7)) && (C[E++] = N);
      for (var D = E - 1; E < 65536;) C[E++] = 0;
      return D;
    }
    function L(w) {
      for (var C = 0; C < 16384; C++) w[C] = {}, w[C].len = 0, w[C].lit = 0, w[C].p = null;
    }
    const $ = {
      l: 0,
      c: 0,
      lc: 0
    };
    function H(w, C, E, N, D) {
      for (; E < w;) C = C << 8 | ea(N, D), E += 8;
      E -= w, $.l = C >> E & (1 << w) - 1, $.c = C, $.lc = E;
    }
    const X = new Array(59);
    function le(w) {
      for (var C = 0; C <= 58; ++C) X[C] = 0;
      for (var C = 0; C < 65537; ++C) X[w[C]] += 1;
      for (var E = 0, C = 58; C > 0; --C) {
        var N = E + X[C] >> 1;
        X[C] = E, E = N;
      }
      for (var C = 0; C < 65537; ++C) {
        var D = w[C];
        D > 0 && (w[C] = D | X[D]++ << 6);
      }
    }
    function ie(w, C, E, N, D, G, K) {
      for (var V = E, te = 0, ee = 0; D <= G; D++) {
        if (V.value - E.value > N) return !1;
        H(6, te, ee, w, V);
        var se = $.l;
        if (te = $.c, ee = $.lc, K[D] = se, se == 63) {
          if (V.value - E.value > N) throw "Something wrong with hufUnpackEncTable";
          H(8, te, ee, w, V);
          var Q = $.l + 6;
          if (te = $.c, ee = $.lc, D + Q > G + 1) throw "Something wrong with hufUnpackEncTable";
          for (; Q--;) K[D++] = 0;
          D--;
        } else if (se >= 59) {
          var Q = se - 59 + 2;
          if (D + Q > G + 1) throw "Something wrong with hufUnpackEncTable";
          for (; Q--;) K[D++] = 0;
          D--;
        }
      }
      le(K);
    }
    function xe(w) {
      return w & 63;
    }
    function We(w) {
      return w >> 6;
    }
    function Ee(w, C, E, N) {
      for (; C <= E; C++) {
        var D = We(w[C]),
          G = xe(w[C]);
        if (D >> G) throw "Invalid table entry";
        if (G > 14) {
          var K = N[D >> G - 14];
          if (K.len) throw "Invalid table entry";
          if (K.lit++, K.p) {
            var V = K.p;
            K.p = new Array(K.lit);
            for (var te = 0; te < K.lit - 1; ++te) K.p[te] = V[te];
          } else K.p = new Array(1);
          K.p[K.lit - 1] = C;
        } else if (G) for (var ee = 0, te = 1 << 14 - G; te > 0; te--) {
          var K = N[(D << 14 - G) + ee];
          if (K.len || K.p) throw "Invalid table entry";
          K.len = G, K.lit = C, ee++;
        }
      }
      return !0;
    }
    const we = {
      c: 0,
      lc: 0
    };
    function Ze(w, C, E, N) {
      w = w << 8 | ea(E, N), C += 8, we.c = w, we.lc = C;
    }
    const ke = {
      c: 0,
      lc: 0
    };
    function ge(w, C, E, N, D, G, K, V, te, ee) {
      if (w == C) {
        N < 8 && (Ze(E, N, D, K), E = we.c, N = we.lc), N -= 8;
        var se = E >> N,
          se = new Uint8Array([se])[0];
        if (te.value + se > ee) return !1;
        for (var Q = V[te.value - 1]; se-- > 0;) V[te.value++] = Q;
      } else if (te.value < ee) V[te.value++] = w;else return !1;
      ke.c = E, ke.lc = N;
    }
    function Te(w) {
      return w & 65535;
    }
    function qe(w) {
      var C = Te(w);
      return C > 32767 ? C - 65536 : C;
    }
    const _e = {
      a: 0,
      b: 0
    };
    function Ft(w, C) {
      var E = qe(w),
        N = qe(C),
        D = N,
        G = E + (D & 1) + (D >> 1),
        K = G,
        V = G - D;
      _e.a = K, _e.b = V;
    }
    function ut(w, C) {
      var E = Te(w),
        N = Te(C),
        D = E - (N >> 1) & 65535,
        G = N + D - 32768 & 65535;
      _e.a = G, _e.b = D;
    }
    function ks(w, C, E, N, D, G, K) {
      for (var V = K < 16384, te = E > D ? D : E, ee = 1, se; ee <= te;) ee <<= 1;
      for (ee >>= 1, se = ee, ee >>= 1; ee >= 1;) {
        for (var Q = 0, _t = Q + G * (D - se), fe = G * ee, je = G * se, Oe = N * ee, De = N * se, ht, pt, Vt, Fs; Q <= _t; Q += je) {
          for (var gt = Q, Zr = Q + N * (E - se); gt <= Zr; gt += De) {
            var St = gt + Oe,
              Xt = gt + fe,
              Ro = Xt + Oe;
            V ? (Ft(w[gt + C], w[Xt + C]), ht = _e.a, Vt = _e.b, Ft(w[St + C], w[Ro + C]), pt = _e.a, Fs = _e.b, Ft(ht, pt), w[gt + C] = _e.a, w[St + C] = _e.b, Ft(Vt, Fs), w[Xt + C] = _e.a, w[Ro + C] = _e.b) : (ut(w[gt + C], w[Xt + C]), ht = _e.a, Vt = _e.b, ut(w[St + C], w[Ro + C]), pt = _e.a, Fs = _e.b, ut(ht, pt), w[gt + C] = _e.a, w[St + C] = _e.b, ut(Vt, Fs), w[Xt + C] = _e.a, w[Ro + C] = _e.b);
          }
          if (E & ee) {
            var Xt = gt + fe;
            V ? Ft(w[gt + C], w[Xt + C]) : ut(w[gt + C], w[Xt + C]), ht = _e.a, w[Xt + C] = _e.b, w[gt + C] = ht;
          }
        }
        if (D & ee) for (var gt = Q, Zr = Q + N * (E - se); gt <= Zr; gt += De) {
          var St = gt + Oe;
          V ? Ft(w[gt + C], w[St + C]) : ut(w[gt + C], w[St + C]), ht = _e.a, w[St + C] = _e.b, w[gt + C] = ht;
        }
        se = ee, ee >>= 1;
      }
      return Q;
    }
    function xt(w, C, E, N, D, G, K, V, te, ee) {
      for (var se = 0, Q = 0, _t = V, fe = Math.trunc(D.value + (G + 7) / 8); D.value < fe;) for (Ze(se, Q, E, D), se = we.c, Q = we.lc; Q >= 14;) {
        var je = se >> Q - 14 & 16383,
          Oe = C[je];
        if (Oe.len) Q -= Oe.len, ge(Oe.lit, K, se, Q, E, N, D, te, ee, _t), se = ke.c, Q = ke.lc;else {
          if (!Oe.p) throw "hufDecode issues";
          var De;
          for (De = 0; De < Oe.lit; De++) {
            for (var ht = xe(w[Oe.p[De]]); Q < ht && D.value < fe;) Ze(se, Q, E, D), se = we.c, Q = we.lc;
            if (Q >= ht && We(w[Oe.p[De]]) == (se >> Q - ht & (1 << ht) - 1)) {
              Q -= ht, ge(Oe.p[De], K, se, Q, E, N, D, te, ee, _t), se = ke.c, Q = ke.lc;
              break;
            }
          }
          if (De == Oe.lit) throw "hufDecode issues";
        }
      }
      var pt = 8 - G & 7;
      for (se >>= pt, Q -= pt; Q > 0;) {
        var Oe = C[se << 14 - Q & 16383];
        if (Oe.len) Q -= Oe.len, ge(Oe.lit, K, se, Q, E, N, D, te, ee, _t), se = ke.c, Q = ke.lc;else throw "hufDecode issues";
      }
      return !0;
    }
    function Je(w, C, E, N, D, G) {
      var K = {
          value: 0
        },
        V = E.value,
        te = Wt(C, E),
        ee = Wt(C, E);
      E.value += 4;
      var se = Wt(C, E);
      if (E.value += 4, te < 0 || te >= 65537 || ee < 0 || ee >= 65537) throw "Something wrong with HUF_ENCSIZE";
      var Q = new Array(65537),
        _t = new Array(16384);
      L(_t);
      var fe = N - (E.value - V);
      if (ie(w, C, E, fe, te, ee, Q), se > 8 * (N - (E.value - V))) throw "Something wrong with hufUncompress";
      Ee(Q, te, ee, _t), xt(Q, _t, w, C, E, se, ee, G, D, K);
    }
    function ls(w, C, E) {
      for (var N = 0; N < E; ++N) C[N] = w[C[N]];
    }
    function Ht(w) {
      for (var C = 1; C < w.length; C++) {
        var E = w[C - 1] + w[C] - 128;
        w[C] = E;
      }
    }
    function As(w, C) {
      for (var E = 0, N = Math.floor((w.length + 1) / 2), D = 0, G = w.length - 1; !(D > G || (C[D++] = w[E++], D > G));) C[D++] = w[N++];
    }
    function $s(w) {
      for (var C = w.byteLength, E = new Array(), N = 0, D = new DataView(w); C > 0;) {
        var G = D.getInt8(N++);
        if (G < 0) {
          var K = -G;
          C -= K + 1;
          for (var V = 0; V < K; V++) E.push(D.getUint8(N++));
        } else {
          var K = G;
          C -= 2;
          for (var te = D.getUint8(N++), V = 0; V < K + 1; V++) E.push(te);
        }
      }
      return E;
    }
    function Fo(w, C, E, N, D, G) {
      var St = new DataView(G.buffer),
        K = E[w.idx[0]].width,
        V = E[w.idx[0]].height,
        te = 3,
        ee = Math.floor(K / 8),
        se = Math.ceil(K / 8),
        Q = Math.ceil(V / 8),
        _t = K - (se - 1) * 8,
        fe = V - (Q - 1) * 8,
        je = {
          value: 0
        },
        Oe = new Array(te),
        De = new Array(te),
        ht = new Array(te),
        pt = new Array(te),
        Vt = new Array(te);
      for (let mt = 0; mt < te; ++mt) Vt[mt] = C[w.idx[mt]], Oe[mt] = mt < 1 ? 0 : Oe[mt - 1] + se * Q, De[mt] = new Float32Array(64), ht[mt] = new Uint16Array(64), pt[mt] = new Uint16Array(se * 64);
      for (let mt = 0; mt < Q; ++mt) {
        var Fs = 8;
        mt == Q - 1 && (Fs = fe);
        var gt = 8;
        for (let It = 0; It < se; ++It) {
          It == se - 1 && (gt = _t);
          for (let at = 0; at < te; ++at) ht[at].fill(0), ht[at][0] = D[Oe[at]++], cs(je, N, ht[at]), Ir(ht[at], De[at]), cr(De[at]);
          Wr(De);
          for (let at = 0; at < te; ++at) Io(De[at], pt[at], It * 64);
        }
        let us = 0;
        for (let It = 0; It < te; ++It) {
          const at = E[w.idx[It]].type;
          for (let fr = 8 * mt; fr < 8 * mt + Fs; ++fr) {
            us = Vt[It][fr];
            for (let Da = 0; Da < ee; ++Da) {
              const Ws = Da * 64 + (fr & 7) * 8;
              St.setUint16(us + 0 * at, pt[It][Ws + 0], !0), St.setUint16(us + 2 * at, pt[It][Ws + 1], !0), St.setUint16(us + 4 * at, pt[It][Ws + 2], !0), St.setUint16(us + 6 * at, pt[It][Ws + 3], !0), St.setUint16(us + 8 * at, pt[It][Ws + 4], !0), St.setUint16(us + 10 * at, pt[It][Ws + 5], !0), St.setUint16(us + 12 * at, pt[It][Ws + 6], !0), St.setUint16(us + 14 * at, pt[It][Ws + 7], !0), us += 16 * at;
            }
          }
          if (ee != se) for (let fr = 8 * mt; fr < 8 * mt + Fs; ++fr) {
            const Da = Vt[It][fr] + 8 * ee * 2 * at,
              Ws = ee * 64 + (fr & 7) * 8;
            for (let ta = 0; ta < gt; ++ta) St.setUint16(Da + ta * 2 * at, pt[It][Ws + ta], !0);
          }
        }
      }
      for (var Zr = new Uint16Array(K), St = new DataView(G.buffer), Xt = 0; Xt < te; ++Xt) {
        E[w.idx[Xt]].decoded = !0;
        var Ro = E[w.idx[Xt]].type;
        if (E[Xt].type == 2) for (var b0 = 0; b0 < V; ++b0) {
          const mt = Vt[Xt][b0];
          for (var mr = 0; mr < K; ++mr) Zr[mr] = St.getUint16(mt + mr * 2 * Ro, !0);
          for (var mr = 0; mr < K; ++mr) St.setFloat32(mt + mr * 2 * Ro, Z(Zr[mr]), !0);
        }
      }
    }
    function cs(w, C, E) {
      for (var N, D = 1; D < 64;) N = C[w.value], N == 65280 ? D = 64 : N >> 8 == 255 ? D += N & 255 : (E[D] = N, D++), w.value++;
    }
    function Ir(w, C) {
      C[0] = Z(w[0]), C[1] = Z(w[1]), C[2] = Z(w[5]), C[3] = Z(w[6]), C[4] = Z(w[14]), C[5] = Z(w[15]), C[6] = Z(w[27]), C[7] = Z(w[28]), C[8] = Z(w[2]), C[9] = Z(w[4]), C[10] = Z(w[7]), C[11] = Z(w[13]), C[12] = Z(w[16]), C[13] = Z(w[26]), C[14] = Z(w[29]), C[15] = Z(w[42]), C[16] = Z(w[3]), C[17] = Z(w[8]), C[18] = Z(w[12]), C[19] = Z(w[17]), C[20] = Z(w[25]), C[21] = Z(w[30]), C[22] = Z(w[41]), C[23] = Z(w[43]), C[24] = Z(w[9]), C[25] = Z(w[11]), C[26] = Z(w[18]), C[27] = Z(w[24]), C[28] = Z(w[31]), C[29] = Z(w[40]), C[30] = Z(w[44]), C[31] = Z(w[53]), C[32] = Z(w[10]), C[33] = Z(w[19]), C[34] = Z(w[23]), C[35] = Z(w[32]), C[36] = Z(w[39]), C[37] = Z(w[45]), C[38] = Z(w[52]), C[39] = Z(w[54]), C[40] = Z(w[20]), C[41] = Z(w[22]), C[42] = Z(w[33]), C[43] = Z(w[38]), C[44] = Z(w[46]), C[45] = Z(w[51]), C[46] = Z(w[55]), C[47] = Z(w[60]), C[48] = Z(w[21]), C[49] = Z(w[34]), C[50] = Z(w[37]), C[51] = Z(w[47]), C[52] = Z(w[50]), C[53] = Z(w[56]), C[54] = Z(w[59]), C[55] = Z(w[61]), C[56] = Z(w[35]), C[57] = Z(w[36]), C[58] = Z(w[48]), C[59] = Z(w[49]), C[60] = Z(w[57]), C[61] = Z(w[58]), C[62] = Z(w[62]), C[63] = Z(w[63]);
    }
    function cr(w) {
      const C = .5 * Math.cos(.7853975),
        E = .5 * Math.cos(3.14159 / 16),
        N = .5 * Math.cos(3.14159 / 8),
        D = .5 * Math.cos(3 * 3.14159 / 16),
        G = .5 * Math.cos(5 * 3.14159 / 16),
        K = .5 * Math.cos(3 * 3.14159 / 8),
        V = .5 * Math.cos(7 * 3.14159 / 16);
      for (var te = new Array(4), ee = new Array(4), se = new Array(4), Q = new Array(4), _t = 0; _t < 8; ++_t) {
        var fe = _t * 8;
        te[0] = N * w[fe + 2], te[1] = K * w[fe + 2], te[2] = N * w[fe + 6], te[3] = K * w[fe + 6], ee[0] = E * w[fe + 1] + D * w[fe + 3] + G * w[fe + 5] + V * w[fe + 7], ee[1] = D * w[fe + 1] - V * w[fe + 3] - E * w[fe + 5] - G * w[fe + 7], ee[2] = G * w[fe + 1] - E * w[fe + 3] + V * w[fe + 5] + D * w[fe + 7], ee[3] = V * w[fe + 1] - G * w[fe + 3] + D * w[fe + 5] - E * w[fe + 7], se[0] = C * (w[fe + 0] + w[fe + 4]), se[3] = C * (w[fe + 0] - w[fe + 4]), se[1] = te[0] + te[3], se[2] = te[1] - te[2], Q[0] = se[0] + se[1], Q[1] = se[3] + se[2], Q[2] = se[3] - se[2], Q[3] = se[0] - se[1], w[fe + 0] = Q[0] + ee[0], w[fe + 1] = Q[1] + ee[1], w[fe + 2] = Q[2] + ee[2], w[fe + 3] = Q[3] + ee[3], w[fe + 4] = Q[3] - ee[3], w[fe + 5] = Q[2] - ee[2], w[fe + 6] = Q[1] - ee[1], w[fe + 7] = Q[0] - ee[0];
      }
      for (var je = 0; je < 8; ++je) te[0] = N * w[16 + je], te[1] = K * w[16 + je], te[2] = N * w[48 + je], te[3] = K * w[48 + je], ee[0] = E * w[8 + je] + D * w[24 + je] + G * w[40 + je] + V * w[56 + je], ee[1] = D * w[8 + je] - V * w[24 + je] - E * w[40 + je] - G * w[56 + je], ee[2] = G * w[8 + je] - E * w[24 + je] + V * w[40 + je] + D * w[56 + je], ee[3] = V * w[8 + je] - G * w[24 + je] + D * w[40 + je] - E * w[56 + je], se[0] = C * (w[je] + w[32 + je]), se[3] = C * (w[je] - w[32 + je]), se[1] = te[0] + te[3], se[2] = te[1] - te[2], Q[0] = se[0] + se[1], Q[1] = se[3] + se[2], Q[2] = se[3] - se[2], Q[3] = se[0] - se[1], w[0 + je] = Q[0] + ee[0], w[8 + je] = Q[1] + ee[1], w[16 + je] = Q[2] + ee[2], w[24 + je] = Q[3] + ee[3], w[32 + je] = Q[3] - ee[3], w[40 + je] = Q[2] - ee[2], w[48 + je] = Q[1] - ee[1], w[56 + je] = Q[0] - ee[0];
    }
    function Wr(w) {
      for (var C = 0; C < 64; ++C) {
        var E = w[0][C],
          N = w[1][C],
          D = w[2][C];
        w[0][C] = E + 1.5747 * D, w[1][C] = E - .1873 * N - .4682 * D, w[2][C] = E + 1.8556 * N;
      }
    }
    function Io(w, C, E) {
      for (var N = 0; N < 64; ++N) C[E + N] = Yn.toHalfFloat(Vr(w[N]));
    }
    function Vr(w) {
      return w <= 1 ? Math.sign(w) * Math.pow(Math.abs(w), 2.2) : Math.sign(w) * Math.pow(_, Math.abs(w) - 1);
    }
    function dr(w) {
      return new DataView(w.array.buffer, w.offset.value, w.size);
    }
    function Hs(w) {
      var C = w.viewer.buffer.slice(w.offset.value, w.offset.value + w.size),
        E = new Uint8Array($s(C)),
        N = new Uint8Array(E.length);
      return Ht(E), As(E, N), new DataView(N.buffer);
    }
    function Er(w) {
      var C = w.array.slice(w.offset.value, w.offset.value + w.size),
        E = Zi(C),
        N = new Uint8Array(E.length);
      return Ht(E), As(E, N), new DataView(N.buffer);
    }
    function Eo(w) {
      for (var C = w.viewer, E = {
          value: w.offset.value
        }, N = new Uint16Array(w.width * w.scanlineBlockSize * (w.channels * w.type)), D = new Uint8Array(8192), G = 0, K = new Array(w.channels), V = 0; V < w.channels; V++) K[V] = {}, K[V].start = G, K[V].end = K[V].start, K[V].nx = w.width, K[V].ny = w.lines, K[V].size = w.type, G += K[V].nx * K[V].ny * K[V].size;
      var te = Gt(C, E),
        ee = Gt(C, E);
      if (ee >= 8192) throw "Something is wrong with PIZ_COMPRESSION BITMAP_SIZE";
      if (te <= ee) for (var V = 0; V < ee - te + 1; V++) D[V + te] = O(C, E);
      var se = new Uint16Array(65536),
        Q = z(D, se),
        _t = Wt(C, E);
      Je(w.array, C, E, _t, N, G);
      for (var V = 0; V < w.channels; ++V) for (var fe = K[V], je = 0; je < K[V].size; ++je) ks(N, fe.start + je, fe.nx, fe.size, fe.ny, fe.nx * fe.size, Q);
      ls(se, N, G);
      for (var Oe = 0, De = new Uint8Array(N.buffer.byteLength), ht = 0; ht < w.lines; ht++) for (var pt = 0; pt < w.channels; pt++) {
        var fe = K[pt],
          Vt = fe.nx * fe.size,
          Fs = new Uint8Array(N.buffer, fe.end * 2, Vt * 2);
        De.set(Fs, Oe), Oe += Vt * 2, fe.end += Vt;
      }
      return new DataView(De.buffer);
    }
    function ds(w) {
      var C = w.array.slice(w.offset.value, w.offset.value + w.size),
        E = Zi(C);
      const N = w.lines * w.channels * w.width,
        D = w.type == 1 ? new Uint16Array(N) : new Uint32Array(N);
      let G = 0,
        K = 0;
      const V = new Array(4);
      for (let te = 0; te < w.lines; te++) for (let ee = 0; ee < w.channels; ee++) {
        let se = 0;
        switch (w.type) {
          case 1:
            V[0] = G, V[1] = V[0] + w.width, G = V[1] + w.width;
            for (let Q = 0; Q < w.width; ++Q) {
              const _t = E[V[0]++] << 8 | E[V[1]++];
              se += _t, D[K] = se, K++;
            }
            break;
          case 2:
            V[0] = G, V[1] = V[0] + w.width, V[2] = V[1] + w.width, G = V[2] + w.width;
            for (let Q = 0; Q < w.width; ++Q) {
              const _t = E[V[0]++] << 24 | E[V[1]++] << 16 | E[V[2]++] << 8;
              se += _t, D[K] = se, K++;
            }
            break;
        }
      }
      return new DataView(D.buffer);
    }
    function ur(w) {
      var C = w.viewer,
        E = {
          value: w.offset.value
        },
        N = new Uint8Array(w.width * w.lines * (w.channels * w.type * 2)),
        D = {
          version: W(C, E),
          unknownUncompressedSize: W(C, E),
          unknownCompressedSize: W(C, E),
          acCompressedSize: W(C, E),
          dcCompressedSize: W(C, E),
          rleCompressedSize: W(C, E),
          rleUncompressedSize: W(C, E),
          rleRawSize: W(C, E),
          totalAcUncompressedCount: W(C, E),
          totalDcUncompressedCount: W(C, E),
          acCompression: W(C, E)
        };
      if (D.version < 2) throw "EXRLoader.parse: " + j0.compression + " version " + D.version + " is unsupported";
      for (var G = new Array(), K = Gt(C, E) - 2; K > 0;) {
        var V = hr(C.buffer, E),
          te = O(C, E),
          ee = te >> 2 & 3,
          se = (te >> 4) - 1,
          Q = new Int8Array([se])[0],
          _t = O(C, E);
        G.push({
          name: V,
          index: Q,
          type: _t,
          compression: ee
        }), K -= V.length + 3;
      }
      for (var fe = j0.channels, je = new Array(w.channels), Oe = 0; Oe < w.channels; ++Oe) {
        var De = je[Oe] = {},
          ht = fe[Oe];
        De.name = ht.name, De.compression = 0, De.decoded = !1, De.type = ht.pixelType, De.pLinear = ht.pLinear, De.width = w.width, De.height = w.lines;
      }
      for (var pt = {
          idx: new Array(3)
        }, Vt = 0; Vt < w.channels; ++Vt) for (var De = je[Vt], Oe = 0; Oe < G.length; ++Oe) {
        var Fs = G[Oe];
        De.name == Fs.name && (De.compression = Fs.compression, Fs.index >= 0 && (pt.idx[Fs.index] = Vt), De.offset = Vt);
      }
      if (D.acCompressedSize > 0) switch (D.acCompression) {
        case 0:
          var St = new Uint16Array(D.totalAcUncompressedCount);
          Je(w.array, C, E, D.acCompressedSize, St, D.totalAcUncompressedCount);
          break;
        case 1:
          var gt = w.array.slice(E.value, E.value + D.totalAcUncompressedCount),
            Zr = Zi(gt),
            St = new Uint16Array(Zr.buffer);
          E.value += D.totalAcUncompressedCount;
          break;
      }
      if (D.dcCompressedSize > 0) {
        var Xt = {
            array: w.array,
            offset: E,
            size: D.dcCompressedSize
          },
          Ro = new Uint16Array(Er(Xt).buffer);
        E.value += D.dcCompressedSize;
      }
      if (D.rleRawSize > 0) {
        var gt = w.array.slice(E.value, E.value + D.rleCompressedSize),
          Zr = Zi(gt),
          b0 = $s(Zr.buffer);
        E.value += D.rleCompressedSize;
      }
      for (var mr = 0, mt = new Array(je.length), Oe = 0; Oe < mt.length; ++Oe) mt[Oe] = new Array();
      for (var us = 0; us < w.lines; ++us) for (var It = 0; It < je.length; ++It) mt[It].push(mr), mr += je[It].width * w.type * 2;
      Fo(pt, mt, je, St, Ro, N);
      for (var Oe = 0; Oe < je.length; ++Oe) {
        var De = je[Oe];
        if (!De.decoded) switch (De.compression) {
          case 2:
            for (var at = 0, fr = 0, us = 0; us < w.lines; ++us) {
              for (var Da = mt[Oe][at], Ws = 0; Ws < De.width; ++Ws) {
                for (var ta = 0; ta < 2 * De.type; ++ta) N[Da++] = b0[fr + ta * De.width * De.height];
                fr++;
              }
              at++;
            }
            break;
          default:
            throw "EXRLoader.parse: unsupported channel compression";
        }
      }
      return new DataView(N.buffer);
    }
    function hr(w, C) {
      for (var E = new Uint8Array(w), N = 0; E[C.value + N] != 0;) N += 1;
      var D = new TextDecoder().decode(E.slice(C.value, C.value + N));
      return C.value = C.value + N + 1, D;
    }
    function _o(w, C, E) {
      var N = new TextDecoder().decode(new Uint8Array(w).slice(C.value, C.value + E));
      return C.value = C.value + E, N;
    }
    function Yr(w, C) {
      var E = Oo(w, C),
        N = Wt(w, C);
      return [E, N];
    }
    function p0(w, C) {
      var E = Wt(w, C),
        N = Wt(w, C);
      return [E, N];
    }
    function Oo(w, C) {
      var E = w.getInt32(C.value, !0);
      return C.value = C.value + 4, E;
    }
    function Wt(w, C) {
      var E = w.getUint32(C.value, !0);
      return C.value = C.value + 4, E;
    }
    function ea(w, C) {
      var E = w[C.value];
      return C.value = C.value + 1, E;
    }
    function O(w, C) {
      var E = w.getUint8(C.value);
      return C.value = C.value + 1, E;
    }
    const W = function (w, C) {
      let E;
      return "getBigInt64" in DataView.prototype ? E = Number(w.getBigInt64(C.value, !0)) : E = w.getUint32(C.value + 4, !0) + Number(w.getUint32(C.value, !0) << 32), C.value += 8, E;
    };
    function ne(w, C) {
      var E = w.getFloat32(C.value, !0);
      return C.value += 4, E;
    }
    function Ne(w, C) {
      return Yn.toHalfFloat(ne(w, C));
    }
    function Z(w) {
      var C = (w & 31744) >> 10,
        E = w & 1023;
      return (w >> 15 ? -1 : 1) * (C ? C === 31 ? E ? NaN : 1 / 0 : Math.pow(2, C - 15) * (1 + E / 1024) : 6103515625e-14 * (E / 1024));
    }
    function Gt(w, C) {
      var E = w.getUint16(C.value, !0);
      return C.value += 2, E;
    }
    function Xr(w, C) {
      return Z(Gt(w, C));
    }
    function Xh(w, C, E, N) {
      for (var D = E.value, G = []; E.value < D + N - 1;) {
        var K = hr(C, E),
          V = Oo(w, E),
          te = O(w, E);
        E.value += 3;
        var ee = Oo(w, E),
          se = Oo(w, E);
        G.push({
          name: K,
          pixelType: V,
          pLinear: te,
          xSampling: ee,
          ySampling: se
        });
      }
      return E.value += 1, G;
    }
    function Wi(w, C) {
      var E = ne(w, C),
        N = ne(w, C),
        D = ne(w, C),
        G = ne(w, C),
        K = ne(w, C),
        V = ne(w, C),
        te = ne(w, C),
        ee = ne(w, C);
      return {
        redX: E,
        redY: N,
        greenX: D,
        greenY: G,
        blueX: K,
        blueY: V,
        whiteX: te,
        whiteY: ee
      };
    }
    function _r(w, C) {
      var E = ["NO_COMPRESSION", "RLE_COMPRESSION", "ZIPS_COMPRESSION", "ZIP_COMPRESSION", "PIZ_COMPRESSION", "PXR24_COMPRESSION", "B44_COMPRESSION", "B44A_COMPRESSION", "DWAA_COMPRESSION", "DWAB_COMPRESSION"],
        N = O(w, C);
      return E[N];
    }
    function Or(w, C) {
      var E = Wt(w, C),
        N = Wt(w, C),
        D = Wt(w, C),
        G = Wt(w, C);
      return {
        xMin: E,
        yMin: N,
        xMax: D,
        yMax: G
      };
    }
    function za(w, C) {
      var E = ["INCREASING_Y"],
        N = O(w, C);
      return E[N];
    }
    function Na(w, C) {
      var E = ne(w, C),
        N = ne(w, C);
      return [E, N];
    }
    function La(w, C) {
      var E = ne(w, C),
        N = ne(w, C),
        D = ne(w, C);
      return [E, N, D];
    }
    function An(w, C, E, N, D) {
      if (N === "string" || N === "stringvector" || N === "iccProfile") return _o(C, E, D);
      if (N === "chlist") return Xh(w, C, E, D);
      if (N === "chromaticities") return Wi(w, E);
      if (N === "compression") return _r(w, E);
      if (N === "box2i") return Or(w, E);
      if (N === "lineOrder") return za(w, E);
      if (N === "float") return ne(w, E);
      if (N === "v2f") return Na(w, E);
      if (N === "v3f") return La(w, E);
      if (N === "int") return Oo(w, E);
      if (N === "rational") return Yr(w, E);
      if (N === "timecode") return p0(w, E);
      if (N === "preview") return E.value += D, "skipped";
      E.value += D;
    }
    function Ig(w, C, E) {
      const N = {};
      if (w.getUint32(0, !0) != 20000630) throw "THREE.EXRLoader: provided file doesn't appear to be in OpenEXR format.";
      N.version = w.getUint8(4);
      const D = w.getUint8(5);
      N.spec = {
        singleTile: !!(D & 2),
        longName: !!(D & 4),
        deepFormat: !!(D & 8),
        multiPart: !!(D & 16)
      }, E.value = 8;
      for (var G = !0; G;) {
        var K = hr(C, E);
        if (K == 0) G = !1;else {
          var V = hr(C, E),
            te = Wt(w, E),
            ee = An(w, C, E, V, te);
          ee === void 0 ? console.warn(`EXRLoader.parse: skipped unknown header attribute type '${V}'.`) : N[K] = ee;
        }
      }
      if ((D & -5) != 0) throw console.error("EXRHeader:", N), "THREE.EXRLoader: provided file is currently unsupported.";
      return N;
    }
    function Eg(w, C, E, N, D) {
      const G = {
        size: 0,
        viewer: C,
        array: E,
        offset: N,
        width: w.dataWindow.xMax - w.dataWindow.xMin + 1,
        height: w.dataWindow.yMax - w.dataWindow.yMin + 1,
        channels: w.channels.length,
        bytesPerLine: null,
        lines: null,
        inputSize: null,
        type: w.channels[0].pixelType,
        uncompress: null,
        getter: null,
        format: null,
        [v0 ? "colorSpace" : "encoding"]: null
      };
      switch (w.compression) {
        case "NO_COMPRESSION":
          G.lines = 1, G.uncompress = dr;
          break;
        case "RLE_COMPRESSION":
          G.lines = 1, G.uncompress = Hs;
          break;
        case "ZIPS_COMPRESSION":
          G.lines = 1, G.uncompress = Er;
          break;
        case "ZIP_COMPRESSION":
          G.lines = 16, G.uncompress = Er;
          break;
        case "PIZ_COMPRESSION":
          G.lines = 32, G.uncompress = Eo;
          break;
        case "PXR24_COMPRESSION":
          G.lines = 16, G.uncompress = ds;
          break;
        case "DWAA_COMPRESSION":
          G.lines = 32, G.uncompress = ur;
          break;
        case "DWAB_COMPRESSION":
          G.lines = 256, G.uncompress = ur;
          break;
        default:
          throw "EXRLoader.parse: " + w.compression + " is unsupported";
      }
      if (G.scanlineBlockSize = G.lines, G.type == 1) switch (D) {
        case Ho:
          G.getter = Xr, G.inputSize = 2;
          break;
        case Yt:
          G.getter = Gt, G.inputSize = 2;
          break;
      } else if (G.type == 2) switch (D) {
        case Ho:
          G.getter = ne, G.inputSize = 4;
          break;
        case Yt:
          G.getter = Ne, G.inputSize = 4;
      } else throw "EXRLoader.parse: unsupported pixelType " + G.type + " for " + w.compression + ".";
      G.blockCount = (w.dataWindow.yMax + 1) / G.scanlineBlockSize;
      for (var K = 0; K < G.blockCount; K++) W(C, N);
      G.outputChannels = G.channels == 3 ? 4 : G.channels;
      const V = G.width * G.height * G.outputChannels;
      switch (D) {
        case Ho:
          G.byteArray = new Float32Array(V), G.channels < G.outputChannels && G.byteArray.fill(1, 0, V);
          break;
        case Yt:
          G.byteArray = new Uint16Array(V), G.channels < G.outputChannels && G.byteArray.fill(15360, 0, V);
          break;
        default:
          console.error("THREE.EXRLoader: unsupported type: ", D);
          break;
      }
      return G.bytesPerLine = G.width * G.inputSize * G.channels, G.outputChannels == 4 ? G.format = yo : G.format = Ug, v0 ? G.colorSpace = "srgb-linear" : G.encoding = 3e3, G;
    }
    const Vi = new DataView(s),
      _g = new Uint8Array(s),
      g0 = {
        value: 0
      },
      j0 = Ig(Vi, s, g0),
      He = Eg(j0, Vi, _g, g0, this.type),
      Zh = {
        value: 0
      },
      Og = {
        R: 0,
        G: 1,
        B: 2,
        A: 3,
        Y: 0
      };
    for (let w = 0; w < He.height / He.scanlineBlockSize; w++) {
      const C = Wt(Vi, g0);
      He.size = Wt(Vi, g0), He.lines = C + He.scanlineBlockSize > He.height ? He.height - C : He.scanlineBlockSize;
      const N = He.size < He.lines * He.bytesPerLine ? He.uncompress(He) : dr(He);
      g0.value += He.size;
      for (let D = 0; D < He.scanlineBlockSize; D++) {
        const G = D + w * He.scanlineBlockSize;
        if (G >= He.height) break;
        for (let K = 0; K < He.channels; K++) {
          const V = Og[j0.channels[K].name];
          for (let te = 0; te < He.width; te++) {
            Zh.value = (D * (He.channels * He.width) + K * He.width + te) * He.inputSize;
            const ee = (He.height - 1 - G) * (He.width * He.outputChannels) + te * He.outputChannels + V;
            He.byteArray[ee] = He.getter(N, Zh);
          }
        }
      }
    }
    return {
      header: j0,
      width: He.width,
      height: He.height,
      data: He.byteArray,
      format: He.format,
      [v0 ? "colorSpace" : "encoding"]: He[v0 ? "colorSpace" : "encoding"],
      type: this.type
    };
  }
  setDataType(s) {
    return this.type = s, this;
  }
  load(s, r, o, a) {
    function n(i, l) {
      v0 ? i.colorSpace = l.colorSpace : i.encoding = l.encoding, i.minFilter = $t, i.magFilter = $t, i.generateMipmaps = !1, i.flipY = !1, r && r(i, l);
    }
    return super.load(s, n, o, a);
  }
}
const am = new Pu();
const Ji = new I();
class Ou extends Bg {
  constructor() {
    super(), this.isLineSegmentsGeometry = !0, this.type = "LineSegmentsGeometry";
    const s = [-1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1, 0],
      r = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2],
      o = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
    this.setIndex(o), this.setAttribute("position", new re(s, 3)), this.setAttribute("uv", new re(r, 2));
  }
  applyMatrix4(s) {
    const r = this.attributes.instanceStart,
      o = this.attributes.instanceEnd;
    return r !== void 0 && (r.applyMatrix4(s), o.applyMatrix4(s), r.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  setPositions(s) {
    let r;
    s instanceof Float32Array ? r = s : Array.isArray(s) && (r = new Float32Array(s));
    const o = new ad(r, 6, 1);
    return this.setAttribute("instanceStart", new Xn(o, 3, 0)), this.setAttribute("instanceEnd", new Xn(o, 3, 3)), this.computeBoundingBox(), this.computeBoundingSphere(), this;
  }
  setColors(s, r = 3) {
    let o;
    s instanceof Float32Array ? o = s : Array.isArray(s) && (o = new Float32Array(s));
    const a = new ad(o, r * 2, 1);
    return this.setAttribute("instanceColorStart", new Xn(a, r, 0)), this.setAttribute("instanceColorEnd", new Xn(a, r, r)), this;
  }
  fromWireframeGeometry(s) {
    return this.setPositions(s.attributes.position.array), this;
  }
  fromEdgesGeometry(s) {
    return this.setPositions(s.attributes.position.array), this;
  }
  fromMesh(s) {
    return this.fromWireframeGeometry(new $g(s.geometry)), this;
  }
  fromLineSegments(s) {
    const r = s.geometry;
    return this.setPositions(r.attributes.position.array), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Pu());
    const s = this.attributes.instanceStart,
      r = this.attributes.instanceEnd;
    s !== void 0 && r !== void 0 && (this.boundingBox.setFromBufferAttribute(s), am.setFromBufferAttribute(r), this.boundingBox.union(am));
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new Jf()), this.boundingBox === null && this.computeBoundingBox();
    const s = this.attributes.instanceStart,
      r = this.attributes.instanceEnd;
    if (s !== void 0 && r !== void 0) {
      const o = this.boundingSphere.center;
      this.boundingBox.getCenter(o);
      let a = 0;
      for (let n = 0, i = s.count; n < i; n++) Ji.fromBufferAttribute(s, n), a = Math.max(a, o.distanceToSquared(Ji)), Ji.fromBufferAttribute(r, n), a = Math.max(a, o.distanceToSquared(Ji));
      this.boundingSphere.radius = Math.sqrt(a), isNaN(this.boundingSphere.radius) && console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.", this);
    }
  }
  toJSON() {}
  applyMatrix(s) {
    return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."), this.applyMatrix4(s);
  }
}
class ux extends Ou {
  constructor() {
    super(), this.isLineGeometry = !0, this.type = "LineGeometry";
  }
  setPositions(s) {
    const r = s.length - 3,
      o = new Float32Array(2 * r);
    for (let a = 0; a < r; a += 3) o[2 * a] = s[a], o[2 * a + 1] = s[a + 1], o[2 * a + 2] = s[a + 2], o[2 * a + 3] = s[a + 3], o[2 * a + 4] = s[a + 4], o[2 * a + 5] = s[a + 5];
    return super.setPositions(o), this;
  }
  setColors(s, r = 3) {
    const o = s.length - r,
      a = new Float32Array(2 * o);
    if (r === 3) for (let n = 0; n < o; n += r) a[2 * n] = s[n], a[2 * n + 1] = s[n + 1], a[2 * n + 2] = s[n + 2], a[2 * n + 3] = s[n + 3], a[2 * n + 4] = s[n + 4], a[2 * n + 5] = s[n + 5];else for (let n = 0; n < o; n += r) a[2 * n] = s[n], a[2 * n + 1] = s[n + 1], a[2 * n + 2] = s[n + 2], a[2 * n + 3] = s[n + 3], a[2 * n + 4] = s[n + 4], a[2 * n + 5] = s[n + 5], a[2 * n + 6] = s[n + 6], a[2 * n + 7] = s[n + 7];
    return super.setColors(a, r), this;
  }
  fromLine(s) {
    const r = s.geometry;
    return this.setPositions(r.attributes.position.array), this;
  }
}
class Ru extends js {
  constructor(s) {
    super({
      type: "LineMaterial",
      uniforms: Go.clone(Go.merge([Jh.common, Jh.fog, {
        worldUnits: {
          value: 1
        },
        linewidth: {
          value: 1
        },
        resolution: {
          value: new Re(1, 1)
        },
        dashOffset: {
          value: 0
        },
        dashScale: {
          value: 1
        },
        dashSize: {
          value: 1
        },
        gapSize: {
          value: 1
        }
      }])),
      vertexShader: `
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,
      fragmentShader: `
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${Ec >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,
      clipping: !0
    }), this.isLineMaterial = !0, this.onBeforeCompile = function () {
      this.transparent ? this.defines.USE_LINE_COLOR_ALPHA = "1" : delete this.defines.USE_LINE_COLOR_ALPHA;
    }, Object.defineProperties(this, {
      color: {
        enumerable: !0,
        get: function () {
          return this.uniforms.diffuse.value;
        },
        set: function (r) {
          this.uniforms.diffuse.value = r;
        }
      },
      worldUnits: {
        enumerable: !0,
        get: function () {
          return "WORLD_UNITS" in this.defines;
        },
        set: function (r) {
          r === !0 ? this.defines.WORLD_UNITS = "" : delete this.defines.WORLD_UNITS;
        }
      },
      linewidth: {
        enumerable: !0,
        get: function () {
          return this.uniforms.linewidth.value;
        },
        set: function (r) {
          this.uniforms.linewidth.value = r;
        }
      },
      dashed: {
        enumerable: !0,
        get: function () {
          return "USE_DASH" in this.defines;
        },
        set(r) {
          !!r != "USE_DASH" in this.defines && (this.needsUpdate = !0), r === !0 ? this.defines.USE_DASH = "" : delete this.defines.USE_DASH;
        }
      },
      dashScale: {
        enumerable: !0,
        get: function () {
          return this.uniforms.dashScale.value;
        },
        set: function (r) {
          this.uniforms.dashScale.value = r;
        }
      },
      dashSize: {
        enumerable: !0,
        get: function () {
          return this.uniforms.dashSize.value;
        },
        set: function (r) {
          this.uniforms.dashSize.value = r;
        }
      },
      dashOffset: {
        enumerable: !0,
        get: function () {
          return this.uniforms.dashOffset.value;
        },
        set: function (r) {
          this.uniforms.dashOffset.value = r;
        }
      },
      gapSize: {
        enumerable: !0,
        get: function () {
          return this.uniforms.gapSize.value;
        },
        set: function (r) {
          this.uniforms.gapSize.value = r;
        }
      },
      opacity: {
        enumerable: !0,
        get: function () {
          return this.uniforms.opacity.value;
        },
        set: function (r) {
          this.uniforms.opacity.value = r;
        }
      },
      resolution: {
        enumerable: !0,
        get: function () {
          return this.uniforms.resolution.value;
        },
        set: function (r) {
          this.uniforms.resolution.value.copy(r);
        }
      },
      alphaToCoverage: {
        enumerable: !0,
        get: function () {
          return "USE_ALPHA_TO_COVERAGE" in this.defines;
        },
        set: function (r) {
          !!r != "USE_ALPHA_TO_COVERAGE" in this.defines && (this.needsUpdate = !0), r === !0 ? (this.defines.USE_ALPHA_TO_COVERAGE = "", this.extensions.derivatives = !0) : (delete this.defines.USE_ALPHA_TO_COVERAGE, this.extensions.derivatives = !1);
        }
      }
    }), this.setValues(s);
  }
}
const i1 = new Pa();
const nm = new I();
const im = new I();
const ts = new Pa();
const ss = new Pa();
const qr = new Pa();
const l1 = new I();
const c1 = new Wo();
const rs = new Hg();
const lm = new I();
const Ki = new Pu();
const Qi = new Jf();
const Jr = new Pa();
let po;
let ln;
function cm(e, s, r) {
  return Jr.set(0, 0, -s, 1).applyMatrix4(e.projectionMatrix), Jr.multiplyScalar(1 / Jr.w), Jr.x = ln / r.width, Jr.y = ln / r.height, Jr.applyMatrix4(e.projectionMatrixInverse), Jr.multiplyScalar(1 / Jr.w), Math.abs(Math.max(Jr.x, Jr.y));
}
function f4(e, s) {
  const r = e.matrixWorld,
    o = e.geometry,
    a = o.attributes.instanceStart,
    n = o.attributes.instanceEnd,
    i = Math.min(o.instanceCount, a.count);
  for (let l = 0, c = i; l < c; l++) {
    rs.start.fromBufferAttribute(a, l), rs.end.fromBufferAttribute(n, l), rs.applyMatrix4(r);
    const d = new I(),
      u = new I();
    po.distanceSqToSegment(rs.start, rs.end, u, d), u.distanceTo(d) < ln * .5 && s.push({
      point: u,
      pointOnLine: d,
      distance: po.origin.distanceTo(u),
      object: e,
      face: null,
      faceIndex: l,
      uv: null,
      [ox]: null
    });
  }
}
function x4(e, s, r) {
  const o = s.projectionMatrix,
    n = e.material.resolution,
    i = e.matrixWorld,
    l = e.geometry,
    c = l.attributes.instanceStart,
    d = l.attributes.instanceEnd,
    u = Math.min(l.instanceCount, c.count),
    h = -s.near;
  po.at(1, qr), qr.w = 1, qr.applyMatrix4(s.matrixWorldInverse), qr.applyMatrix4(o), qr.multiplyScalar(1 / qr.w), qr.x *= n.x / 2, qr.y *= n.y / 2, qr.z = 0, l1.copy(qr), c1.multiplyMatrices(s.matrixWorldInverse, i);
  for (let m = 0, f = u; m < f; m++) {
    if (ts.fromBufferAttribute(c, m), ss.fromBufferAttribute(d, m), ts.w = 1, ss.w = 1, ts.applyMatrix4(c1), ss.applyMatrix4(c1), ts.z > h && ss.z > h) continue;
    if (ts.z > h) {
      const M = ts.z - ss.z,
        S = (ts.z - h) / M;
      ts.lerp(ss, S);
    } else if (ss.z > h) {
      const M = ss.z - ts.z,
        S = (ss.z - h) / M;
      ss.lerp(ts, S);
    }
    ts.applyMatrix4(o), ss.applyMatrix4(o), ts.multiplyScalar(1 / ts.w), ss.multiplyScalar(1 / ss.w), ts.x *= n.x / 2, ts.y *= n.y / 2, ss.x *= n.x / 2, ss.y *= n.y / 2, rs.start.copy(ts), rs.start.z = 0, rs.end.copy(ss), rs.end.z = 0;
    const p = rs.closestPointToPointParameter(l1, !0);
    rs.at(p, lm);
    const g = Ce.lerp(ts.z, ss.z, p),
      b = g >= -1 && g <= 1,
      v = l1.distanceTo(lm) < ln * .5;
    if (b && v) {
      rs.start.fromBufferAttribute(c, m), rs.end.fromBufferAttribute(d, m), rs.start.applyMatrix4(i), rs.end.applyMatrix4(i);
      const M = new I(),
        S = new I();
      po.distanceSqToSegment(rs.start, rs.end, S, M), r.push({
        point: S,
        pointOnLine: M,
        distance: po.origin.distanceTo(S),
        object: e,
        face: null,
        faceIndex: m,
        uv: null,
        [ox]: null
      });
    }
  }
}
class hx extends Ia {
  constructor(s = new Ou(), r = new Ru({
    color: Math.random() * 16777215
  })) {
    super(s, r), this.isLineSegments2 = !0, this.type = "LineSegments2";
  }
  computeLineDistances() {
    const s = this.geometry,
      r = s.attributes.instanceStart,
      o = s.attributes.instanceEnd,
      a = new Float32Array(2 * r.count);
    for (let i = 0, l = 0, c = r.count; i < c; i++, l += 2) nm.fromBufferAttribute(r, i), im.fromBufferAttribute(o, i), a[l] = l === 0 ? 0 : a[l - 1], a[l + 1] = a[l] + nm.distanceTo(im);
    const n = new ad(a, 2, 1);
    return s.setAttribute("instanceDistanceStart", new Xn(n, 1, 0)), s.setAttribute("instanceDistanceEnd", new Xn(n, 1, 1)), this;
  }
  raycast(s, r) {
    const o = this.material.worldUnits,
      a = s.camera;
    a === null && !o && console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');
    const n = s.params.Line2 !== void 0 && s.params.Line2.threshold || 0;
    po = s.ray;
    const i = this.matrixWorld,
      l = this.geometry,
      c = this.material;
    ln = c.linewidth + n, l.boundingSphere === null && l.computeBoundingSphere(), Qi.copy(l.boundingSphere).applyMatrix4(i);
    let d;
    if (o) d = ln * .5;else {
      const h = Math.max(a.near, Qi.distanceToPoint(po.origin));
      d = cm(a, h, c.resolution);
    }
    if (Qi.radius += d, po.intersectsSphere(Qi) === !1) return;
    l.boundingBox === null && l.computeBoundingBox(), Ki.copy(l.boundingBox).applyMatrix4(i);
    let u;
    if (o) u = ln * .5;else {
      const h = Math.max(a.near, Ki.distanceToPoint(po.origin));
      u = cm(a, h, c.resolution);
    }
    Ki.expandByScalar(u), po.intersectsBox(Ki) !== !1 && (o ? f4(this, r) : x4(this, a, r));
  }
  onBeforeRender(s) {
    const r = this.material.uniforms;
    r && r.resolution && (s.getViewport(i1), this.material.uniforms.resolution.value.set(i1.z, i1.w));
  }
}
class p4 extends hx {
  constructor(s = new ux(), r = new Ru({
    color: Math.random() * 16777215
  })) {
    super(s, r), this.isLine2 = !0, this.type = "Line2";
  }
}
const mx = j.forwardRef(function ({
  children: s,
  follow: r = !0,
  lockX: o = !1,
  lockY: a = !1,
  lockZ: n = !1,
  ...i
}, l) {
  const c = j.useRef(null),
    d = j.useRef(null),
    u = new ys();
  return oe(({
    camera: h
  }) => {
    if (!r || !d.current) return;
    const m = c.current.rotation.clone();
    d.current.updateMatrix(), d.current.updateWorldMatrix(!1, !1), d.current.getWorldQuaternion(u), h.getWorldQuaternion(c.current.quaternion).premultiply(u.invert()), o && (c.current.rotation.x = m.x), a && (c.current.rotation.y = m.y), n && (c.current.rotation.z = m.z);
  }), j.useImperativeHandle(l, () => d.current, []), j.createElement("group", zs({
    ref: d
  }, i), j.createElement("group", {
    ref: c
  }, s));
});
const q = j.forwardRef(function ({
  points: s,
  color: r = 16777215,
  vertexColors: o,
  linewidth: a,
  lineWidth: n,
  segments: i,
  dashed: l,
  ...c
}, d) {
  var u, h;
  const m = rt(b => b.size),
    f = j.useMemo(() => i ? new hx() : new p4(), [i]),
    [x] = j.useState(() => new Ru()),
    p = (o == null || (u = o[0]) == null ? void 0 : u.length) === 4 ? 4 : 3,
    g = j.useMemo(() => {
      const b = i ? new Ou() : new ux(),
        v = s.map(M => {
          const S = Array.isArray(M);
          return M instanceof I || M instanceof Pa ? [M.x, M.y, M.z] : M instanceof Re ? [M.x, M.y, 0] : S && M.length === 3 ? [M[0], M[1], M[2]] : S && M.length === 2 ? [M[0], M[1], 0] : M;
        });
      if (b.setPositions(v.flat()), o) {
        r = 16777215;
        const M = o.map(S => S instanceof B ? S.toArray() : S);
        b.setColors(M.flat(), p);
      }
      return b;
    }, [s, i, o, p]);
  return j.useLayoutEffect(() => {
    f.computeLineDistances();
  }, [s, f]), j.useLayoutEffect(() => {
    l ? x.defines.USE_DASH = "" : delete x.defines.USE_DASH, x.needsUpdate = !0;
  }, [l, x]), j.useEffect(() => () => {
    g.dispose(), x.dispose();
  }, [g]), j.createElement("primitive", zs({
    object: f,
    ref: d
  }, c), j.createElement("primitive", {
    object: g,
    attach: "geometry"
  }), j.createElement("primitive", zs({
    object: x,
    attach: "material",
    color: r,
    vertexColors: !!o,
    resolution: [m.width, m.height],
    linewidth: (h = a ?? n) !== null && h !== void 0 ? h : 1,
    dashed: l,
    transparent: p === 4
  }, c)));
});
const d1 = e => e === Object(e) && !Array.isArray(e) && typeof e != "function";
function _c(e, s) {
  const r = rt(n => n.gl),
    o = gn(ku, d1(e) ? Object.values(e) : e);
  return j.useLayoutEffect(() => {
    s?.(o);
  }, [s]), j.useEffect(() => {
    if ("initTexture" in r) {
      let n = [];
      Array.isArray(o) ? n = o : o instanceof ka ? n = [o] : d1(o) && (n = Object.values(o)), n.forEach(i => {
        i instanceof ka && r.initTexture(i);
      });
    }
  }, [r, o]), j.useMemo(() => {
    if (d1(e)) {
      const n = {};
      let i = 0;
      for (const l in e) n[l] = o[i++];
      return n;
    } else return o;
  }, [e, o]);
}
_c.preload = e => gn.preload(ku, e);
_c.clear = e => gn.clear(ku, e);
const g4 = () => parseInt(Xf.replace(/\D+/g, ""));
const j4 = g4();
const ui = j.forwardRef(({
  threshold: e = 15,
  geometry: s,
  ...r
}, o) => {
  const a = j.useRef(null);
  j.useImperativeHandle(o, () => a.current, []);
  const n = j.useMemo(() => [0, 0, 0, 1, 0, 0], []),
    i = j.useRef(null),
    l = j.useRef(null);
  return j.useLayoutEffect(() => {
    const c = a.current.parent,
      d = s ?? c?.geometry;
    if (!d || i.current === d && l.current === e) return;
    i.current = d, l.current = e;
    const h = new Wg(d, e).attributes.position.array;
    a.current.geometry.setPositions(h), a.current.geometry.attributes.instanceStart.needsUpdate = !0, a.current.geometry.attributes.instanceEnd.needsUpdate = !0, a.current.computeLineDistances();
  }), j.createElement(q, zs({
    segments: !0,
    points: n,
    ref: a,
    raycast: () => null
  }, r));
});
const b4 = j.forwardRef(({
  makeDefault: e,
  camera: s,
  regress: r,
  domElement: o,
  enableDamping: a = !0,
  keyEvents: n = !1,
  onChange: i,
  onStart: l,
  onEnd: c,
  ...d
}, u) => {
  const h = rt(A => A.invalidate),
    m = rt(A => A.camera),
    f = rt(A => A.gl),
    x = rt(A => A.events),
    p = rt(A => A.setEvents),
    g = rt(A => A.set),
    b = rt(A => A.get),
    v = rt(A => A.performance),
    M = s || m,
    S = o || x.connected || f.domElement,
    P = j.useMemo(() => new c4(M), [M]);
  return oe(() => {
    P.enabled && P.update();
  }, -1), j.useEffect(() => (n && P.connect(n === !0 ? S : n), P.connect(S), () => {
    P.dispose();
  }), [n, S, r, P, h]), j.useEffect(() => {
    const A = _ => {
        h(), r && v.regress(), i && i(_);
      },
      T = _ => {
        l && l(_);
      },
      F = _ => {
        c && c(_);
      };
    return P.addEventListener("change", A), P.addEventListener("start", T), P.addEventListener("end", F), () => {
      P.removeEventListener("start", T), P.removeEventListener("end", F), P.removeEventListener("change", A);
    };
  }, [i, l, c, P, h, p]), j.useEffect(() => {
    if (e) {
      const A = b().controls;
      return g({
        controls: P
      }), () => g({
        controls: A
      });
    }
  }, [e, P]), j.createElement("primitive", zs({
    ref: u,
    object: P,
    enableDamping: a
  }, d));
});
class v4 extends js {
  constructor(s = new Re()) {
    super({
      uniforms: {
        inputBuffer: new Vs(null),
        depthBuffer: new Vs(null),
        resolution: new Vs(new Re()),
        texelSize: new Vs(new Re()),
        halfTexelSize: new Vs(new Re()),
        kernel: new Vs(0),
        scale: new Vs(1),
        cameraNear: new Vs(0),
        cameraFar: new Vs(1),
        minDepthThreshold: new Vs(0),
        maxDepthThreshold: new Vs(1),
        depthScale: new Vs(0),
        depthToBlurRatioBias: new Vs(.25)
      },
      fragmentShader: `#include <common>
        #include <dithering_pars_fragment>      
        uniform sampler2D inputBuffer;
        uniform sampler2D depthBuffer;
        uniform float cameraNear;
        uniform float cameraFar;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          float depthFactor = 0.0;
          
          #ifdef USE_DEPTH
            vec4 depth = texture2D(depthBuffer, vUv);
            depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
            depthFactor *= depthScale;
            depthFactor = max(0.0, min(1.0, depthFactor + 0.25));
          #endif
          
          vec4 sum = texture2D(inputBuffer, mix(vUv0, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv1, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv2, vUv, depthFactor));
          sum += texture2D(inputBuffer, mix(vUv3, vUv, depthFactor));
          gl_FragColor = sum * 0.25 ;

          #include <dithering_fragment>
          #include <tonemapping_fragment>
          #include <${j4 >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
        }`,
      vertexShader: `uniform vec2 texelSize;
        uniform vec2 halfTexelSize;
        uniform float kernel;
        uniform float scale;
        varying vec2 vUv;
        varying vec2 vUv0;
        varying vec2 vUv1;
        varying vec2 vUv2;
        varying vec2 vUv3;

        void main() {
          vec2 uv = position.xy * 0.5 + 0.5;
          vUv = uv;

          vec2 dUv = (texelSize * vec2(kernel) + halfTexelSize) * scale;
          vUv0 = vec2(uv.x - dUv.x, uv.y + dUv.y);
          vUv1 = vec2(uv.x + dUv.x, uv.y + dUv.y);
          vUv2 = vec2(uv.x + dUv.x, uv.y - dUv.y);
          vUv3 = vec2(uv.x - dUv.x, uv.y - dUv.y);

          gl_Position = vec4(position.xy, 1.0, 1.0);
        }`,
      blending: zr,
      depthWrite: !1,
      depthTest: !1
    }), this.toneMapped = !1, this.setTexelSize(s.x, s.y), this.kernel = new Float32Array([0, 1, 2, 2, 3]);
  }
  setTexelSize(s, r) {
    this.uniforms.texelSize.value.set(s, r), this.uniforms.halfTexelSize.value.set(s, r).multiplyScalar(.5);
  }
  setResolution(s) {
    this.uniforms.resolution.value.copy(s);
  }
}
class y4 {
  constructor({
    gl: s,
    resolution: r,
    width: o = 500,
    height: a = 500,
    minDepthThreshold: n = 0,
    maxDepthThreshold: i = 1,
    depthScale: l = 0,
    depthToBlurRatioBias: c = .25
  }) {
    this.renderToScreen = !1, this.renderTargetA = new Pr(r, r, {
      minFilter: $t,
      magFilter: $t,
      stencilBuffer: !1,
      depthBuffer: !1,
      type: Yt
    }), this.renderTargetB = this.renderTargetA.clone(), this.convolutionMaterial = new v4(), this.convolutionMaterial.setTexelSize(1 / o, 1 / a), this.convolutionMaterial.setResolution(new Re(o, a)), this.scene = new Fc(), this.camera = new Vg(), this.convolutionMaterial.uniforms.minDepthThreshold.value = n, this.convolutionMaterial.uniforms.maxDepthThreshold.value = i, this.convolutionMaterial.uniforms.depthScale.value = l, this.convolutionMaterial.uniforms.depthToBlurRatioBias.value = c, this.convolutionMaterial.defines.USE_DEPTH = l > 0;
    const d = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
      u = new Float32Array([0, 0, 2, 0, 0, 2]),
      h = new Xe();
    h.setAttribute("position", new _s(d, 3)), h.setAttribute("uv", new _s(u, 2)), this.screen = new Ia(h, this.convolutionMaterial), this.screen.frustumCulled = !1, this.scene.add(this.screen);
  }
  render(s, r, o) {
    const a = this.scene,
      n = this.camera,
      i = this.renderTargetA,
      l = this.renderTargetB;
    let c = this.convolutionMaterial,
      d = c.uniforms;
    d.depthBuffer.value = r.depthTexture;
    const u = c.kernel;
    let h = r,
      m,
      f,
      x;
    for (f = 0, x = u.length - 1; f < x; ++f) m = (f & 1) === 0 ? i : l, d.kernel.value = u[f], d.inputBuffer.value = h.texture, s.setRenderTarget(m), s.render(a, n), h = m;
    d.kernel.value = u[f], d.inputBuffer.value = h.texture, s.setRenderTarget(this.renderToScreen ? null : o), s.render(a, n);
  }
}
let M4 = class extends Kf {
  constructor(s = {}) {
    super(s), this._tDepth = {
      value: null
    }, this._distortionMap = {
      value: null
    }, this._tDiffuse = {
      value: null
    }, this._tDiffuseBlur = {
      value: null
    }, this._textureMatrix = {
      value: null
    }, this._hasBlur = {
      value: !1
    }, this._mirror = {
      value: 0
    }, this._mixBlur = {
      value: 0
    }, this._blurStrength = {
      value: .5
    }, this._minDepthThreshold = {
      value: .9
    }, this._maxDepthThreshold = {
      value: 1
    }, this._depthScale = {
      value: 0
    }, this._depthToBlurRatioBias = {
      value: .25
    }, this._distortion = {
      value: 1
    }, this._mixContrast = {
      value: 1
    }, this.setValues(s);
  }
  onBeforeCompile(s) {
    var r;
    (r = s.defines) != null && r.USE_UV || (s.defines.USE_UV = ""), s.uniforms.hasBlur = this._hasBlur, s.uniforms.tDiffuse = this._tDiffuse, s.uniforms.tDepth = this._tDepth, s.uniforms.distortionMap = this._distortionMap, s.uniforms.tDiffuseBlur = this._tDiffuseBlur, s.uniforms.textureMatrix = this._textureMatrix, s.uniforms.mirror = this._mirror, s.uniforms.mixBlur = this._mixBlur, s.uniforms.mixStrength = this._blurStrength, s.uniforms.minDepthThreshold = this._minDepthThreshold, s.uniforms.maxDepthThreshold = this._maxDepthThreshold, s.uniforms.depthScale = this._depthScale, s.uniforms.depthToBlurRatioBias = this._depthToBlurRatioBias, s.uniforms.distortion = this._distortion, s.uniforms.mixContrast = this._mixContrast, s.vertexShader = `
        uniform mat4 textureMatrix;
        varying vec4 my_vUv;
      ${s.vertexShader}`, s.vertexShader = s.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
        my_vUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );`), s.fragmentShader = `
        uniform sampler2D tDiffuse;
        uniform sampler2D tDiffuseBlur;
        uniform sampler2D tDepth;
        uniform sampler2D distortionMap;
        uniform float distortion;
        uniform float cameraNear;
			  uniform float cameraFar;
        uniform bool hasBlur;
        uniform float mixBlur;
        uniform float mirror;
        uniform float mixStrength;
        uniform float minDepthThreshold;
        uniform float maxDepthThreshold;
        uniform float mixContrast;
        uniform float depthScale;
        uniform float depthToBlurRatioBias;
        varying vec4 my_vUv;
        ${s.fragmentShader}`, s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>

      float distortionFactor = 0.0;
      #ifdef USE_DISTORTION
        distortionFactor = texture2D(distortionMap, vUv).r * distortion;
      #endif

      vec4 new_vUv = my_vUv;
      new_vUv.x += distortionFactor;
      new_vUv.y += distortionFactor;

      vec4 base = texture2DProj(tDiffuse, new_vUv);
      vec4 blur = texture2DProj(tDiffuseBlur, new_vUv);

      vec4 merge = base;

      #ifdef USE_NORMALMAP
        vec2 normal_uv = vec2(0.0);
        vec4 normalColor = texture2D(normalMap, vUv * normalScale);
        vec3 my_normal = normalize( vec3( normalColor.r * 2.0 - 1.0, normalColor.b,  normalColor.g * 2.0 - 1.0 ) );
        vec3 coord = new_vUv.xyz / new_vUv.w;
        normal_uv = coord.xy + coord.z * my_normal.xz * 0.05;
        vec4 base_normal = texture2D(tDiffuse, normal_uv);
        vec4 blur_normal = texture2D(tDiffuseBlur, normal_uv);
        merge = base_normal;
        blur = blur_normal;
      #endif

      float depthFactor = 0.0001;
      float blurFactor = 0.0;

      #ifdef USE_DEPTH
        vec4 depth = texture2DProj(tDepth, new_vUv);
        depthFactor = smoothstep(minDepthThreshold, maxDepthThreshold, 1.0-(depth.r * depth.a));
        depthFactor *= depthScale;
        depthFactor = max(0.0001, min(1.0, depthFactor));

        #ifdef USE_BLUR
          blur = blur * min(1.0, depthFactor + depthToBlurRatioBias);
          merge = merge * min(1.0, depthFactor + 0.5);
        #else
          merge = merge * depthFactor;
        #endif

      #endif

      float reflectorRoughnessFactor = roughness;
      #ifdef USE_ROUGHNESSMAP
        vec4 reflectorTexelRoughness = texture2D( roughnessMap, vUv );
        reflectorRoughnessFactor *= reflectorTexelRoughness.g;
      #endif

      #ifdef USE_BLUR
        blurFactor = min(1.0, mixBlur * reflectorRoughnessFactor);
        merge = mix(merge, blur, blurFactor);
      #endif

      vec4 newMerge = vec4(0.0, 0.0, 0.0, 1.0);
      newMerge.r = (merge.r - 0.5) * mixContrast + 0.5;
      newMerge.g = (merge.g - 0.5) * mixContrast + 0.5;
      newMerge.b = (merge.b - 0.5) * mixContrast + 0.5;

      diffuseColor.rgb = diffuseColor.rgb * ((1.0 - min(1.0, mirror)) + newMerge.rgb * mixStrength);
      `);
  }
  get tDiffuse() {
    return this._tDiffuse.value;
  }
  set tDiffuse(s) {
    this._tDiffuse.value = s;
  }
  get tDepth() {
    return this._tDepth.value;
  }
  set tDepth(s) {
    this._tDepth.value = s;
  }
  get distortionMap() {
    return this._distortionMap.value;
  }
  set distortionMap(s) {
    this._distortionMap.value = s;
  }
  get tDiffuseBlur() {
    return this._tDiffuseBlur.value;
  }
  set tDiffuseBlur(s) {
    this._tDiffuseBlur.value = s;
  }
  get textureMatrix() {
    return this._textureMatrix.value;
  }
  set textureMatrix(s) {
    this._textureMatrix.value = s;
  }
  get hasBlur() {
    return this._hasBlur.value;
  }
  set hasBlur(s) {
    this._hasBlur.value = s;
  }
  get mirror() {
    return this._mirror.value;
  }
  set mirror(s) {
    this._mirror.value = s;
  }
  get mixBlur() {
    return this._mixBlur.value;
  }
  set mixBlur(s) {
    this._mixBlur.value = s;
  }
  get mixStrength() {
    return this._blurStrength.value;
  }
  set mixStrength(s) {
    this._blurStrength.value = s;
  }
  get minDepthThreshold() {
    return this._minDepthThreshold.value;
  }
  set minDepthThreshold(s) {
    this._minDepthThreshold.value = s;
  }
  get maxDepthThreshold() {
    return this._maxDepthThreshold.value;
  }
  set maxDepthThreshold(s) {
    this._maxDepthThreshold.value = s;
  }
  get depthScale() {
    return this._depthScale.value;
  }
  set depthScale(s) {
    this._depthScale.value = s;
  }
  get depthToBlurRatioBias() {
    return this._depthToBlurRatioBias.value;
  }
  set depthToBlurRatioBias(s) {
    this._depthToBlurRatioBias.value = s;
  }
  get distortion() {
    return this._distortion.value;
  }
  set distortion(s) {
    this._distortion.value = s;
  }
  get mixContrast() {
    return this._mixContrast.value;
  }
  set mixContrast(s) {
    this._mixContrast.value = s;
  }
};
const w4 = j.forwardRef(({
  mixBlur: e = 0,
  mixStrength: s = 1,
  resolution: r = 256,
  blur: o = [0, 0],
  minDepthThreshold: a = .9,
  maxDepthThreshold: n = 1,
  depthScale: i = 0,
  depthToBlurRatioBias: l = .25,
  mirror: c = 0,
  distortion: d = 1,
  mixContrast: u = 1,
  distortionMap: h,
  reflectorOffset: m = 0,
  ...f
}, x) => {
  Yf({
    MeshReflectorMaterialImpl: M4
  });
  const p = rt(({
      gl: ge
    }) => ge),
    g = rt(({
      camera: ge
    }) => ge),
    b = rt(({
      scene: ge
    }) => ge);
  o = Array.isArray(o) ? o : [o, o];
  const v = o[0] + o[1] > 0,
    M = o[0],
    S = o[1],
    P = j.useRef(null);
  j.useImperativeHandle(x, () => P.current, []);
  const [A] = j.useState(() => new Ms()),
    [T] = j.useState(() => new I()),
    [F] = j.useState(() => new I()),
    [_] = j.useState(() => new I()),
    [z] = j.useState(() => new Wo()),
    [L] = j.useState(() => new I(0, 0, -1)),
    [$] = j.useState(() => new Pa()),
    [H] = j.useState(() => new I()),
    [X] = j.useState(() => new I()),
    [le] = j.useState(() => new Pa()),
    [ie] = j.useState(() => new Wo()),
    [xe] = j.useState(() => new e0()),
    We = j.useCallback(() => {
      var ge;
      const Te = P.current.parent || ((ge = P.current) == null || (ge = ge.__r3f.parent) == null ? void 0 : ge.object);
      if (!Te || (F.setFromMatrixPosition(Te.matrixWorld), _.setFromMatrixPosition(g.matrixWorld), z.extractRotation(Te.matrixWorld), T.set(0, 0, 1), T.applyMatrix4(z), F.addScaledVector(T, m), H.subVectors(F, _), H.dot(T) > 0)) return;
      H.reflect(T).negate(), H.add(F), z.extractRotation(g.matrixWorld), L.set(0, 0, -1), L.applyMatrix4(z), L.add(_), X.subVectors(F, L), X.reflect(T).negate(), X.add(F), xe.position.copy(H), xe.up.set(0, 1, 0), xe.up.applyMatrix4(z), xe.up.reflect(T), xe.lookAt(X), xe.far = g.far, xe.updateMatrixWorld(), xe.projectionMatrix.copy(g.projectionMatrix), ie.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1), ie.multiply(xe.projectionMatrix), ie.multiply(xe.matrixWorldInverse), ie.multiply(Te.matrixWorld), A.setFromNormalAndCoplanarPoint(T, F), A.applyMatrix4(xe.matrixWorldInverse), $.set(A.normal.x, A.normal.y, A.normal.z, A.constant);
      const qe = xe.projectionMatrix;
      le.x = (Math.sign($.x) + qe.elements[8]) / qe.elements[0], le.y = (Math.sign($.y) + qe.elements[9]) / qe.elements[5], le.z = -1, le.w = (1 + qe.elements[10]) / qe.elements[14], $.multiplyScalar(2 / $.dot(le)), qe.elements[2] = $.x, qe.elements[6] = $.y, qe.elements[10] = $.z + 1, qe.elements[14] = $.w;
    }, [g, m]),
    [Ee, we, Ze, ke] = j.useMemo(() => {
      const ge = {
          minFilter: $t,
          magFilter: $t,
          type: Yt
        },
        Te = new Pr(r, r, ge);
      Te.depthBuffer = !0, Te.depthTexture = new Qf(r, r), Te.depthTexture.format = Yg, Te.depthTexture.type = Xg;
      const qe = new Pr(r, r, ge),
        _e = new y4({
          gl: p,
          resolution: r,
          width: M,
          height: S,
          minDepthThreshold: a,
          maxDepthThreshold: n,
          depthScale: i,
          depthToBlurRatioBias: l
        }),
        Ft = {
          mirror: c,
          textureMatrix: ie,
          mixBlur: e,
          tDiffuse: Te.texture,
          tDepth: Te.depthTexture,
          tDiffuseBlur: qe.texture,
          hasBlur: v,
          mixStrength: s,
          minDepthThreshold: a,
          maxDepthThreshold: n,
          depthScale: i,
          depthToBlurRatioBias: l,
          distortion: d,
          distortionMap: h,
          mixContrast: u,
          "defines-USE_BLUR": v ? "" : void 0,
          "defines-USE_DEPTH": i > 0 ? "" : void 0,
          "defines-USE_DISTORTION": h ? "" : void 0
        };
      return [Te, qe, _e, Ft];
    }, [p, M, S, ie, r, c, v, e, s, a, n, i, l, d, h, u]);
  return oe(() => {
    var ge;
    const Te = P.current.parent || ((ge = P.current) == null || (ge = ge.__r3f.parent) == null ? void 0 : ge.object);
    if (!Te) return;
    Te.visible = !1;
    const qe = p.xr.enabled,
      _e = p.shadowMap.autoUpdate;
    We(), p.xr.enabled = !1, p.shadowMap.autoUpdate = !1, p.setRenderTarget(Ee), p.state.buffers.depth.setMask(!0), p.autoClear || p.clear(), p.render(b, xe), v && Ze.render(p, Ee, we), p.xr.enabled = qe, p.shadowMap.autoUpdate = _e, Te.visible = !0, p.setRenderTarget(null);
  }), j.createElement("meshReflectorMaterialImpl", zs({
    attach: "material",
    key: "key" + ke["defines-USE_BLUR"] + ke["defines-USE_DEPTH"] + ke["defines-USE_DISTORTION"],
    ref: P
  }, ke, f));
});
const co = 1e-5;
function S4(e, s, r) {
  const o = new Mr(),
    a = r - co;
  return o.absarc(co, co, co, -Math.PI / 2, -Math.PI, !0), o.absarc(co, s - a * 2, co, Math.PI, Math.PI / 2, !0), o.absarc(e - a * 2, s - a * 2, co, Math.PI / 2, 0, !0), o.absarc(e - a * 2, co, co, 0, -Math.PI / 2, !0), o;
}
const Bt = j.forwardRef(function ({
  args: [s = 1, r = 1, o = 1] = [],
  radius: a = .05,
  steps: n = 1,
  smoothness: i = 4,
  bevelSegments: l = 4,
  creaseAngle: c = .4,
  children: d,
  ...u
}, h) {
  return j.createElement("mesh", zs({
    ref: h
  }, u), j.createElement(C4, {
    args: [s, r, o],
    radius: a,
    steps: n,
    smoothness: i,
    bevelSegments: l,
    creaseAngle: c
  }), d);
});
const C4 = j.forwardRef(function ({
  args: [s = 1, r = 1, o = 1] = [],
  radius: a = .05,
  steps: n = 1,
  smoothness: i = 4,
  bevelSegments: l = 4,
  creaseAngle: c = .4,
  ...d
}, u) {
  const h = j.useMemo(() => S4(s, r, a), [s, r, a]),
    m = j.useMemo(() => ({
      depth: o - a * 2,
      bevelEnabled: !0,
      bevelSegments: l * 2,
      steps: n,
      bevelSize: a - co,
      bevelThickness: a,
      curveSegments: i
    }), [o, a, i, l, n]),
    f = j.useRef(null);
  return j.useLayoutEffect(() => {
    f.current && (f.current.center(), G3(f.current, c));
  }, [h, m, c]), j.useImperativeHandle(u, () => f.current), j.createElement("extrudeGeometry", zs({
    ref: f,
    args: [h, m]
  }, d));
});
const fx = (e, s, r) => {
  let o;
  switch (e) {
    case n0:
      o = new Uint8ClampedArray(s * r * 4);
      break;
    case Yt:
      o = new Uint16Array(s * r * 4);
      break;
    case Qg:
      o = new Uint32Array(s * r * 4);
      break;
    case Kg:
      o = new Int8Array(s * r * 4);
      break;
    case Jg:
      o = new Int16Array(s * r * 4);
      break;
    case qg:
      o = new Int32Array(s * r * 4);
      break;
    case Ho:
      o = new Float32Array(s * r * 4);
      break;
    default:
      throw new Error("Unsupported data type");
  }
  return o;
};
let el;
const P4 = (e, s, r, o) => {
  if (el !== void 0) return el;
  const a = new Pr(1, 1, o);
  s.setRenderTarget(a);
  const n = new Ia(new Ea(), new Fu({
    color: 16777215
  }));
  s.render(n, r), s.setRenderTarget(null);
  const i = fx(e, a.width, a.height);
  return s.readRenderTargetPixels(a, 0, 0, a.width, a.height, i), a.dispose(), n.geometry.dispose(), n.material.dispose(), el = i[0] !== 0, el;
};
class Tu {
  _renderer;
  _rendererIsDisposable = !1;
  _material;
  _scene;
  _camera;
  _quad;
  _renderTarget;
  _width;
  _height;
  _type;
  _colorSpace;
  _supportsReadPixels = !0;
  constructor(s) {
    this._width = s.width, this._height = s.height, this._type = s.type, this._colorSpace = s.colorSpace;
    const r = {
      format: yo,
      depthBuffer: !1,
      stencilBuffer: !1,
      type: this._type,
      colorSpace: this._colorSpace,
      anisotropy: s.renderTargetOptions?.anisotropy !== void 0 ? s.renderTargetOptions?.anisotropy : 1,
      generateMipmaps: s.renderTargetOptions?.generateMipmaps !== void 0 ? s.renderTargetOptions?.generateMipmaps : !1,
      magFilter: s.renderTargetOptions?.magFilter !== void 0 ? s.renderTargetOptions?.magFilter : $t,
      minFilter: s.renderTargetOptions?.minFilter !== void 0 ? s.renderTargetOptions?.minFilter : $t,
      samples: s.renderTargetOptions?.samples !== void 0 ? s.renderTargetOptions?.samples : void 0,
      wrapS: s.renderTargetOptions?.wrapS !== void 0 ? s.renderTargetOptions?.wrapS : xa,
      wrapT: s.renderTargetOptions?.wrapT !== void 0 ? s.renderTargetOptions?.wrapT : xa
    };
    if (this._material = s.material, s.renderer ? this._renderer = s.renderer : (this._renderer = Tu.instantiateRenderer(), this._rendererIsDisposable = !0), this._scene = new Fc(), this._camera = new nn(), this._camera.position.set(0, 0, 10), this._camera.left = -.5, this._camera.right = .5, this._camera.top = .5, this._camera.bottom = -.5, this._camera.updateProjectionMatrix(), !P4(this._type, this._renderer, this._camera, r)) {
      let o;
      this._type === Yt && (o = this._renderer.extensions.has("EXT_color_buffer_float") ? Ho : void 0), o !== void 0 ? (console.warn(`This browser does not support reading pixels from ${this._type} RenderTargets, switching to ${Ho}`), this._type = o) : (this._supportsReadPixels = !1, console.warn("This browser dos not support toArray or toDataTexture, calls to those methods will result in an error thrown"));
    }
    this._quad = new Ia(new Ea(), this._material), this._quad.geometry.computeBoundingBox(), this._scene.add(this._quad), this._renderTarget = new Pr(this.width, this.height, r), this._renderTarget.texture.mapping = s.renderTargetOptions?.mapping !== void 0 ? s.renderTargetOptions?.mapping : Zl;
  }
  static instantiateRenderer() {
    const s = new Zg();
    return s.setSize(128, 128), s;
  }
  render = () => {
    this._renderer.setRenderTarget(this._renderTarget);
    try {
      this._renderer.render(this._scene, this._camera);
    } catch (s) {
      throw this._renderer.setRenderTarget(null), s;
    }
    this._renderer.setRenderTarget(null);
  };
  toArray() {
    if (!this._supportsReadPixels) throw new Error("Can't read pixels in this browser");
    const s = fx(this._type, this._width, this._height);
    return this._renderer.readRenderTargetPixels(this._renderTarget, 0, 0, this._width, this._height, s), s;
  }
  toDataTexture(s) {
    const r = new Jo(this.toArray(), this.width, this.height, yo, this._type, s?.mapping || Zl, s?.wrapS || xa, s?.wrapT || xa, s?.magFilter || $t, s?.minFilter || $t, s?.anisotropy || 1, Au);
    return r.generateMipmaps = s?.generateMipmaps !== void 0 ? s?.generateMipmaps : !1, r;
  }
  disposeOnDemandRenderer() {
    this._renderer.setRenderTarget(null), this._rendererIsDisposable && (this._renderer.dispose(), this._renderer.forceContextLoss());
  }
  dispose(s) {
    this.disposeOnDemandRenderer(), s && this.renderTarget.dispose(), this.material instanceof js && Object.values(this.material.uniforms).forEach(r => {
      r.value instanceof ka && r.value.dispose();
    }), Object.values(this.material).forEach(r => {
      r instanceof ka && r.dispose();
    }), this.material.dispose(), this._quad.geometry.dispose();
  }
  get width() {
    return this._width;
  }
  set width(s) {
    this._width = s, this._renderTarget.setSize(this._width, this._height);
  }
  get height() {
    return this._height;
  }
  set height(s) {
    this._height = s, this._renderTarget.setSize(this._width, this._height);
  }
  get renderer() {
    return this._renderer;
  }
  get renderTarget() {
    return this._renderTarget;
  }
  set renderTarget(s) {
    this._renderTarget = s, this._width = s.width, this._height = s.height;
  }
  get material() {
    return this._material;
  }
  get type() {
    return this._type;
  }
  get colorSpace() {
    return this._colorSpace;
  }
}
const k4 = "urn:iso:std:iso:ts:21496:-1\0";
const A4 = 128;
const F4 = 8;
const I4 = 4;
const E4 = e => {
  const s = new DataView(e.buffer, e.byteOffset, e.byteLength);
  let r = 0;
  const o = () => {
      const M = s.getUint16(r);
      return r += 2, M;
    },
    a = () => {
      const M = s.getUint32(r);
      return r += 4, M;
    },
    n = () => {
      const M = s.getInt32(r);
      return r += 4, M;
    },
    i = o();
  if (i !== 0) throw new Error(`Unsupported ISO 21496-1 minimum_version ${i}`);
  o();
  const l = s.getUint8(r++);
  if (l & I4) throw new Error("ISO 21496-1 metadata with HDR base image is not supported");
  const c = l & A4 ? 3 : 1,
    d = l & F4 ? a() : void 0,
    u = M => {
      const S = M ? n() : a(),
        P = d ?? a();
      if (P === 0) throw new Error("Invalid ISO 21496-1 fraction with zero denominator");
      return S / P;
    },
    h = u(!1),
    m = u(!1);
  if (h > m) throw new Error("ISO 21496-1 metadata with HDR base image is not supported");
  const f = [],
    x = [],
    p = [],
    g = [],
    b = [];
  for (let M = 0; M < c; M++) f.push(u(!0)), x.push(u(!0)), p.push(u(!1)), g.push(u(!0)), b.push(u(!0));
  const v = M => c === 3 ? M : [M[0], M[0], M[0]];
  return {
    gainMapMin: v(f),
    gainMapMax: v(x),
    gamma: v(p),
    offsetSdr: v(g),
    offsetHdr: v(b),
    hdrCapacityMin: h,
    hdrCapacityMax: m
  };
};
class xx extends Error {}
class px extends Error {}
const dm = Array.from(k4, e => e.charCodeAt(0));
const _4 = e => {
  const s = new DataView(e.buffer, e.byteOffset, e.byteLength),
    r = 4 + dm.length;
  for (let o = 0; o + r < e.length; o++) {
    if (e[o] !== 255 || e[o + 1] !== 226 || !dm.every((n, i) => e[o + 4 + i] === n)) continue;
    const a = Math.min(e.length, o + 2 + s.getUint16(o + 2));
    if (!(a - (o + r) <= 4)) try {
      return E4(e.subarray(o + r, a));
    } catch {
      return;
    }
  }
};
const y0 = (e, s, r) => {
  const o = new RegExp(`${s}="([^"]*)"`, "i").exec(e);
  if (o) return o[1];
  const a = new RegExp(`<${s}[^>]*>([\\s\\S]*?)</${s}>`, "i").exec(e);
  if (a) {
    const n = a[1].match(/<rdf:li>([^<]*)<\/rdf:li>/g);
    return n && n.length === 3 ? n.map(i => i.replace(/<\/?rdf:li>/g, "")) : a[1].trim();
  }
  if (r !== void 0) return r;
  throw new Error(`Can't find ${s} in gainmap metadata`);
};
const O4 = e => {
  let s;
  typeof TextDecoder < "u" ? s = new TextDecoder().decode(e) : s = e.toString();
  let r = s.indexOf("<x:xmpmeta");
  for (; r !== -1;) {
    const o = s.indexOf("x:xmpmeta>", r),
      a = s.slice(r, o + 10);
    try {
      const n = y0(a, "hdrgm:GainMapMin", "0"),
        i = y0(a, "hdrgm:GainMapMax"),
        l = y0(a, "hdrgm:Gamma", "1"),
        c = y0(a, "hdrgm:OffsetSDR", "0.015625"),
        d = y0(a, "hdrgm:OffsetHDR", "0.015625"),
        u = /hdrgm:HDRCapacityMin="([^"]*)"/.exec(a),
        h = u ? u[1] : "0",
        m = /hdrgm:HDRCapacityMax="([^"]*)"/.exec(a);
      if (!m) throw new Error("Incomplete gainmap metadata");
      const f = m[1];
      return {
        gainMapMin: Array.isArray(n) ? n.map(x => parseFloat(x)) : [parseFloat(n), parseFloat(n), parseFloat(n)],
        gainMapMax: Array.isArray(i) ? i.map(x => parseFloat(x)) : [parseFloat(i), parseFloat(i), parseFloat(i)],
        gamma: Array.isArray(l) ? l.map(x => parseFloat(x)) : [parseFloat(l), parseFloat(l), parseFloat(l)],
        offsetSdr: Array.isArray(c) ? c.map(x => parseFloat(x)) : [parseFloat(c), parseFloat(c), parseFloat(c)],
        offsetHdr: Array.isArray(d) ? d.map(x => parseFloat(x)) : [parseFloat(d), parseFloat(d), parseFloat(d)],
        hdrCapacityMin: parseFloat(h),
        hdrCapacityMax: parseFloat(f)
      };
    } catch {}
    r = s.indexOf("<x:xmpmeta", o);
  }
};
class R4 {
  options;
  constructor(s) {
    this.options = {
      debug: s && s.debug !== void 0 ? s.debug : !1,
      extractFII: s && s.extractFII !== void 0 ? s.extractFII : !0,
      extractNonFII: s && s.extractNonFII !== void 0 ? s.extractNonFII : !0
    };
  }
  extract(s) {
    return new Promise((r, o) => {
      const a = this.options.debug,
        n = new DataView(s.buffer);
      if (n.getUint16(0) !== 65496) {
        o(new Error("Not a valid jpeg"));
        return;
      }
      const i = n.byteLength;
      let l = 2,
        c = 0,
        d;
      for (; l < i;) {
        if (++c > 250) {
          o(new Error(`Found no marker after ${c} loops 😵`));
          return;
        }
        if (n.getUint8(l) !== 255) {
          o(new Error(`Not a valid marker at offset 0x${l.toString(16)}, found: 0x${n.getUint8(l).toString(16)}`));
          return;
        }
        if (d = n.getUint8(l + 1), a && console.log(`Marker: ${d.toString(16)}`), d === 226) {
          a && console.log("Found APP2 marker (0xffe2)");
          const u = l + 4;
          if (n.getUint32(u) === 1297106432) {
            const h = u + 4;
            let m;
            if (n.getUint16(h) === 18761) m = !1;else if (n.getUint16(h) === 19789) m = !0;else {
              o(new Error("No valid endianness marker found in TIFF header"));
              return;
            }
            if (n.getUint16(h + 2, !m) !== 42) {
              o(new Error("Not valid TIFF data! (no 0x002A marker)"));
              return;
            }
            const f = n.getUint32(h + 4, !m);
            if (f < 8) {
              o(new Error("Not valid TIFF data! (First offset less than 8)"));
              return;
            }
            const x = h + f,
              p = n.getUint16(x, !m),
              g = x + 2;
            let b = 0;
            for (let P = g; P < g + 12 * p; P += 12) n.getUint16(P, !m) === 45057 && (b = n.getUint32(P + 8, !m));
            const M = x + 2 + p * 12 + 4,
              S = [];
            for (let P = M; P < M + b * 16; P += 16) {
              const A = {
                MPType: n.getUint32(P, !m),
                size: n.getUint32(P + 4, !m),
                dataOffset: n.getUint32(P + 8, !m),
                dependantImages: n.getUint32(P + 12, !m),
                start: -1,
                end: -1,
                isFII: !1
              };
              A.dataOffset ? (A.start = h + A.dataOffset, A.isFII = !1) : (A.start = 0, A.isFII = !0), A.end = A.start + A.size, S.push(A);
            }
            if (this.options.extractNonFII && S.length) {
              const P = new Blob([n]),
                A = [];
              for (const T of S) {
                if (T.isFII && !this.options.extractFII) continue;
                const F = P.slice(T.start, T.end + 1, "image/jpeg");
                A.push(F);
              }
              r(A);
            }
          }
        }
        l += 2 + n.getUint16(l + 2);
      }
    });
  }
}
const T4 = async e => {
  const s = _4(e) ?? O4(e);
  if (!s) throw new px("Gain map XMP metadata not found");
  const o = await new R4({
    extractFII: !0,
    extractNonFII: !0
  }).extract(e);
  if (o.length !== 2) throw new xx("Gain map recovery image not found");
  return {
    sdr: new Uint8Array(await o[0].arrayBuffer()),
    gainMap: new Uint8Array(await o[1].arrayBuffer()),
    metadata: s
  };
};
const um = e => new Promise((s, r) => {
  const o = document.createElement("img");
  o.onload = () => {
    s(o);
  }, o.onerror = a => {
    r(a);
  }, o.src = URL.createObjectURL(e);
});
const z4 = async (e, s, r) => {
  const o = s ? new Blob([s], {
      type: "image/jpeg"
    }) : void 0,
    a = new Blob([e], {
      type: "image/jpeg"
    });
  let n,
    i,
    l = !1;
  if (typeof createImageBitmap > "u") {
    const c = await Promise.all([o ? um(o) : Promise.resolve(void 0), um(a)]);
    i = c[0], n = c[1], l = r === "flipY";
  } else {
    const c = await Promise.all([o ? createImageBitmap(o, {
      imageOrientation: r || "flipY"
    }) : Promise.resolve(void 0), createImageBitmap(a, {
      imageOrientation: r || "flipY"
    })]);
    i = c[0], n = c[1];
  }
  return {
    sdrImage: n,
    gainMapImage: i,
    needsFlip: l
  };
};
const N4 = (e, s, r) => {
  const o = new ka(s || new ImageData(2, 2), Zl, xa, xa, $t, Kh, yo, n0, 1, Au);
  o.flipY = r, o.needsUpdate = !0;
  const a = new ka(e, Zl, xa, xa, $t, Kh, yo, n0, 1, zt);
  return a.flipY = r, a.needsUpdate = !0, {
    gainMap: o,
    sdr: a
  };
};
class L4 extends e3 {
  _renderer;
  _renderTargetOptions;
  _internalLoadingManager;
  _config;
  constructor(s, r) {
    super(r), this._config = s, s.renderer && (this._renderer = s.renderer), this._internalLoadingManager = new t3();
  }
  setRenderer(s) {
    return this._renderer = s, this;
  }
  setRenderTargetOptions(s) {
    return this._renderTargetOptions = s, this;
  }
  prepareQuadRenderer() {
    this._renderer || console.warn("WARNING: A Renderer was not passed to this Loader constructor or in setRenderer, the result of this Loader will need to be converted to a Data Texture with toDataTexture() before you can use it in your renderer.");
    const s = this._config.createMaterial({
      gainMapMax: [1, 1, 1],
      gainMapMin: [0, 0, 0],
      gamma: [1, 1, 1],
      offsetHdr: [1, 1, 1],
      offsetSdr: [1, 1, 1],
      hdrCapacityMax: 1,
      hdrCapacityMin: 0,
      maxDisplayBoost: 1,
      gainMap: new ka(),
      sdr: new ka()
    });
    return this._config.createQuadRenderer({
      width: 16,
      height: 16,
      type: Yt,
      colorSpace: Au,
      material: s,
      renderer: this._renderer,
      renderTargetOptions: this._renderTargetOptions
    });
  }
  processImages(s, r, o) {
    return z4(s, r, o);
  }
  createTextures(s, r, o) {
    return N4(s, r, o);
  }
  updateQuadRenderer(s, r, o, a, n) {
    s.width = r.width, s.height = r.height, s.material.gainMap = o, s.material.sdr = a, s.material.gainMapMin = n.gainMapMin, s.material.gainMapMax = n.gainMapMax, s.material.offsetHdr = n.offsetHdr, s.material.offsetSdr = n.offsetSdr, s.material.gamma = n.gamma, s.material.hdrCapacityMin = n.hdrCapacityMin, s.material.hdrCapacityMax = n.hdrCapacityMax, s.material.maxDisplayBoost = Math.pow(2, n.hdrCapacityMax), s.material.needsUpdate = !0;
  }
}
const D4 = `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
const G4 = `
// min half float value
#define HALF_FLOAT_MIN vec3( -65504, -65504, -65504 )
// max half float value
#define HALF_FLOAT_MAX vec3( 65504, 65504, 65504 )

uniform sampler2D sdr;
uniform sampler2D gainMap;
uniform vec3 gamma;
uniform vec3 offsetHdr;
uniform vec3 offsetSdr;
uniform vec3 gainMapMin;
uniform vec3 gainMapMax;
uniform float weightFactor;

varying vec2 vUv;

void main() {
  vec3 rgb = texture2D( sdr, vUv ).rgb;
  vec3 recovery = texture2D( gainMap, vUv ).rgb;
  vec3 logRecovery = pow( recovery, gamma );
  vec3 logBoost = gainMapMin * ( 1.0 - logRecovery ) + gainMapMax * logRecovery;
  vec3 hdrColor = (rgb + offsetSdr) * exp2( logBoost * weightFactor ) - offsetHdr;
  vec3 clampedHdrColor = max( HALF_FLOAT_MIN, min( HALF_FLOAT_MAX, hdrColor ));
  gl_FragColor = vec4( clampedHdrColor , 1.0 );
}
`;
class U4 extends js {
  _maxDisplayBoost;
  _hdrCapacityMin;
  _hdrCapacityMax;
  constructor({
    gamma: s,
    offsetHdr: r,
    offsetSdr: o,
    gainMapMin: a,
    gainMapMax: n,
    maxDisplayBoost: i,
    hdrCapacityMin: l,
    hdrCapacityMax: c,
    sdr: d,
    gainMap: u
  }) {
    super({
      name: "GainMapDecoderMaterial",
      vertexShader: D4,
      fragmentShader: G4,
      uniforms: {
        sdr: {
          value: d
        },
        gainMap: {
          value: u
        },
        gamma: {
          value: new I(1 / s[0], 1 / s[1], 1 / s[2])
        },
        offsetHdr: {
          value: new I().fromArray(r)
        },
        offsetSdr: {
          value: new I().fromArray(o)
        },
        gainMapMin: {
          value: new I().fromArray(a)
        },
        gainMapMax: {
          value: new I().fromArray(n)
        },
        weightFactor: {
          value: (Math.log2(i) - l) / (c - l)
        }
      },
      blending: zr,
      depthTest: !1,
      depthWrite: !1
    }), this._maxDisplayBoost = i, this._hdrCapacityMin = l, this._hdrCapacityMax = c, this.needsUpdate = !0, this.uniformsNeedUpdate = !0;
  }
  get sdr() {
    return this.uniforms.sdr.value;
  }
  set sdr(s) {
    this.uniforms.sdr.value = s;
  }
  get gainMap() {
    return this.uniforms.gainMap.value;
  }
  set gainMap(s) {
    this.uniforms.gainMap.value = s;
  }
  get offsetHdr() {
    return this.uniforms.offsetHdr.value.toArray();
  }
  set offsetHdr(s) {
    this.uniforms.offsetHdr.value.fromArray(s);
  }
  get offsetSdr() {
    return this.uniforms.offsetSdr.value.toArray();
  }
  set offsetSdr(s) {
    this.uniforms.offsetSdr.value.fromArray(s);
  }
  get gainMapMin() {
    return this.uniforms.gainMapMin.value.toArray();
  }
  set gainMapMin(s) {
    this.uniforms.gainMapMin.value.fromArray(s);
  }
  get gainMapMax() {
    return this.uniforms.gainMapMax.value.toArray();
  }
  set gainMapMax(s) {
    this.uniforms.gainMapMax.value.fromArray(s);
  }
  get gamma() {
    const s = this.uniforms.gamma.value;
    return [1 / s.x, 1 / s.y, 1 / s.z];
  }
  set gamma(s) {
    const r = this.uniforms.gamma.value;
    r.x = 1 / s[0], r.y = 1 / s[1], r.z = 1 / s[2];
  }
  get hdrCapacityMin() {
    return this._hdrCapacityMin;
  }
  set hdrCapacityMin(s) {
    this._hdrCapacityMin = s, this.calculateWeight();
  }
  get hdrCapacityMax() {
    return this._hdrCapacityMax;
  }
  set hdrCapacityMax(s) {
    this._hdrCapacityMax = s, this.calculateWeight();
  }
  get maxDisplayBoost() {
    return this._maxDisplayBoost;
  }
  set maxDisplayBoost(s) {
    this._maxDisplayBoost = Math.max(1, Math.min(65504, s)), this.calculateWeight();
  }
  calculateWeight() {
    const s = (Math.log2(this._maxDisplayBoost) - this._hdrCapacityMin) / (this._hdrCapacityMax - this._hdrCapacityMin);
    this.uniforms.weightFactor.value = Math.max(0, Math.min(1, s));
  }
}
class gx extends L4 {
  constructor(s, r) {
    super({
      renderer: s,
      createMaterial: o => new U4(o),
      createQuadRenderer: o => new Tu(o)
    }, r);
  }
  async render(s, r, o, a) {
    const {
        sdrImage: n,
        gainMapImage: i,
        needsFlip: l
      } = await this.processImages(o, a, "flipY"),
      {
        gainMap: c,
        sdr: d
      } = this.createTextures(n, i, l);
    this.updateQuadRenderer(s, n, c, d, r), s.render();
  }
}
class B4 extends gx {
  load([s, r, o], a, n, i) {
    const l = this.prepareQuadRenderer();
    let c, d, u;
    const h = async () => {
      if (c && d && u) {
        try {
          await this.render(l, u, c, d);
        } catch (_) {
          this.manager.itemError(s), this.manager.itemError(r), this.manager.itemError(o), typeof i == "function" && i(_), l.disposeOnDemandRenderer();
          return;
        }
        typeof a == "function" && a(l), this.manager.itemEnd(s), this.manager.itemEnd(r), this.manager.itemEnd(o), l.disposeOnDemandRenderer();
      }
    };
    let m = !0,
      f = 0,
      x = 0,
      p = !0,
      g = 0,
      b = 0,
      v = !0,
      M = 0,
      S = 0;
    const P = () => {
      if (typeof n == "function") {
        const _ = f + g + M,
          z = x + b + S,
          L = m && p && v;
        n(new ProgressEvent("progress", {
          lengthComputable: L,
          loaded: z,
          total: _
        }));
      }
    };
    this.manager.itemStart(s), this.manager.itemStart(r), this.manager.itemStart(o);
    const A = new Tl(this._internalLoadingManager);
    A.setResponseType("arraybuffer"), A.setRequestHeader(this.requestHeader), A.setPath(this.path), A.setWithCredentials(this.withCredentials), A.load(s, async _ => {
      if (typeof _ == "string") throw new Error("Invalid sdr buffer");
      c = _, await h();
    }, _ => {
      m = _.lengthComputable, x = _.loaded, f = _.total, P();
    }, _ => {
      this.manager.itemError(s), typeof i == "function" && i(_);
    });
    const T = new Tl(this._internalLoadingManager);
    T.setResponseType("arraybuffer"), T.setRequestHeader(this.requestHeader), T.setPath(this.path), T.setWithCredentials(this.withCredentials), T.load(r, async _ => {
      if (typeof _ == "string") throw new Error("Invalid gainmap buffer");
      d = _, await h();
    }, _ => {
      p = _.lengthComputable, b = _.loaded, g = _.total, P();
    }, _ => {
      this.manager.itemError(r), typeof i == "function" && i(_);
    });
    const F = new Tl(this._internalLoadingManager);
    return F.setRequestHeader(this.requestHeader), F.setPath(this.path), F.setWithCredentials(this.withCredentials), F.load(o, async _ => {
      if (typeof _ != "string") throw new Error("Invalid metadata string");
      u = JSON.parse(_), await h();
    }, _ => {
      v = _.lengthComputable, S = _.loaded, M = _.total, P();
    }, _ => {
      this.manager.itemError(o), typeof i == "function" && i(_);
    }), l;
  }
}
class $4 extends gx {
  load(s, r, o, a) {
    const n = this.prepareQuadRenderer(),
      i = new Tl(this._internalLoadingManager);
    return i.setResponseType("arraybuffer"), i.setRequestHeader(this.requestHeader), i.setPath(this.path), i.setWithCredentials(this.withCredentials), this.manager.itemStart(s), i.load(s, async l => {
      if (typeof l == "string") throw new Error("Invalid buffer, received [string], was expecting [ArrayBuffer]");
      const c = new Uint8Array(l);
      let d, u, h;
      try {
        const m = await T4(c);
        d = m.sdr, u = m.gainMap, h = m.metadata;
      } catch (m) {
        if (m instanceof px || m instanceof xx) console.warn(`Failure to reconstruct an HDR image from ${s}: Gain map metadata not found in the file, HDRJPGLoader will render the SDR jpeg`), h = {
          gainMapMin: [0, 0, 0],
          gainMapMax: [1, 1, 1],
          gamma: [1, 1, 1],
          hdrCapacityMin: 0,
          hdrCapacityMax: 1,
          offsetHdr: [0, 0, 0],
          offsetSdr: [0, 0, 0]
        }, d = c;else throw m;
      }
      try {
        await this.render(n, h, d.buffer, u?.buffer);
      } catch (m) {
        this.manager.itemError(s), typeof a == "function" && a(m), n.disposeOnDemandRenderer();
        return;
      }
      typeof r == "function" && r(n), this.manager.itemEnd(s), n.disposeOnDemandRenderer();
    }, o, l => {
      this.manager.itemError(s), typeof a == "function" && a(l);
    }), n;
  }
}
const hi = {
  apartment: "lebombo_1k.hdr",
  city: "potsdamer_platz_1k.hdr",
  dawn: "kiara_1_dawn_1k.hdr",
  forest: "forest_slope_1k.hdr",
  lobby: "st_fagans_interior_1k.hdr",
  night: "dikhololo_night_1k.hdr",
  park: "rooitou_park_1k.hdr",
  studio: "studio_small_03_1k.hdr",
  sunset: "venice_sunset_1k.hdr",
  warehouse: "empty_warehouse_01_1k.hdr"
};
const jx = "https://raw.githack.com/pmndrs/drei-assets/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/";
const t0 = e => Array.isArray(e);
const zu = ["/px.png", "/nx.png", "/py.png", "/ny.png", "/pz.png", "/nz.png"];
function Oc({
  files: e = zu,
  path: s = "",
  preset: r = void 0,
  colorSpace: o = void 0,
  extensions: a
} = {}) {
  r && (Nu(r), e = hi[r], s = jx);
  const n = t0(e),
    {
      extension: i,
      isCubemap: l
    } = Lu(e),
    c = Du(i);
  if (!c) throw new Error("useEnvironment: Unrecognized file extension: " + e);
  const d = rt(f => f.gl);
  j.useLayoutEffect(() => {
    if (i !== "webp" && i !== "jpg" && i !== "jpeg") return;
    function f() {
      gn.clear(c, n ? [e] : e);
    }
    d.domElement.addEventListener("webglcontextlost", f, {
      once: !0
    });
  }, [e, d.domElement]);
  const u = gn(c, n ? [e] : e, f => {
    (i === "webp" || i === "jpg" || i === "jpeg") && f.setRenderer(d), f.setPath == null || f.setPath(s), a && a(f);
  });
  let h = n ? u[0] : u;
  if (i === "jpg" || i === "jpeg" || i === "webp") {
    var m;
    h = (m = h.renderTarget) == null ? void 0 : m.texture;
  }
  return h.mapping = l ? s3 : r3, h.colorSpace = o ?? (l ? "srgb" : "srgb-linear"), h;
}
const H4 = {
  files: zu,
  path: "",
  preset: void 0,
  extensions: void 0
};
Oc.preload = e => {
  const s = {
    ...H4,
    ...e
  };
  let {
    files: r,
    path: o = ""
  } = s;
  const {
    preset: a,
    extensions: n
  } = s;
  a && (Nu(a), r = hi[a], o = jx);
  const {
    extension: i
  } = Lu(r);
  if (i === "webp" || i === "jpg" || i === "jpeg") throw new Error("useEnvironment: Preloading gainmaps is not supported");
  const l = Du(i);
  if (!l) throw new Error("useEnvironment: Unrecognized file extension: " + r);
  gn.preload(l, t0(r) ? [r] : r, c => {
    c.setPath == null || c.setPath(o), n && n(c);
  });
};
const W4 = {
  files: zu,
  preset: void 0
};
Oc.clear = e => {
  const s = {
    ...W4,
    ...e
  };
  let {
    files: r
  } = s;
  const {
    preset: o
  } = s;
  o && (Nu(o), r = hi[o]);
  const {
      extension: a
    } = Lu(r),
    n = Du(a);
  if (!n) throw new Error("useEnvironment: Unrecognized file extension: " + r);
  gn.clear(n, t0(r) ? [r] : r);
};
function Nu(e) {
  if (!(e in hi)) throw new Error("Preset must be one of: " + Object.keys(hi).join(", "));
}
function Lu(e) {
  var s;
  const r = t0(e) && e.length === 6,
    o = t0(e) && e.length === 3 && e.some(i => i.endsWith("json")),
    a = t0(e) ? e[0] : e;
  return {
    extension: r ? "cube" : o ? "webp" : a.startsWith("data:application/exr") ? "exr" : a.startsWith("data:application/hdr") ? "hdr" : a.startsWith("data:image/jpeg") ? "jpg" : (s = a.split(".").pop()) == null || (s = s.split("?")) == null || (s = s.shift()) == null ? void 0 : s.toLowerCase(),
    isCubemap: r,
    isGainmap: o
  };
}
function Du(e) {
  return e === "cube" ? o3 : e === "hdr" ? h4 : e === "exr" ? m4 : e === "jpg" || e === "jpeg" ? $4 : e === "webp" ? B4 : null;
}
const V4 = e => e.current && e.current.isScene;
const Y4 = e => V4(e) ? e.current : e;
function Gu(e, s, r, o, a = {}) {
  var n, i, l, c;
  a = {
    backgroundBlurriness: 0,
    backgroundIntensity: 1,
    backgroundRotation: [0, 0, 0],
    environmentIntensity: 1,
    environmentRotation: [0, 0, 0],
    ...a
  };
  const d = Y4(s || r),
    u = d.background,
    h = d.environment,
    m = {
      backgroundBlurriness: d.backgroundBlurriness,
      backgroundIntensity: d.backgroundIntensity,
      backgroundRotation: (n = (i = d.backgroundRotation) == null || i.clone == null ? void 0 : i.clone()) !== null && n !== void 0 ? n : [0, 0, 0],
      environmentIntensity: d.environmentIntensity,
      environmentRotation: (l = (c = d.environmentRotation) == null || c.clone == null ? void 0 : c.clone()) !== null && l !== void 0 ? l : [0, 0, 0]
    };
  return e !== "only" && (d.environment = o), e && (d.background = o), od(d, a), () => {
    e !== "only" && (d.environment = h), e && (d.background = u), od(d, m);
  };
}
function Uu({
  scene: e,
  background: s = !1,
  map: r,
  ...o
}) {
  const a = rt(n => n.scene);
  return j.useLayoutEffect(() => {
    if (r) return Gu(s, e, a, r, o);
  }), null;
}
function bx({
  background: e = !1,
  scene: s,
  blur: r,
  backgroundBlurriness: o,
  backgroundIntensity: a,
  backgroundRotation: n,
  environmentIntensity: i,
  environmentRotation: l,
  ...c
}) {
  const d = Oc(c),
    u = rt(h => h.scene);
  return j.useLayoutEffect(() => Gu(e, s, u, d, {
    backgroundBlurriness: r ?? o,
    backgroundIntensity: a,
    backgroundRotation: n,
    environmentIntensity: i,
    environmentRotation: l
  })), j.useEffect(() => () => {
    d.dispose();
  }, [d]), null;
}
function X4({
  children: e,
  near: s = .1,
  far: r = 1e3,
  resolution: o = 256,
  frames: a = 1,
  map: n,
  background: i = !1,
  blur: l,
  backgroundBlurriness: c,
  backgroundIntensity: d,
  backgroundRotation: u,
  environmentIntensity: h,
  environmentRotation: m,
  scene: f,
  files: x,
  path: p,
  preset: g = void 0,
  extensions: b
}) {
  const v = rt(F => F.gl),
    M = rt(F => F.scene),
    S = j.useRef(null),
    [P] = j.useState(() => new Fc()),
    A = j.useMemo(() => {
      const F = new a3(o);
      return F.texture.type = Yt, F;
    }, [o]);
  j.useEffect(() => () => {
    A.dispose();
  }, [A]), j.useLayoutEffect(() => {
    if (a === 1) {
      const F = v.autoClear;
      v.autoClear = !0, S.current.update(v, P), v.autoClear = F;
    }
    return Gu(i, f, M, A.texture, {
      backgroundBlurriness: l ?? c,
      backgroundIntensity: d,
      backgroundRotation: u,
      environmentIntensity: h,
      environmentRotation: m
    });
  }, [e, P, A.texture, f, M, i, a, v]);
  let T = 1;
  return oe(() => {
    if (a === 1 / 0 || T < a) {
      const F = v.autoClear;
      v.autoClear = !0, S.current.update(v, P), v.autoClear = F, T++;
    }
  }), j.createElement(j.Fragment, null, Ng(j.createElement(j.Fragment, null, e, j.createElement("cubeCamera", {
    ref: S,
    args: [s, r, A]
  }), x || g ? j.createElement(bx, {
    background: !0,
    files: x,
    preset: g,
    path: p,
    extensions: b
  }) : n ? j.createElement(Uu, {
    background: !0,
    map: n,
    extensions: b
  }) : null), P));
}
function Z4(e) {
  var s, r, o, a;
  const n = Oc(e),
    i = e.map || n;
  j.useMemo(() => Yf({
    GroundProjectedEnvImpl: t4
  }), []), j.useEffect(() => () => {
    n.dispose();
  }, [n]);
  const l = j.useMemo(() => [i], [i]),
    c = (s = e.ground) == null ? void 0 : s.height,
    d = (r = e.ground) == null ? void 0 : r.radius,
    u = (o = (a = e.ground) == null ? void 0 : a.scale) !== null && o !== void 0 ? o : 1e3;
  return j.createElement(j.Fragment, null, j.createElement(Uu, zs({}, e, {
    map: i
  })), j.createElement("groundProjectedEnvImpl", {
    args: l,
    scale: u,
    height: c,
    radius: d
  }));
}
function Aa(e) {
  return e.ground ? j.createElement(Z4, e) : e.map ? j.createElement(Uu, e) : e.children ? j.createElement(X4, e) : j.createElement(bx, e);
}
const zi = j.forwardRef(({
  scale: e = 10,
  frames: s = 1 / 0,
  opacity: r = 1,
  width: o = 1,
  height: a = 1,
  blur: n = 1,
  near: i = 0,
  far: l = 10,
  resolution: c = 512,
  smooth: d = !0,
  color: u = "#000000",
  depthWrite: h = !1,
  renderOrder: m,
  ...f
}, x) => {
  const p = j.useRef(null),
    g = rt(X => X.scene),
    b = rt(X => X.gl),
    v = j.useRef(null);
  o = o * (Array.isArray(e) ? e[0] : e || 1), a = a * (Array.isArray(e) ? e[1] : e || 1);
  const [M, S, P, A, T, F, _] = j.useMemo(() => {
      const X = new Pr(c, c),
        le = new Pr(c, c);
      le.texture.generateMipmaps = X.texture.generateMipmaps = !1;
      const ie = new Ea(o, a).rotateX(Math.PI / 2),
        xe = new Ia(ie),
        We = new n3();
      We.depthTest = We.depthWrite = !1, We.onBeforeCompile = Ze => {
        Ze.uniforms = {
          ...Ze.uniforms,
          ucolor: {
            value: new B(u)
          }
        }, Ze.fragmentShader = Ze.fragmentShader.replace("void main() {", `uniform vec3 ucolor;
           void main() {
          `), Ze.fragmentShader = Ze.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );", "vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );");
      };
      const Ee = new js(d4),
        we = new js(u4);
      return we.depthTest = Ee.depthTest = !1, [X, ie, We, xe, Ee, we, le];
    }, [c, o, a, e, u]),
    z = X => {
      A.visible = !0, A.material = T, T.uniforms.tDiffuse.value = M.texture, T.uniforms.h.value = X * 1 / 256, b.setRenderTarget(_), b.render(A, v.current), A.material = F, F.uniforms.tDiffuse.value = _.texture, F.uniforms.v.value = X * 1 / 256, b.setRenderTarget(M), b.render(A, v.current), A.visible = !1;
    };
  let L = 0,
    $,
    H;
  return oe(() => {
    v.current && (s === 1 / 0 || L < s) && (L++, $ = g.background, H = g.overrideMaterial, p.current.visible = !1, g.background = null, g.overrideMaterial = P, b.setRenderTarget(M), b.render(g, v.current), z(n), d && z(n * .4), b.setRenderTarget(null), p.current.visible = !0, g.overrideMaterial = H, g.background = $);
  }), j.useImperativeHandle(x, () => p.current, []), j.createElement("group", zs({
    "rotation-x": Math.PI / 2
  }, f, {
    ref: p
  }), j.createElement("mesh", {
    renderOrder: m,
    geometry: S,
    scale: [1, -1, 1],
    rotation: [-Math.PI / 2, 0, 0]
  }, j.createElement("meshBasicMaterial", {
    transparent: !0,
    map: M.texture,
    opacity: r,
    depthWrite: h
  })), j.createElement("orthographicCamera", {
    ref: v,
    args: [-o / 2, o / 2, a / 2, -a / 2, i, l]
  }));
});
const yt = j.forwardRef(({
  light: e,
  args: s,
  map: r,
  toneMapped: o = !1,
  color: a = "white",
  form: n = "rect",
  intensity: i = 1,
  scale: l = 1,
  target: c = [0, 0, 0],
  children: d,
  ...u
}, h) => {
  const m = j.useRef(null);
  return j.useImperativeHandle(h, () => m.current, []), j.useLayoutEffect(() => {
    !d && !u.material && (od(m.current.material, {
      color: a
    }), m.current.material.color.multiplyScalar(i));
  }, [a, i, d, u.material]), j.useLayoutEffect(() => {
    u.rotation || m.current.quaternion.identity(), c && !u.rotation && (typeof c == "boolean" ? m.current.lookAt(0, 0, 0) : m.current.lookAt(Array.isArray(c) ? new I(...c) : c));
  }, [c, u.rotation]), l = Array.isArray(l) && l.length === 2 ? [l[0], l[1], 1] : l, j.createElement("mesh", zs({
    ref: m,
    scale: l
  }, u), n === "circle" ? j.createElement("ringGeometry", {
    args: s || [0, .5, 64]
  }) : n === "ring" ? j.createElement("ringGeometry", {
    args: s || [.25, .5, 64]
  }) : n === "rect" || n === "plane" ? j.createElement("planeGeometry", {
    args: s || [1, 1]
  }) : n === "box" ? j.createElement("boxGeometry", {
    args: s || [1, 1, 1]
  }) : j.createElement(n, {
    args: s
  }), d || j.createElement("meshBasicMaterial", {
    toneMapped: o,
    map: r,
    side: ae
  }), e && j.createElement("pointLight", zs({
    castShadow: !0
  }, e)));
});
function k({
  from: e,
  to: s,
  radius: r = .025,
  color: o = "#b2b7c1"
}) {
  const {
    mid: a,
    q: n,
    len: i
  } = j.useMemo(() => {
    const l = new I(...e),
      c = new I(...s),
      d = c.clone().sub(l);
    return {
      mid: l.clone().add(c).multiplyScalar(.5),
      q: new ys().setFromUnitVectors(new I(0, 1, 0), d.clone().normalize()),
      len: d.length()
    };
  }, [...e, ...s]);
  return t.jsxs("mesh", {
    position: a,
    quaternion: n,
    castShadow: !0,
    children: [t.jsx("cylinderGeometry", {
      args: [r, r, i, 32]
    }), t.jsx("meshStandardMaterial", {
      color: o,
      metalness: .82,
      roughness: .29
    })]
  });
}
function Ve({
  position: e,
  size: s,
  color: r = "#252930"
}) {
  return t.jsxs("mesh", {
    position: e,
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("boxGeometry", {
      args: s
    }), t.jsx("meshStandardMaterial", {
      color: r,
      metalness: .35,
      roughness: .4
    })]
  });
}
function PS() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx("ambientLight", {
      intensity: .45
    }), t.jsx("directionalLight", {
      position: [2, 6, 4],
      intensity: 3.5,
      castShadow: !0,
      "shadow-mapSize": [1024, 1024],
      "shadow-bias": -2e-4
    }), t.jsx("directionalLight", {
      position: [-4, 3, -3],
      color: "#b6a3f2",
      intensity: 2
    }), t.jsxs(Aa, {
      resolution: 128,
      children: [t.jsx(yt, {
        position: [0, 5, -3],
        rotation: [Math.PI / 2, 0, 0],
        scale: [6, 4, 1],
        intensity: 3
      }), t.jsx(yt, {
        position: [-5, 3, 2],
        rotation: [0, Math.PI / 2, 0],
        scale: [4, 7, 1],
        intensity: 3
      }), t.jsx(yt, {
        position: [4, 1, 4],
        rotation: [0, -Math.PI / 3, 0],
        scale: [4, 6, 1],
        intensity: 2
      })]
    })]
  });
}
function kS({
  grid: e = !1
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, -.04, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [200, 200]
      }), t.jsx("meshStandardMaterial", {
        color: "#15171b",
        roughness: .82,
        metalness: .18
      })]
    }), e ? t.jsx("gridHelper", {
      args: [14, 28, "#303039", "#22232a"],
      position: [0, -.025, 0]
    }) : null]
  });
}
function q4({
  length: e = 1,
  angle: s = .18,
  guide: r = !1,
  showBob: o = !0
}) {
  const a = e * 1.35,
    n = j.useMemo(() => Array.from({
      length: 65
    }, (i, l) => {
      const c = (l / 64 - .5) * .48;
      return [Math.sin(c) * a, 3.4 - Math.cos(c) * a, 0];
    }), [a]);
  return t.jsxs("group", {
    children: [t.jsx(Ve, {
      position: [-.58, .1, 0],
      size: [2.5, .2, 1.4]
    }), t.jsx(Ve, {
      position: [-.58, .215, 0],
      size: [2.3, .03, 1.2],
      color: "#383c43"
    }), t.jsx(k, {
      from: [-1.4, .2, 0],
      to: [-1.4, 3.65, 0],
      radius: .055,
      color: "#c79b43"
    }), t.jsx(k, {
      from: [-1.55, 3.5, 0],
      to: [.4, 3.5, 0],
      radius: .045,
      color: "#c79b43"
    }), t.jsxs("mesh", {
      position: [-1.4, 3.5, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.09, 20, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#d3b45b",
        metalness: .8,
        roughness: .2
      })]
    }), t.jsx(k, {
      from: [0, 3.5, 0],
      to: [0, 3.4, 0],
      radius: .025
    }), o ? t.jsxs("group", {
      position: [0, 3.4, 0],
      rotation: [0, 0, s],
      children: [t.jsx(k, {
        from: [0, 0, 0],
        to: [0, -a, 0],
        radius: .009,
        color: "#c8c7bc"
      }), t.jsxs("mesh", {
        position: [0, -a, 0],
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [.175, 40, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#dda94d",
          metalness: .88,
          roughness: .16
        })]
      })]
    }) : null, r ? t.jsx(q, {
      points: n,
      color: "#a87933",
      lineWidth: 1.1,
      dashed: !0,
      dashSize: .035,
      gapSize: .035
    }) : null]
  });
}
function J4({
  leftMass: e = 2,
  rightMass: s = 2,
  leftArm: r = .6,
  rightArm: o = .6,
  tilt: a = 0
}) {
  const n = (i, l) => {
    const c = i * Math.cos(a),
      d = 2 + i * Math.sin(a);
    return t.jsxs("group", {
      position: [c, d, 0],
      children: [t.jsx(k, {
        from: [0, 0, 0],
        to: [0, -.5, 0],
        radius: .012
      }), Array.from({
        length: l
      }, (u, h) => t.jsxs("mesh", {
        position: [0, -.58 - h * .11, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.14, .14, .09, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#c0b39c",
          metalness: .85,
          roughness: .23
        })]
      }, h))]
    }, i);
  };
  return t.jsxs("group", {
    children: [t.jsx(Ve, {
      position: [0, .1, 0],
      size: [2.3, .2, 1.25]
    }), t.jsx(k, {
      from: [0, .2, 0],
      to: [0, 2.35, 0],
      radius: .065
    }), t.jsx(Ve, {
      position: [0, 1.98, .04],
      size: [.2, .55, .18],
      color: "#33353c"
    }), t.jsxs("mesh", {
      position: [0, 2, .19],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.07, .07, .1, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#dda94d",
        metalness: .8,
        roughness: .2
      })]
    }), t.jsxs("group", {
      position: [0, 2, 0],
      rotation: [0, 0, a],
      children: [t.jsx(Ve, {
        position: [0, 0, 0],
        size: [4.6, .16, .12],
        color: "#acb2be"
      }), Array.from({
        length: 23
      }, (i, l) => t.jsx(Ve, {
        position: [(l - 11) * .2, .03, .065],
        size: [.012, l % 5 === 1 ? .1 : .055, .01],
        color: "#252832"
      }, l))]
    }), n(-r * 2.5, e), n(o * 2.5, s)]
  });
}
function hm({
  x: e,
  top: s = 1.7
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Ve, {
      position: [e, .12, 0],
      size: [.55, .24, .65]
    }), t.jsx(k, {
      from: [e, .24, 0],
      to: [e, s, 0],
      radius: .045
    })]
  });
}
function mm({
  x: e,
  height: s = 1.1
}) {
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsxs("mesh", {
      position: [0, s / 2 + .15, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.09, .1, s, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#ece4cc"
      })]
    }), t.jsxs("mesh", {
      position: [0, s + .27, 0],
      scale: [.045, .16, .045],
      children: [t.jsx("sphereGeometry", {
        args: [1, 20, 20]
      }), t.jsx("meshBasicMaterial", {
        color: "#ffc050"
      })]
    }), t.jsx("pointLight", {
      position: [0, s + .3, .2],
      color: "#ffb340",
      intensity: .5
    })]
  });
}
function AS({
  kind: e
}) {
  return e === "pendulum" ? t.jsx(q4, {}) : e === "lever" ? t.jsx(J4, {}) : e === "lens" ? t.jsxs("group", {
    children: [t.jsx(Ve, {
      position: [0, .08, 0],
      size: [5, .16, .65]
    }), t.jsx(hm, {
      x: 0
    }), t.jsx(hm, {
      x: 1.7,
      top: 1.5
    }), t.jsxs("mesh", {
      position: [0, 1.7, 0],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("torusGeometry", {
        args: [.6, .04, 16, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#c0af87",
        metalness: .8,
        roughness: .2
      })]
    }), t.jsxs("mesh", {
      position: [0, 1.7, 0],
      scale: [.08, .58, .58],
      children: [t.jsx("sphereGeometry", {
        args: [1, 32, 32]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#9bc3df",
        transparent: !0,
        opacity: .23,
        roughness: .05,
        metalness: .1
      })]
    }), t.jsx(Ve, {
      position: [1.7, 1.7, 0],
      size: [.05, 1.3, .9],
      color: "#dcdbd6"
    }), t.jsx(mm, {
      x: -1.7
    })]
  }) : e === "mirror" ? t.jsxs("group", {
    children: [t.jsx(Ve, {
      position: [0, .06, 0],
      size: [3.8, .12, 2.3]
    }), t.jsx(Ve, {
      position: [.2, 1.2, -.5],
      size: [2.4, 2.2, .045],
      color: "#77818d"
    }), [-1, 1.4].map(s => t.jsx(k, {
      from: [s, .1, -.5],
      to: [s, 2.32, -.5],
      color: "#c5b78e"
    }, s)), t.jsx(k, {
      from: [-1, 2.32, -.5],
      to: [1.4, 2.32, -.5],
      color: "#c5b78e"
    }), t.jsx("group", {
      position: [0, 0, .65],
      children: t.jsx(mm, {
        x: -.4
      })
    })]
  }) : e === "prism" ? t.jsxs("group", {
    children: [t.jsxs("mesh", {
      position: [0, .9, 0],
      rotation: [0, 0, Math.PI / 2],
      children: [t.jsx("cylinderGeometry", {
        args: [1, 1, 1.2, 3]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b8d5e3",
        transparent: !0,
        opacity: .35,
        metalness: .2,
        roughness: .05,
        side: 2
      })]
    }), t.jsx(q, {
      points: [[-3, 1, 0], [0, 1, 0]],
      color: "white",
      lineWidth: 2
    }), ["#ed4242", "#ff9332", "#e8df3e", "#4ee991", "#37a6f5", "#8c59df"].map((s, r) => t.jsx(q, {
      points: [[0, 1, 0], [3, 1.2 - r * .15, 0]],
      color: s,
      lineWidth: 3
    }, s))]
  }) : e === "magnet" ? t.jsxs("group", {
    children: [t.jsx(Ve, {
      position: [0, .1, 0],
      size: [3.6, .2, 2]
    }), t.jsx(Ve, {
      position: [-.7, .6, 0],
      size: [1.4, .55, .55],
      color: "#c83f48"
    }), t.jsx(Ve, {
      position: [.7, .6, 0],
      size: [1.4, .55, .55],
      color: "#3153a6"
    }), Array.from({
      length: 8
    }, (s, r) => t.jsx(q, {
      points: Array.from({
        length: 65
      }, (o, a) => {
        const n = a / 64 * Math.PI * 2;
        return [Math.cos(n) * (1.1 + r * .14), .7 + Math.sin(n) * (.45 + r * .13), -.15];
      }),
      color: "#ad9251",
      lineWidth: .8
    }, r))]
  }) : e === "chemistry" ? t.jsxs("group", {
    children: [t.jsxs("mesh", {
      position: [0, .72, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.35, .85, 1.35, 48, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b5d6df",
        transparent: !0,
        opacity: .25,
        side: 2,
        roughness: .1,
        metalness: .1
      })]
    }), t.jsxs("mesh", {
      position: [0, 1.6, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.33, .33, .45, 32, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#c1dfe7",
        transparent: !0,
        opacity: .4,
        side: 2
      })]
    }), t.jsxs("mesh", {
      position: [0, .38, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.65, .79, .6, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#8052ff",
        transparent: !0,
        opacity: .8,
        metalness: .2,
        roughness: .2
      })]
    }), Array.from({
      length: 8
    }, (s, r) => t.jsxs("mesh", {
      position: [Math.sin(r * 3) * .4, .4 + r * .12, Math.cos(r * 3) * .2],
      children: [t.jsx("sphereGeometry", {
        args: [.025 + r * .002, 16, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#d2b9ff"
      })]
    }, r))]
  }) : e === "biology" ? t.jsx("group", {
    position: [0, .2, 0],
    children: Array.from({
      length: 22
    }, (s, r) => {
      const o = r * .47,
        a = r * .13,
        n = Math.cos(o) * .6,
        i = Math.sin(o) * .6;
      return t.jsxs("group", {
        children: [t.jsx(k, {
          from: [n, a, i],
          to: [-n, a, -i],
          radius: .028,
          color: "#77738c"
        }), [1, -1].map(l => t.jsxs("mesh", {
          position: [l * n, a, l * i],
          children: [t.jsx("sphereGeometry", {
            args: [.095, 16, 16]
          }), t.jsx("meshStandardMaterial", {
            color: l === 1 ? "#b592ff" : "#53c3ab",
            metalness: .35,
            roughness: .25
          })]
        }, l))]
      }, r);
    })
  }) : t.jsxs("group", {
    children: [t.jsxs("mesh", {
      position: [0, 1.3, 0],
      children: [t.jsx("torusKnotGeometry", {
        args: [.65, .14, 128, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#b3a3d1",
        metalness: .8,
        roughness: .2
      })]
    }), t.jsx(Ve, {
      position: [0, .1, 0],
      size: [2.5, .2, 1.8]
    })]
  });
}
const vx = j.createContext(void 0);
function Fr(e) {
  const s = j.useContext(vx);
  return t.jsx(D3, {
    ...e,
    portal: s,
    style: {
      pointerEvents: "auto",
      ...e.style
    }
  });
}
function y({
  at: e,
  children: s,
  tone: r = "neutral"
}) {
  return t.jsx(Fr, {
    position: e,
    center: !0,
    zIndexRange: [12, 0],
    style: {
      pointerEvents: "none"
    },
    children: t.jsx("span", {
      className: "apparatus-label " + r,
      children: s
    })
  });
}
function yx({
  at: e = [0, 0, 0],
  width: s = .8
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(Ve, {
      position: [0, .08, 0],
      size: [s, .16, .7],
      color: "#242a31"
    }), t.jsx(Ve, {
      position: [0, .17, 0],
      size: [s - .08, .03, .62],
      color: "#414952"
    }), [-1, 1].map(r => t.jsxs("mesh", {
      position: [r * (s / 2 - .1), .02, .22],
      children: [t.jsx("cylinderGeometry", {
        args: [.06, .06, .04, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#101214",
        roughness: .9
      })]
    }, r))]
  });
}
function fm({
  at: e,
  count: s
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(k, {
      from: [0, 0, 0],
      to: [0, -.4 - (s - 1) * .1 - .045, 0],
      radius: .012
    }), Array.from({
      length: s
    }, (r, o) => t.jsxs("group", {
      position: [0, -.4 - o * .1, 0],
      children: [t.jsxs("mesh", {
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.13, .13, .085, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#b8b7af",
          metalness: .8,
          roughness: .28
        })]
      }), t.jsxs("mesh", {
        position: [0, -.035, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.132, .132, .008, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#5b6065",
          metalness: .7,
          roughness: .35
        })]
      })]
    }, o))]
  });
}
function de({
  from: e,
  to: s,
  color: r = "#e6b965"
}) {
  const o = new I(...s),
    a = new I(...e),
    n = o.clone().sub(a).normalize(),
    i = new I(-n.y, n.x, 0).multiplyScalar(.07),
    l = o.clone().addScaledVector(n, -.16);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(q, {
      points: [e, s],
      color: r,
      lineWidth: 2
    }), t.jsx(q, {
      points: [l.clone().add(i), o, l.clone().sub(i)],
      color: r,
      lineWidth: 2
    })]
  });
}
function lr(e, s, r) {
  const o = j.useRef(!1),
    a = j.useRef(new Ms(new I(0, 0, 1), 0)),
    n = j.useRef(new I()),
    i = l => {
      o.current && (l.stopPropagation(), o.current = !1, l.target.releasePointerCapture?.(l.pointerId), s(!1), r?.());
    };
  return {
    onPointerDown: l => {
      l.stopPropagation(), o.current = !0, l.target.setPointerCapture?.(l.pointerId), s(!0);
    },
    onPointerMove: l => {
      o.current && (l.stopPropagation(), l.ray.intersectPlane(a.current, n.current) && e(n.current));
    },
    onPointerUp: i,
    onPointerCancel: i
  };
}
function K4({
  optical: e = !1,
  biological: s = !1,
  anatomical: r = !1
}) {
  return s ? t.jsxs(t.Fragment, {
    children: [t.jsx("hemisphereLight", {
      args: ["#eef2e9", "#3b483e", .78]
    }), t.jsx("directionalLight", {
      position: [-3, 7, 4],
      intensity: 2.5,
      color: "#faf6e9",
      castShadow: !0,
      "shadow-mapSize": [2048, 2048],
      "shadow-camera-left": -6,
      "shadow-camera-right": 6,
      "shadow-camera-top": 7,
      "shadow-camera-bottom": -4,
      "shadow-normalBias": .009,
      "shadow-bias": -5e-5,
      "shadow-radius": 9,
      "shadow-blurSamples": 12
    }), t.jsx("directionalLight", {
      position: [4, 3, -5],
      intensity: 1.3,
      color: "#e1ebe4"
    }), r && t.jsx("directionalLight", {
      position: [1, 2, 6],
      intensity: .7,
      color: "#efe9dd"
    }), t.jsxs(Aa, {
      resolution: 256,
      environmentIntensity: .65,
      children: [t.jsx(yt, {
        position: [-4, 6, 3],
        rotation: [Math.PI / 3, 0, .4],
        scale: [7, 5, 1],
        intensity: 2.5,
        color: "#f3f1dc"
      }), t.jsx(yt, {
        position: [5, 2, 0],
        rotation: [0, -Math.PI / 2, 0],
        scale: [4, 5, 1],
        intensity: 1.4,
        color: "#c6ddd2"
      }), t.jsx(yt, {
        position: [0, 4, -5],
        scale: [7, 3, 1],
        intensity: 2,
        color: "#e7edce"
      })]
    }), t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, .145, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [100, 100]
      }), t.jsx("meshStandardMaterial", {
        color: "#34423a",
        roughness: .94
      })]
    })]
  }) : t.jsxs(t.Fragment, {
    children: [e ? t.jsx("ambientLight", {
      intensity: .3
    }) : t.jsx("hemisphereLight", {
      args: ["#edf5ff", "#655e53", .85]
    }), t.jsx("directionalLight", {
      position: [-3, 7, 5],
      intensity: e ? 3.4 : 2.3,
      color: e ? "#fff0d9" : "#fff7e9",
      castShadow: !0,
      "shadow-mapSize": [2048, 2048],
      "shadow-camera-left": -6,
      "shadow-camera-right": 6,
      "shadow-camera-top": 6,
      "shadow-camera-bottom": -6,
      "shadow-normalBias": e ? .025 : .012,
      "shadow-bias": -8e-5,
      "shadow-radius": e ? 1 : 5,
      "shadow-blurSamples": 8
    }), t.jsx("directionalLight", {
      position: [4, 4, -3],
      intensity: e ? 2 : .8,
      color: "#bacbd4"
    }), t.jsxs(Aa, {
      resolution: 256,
      children: [t.jsx(yt, {
        position: [0, 5, 3],
        rotation: [Math.PI / 2, 0, 0],
        scale: [8, 3, 1],
        intensity: e ? 4 : 3
      }), t.jsx(yt, {
        position: [-5, 3, 0],
        rotation: [0, Math.PI / 2, 0],
        scale: [4, 6, 1],
        intensity: e ? 3 : 2.5
      }), e ? t.jsxs(t.Fragment, {
        children: [t.jsx(yt, {
          position: [2, 4, -4],
          scale: [8, 1, 1],
          intensity: 5,
          color: "#badbff"
        }), t.jsx(yt, {
          position: [0, 2, 5],
          rotation: [0, Math.PI, 0],
          scale: [7, .5, 1],
          intensity: 2,
          color: "#ffe1a3"
        })]
      }) : t.jsxs(t.Fragment, {
        children: [t.jsx(yt, {
          position: [4, 3, 1],
          rotation: [0, -Math.PI / 2, 0],
          scale: [1.4, 5, 1],
          intensity: 3,
          color: "#e1efff"
        }), t.jsx(yt, {
          position: [0, 4, -4],
          scale: [7, 1.5, 1],
          intensity: 2,
          color: "#fff3de"
        })]
      })]
    }), t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, -.02, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [100, 100]
      }), e ? t.jsx(w4, {
        resolution: 512,
        blur: [120, 50],
        mixBlur: .7,
        mixStrength: 3,
        mirror: .7,
        color: "#16213a",
        roughness: .28,
        metalness: .45,
        depthScale: .15,
        minDepthThreshold: .5,
        maxDepthThreshold: 1.5
      }) : t.jsx("meshStandardMaterial", {
        color: "#343e48",
        roughness: .86
      })]
    })]
  });
}
function Q4() {
  const {
    gl: e,
    scene: s
  } = rt();
  return j.useLayoutEffect(() => {
    const r = s.environment,
      o = s.environmentIntensity;
    if (!e.extensions.has("EXT_color_buffer_float")) return;
    const a = new Fc();
    a.background = new B("#77848a");
    const i = [[-4, 6, 5, 5, 6, 3.3], [5, 3, -4, 4, 6, 2.5], [-2, 3, -6, 6, 3, 2.2], [1, 7, 0, 8, 3, 1.8]].map(([d, u, h, m, f, x], p) => {
        const g = new Ia(new Ea(m, f), new Fu({
          color: new B().setRGB(x * (p === 1 ? .85 : 1), x, x * (p === 0 ? .91 : 1)),
          side: ae,
          toneMapped: !1
        }));
        return g.position.set(d, u, h), g.lookAt(0, 0, 0), a.add(g), g;
      }),
      l = new i3(e),
      c = l.fromScene(a, .035, .1, 100);
    return s.environment = c.texture, s.environmentIntensity = .6, i.forEach(d => {
      d.geometry.dispose(), d.material.dispose();
    }), l.dispose(), () => {
      s.environment = r, s.environmentIntensity = o, c.dispose();
    };
  }, [e, s]), t.jsxs(t.Fragment, {
    children: [t.jsx("hemisphereLight", {
      args: ["#d8e5ea", "#36464d", .7]
    }), t.jsx("directionalLight", {
      position: [-3, 6, 7],
      color: "#f3e7d2",
      intensity: 1.65
    }), t.jsx("directionalLight", {
      position: [4, 3, -5],
      color: "#a8cbd6",
      intensity: 1.25
    }), t.jsx("directionalLight", {
      position: [0, 1, 6],
      color: "#d7e5df",
      intensity: .62
    }), t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [.3, .11, 0],
      receiveShadow: !0,
      onUpdate: r => r.layers.enable(1),
      children: [t.jsx("planeGeometry", {
        args: [100, 100]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#15252e",
        metalness: .14,
        roughness: .63,
        specularIntensity: .3
      })]
    }), t.jsx(zi, {
      position: [.3, .13, 0],
      width: 12,
      height: 6,
      opacity: .16,
      blur: 4,
      resolution: 256,
      far: 6,
      color: "#08131c"
    })]
  });
}
const zl = {
  name: "CopyShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    opacity: {
      value: 1
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;

		}`
};
class m0 {
  constructor() {
    this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
  }
  setSize() {}
  render() {
    console.error("THREE.Pass: .render() must be implemented in derived pass.");
  }
  dispose() {}
}
const ej = new nn(-1, 1, 1, -1, 0, 1);
class tj extends Xe {
  constructor() {
    super(), this.setAttribute("position", new re([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), this.setAttribute("uv", new re([0, 2, 0, 0, 2, 0], 2));
  }
}
const sj = new tj();
class Bu {
  constructor(s) {
    this._mesh = new Ia(sj, s);
  }
  dispose() {
    this._mesh.geometry.dispose();
  }
  render(s) {
    s.render(this._mesh, ej);
  }
  get material() {
    return this._mesh.material;
  }
  set material(s) {
    this._mesh.material = s;
  }
}
class $u extends m0 {
  constructor(s, r = "tDiffuse") {
    super(), this.textureID = r, this.uniforms = null, this.material = null, s instanceof js ? (this.uniforms = s.uniforms, this.material = s) : s && (this.uniforms = Go.clone(s.uniforms), this.material = new js({
      name: s.name !== void 0 ? s.name : "unspecified",
      defines: Object.assign({}, s.defines),
      uniforms: this.uniforms,
      vertexShader: s.vertexShader,
      fragmentShader: s.fragmentShader
    })), this._fsQuad = new Bu(this.material);
  }
  render(s, r, o) {
    this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = o.texture), this._fsQuad.material = this.material, this.renderToScreen ? (s.setRenderTarget(null), this._fsQuad.render(s)) : (s.setRenderTarget(r), this.clear && s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil), this._fsQuad.render(s));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
}
class xm extends m0 {
  constructor(s, r) {
    super(), this.scene = s, this.camera = r, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
  }
  render(s, r, o) {
    const a = s.getContext(),
      n = s.state;
    n.buffers.color.setMask(!1), n.buffers.depth.setMask(!1), n.buffers.color.setLocked(!0), n.buffers.depth.setLocked(!0);
    let i, l;
    this.inverse ? (i = 0, l = 1) : (i = 1, l = 0), n.buffers.stencil.setTest(!0), n.buffers.stencil.setOp(a.REPLACE, a.REPLACE, a.REPLACE), n.buffers.stencil.setFunc(a.ALWAYS, i, 4294967295), n.buffers.stencil.setClear(l), n.buffers.stencil.setLocked(!0), s.setRenderTarget(o), this.clear && s.clear(), s.render(this.scene, this.camera), s.setRenderTarget(r), this.clear && s.clear(), s.render(this.scene, this.camera), n.buffers.color.setLocked(!1), n.buffers.depth.setLocked(!1), n.buffers.color.setMask(!0), n.buffers.depth.setMask(!0), n.buffers.stencil.setLocked(!1), n.buffers.stencil.setFunc(a.EQUAL, 1, 4294967295), n.buffers.stencil.setOp(a.KEEP, a.KEEP, a.KEEP), n.buffers.stencil.setLocked(!0);
  }
}
class rj extends m0 {
  constructor() {
    super(), this.needsSwap = !1;
  }
  render(s) {
    s.state.buffers.stencil.setLocked(!1), s.state.buffers.stencil.setTest(!1);
  }
}
class Mx {
  constructor(s, r) {
    if (this.renderer = s, this._pixelRatio = s.getPixelRatio(), r === void 0) {
      const o = s.getSize(new Re());
      this._width = o.width, this._height = o.height, r = new Pr(this._width * this._pixelRatio, this._height * this._pixelRatio, {
        type: Yt
      }), r.texture.name = "EffectComposer.rt1";
    } else this._width = r.width, this._height = r.height;
    this.renderTarget1 = r, this.renderTarget2 = r.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new $u(zl), this.copyPass.material.blending = zr, this.clock = new l3();
  }
  swapBuffers() {
    const s = this.readBuffer;
    this.readBuffer = this.writeBuffer, this.writeBuffer = s;
  }
  addPass(s) {
    this.passes.push(s), s.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  insertPass(s, r) {
    this.passes.splice(r, 0, s), s.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
  }
  removePass(s) {
    const r = this.passes.indexOf(s);
    r !== -1 && this.passes.splice(r, 1);
  }
  isLastEnabledPass(s) {
    for (let r = s + 1; r < this.passes.length; r++) if (this.passes[r].enabled) return !1;
    return !0;
  }
  render(s) {
    s === void 0 && (s = this.clock.getDelta());
    const r = this.renderer.getRenderTarget();
    let o = !1;
    for (let a = 0, n = this.passes.length; a < n; a++) {
      const i = this.passes[a];
      if (i.enabled !== !1) {
        if (i.renderToScreen = this.renderToScreen && this.isLastEnabledPass(a), i.render(this.renderer, this.writeBuffer, this.readBuffer, s, o), i.needsSwap) {
          if (o) {
            const l = this.renderer.getContext(),
              c = this.renderer.state.buffers.stencil;
            c.setFunc(l.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, s), c.setFunc(l.EQUAL, 1, 4294967295);
          }
          this.swapBuffers();
        }
        xm !== void 0 && (i instanceof xm ? o = !0 : i instanceof rj && (o = !1));
      }
    }
    this.renderer.setRenderTarget(r);
  }
  reset(s) {
    if (s === void 0) {
      const r = this.renderer.getSize(new Re());
      this._pixelRatio = this.renderer.getPixelRatio(), this._width = r.width, this._height = r.height, s = this.renderTarget1.clone(), s.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
    }
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = s, this.renderTarget2 = s.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
  }
  setSize(s, r) {
    this._width = s, this._height = r;
    const o = this._width * this._pixelRatio,
      a = this._height * this._pixelRatio;
    this.renderTarget1.setSize(o, a), this.renderTarget2.setSize(o, a);
    for (let n = 0; n < this.passes.length; n++) this.passes[n].setSize(o, a);
  }
  setPixelRatio(s) {
    this._pixelRatio = s, this.setSize(this._width, this._height);
  }
  dispose() {
    this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
  }
}
class wx extends m0 {
  constructor(s, r, o = null, a = null, n = null) {
    super(), this.scene = s, this.camera = r, this.overrideMaterial = o, this.clearColor = a, this.clearAlpha = n, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this._oldClearColor = new B();
  }
  render(s, r, o) {
    const a = s.autoClear;
    s.autoClear = !1;
    let n, i;
    this.overrideMaterial !== null && (i = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (s.getClearColor(this._oldClearColor), s.setClearColor(this.clearColor, s.getClearAlpha())), this.clearAlpha !== null && (n = s.getClearAlpha(), s.setClearAlpha(this.clearAlpha)), this.clearDepth == !0 && s.clearDepth(), s.setRenderTarget(this.renderToScreen ? null : o), this.clear === !0 && s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil), s.render(this.scene, this.camera), this.clearColor !== null && s.setClearColor(this._oldClearColor), this.clearAlpha !== null && s.setClearAlpha(n), this.overrideMaterial !== null && (this.scene.overrideMaterial = i), s.autoClear = a;
  }
}
const tl = {
  defines: {
    PERSPECTIVE_CAMERA: 1,
    SAMPLES: 16,
    NORMAL_VECTOR_TYPE: 1,
    DEPTH_SWIZZLING: "x",
    SCREEN_SPACE_RADIUS: 0,
    SCREEN_SPACE_RADIUS_SCALE: 100,
    SCENE_CLIP_BOX: 0
  },
  uniforms: {
    tNormal: {
      value: null
    },
    tDepth: {
      value: null
    },
    tNoise: {
      value: null
    },
    resolution: {
      value: new Re()
    },
    cameraNear: {
      value: null
    },
    cameraFar: {
      value: null
    },
    cameraProjectionMatrix: {
      value: new Wo()
    },
    cameraProjectionMatrixInverse: {
      value: new Wo()
    },
    cameraWorldMatrix: {
      value: new Wo()
    },
    radius: {
      value: .25
    },
    distanceExponent: {
      value: 1
    },
    thickness: {
      value: 1
    },
    distanceFallOff: {
      value: 1
    },
    scale: {
      value: 1
    },
    sceneBoxMin: {
      value: new I(-1, -1, -1)
    },
    sceneBoxMax: {
      value: new I(1, 1, 1)
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,
  fragmentShader: `
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`
};
const sl = {
  defines: {
    PERSPECTIVE_CAMERA: 1
  },
  uniforms: {
    tDepth: {
      value: null
    },
    cameraNear: {
      value: null
    },
    cameraFar: {
      value: null
    }
  },
  vertexShader: `
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,
  fragmentShader: `
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`
};
const u1 = {
  uniforms: {
    tDiffuse: {
      value: null
    },
    intensity: {
      value: 1
    }
  },
  vertexShader: `
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,
  fragmentShader: `
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`
};
function oj(e = 5) {
  const s = Math.floor(e) % 2 === 0 ? Math.floor(e) + 1 : Math.floor(e),
    r = aj(s),
    o = r.length,
    a = new Uint8Array(o * 4);
  for (let i = 0; i < o; ++i) {
    const l = r[i],
      c = 2 * Math.PI * l / o,
      d = new I(Math.cos(c), Math.sin(c), 0).normalize();
    a[i * 4] = (d.x * .5 + .5) * 255, a[i * 4 + 1] = (d.y * .5 + .5) * 255, a[i * 4 + 2] = 127, a[i * 4 + 3] = 255;
  }
  const n = new Jo(a, s, s);
  return n.wrapS = Yo, n.wrapT = Yo, n.needsUpdate = !0, n;
}
function aj(e) {
  const s = Math.floor(e) % 2 === 0 ? Math.floor(e) + 1 : Math.floor(e),
    r = s * s,
    o = Array(r).fill(0);
  let a = Math.floor(s / 2),
    n = s - 1;
  for (let i = 1; i <= r;) {
    if (a === -1 && n === s ? (n = s - 2, a = 0) : (n === s && (n = 0), a < 0 && (a = s - 1)), o[a * s + n] !== 0) {
      n -= 2, a++;
      continue;
    } else o[a * s + n] = i++;
    n++, a--;
  }
  return o;
}
const rl = {
  defines: {
    SAMPLES: 16,
    SAMPLE_VECTORS: Sx(16, 2, 1),
    NORMAL_VECTOR_TYPE: 1,
    DEPTH_VALUE_SOURCE: 0
  },
  uniforms: {
    tDiffuse: {
      value: null
    },
    tNormal: {
      value: null
    },
    tDepth: {
      value: null
    },
    tNoise: {
      value: null
    },
    resolution: {
      value: new Re()
    },
    cameraProjectionMatrixInverse: {
      value: new Wo()
    },
    lumaPhi: {
      value: 5
    },
    depthPhi: {
      value: 5
    },
    normalPhi: {
      value: 5
    },
    radius: {
      value: 4
    },
    index: {
      value: 0
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,
  fragmentShader: `

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`
};
function Sx(e, s, r) {
  const o = nj(e, s, r);
  let a = "vec3[SAMPLES](";
  for (let n = 0; n < e; n++) {
    const i = o[n];
    a += `vec3(${i.x}, ${i.y}, ${i.z})${n < e - 1 ? "," : ")"}`;
  }
  return a;
}
function nj(e, s, r) {
  const o = [];
  for (let a = 0; a < e; a++) {
    const n = 2 * Math.PI * s * a / e,
      i = Math.pow(a / (e - 1), r);
    o.push(new I(Math.cos(n), Math.sin(n), i));
  }
  return o;
}
class ij {
  constructor(s = Math) {
    this.grad3 = [[1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0], [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1], [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]], this.grad4 = [[0, 1, 1, 1], [0, 1, 1, -1], [0, 1, -1, 1], [0, 1, -1, -1], [0, -1, 1, 1], [0, -1, 1, -1], [0, -1, -1, 1], [0, -1, -1, -1], [1, 0, 1, 1], [1, 0, 1, -1], [1, 0, -1, 1], [1, 0, -1, -1], [-1, 0, 1, 1], [-1, 0, 1, -1], [-1, 0, -1, 1], [-1, 0, -1, -1], [1, 1, 0, 1], [1, 1, 0, -1], [1, -1, 0, 1], [1, -1, 0, -1], [-1, 1, 0, 1], [-1, 1, 0, -1], [-1, -1, 0, 1], [-1, -1, 0, -1], [1, 1, 1, 0], [1, 1, -1, 0], [1, -1, 1, 0], [1, -1, -1, 0], [-1, 1, 1, 0], [-1, 1, -1, 0], [-1, -1, 1, 0], [-1, -1, -1, 0]], this.p = [];
    for (let r = 0; r < 256; r++) this.p[r] = Math.floor(s.random() * 256);
    this.perm = [];
    for (let r = 0; r < 512; r++) this.perm[r] = this.p[r & 255];
    this.simplex = [[0, 1, 2, 3], [0, 1, 3, 2], [0, 0, 0, 0], [0, 2, 3, 1], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [1, 2, 3, 0], [0, 2, 1, 3], [0, 0, 0, 0], [0, 3, 1, 2], [0, 3, 2, 1], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [1, 3, 2, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [1, 2, 0, 3], [0, 0, 0, 0], [1, 3, 0, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [2, 3, 0, 1], [2, 3, 1, 0], [1, 0, 2, 3], [1, 0, 3, 2], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [2, 0, 3, 1], [0, 0, 0, 0], [2, 1, 3, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [2, 0, 1, 3], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [3, 0, 1, 2], [3, 0, 2, 1], [0, 0, 0, 0], [3, 1, 2, 0], [2, 1, 0, 3], [0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0], [3, 1, 0, 2], [0, 0, 0, 0], [3, 2, 0, 1], [3, 2, 1, 0]];
  }
  noise(s, r) {
    let o, a, n;
    const i = .5 * (Math.sqrt(3) - 1),
      l = (s + r) * i,
      c = Math.floor(s + l),
      d = Math.floor(r + l),
      u = (3 - Math.sqrt(3)) / 6,
      h = (c + d) * u,
      m = c - h,
      f = d - h,
      x = s - m,
      p = r - f;
    let g, b;
    x > p ? (g = 1, b = 0) : (g = 0, b = 1);
    const v = x - g + u,
      M = p - b + u,
      S = x - 1 + 2 * u,
      P = p - 1 + 2 * u,
      A = c & 255,
      T = d & 255,
      F = this.perm[A + this.perm[T]] % 12,
      _ = this.perm[A + g + this.perm[T + b]] % 12,
      z = this.perm[A + 1 + this.perm[T + 1]] % 12;
    let L = .5 - x * x - p * p;
    L < 0 ? o = 0 : (L *= L, o = L * L * this._dot(this.grad3[F], x, p));
    let $ = .5 - v * v - M * M;
    $ < 0 ? a = 0 : ($ *= $, a = $ * $ * this._dot(this.grad3[_], v, M));
    let H = .5 - S * S - P * P;
    return H < 0 ? n = 0 : (H *= H, n = H * H * this._dot(this.grad3[z], S, P)), 70 * (o + a + n);
  }
  noise3d(s, r, o) {
    let a, n, i, l;
    const d = (s + r + o) * .3333333333333333,
      u = Math.floor(s + d),
      h = Math.floor(r + d),
      m = Math.floor(o + d),
      f = 1 / 6,
      x = (u + h + m) * f,
      p = u - x,
      g = h - x,
      b = m - x,
      v = s - p,
      M = r - g,
      S = o - b;
    let P, A, T, F, _, z;
    v >= M ? M >= S ? (P = 1, A = 0, T = 0, F = 1, _ = 1, z = 0) : v >= S ? (P = 1, A = 0, T = 0, F = 1, _ = 0, z = 1) : (P = 0, A = 0, T = 1, F = 1, _ = 0, z = 1) : M < S ? (P = 0, A = 0, T = 1, F = 0, _ = 1, z = 1) : v < S ? (P = 0, A = 1, T = 0, F = 0, _ = 1, z = 1) : (P = 0, A = 1, T = 0, F = 1, _ = 1, z = 0);
    const L = v - P + f,
      $ = M - A + f,
      H = S - T + f,
      X = v - F + 2 * f,
      le = M - _ + 2 * f,
      ie = S - z + 2 * f,
      xe = v - 1 + 3 * f,
      We = M - 1 + 3 * f,
      Ee = S - 1 + 3 * f,
      we = u & 255,
      Ze = h & 255,
      ke = m & 255,
      ge = this.perm[we + this.perm[Ze + this.perm[ke]]] % 12,
      Te = this.perm[we + P + this.perm[Ze + A + this.perm[ke + T]]] % 12,
      qe = this.perm[we + F + this.perm[Ze + _ + this.perm[ke + z]]] % 12,
      _e = this.perm[we + 1 + this.perm[Ze + 1 + this.perm[ke + 1]]] % 12;
    let Ft = .6 - v * v - M * M - S * S;
    Ft < 0 ? a = 0 : (Ft *= Ft, a = Ft * Ft * this._dot3(this.grad3[ge], v, M, S));
    let ut = .6 - L * L - $ * $ - H * H;
    ut < 0 ? n = 0 : (ut *= ut, n = ut * ut * this._dot3(this.grad3[Te], L, $, H));
    let ks = .6 - X * X - le * le - ie * ie;
    ks < 0 ? i = 0 : (ks *= ks, i = ks * ks * this._dot3(this.grad3[qe], X, le, ie));
    let xt = .6 - xe * xe - We * We - Ee * Ee;
    return xt < 0 ? l = 0 : (xt *= xt, l = xt * xt * this._dot3(this.grad3[_e], xe, We, Ee)), 32 * (a + n + i + l);
  }
  noise4d(s, r, o, a) {
    const n = this.grad4,
      i = this.simplex,
      l = this.perm,
      c = (Math.sqrt(5) - 1) / 4,
      d = (5 - Math.sqrt(5)) / 20;
    let u, h, m, f, x;
    const p = (s + r + o + a) * c,
      g = Math.floor(s + p),
      b = Math.floor(r + p),
      v = Math.floor(o + p),
      M = Math.floor(a + p),
      S = (g + b + v + M) * d,
      P = g - S,
      A = b - S,
      T = v - S,
      F = M - S,
      _ = s - P,
      z = r - A,
      L = o - T,
      $ = a - F,
      H = _ > z ? 32 : 0,
      X = _ > L ? 16 : 0,
      le = z > L ? 8 : 0,
      ie = _ > $ ? 4 : 0,
      xe = z > $ ? 2 : 0,
      We = L > $ ? 1 : 0,
      Ee = H + X + le + ie + xe + We,
      we = i[Ee][0] >= 3 ? 1 : 0,
      Ze = i[Ee][1] >= 3 ? 1 : 0,
      ke = i[Ee][2] >= 3 ? 1 : 0,
      ge = i[Ee][3] >= 3 ? 1 : 0,
      Te = i[Ee][0] >= 2 ? 1 : 0,
      qe = i[Ee][1] >= 2 ? 1 : 0,
      _e = i[Ee][2] >= 2 ? 1 : 0,
      Ft = i[Ee][3] >= 2 ? 1 : 0,
      ut = i[Ee][0] >= 1 ? 1 : 0,
      ks = i[Ee][1] >= 1 ? 1 : 0,
      xt = i[Ee][2] >= 1 ? 1 : 0,
      Je = i[Ee][3] >= 1 ? 1 : 0,
      ls = _ - we + d,
      Ht = z - Ze + d,
      As = L - ke + d,
      $s = $ - ge + d,
      Fo = _ - Te + 2 * d,
      cs = z - qe + 2 * d,
      Ir = L - _e + 2 * d,
      cr = $ - Ft + 2 * d,
      Wr = _ - ut + 3 * d,
      Io = z - ks + 3 * d,
      Vr = L - xt + 3 * d,
      dr = $ - Je + 3 * d,
      Hs = _ - 1 + 4 * d,
      Er = z - 1 + 4 * d,
      Eo = L - 1 + 4 * d,
      ds = $ - 1 + 4 * d,
      ur = g & 255,
      hr = b & 255,
      _o = v & 255,
      Yr = M & 255,
      p0 = l[ur + l[hr + l[_o + l[Yr]]]] % 32,
      Oo = l[ur + we + l[hr + Ze + l[_o + ke + l[Yr + ge]]]] % 32,
      Wt = l[ur + Te + l[hr + qe + l[_o + _e + l[Yr + Ft]]]] % 32,
      ea = l[ur + ut + l[hr + ks + l[_o + xt + l[Yr + Je]]]] % 32,
      O = l[ur + 1 + l[hr + 1 + l[_o + 1 + l[Yr + 1]]]] % 32;
    let W = .6 - _ * _ - z * z - L * L - $ * $;
    W < 0 ? u = 0 : (W *= W, u = W * W * this._dot4(n[p0], _, z, L, $));
    let ne = .6 - ls * ls - Ht * Ht - As * As - $s * $s;
    ne < 0 ? h = 0 : (ne *= ne, h = ne * ne * this._dot4(n[Oo], ls, Ht, As, $s));
    let Ne = .6 - Fo * Fo - cs * cs - Ir * Ir - cr * cr;
    Ne < 0 ? m = 0 : (Ne *= Ne, m = Ne * Ne * this._dot4(n[Wt], Fo, cs, Ir, cr));
    let Z = .6 - Wr * Wr - Io * Io - Vr * Vr - dr * dr;
    Z < 0 ? f = 0 : (Z *= Z, f = Z * Z * this._dot4(n[ea], Wr, Io, Vr, dr));
    let Gt = .6 - Hs * Hs - Er * Er - Eo * Eo - ds * ds;
    return Gt < 0 ? x = 0 : (Gt *= Gt, x = Gt * Gt * this._dot4(n[O], Hs, Er, Eo, ds)), 27 * (u + h + m + f + x);
  }
  _dot(s, r, o) {
    return s[0] * r + s[1] * o;
  }
  _dot3(s, r, o, a) {
    return s[0] * r + s[1] * o + s[2] * a;
  }
  _dot4(s, r, o, a, n) {
    return s[0] * r + s[1] * o + s[2] * a + s[3] * n;
  }
}
class Nr extends m0 {
  constructor(s, r, o = 512, a = 512, n, i, l) {
    super(), this.width = o, this.height = a, this.clear = !0, this.camera = r, this.scene = s, this.output = 0, this._renderGBuffer = !0, this._visibilityCache = [], this.blendIntensity = 1, this.pdRings = 2, this.pdRadiusExponent = 2, this.pdSamples = 16, this.gtaoNoiseTexture = oj(), this.pdNoiseTexture = this._generateNoise(), this.gtaoRenderTarget = new Pr(this.width, this.height, {
      type: Yt
    }), this.pdRenderTarget = this.gtaoRenderTarget.clone(), this.gtaoMaterial = new js({
      defines: Object.assign({}, tl.defines),
      uniforms: Go.clone(tl.uniforms),
      vertexShader: tl.vertexShader,
      fragmentShader: tl.fragmentShader,
      blending: zr,
      depthTest: !1,
      depthWrite: !1
    }), this.gtaoMaterial.defines.PERSPECTIVE_CAMERA = this.camera.isPerspectiveCamera ? 1 : 0, this.gtaoMaterial.uniforms.tNoise.value = this.gtaoNoiseTexture, this.gtaoMaterial.uniforms.resolution.value.set(this.width, this.height), this.gtaoMaterial.uniforms.cameraNear.value = this.camera.near, this.gtaoMaterial.uniforms.cameraFar.value = this.camera.far, this.normalMaterial = new c3(), this.normalMaterial.blending = zr, this.pdMaterial = new js({
      defines: Object.assign({}, rl.defines),
      uniforms: Go.clone(rl.uniforms),
      vertexShader: rl.vertexShader,
      fragmentShader: rl.fragmentShader,
      depthTest: !1,
      depthWrite: !1
    }), this.pdMaterial.uniforms.tDiffuse.value = this.gtaoRenderTarget.texture, this.pdMaterial.uniforms.tNoise.value = this.pdNoiseTexture, this.pdMaterial.uniforms.resolution.value.set(this.width, this.height), this.pdMaterial.uniforms.lumaPhi.value = 10, this.pdMaterial.uniforms.depthPhi.value = 2, this.pdMaterial.uniforms.normalPhi.value = 3, this.pdMaterial.uniforms.radius.value = 8, this.depthRenderMaterial = new js({
      defines: Object.assign({}, sl.defines),
      uniforms: Go.clone(sl.uniforms),
      vertexShader: sl.vertexShader,
      fragmentShader: sl.fragmentShader,
      blending: zr
    }), this.depthRenderMaterial.uniforms.cameraNear.value = this.camera.near, this.depthRenderMaterial.uniforms.cameraFar.value = this.camera.far, this.copyMaterial = new js({
      uniforms: Go.clone(zl.uniforms),
      vertexShader: zl.vertexShader,
      fragmentShader: zl.fragmentShader,
      transparent: !0,
      depthTest: !1,
      depthWrite: !1,
      blendSrc: em,
      blendDst: Xi,
      blendEquation: Yi,
      blendSrcAlpha: Qh,
      blendDstAlpha: Xi,
      blendEquationAlpha: Yi
    }), this.blendMaterial = new js({
      uniforms: Go.clone(u1.uniforms),
      vertexShader: u1.vertexShader,
      fragmentShader: u1.fragmentShader,
      transparent: !0,
      depthTest: !1,
      depthWrite: !1,
      blending: d3,
      blendSrc: em,
      blendDst: Xi,
      blendEquation: Yi,
      blendSrcAlpha: Qh,
      blendDstAlpha: Xi,
      blendEquationAlpha: Yi
    }), this._fsQuad = new Bu(null), this._originalClearColor = new B(), this.setGBuffer(n ? n.depthTexture : void 0, n ? n.normalTexture : void 0), i !== void 0 && this.updateGtaoMaterial(i), l !== void 0 && this.updatePdMaterial(l);
  }
  setSize(s, r) {
    this.width = s, this.height = r, this.gtaoRenderTarget.setSize(s, r), this.normalRenderTarget.setSize(s, r), this.pdRenderTarget.setSize(s, r), this.gtaoMaterial.uniforms.resolution.value.set(s, r), this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix), this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse), this.pdMaterial.uniforms.resolution.value.set(s, r), this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse);
  }
  dispose() {
    this.gtaoNoiseTexture.dispose(), this.pdNoiseTexture.dispose(), this.normalRenderTarget.dispose(), this.gtaoRenderTarget.dispose(), this.pdRenderTarget.dispose(), this.normalMaterial.dispose(), this.pdMaterial.dispose(), this.copyMaterial.dispose(), this.depthRenderMaterial.dispose(), this._fsQuad.dispose();
  }
  get gtaoMap() {
    return this.pdRenderTarget.texture;
  }
  setGBuffer(s, r) {
    s !== void 0 ? (this.depthTexture = s, this.normalTexture = r, this._renderGBuffer = !1) : (this.depthTexture = new Qf(), this.depthTexture.format = u3, this.depthTexture.type = h3, this.normalRenderTarget = new Pr(this.width, this.height, {
      minFilter: tm,
      magFilter: tm,
      type: Yt,
      depthTexture: this.depthTexture
    }), this.normalTexture = this.normalRenderTarget.texture, this._renderGBuffer = !0);
    const o = this.normalTexture ? 1 : 0,
      a = this.depthTexture === this.normalTexture ? "w" : "x";
    this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE = o, this.gtaoMaterial.defines.DEPTH_SWIZZLING = a, this.gtaoMaterial.uniforms.tNormal.value = this.normalTexture, this.gtaoMaterial.uniforms.tDepth.value = this.depthTexture, this.pdMaterial.defines.NORMAL_VECTOR_TYPE = o, this.pdMaterial.defines.DEPTH_SWIZZLING = a, this.pdMaterial.uniforms.tNormal.value = this.normalTexture, this.pdMaterial.uniforms.tDepth.value = this.depthTexture, this.depthRenderMaterial.uniforms.tDepth.value = this.normalRenderTarget.depthTexture;
  }
  setSceneClipBox(s) {
    s ? (this.gtaoMaterial.needsUpdate = this.gtaoMaterial.defines.SCENE_CLIP_BOX !== 1, this.gtaoMaterial.defines.SCENE_CLIP_BOX = 1, this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(s.min), this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(s.max)) : (this.gtaoMaterial.needsUpdate = this.gtaoMaterial.defines.SCENE_CLIP_BOX === 0, this.gtaoMaterial.defines.SCENE_CLIP_BOX = 0);
  }
  updateGtaoMaterial(s) {
    s.radius !== void 0 && (this.gtaoMaterial.uniforms.radius.value = s.radius), s.distanceExponent !== void 0 && (this.gtaoMaterial.uniforms.distanceExponent.value = s.distanceExponent), s.thickness !== void 0 && (this.gtaoMaterial.uniforms.thickness.value = s.thickness), s.distanceFallOff !== void 0 && (this.gtaoMaterial.uniforms.distanceFallOff.value = s.distanceFallOff, this.gtaoMaterial.needsUpdate = !0), s.scale !== void 0 && (this.gtaoMaterial.uniforms.scale.value = s.scale), s.samples !== void 0 && s.samples !== this.gtaoMaterial.defines.SAMPLES && (this.gtaoMaterial.defines.SAMPLES = s.samples, this.gtaoMaterial.needsUpdate = !0), s.screenSpaceRadius !== void 0 && (s.screenSpaceRadius ? 1 : 0) !== this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS && (this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS = s.screenSpaceRadius ? 1 : 0, this.gtaoMaterial.needsUpdate = !0);
  }
  updatePdMaterial(s) {
    let r = !1;
    s.lumaPhi !== void 0 && (this.pdMaterial.uniforms.lumaPhi.value = s.lumaPhi), s.depthPhi !== void 0 && (this.pdMaterial.uniforms.depthPhi.value = s.depthPhi), s.normalPhi !== void 0 && (this.pdMaterial.uniforms.normalPhi.value = s.normalPhi), s.radius !== void 0 && s.radius !== this.radius && (this.pdMaterial.uniforms.radius.value = s.radius), s.radiusExponent !== void 0 && s.radiusExponent !== this.pdRadiusExponent && (this.pdRadiusExponent = s.radiusExponent, r = !0), s.rings !== void 0 && s.rings !== this.pdRings && (this.pdRings = s.rings, r = !0), s.samples !== void 0 && s.samples !== this.pdSamples && (this.pdSamples = s.samples, r = !0), r && (this.pdMaterial.defines.SAMPLES = this.pdSamples, this.pdMaterial.defines.SAMPLE_VECTORS = Sx(this.pdSamples, this.pdRings, this.pdRadiusExponent), this.pdMaterial.needsUpdate = !0);
  }
  render(s, r, o) {
    switch (this._renderGBuffer && (this._overrideVisibility(), this._renderOverride(s, this.normalMaterial, this.normalRenderTarget, 7829503, 1), this._restoreVisibility()), this.gtaoMaterial.uniforms.cameraNear.value = this.camera.near, this.gtaoMaterial.uniforms.cameraFar.value = this.camera.far, this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix), this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse), this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld), this._renderPass(s, this.gtaoMaterial, this.gtaoRenderTarget, 16777215, 1), this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse), this._renderPass(s, this.pdMaterial, this.pdRenderTarget, 16777215, 1), this.output) {
      case Nr.OUTPUT.Off:
        break;
      case Nr.OUTPUT.Diffuse:
        this.copyMaterial.uniforms.tDiffuse.value = o.texture, this.copyMaterial.blending = zr, this._renderPass(s, this.copyMaterial, this.renderToScreen ? null : r);
        break;
      case Nr.OUTPUT.AO:
        this.copyMaterial.uniforms.tDiffuse.value = this.gtaoRenderTarget.texture, this.copyMaterial.blending = zr, this._renderPass(s, this.copyMaterial, this.renderToScreen ? null : r);
        break;
      case Nr.OUTPUT.Denoise:
        this.copyMaterial.uniforms.tDiffuse.value = this.pdRenderTarget.texture, this.copyMaterial.blending = zr, this._renderPass(s, this.copyMaterial, this.renderToScreen ? null : r);
        break;
      case Nr.OUTPUT.Depth:
        this.depthRenderMaterial.uniforms.cameraNear.value = this.camera.near, this.depthRenderMaterial.uniforms.cameraFar.value = this.camera.far, this._renderPass(s, this.depthRenderMaterial, this.renderToScreen ? null : r);
        break;
      case Nr.OUTPUT.Normal:
        this.copyMaterial.uniforms.tDiffuse.value = this.normalRenderTarget.texture, this.copyMaterial.blending = zr, this._renderPass(s, this.copyMaterial, this.renderToScreen ? null : r);
        break;
      case Nr.OUTPUT.Default:
        this.copyMaterial.uniforms.tDiffuse.value = o.texture, this.copyMaterial.blending = zr, this._renderPass(s, this.copyMaterial, this.renderToScreen ? null : r), this.blendMaterial.uniforms.intensity.value = this.blendIntensity, this.blendMaterial.uniforms.tDiffuse.value = this.pdRenderTarget.texture, this._renderPass(s, this.blendMaterial, this.renderToScreen ? null : r);
        break;
      default:
        console.warn("THREE.GTAOPass: Unknown output type.");
    }
  }
  _renderPass(s, r, o, a, n) {
    s.getClearColor(this._originalClearColor);
    const i = s.getClearAlpha(),
      l = s.autoClear;
    s.setRenderTarget(o), s.autoClear = !1, a != null && (s.setClearColor(a), s.setClearAlpha(n || 0), s.clear()), this._fsQuad.material = r, this._fsQuad.render(s), s.autoClear = l, s.setClearColor(this._originalClearColor), s.setClearAlpha(i);
  }
  _renderOverride(s, r, o, a, n) {
    s.getClearColor(this._originalClearColor);
    const i = s.getClearAlpha(),
      l = s.autoClear;
    s.setRenderTarget(o), s.autoClear = !1, a = r.clearColor || a, n = r.clearAlpha || n, a != null && (s.setClearColor(a), s.setClearAlpha(n || 0), s.clear()), this.scene.overrideMaterial = r, s.render(this.scene, this.camera), this.scene.overrideMaterial = null, s.autoClear = l, s.setClearColor(this._originalClearColor), s.setClearAlpha(i);
  }
  _overrideVisibility() {
    const s = this.scene,
      r = this._visibilityCache;
    s.traverse(function (o) {
      (o.isPoints || o.isLine || o.isLine2) && o.visible && (o.visible = !1, r.push(o));
    });
  }
  _restoreVisibility() {
    const s = this._visibilityCache;
    for (let r = 0; r < s.length; r++) s[r].visible = !0;
    s.length = 0;
  }
  _generateNoise(s = 64) {
    const r = new ij(),
      o = s * s * 4,
      a = new Uint8Array(o);
    for (let i = 0; i < s; i++) for (let l = 0; l < s; l++) {
      const c = i,
        d = l;
      a[(i * s + l) * 4] = (r.noise(c, d) * .5 + .5) * 255, a[(i * s + l) * 4 + 1] = (r.noise(c + s, d) * .5 + .5) * 255, a[(i * s + l) * 4 + 2] = (r.noise(c, d + s) * .5 + .5) * 255, a[(i * s + l) * 4 + 3] = (r.noise(c + s, d + s) * .5 + .5) * 255;
    }
    const n = new Jo(a, s, s, yo, n0);
    return n.wrapS = Yo, n.wrapT = Yo, n.needsUpdate = !0, n;
  }
}
Nr.OUTPUT = {
  Off: -1,
  Default: 0,
  Diffuse: 1,
  Depth: 2,
  Normal: 3,
  AO: 4,
  Denoise: 5
};
const ol = {
  name: "OutputShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    toneMappingExposure: {
      value: 1
    }
  },
  vertexShader: `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`
};
class Cx extends m0 {
  constructor() {
    super(), this.uniforms = Go.clone(ol.uniforms), this.material = new m3({
      name: ol.name,
      uniforms: this.uniforms,
      vertexShader: ol.vertexShader,
      fragmentShader: ol.fragmentShader
    }), this._fsQuad = new Bu(this.material), this._outputColorSpace = null, this._toneMapping = null;
  }
  render(s, r, o) {
    this.uniforms.tDiffuse.value = o.texture, this.uniforms.toneMappingExposure.value = s.toneMappingExposure, (this._outputColorSpace !== s.outputColorSpace || this._toneMapping !== s.toneMapping) && (this._outputColorSpace = s.outputColorSpace, this._toneMapping = s.toneMapping, this.material.defines = {}, f3.getTransfer(this._outputColorSpace) === x3 && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === p3 ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === g3 ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === j3 ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === ex ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === b3 ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === v3 ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === y3 && (this.material.defines.CUSTOM_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (s.setRenderTarget(null), this._fsQuad.render(s)) : (s.setRenderTarget(r), this.clear && s.clear(s.autoClearColor, s.autoClearDepth, s.autoClearStencil), this._fsQuad.render(s));
  }
  dispose() {
    this.material.dispose(), this._fsQuad.dispose();
  }
}
const Px = {
  name: "FXAAShader",
  uniforms: {
    tDiffuse: {
      value: null
    },
    resolution: {
      value: new Re(1 / 1024, 1 / 512)
    }
  },
  vertexShader: `

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,
  fragmentShader: `

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`
};
class lj extends Nr {
  setSize(s, r) {
    super.setSize(Math.max(1, Math.round(s * .58)), Math.max(1, Math.round(r * .58)));
  }
  render(s, r, o) {
    const a = this.camera.layers.mask;
    this.camera.layers.set(1);
    try {
      super.render(s, r, o, 0, !1);
    } finally {
      this.camera.layers.mask = a;
    }
  }
}
function cj() {
  const {
      gl: e,
      scene: s,
      camera: r,
      size: o
    } = rt(),
    [a, n] = j.useState(!1),
    i = j.useRef([]),
    l = e.extensions.has("EXT_color_buffer_float"),
    c = l && !0 && !a,
    d = j.useMemo(() => {
      const u = new Pr(1, 1, {
          type: l ? Yt : n0,
          depthBuffer: !0,
          samples: l ? 2 : 0
        }),
        h = new Mx(e, u),
        m = new wx(s, r),
        f = new Cx(),
        x = new $u(Px);
      h.addPass(m);
      let p;
      return c && (p = new lj(s, r, 1, 1), p.blendIntensity = .22, p.updateGtaoMaterial({
        radius: .16,
        thickness: .24,
        distanceExponent: 1.3,
        distanceFallOff: .7,
        samples: 8,
        screenSpaceRadius: !1
      }), p.updatePdMaterial({
        radius: 4,
        rings: 2,
        samples: 8
      }), h.addPass(p)), h.addPass(f), h.addPass(x), {
        composer: h,
        render: m,
        ao: p,
        output: f,
        fxaa: x
      };
    }, [e, s, r, l, c]);
  return j.useEffect(() => {
    const u = e.getPixelRatio();
    d.composer.setPixelRatio(u), d.composer.setSize(o.width, o.height), d.fxaa.uniforms.resolution.value.set(1 / (o.width * u), 1 / (o.height * u));
  }, [d, o.width, o.height, e]), j.useEffect(() => {
    const u = e.info.autoReset;
    return e.info.autoReset = !1, () => {
      e.info.autoReset = u, d.ao?.dispose(), d.output.dispose(), d.fxaa.dispose(), d.render.dispose(), d.composer.dispose();
    };
  }, [e, d]), oe(() => {
    e.info.reset();
  }, -100), oe((u, h) => {
    if (d.composer.render(h), c && !document.hidden && (i.current.push(h), i.current.length === 240)) {
      const m = i.current.slice(30).sort((f, x) => f - x);
      m[Math.floor(m.length * .5)] > .034 && n(!0), i.current = [];
    }
  }, 1), null;
}
function kx() {
  const {
    gl: e
  } = rt();
  return j.useEffect(() => {}, [e]), null;
}
const J0 = new Set(["bio-plant-cell", "bio-animal-cell", "bio-seed", "bio-flower", "bio-root-tip", "bio-heart", "bio-kidney", "bio-eye", "bio-ear", "bio-joint", "bio-leaf-starch", "bio-breathing"]);
function dj() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kx, {}), t.jsx("hemisphereLight", {
      args: ["#e2e9e7", "#465253", .9]
    }), t.jsx("directionalLight", {
      position: [-3, 7, 6],
      color: "#f5e9db",
      intensity: 1.65,
      castShadow: !0,
      "shadow-intensity": .38,
      "shadow-mapSize": [2048, 2048],
      "shadow-camera-left": -7,
      "shadow-camera-right": 7,
      "shadow-camera-top": 8,
      "shadow-camera-bottom": -4,
      "shadow-normalBias": .008,
      "shadow-bias": -4e-5,
      "shadow-radius": 7,
      "shadow-blurSamples": 12
    }), t.jsx("directionalLight", {
      position: [4, 4, -4],
      color: "#bfd8db",
      intensity: 1.15
    }), t.jsx("directionalLight", {
      position: [1, 2, 7],
      color: "#e8e4de",
      intensity: .65
    }), t.jsxs(Aa, {
      resolution: 256,
      environmentIntensity: .6,
      children: [t.jsx(yt, {
        position: [-4, 6, 5],
        rotation: [Math.PI / 4, 0, .3],
        scale: [6, 5, 1],
        intensity: 2.2,
        color: "#f6ece0"
      }), t.jsx(yt, {
        position: [5, 3, 0],
        rotation: [0, -Math.PI / 2, 0],
        scale: [4, 5, 1],
        intensity: 1.6,
        color: "#c7dce0"
      }), t.jsx(yt, {
        position: [0, 5, -5],
        scale: [6, 4, 1],
        intensity: 2,
        color: "#e3e9dc"
      })]
    }), t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, .11, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [100, 100]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#26373c",
        metalness: .08,
        roughness: .82,
        specularIntensity: .2
      })]
    }), t.jsx(zi, {
      position: [0, .13, 0],
      width: 13,
      height: 7,
      opacity: .12,
      blur: 3.5,
      resolution: 256,
      far: 6
    })]
  });
}
class uj extends Nr {
  setSize(s, r) {
    super.setSize(Math.max(1, Math.round(s * .58)), Math.max(1, Math.round(r * .58)));
  }
  render(s, r, o) {
    this.scene.traverse(n => {
      const i = n;
      if (!i.isMesh) return;
      const l = i.material;
      !i.userData.excludeJuniorAO && (Array.isArray(l) ? l.every(d => !d.transparent) : !l.transparent) ? i.layers.enable(1) : i.layers.disable(1);
    });
    const a = this.camera.layers.mask;
    this.camera.layers.set(1);
    try {
      super.render(s, r, o, 0, !1);
    } finally {
      this.camera.layers.mask = a;
    }
  }
}
function hj({
  foregroundOnly: e = !1
} = {}) {
  const {
      gl: s,
      scene: r,
      camera: o,
      size: a
    } = rt(),
    [n, i] = j.useState(!1),
    l = j.useRef([]),
    c = s.extensions.has("EXT_color_buffer_float"),
    d = c && !0 && !n,
    u = j.useMemo(() => {
      const h = new Pr(1, 1, {
          type: c ? Yt : n0,
          depthBuffer: !0,
          samples: c ? 2 : 0
        }),
        m = new Mx(s, h),
        f = new wx(r, o),
        x = new Cx(),
        p = new $u(Px);
      m.addPass(f);
      let g;
      return d && (g = new uj(r, o, 1, 1), g.blendIntensity = .17, g.updateGtaoMaterial({
        radius: .13,
        thickness: .2,
        distanceExponent: 1.3,
        distanceFallOff: .7,
        samples: 8,
        screenSpaceRadius: !1
      }), g.updatePdMaterial({
        radius: 4,
        rings: 2,
        samples: 8
      }), m.addPass(g)), m.addPass(x), m.addPass(p), {
        composer: m,
        render: f,
        ao: g,
        output: x,
        fxaa: p
      };
    }, [s, r, o, c, d]);
  return j.useEffect(() => {
    const h = s.getPixelRatio();
    u.composer.setPixelRatio(h), u.composer.setSize(a.width, a.height), u.fxaa.uniforms.resolution.value.set(1 / (a.width * h), 1 / (a.height * h));
  }, [u, a.width, a.height, s]), j.useEffect(() => {
    const h = s.info.autoReset;
    return s.info.autoReset = !1, () => {
      s.info.autoReset = h, u.ao?.dispose(), u.output.dispose(), u.fxaa.dispose(), u.render.dispose(), u.composer.dispose();
    };
  }, [s, u]), oe(() => {
    s.info.reset();
  }, -100), oe((h, m) => {
    if (u.composer.render(m), d && !document.hidden && (!e || document.hasFocus() && m < .4) && (l.current.push(m), l.current.length === 240)) {
      const f = l.current.slice(30).sort((x, p) => x - p);
      f[Math.floor(f.length * .5)] > .034 && i(!0), l.current = [];
    }
  }, 1), null;
}
const dd = new Set(["bio-heart", "bio-kidney", "bio-eye", "bio-ear", "bio-joint"]);
function mj() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kx, {}), t.jsx("hemisphereLight", {
      args: ["#f3e9e1", "#62505a", .71]
    }), t.jsx("directionalLight", {
      position: [-4.5, 7, 5.7],
      color: "#fff0e5",
      intensity: 2.04,
      castShadow: !0,
      "shadow-intensity": .23,
      "shadow-mapSize": [1536, 1536],
      "shadow-camera-left": -6,
      "shadow-camera-right": 6,
      "shadow-camera-top": 7,
      "shadow-camera-bottom": -4,
      "shadow-normalBias": .018,
      "shadow-bias": -7e-5,
      "shadow-radius": 7,
      "shadow-blurSamples": 10
    }), t.jsx("directionalLight", {
      position: [4, 4.8, -4.5],
      color: "#e7ecf5",
      intensity: 2.05
    }), t.jsx("directionalLight", {
      position: [2, .8, 6],
      color: "#f2e7e6",
      intensity: .51
    }), t.jsxs(Aa, {
      resolution: 256,
      environmentIntensity: .55,
      children: [t.jsx(yt, {
        position: [-4.1, 5, 3],
        rotation: [0, Math.PI / 2, 0],
        scale: [4.5, 6, 1],
        intensity: 2.5,
        color: "#fff1e4"
      }), t.jsx(yt, {
        position: [4, 4, -3],
        rotation: [0, -Math.PI / 2, 0],
        scale: [2, 7, 1],
        intensity: 2.9,
        color: "#e3eaff"
      }), t.jsx(yt, {
        position: [0, 7, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [5, 5, 1],
        intensity: 1.8,
        color: "#fff2e9"
      })]
    }), t.jsxs("mesh", {
      position: [0, -.49, 0],
      rotation: [-Math.PI / 2, 0, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [100, 100]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#19212c",
        roughness: .92,
        specularIntensity: .18
      })]
    }), t.jsx(zi, {
      position: [0, -.47, 0],
      width: 10,
      height: 7,
      opacity: .21,
      blur: 4.2,
      resolution: 192,
      far: 6
    })]
  });
}
const ud = new Set(["bio-membrane", "bio-mitosis", "bio-meiosis", "bio-dna-replication", "bio-protein", "bio-plasmolysis", "bio-pigments", "bio-pcr", "bio-red-cell"]);
function fj({
  bench: e = !1
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx("hemisphereLight", {
      args: ["#f3e9eb", "#515a69", .79]
    }), t.jsx("directionalLight", {
      position: [-4, 6, 5],
      color: "#fff0df",
      intensity: 1.85,
      castShadow: !0,
      "shadow-intensity": .2,
      "shadow-mapSize": [1536, 1536],
      "shadow-camera-left": -6,
      "shadow-camera-right": 6,
      "shadow-camera-top": 7,
      "shadow-camera-bottom": -4,
      "shadow-normalBias": .018,
      "shadow-bias": -8e-5,
      "shadow-radius": 7
    }), t.jsx("directionalLight", {
      position: [3.5, 3, -5],
      color: "#c8ddff",
      intensity: 1.72
    }), t.jsx("directionalLight", {
      position: [4, 1, 5],
      color: "#e3f1ff",
      intensity: .65
    }), t.jsxs(Aa, {
      resolution: 256,
      environmentIntensity: .58,
      children: [t.jsx(yt, {
        position: [-4, 5, 4],
        rotation: [0, Math.PI / 2, 0],
        scale: [4, 6, 1],
        intensity: 2.2,
        color: "#fff0e2"
      }), t.jsx(yt, {
        position: [4, 3, -3],
        rotation: [0, -Math.PI / 2, 0],
        scale: [2.2, 6, 1],
        intensity: 2.5,
        color: "#dae6ff"
      }), t.jsx(yt, {
        position: [0, 7, 0],
        rotation: [Math.PI / 2, 0, 0],
        scale: [4, 4, 1],
        intensity: 1.25
      })]
    }), e && t.jsx(zi, {
      position: [0, -.095, 0],
      width: 10,
      height: 6,
      opacity: .22,
      blur: 3.5,
      resolution: 160,
      far: 5,
      frames: 1
    }), t.jsxs("mesh", {
      position: [0, -.12, 0],
      rotation: [-Math.PI / 2, 0, 0],
      receiveShadow: e,
      children: [t.jsx("planeGeometry", {
        args: [120, 120]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#151f2c",
        roughness: .96
      })]
    })]
  });
}
const K0 = [{
  id: "geo-fronts",
  title: "冷锋与暖锋",
  topic: "天气系统",
  sourceUrl: "https://www.weather.gov/lmk/basic-fronts"
}, {
  id: "geo-breezes",
  title: "热力环流与海陆风",
  topic: "大气运动",
  sourceUrl: "https://forecast.weather.gov/glossary.php?word=breeze"
}, {
  id: "geo-folds-faults",
  title: "褶皱与断层",
  topic: "地质构造",
  sourceUrl: "https://www.usgs.gov/faqs/what-a-fault-and-what-are-different-types"
}, {
  id: "geo-global-circulation",
  title: "三圈环流与气压带、风带",
  topic: "大气运动",
  sourceUrl: "https://www.weather.gov/media/ohx/PDF/Weather101GlobalCirculations.pdf"
}, {
  id: "geo-alluvial-fan",
  title: "冲积扇形成",
  topic: "地貌过程",
  sourceUrl: "https://www.usgs.gov/publications/waters-divided-a-history-alluvial-fan-research-and-a-view-of-its-future"
}, {
  id: "geo-groundwater",
  title: "水循环与地下水",
  topic: "水循环",
  sourceUrl: "https://www.usgs.gov/special-topics/water-science-school/science/groundwater-flow-and-water-cycle"
}, {
  id: "geo-ocean-currents",
  title: "洋流成因",
  topic: "海水运动",
  sourceUrl: "https://oceanservice.noaa.gov/facts/current.html"
}, {
  id: "geo-moon-phases",
  title: "月相观测",
  topic: "地球的宇宙环境",
  sourceUrl: "https://science.nasa.gov/moon/moon-phases/"
}];
const Ax = new Set(["geo-rotation", "geo-seasons", "geo-graticule", "geo-global-circulation", "geo-moon-phases"]);
const Fx = new Set(K0.map(({
  id: e
}) => e));
function gj({
  space: e,
  relief: s = !1
}) {
  return t.jsx(t.Fragment, {
    children: !e && t.jsxs(t.Fragment, {
      children: [t.jsx("hemisphereLight", {
        args: ["#cce9fb", "#68716a", s ? .59 : .73]
      }), t.jsx("directionalLight", {
        position: s ? [-6, 6.5, 3.2] : [-5, 8, 5],
        color: "#ffdfb8",
        intensity: s ? 2.42 : 2.63,
        castShadow: !0,
        "shadow-mapSize": [1536, 1536],
        "shadow-camera-left": -7,
        "shadow-camera-right": 7,
        "shadow-camera-top": 7,
        "shadow-camera-bottom": -7,
        "shadow-normalBias": .023,
        "shadow-bias": -19e-5,
        "shadow-radius": 4,
        "shadow-intensity": s ? .37 : .23
      }), t.jsx("directionalLight", {
        position: [3.5, 4, -5.8],
        color: "#9bd3ec",
        intensity: s ? 1.93 : 1.67
      }), t.jsx("directionalLight", {
        position: [1, 2, 7],
        color: "#d0e9ff",
        intensity: s ? .31 : .47
      }), t.jsxs(Aa, {
        resolution: 128,
        environmentIntensity: s ? .51 : .64,
        children: [t.jsx(yt, {
          form: "rect",
          intensity: 2.5,
          position: [-4, 5, 3],
          rotation: [0, Math.PI / 2, 0],
          scale: [4, 7, 1],
          color: "#ffdfbd"
        }), t.jsx(yt, {
          form: "rect",
          intensity: 1.9,
          position: [4, 4, -4],
          rotation: [0, -Math.PI / 2, 0],
          scale: [3, 6, 1],
          color: "#96cfe6"
        })]
      }), t.jsx(zi, {
        position: [0, -.38, 0],
        far: 3.8,
        width: 13,
        height: 10,
        blur: 4.4,
        opacity: .38,
        resolution: 192,
        frames: 1
      }), t.jsxs("mesh", {
        position: [0, -.39, 0],
        rotation: [-Math.PI / 2, 0, 0],
        receiveShadow: !0,
        children: [t.jsx("planeGeometry", {
          args: [180, 180]
        }), t.jsx("meshStandardMaterial", {
          color: s ? "#1b2930" : "#172631",
          roughness: .83
        })]
      })]
    })
  });
}
function jj() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx("hemisphereLight", {
      args: ["#d7e8f5", "#5a514c", .52]
    }), t.jsx("directionalLight", {
      position: [-3.7, 7.2, 5.8],
      color: "#fff1df",
      intensity: 2.65,
      castShadow: !0,
      "shadow-mapSize": [1536, 1536],
      "shadow-camera-left": -6,
      "shadow-camera-right": 6,
      "shadow-camera-top": 5,
      "shadow-camera-bottom": -5,
      "shadow-normalBias": .018,
      "shadow-bias": -11e-5,
      "shadow-intensity": .48
    }), t.jsx("directionalLight", {
      position: [4.7, 4.1, -4.2],
      color: "#b0d6f4",
      intensity: 1.78
    }), t.jsx("directionalLight", {
      position: [-5.4, 2, -2],
      color: "#b3c9d2",
      intensity: .49
    }), t.jsxs(Aa, {
      resolution: 128,
      environmentIntensity: .67,
      children: [t.jsx(yt, {
        form: "rect",
        position: [-3.6, 5, 2.5],
        rotation: [Math.PI / 2, 0, .15],
        scale: [7, 3, 1],
        color: "#fff0dc",
        intensity: 3.2
      }), t.jsx(yt, {
        form: "rect",
        position: [4, 2, -3.2],
        rotation: [0, -Math.PI / 2, 0],
        scale: [3, 5, 1],
        color: "#bfdef8",
        intensity: 2.25
      }), t.jsx(yt, {
        form: "rect",
        position: [-5, 2.7, -.5],
        rotation: [0, Math.PI / 2, 0],
        scale: [4, 2.2, 1],
        color: "#e1edf5",
        intensity: 1.75
      })]
    }), t.jsxs("mesh", {
      position: [0, -.012, 0],
      rotation: [-Math.PI / 2, 0, 0],
      receiveShadow: !0,
      children: [t.jsx("planeGeometry", {
        args: [120, 120]
      }), t.jsx("meshStandardMaterial", {
        color: "#202a34",
        roughness: .73
      })]
    })]
  });
}
function bj(e) {
  const s = j.useRef(null),
    r = j.useRef(0),
    o = j.useRef(0),
    [a, n] = j.useState(!1),
    {
      module: i,
      time: l,
      running: c,
      duration: d
    } = e,
    u = i.id === "lens" || i.environment === "optical",
    h = ud.has(i.id),
    m = i.environment === "geography",
    f = Ax.has(i.id),
    {
      camera: x
    } = rt();
  return j.useEffect(() => {
    o.current = 0, i.id === "bio-prokaryote" ? (x.position.set(2.8, 5.9, 10.6), s.current?.target.set(.45, 2.6, -.2)) : (x.position.set(...i.camera), s.current?.target.set(...i.target)), s.current?.update();
  }, [e.cameraKey, i, x]), oe((p, g) => {
    o.current++ === 3 && e.onRendered?.(), c && !document.hidden && (l.current = Math.min(d, l.current + Math.min(g, i.demonstration ? .4 : .05)), l.current >= d && (e.onTime(l.current), e.onComplete())), Math.abs(l.current - r.current) > .08 && (r.current = l.current, e.onTime(l.current));
  }), t.jsxs(t.Fragment, {
    children: [i.environment === "physics-lab" ? t.jsx(jj, {}) : m ? t.jsx(gj, {
      space: f,
      relief: Fx.has(i.id)
    }) : i.id === "bio-prokaryote" ? t.jsx(Q4, {}) : dd.has(i.id) ? t.jsx(mj, {}) : h ? t.jsx(fj, {
      bench: i.id === "bio-pigments" || i.id === "bio-pcr"
    }) : J0.has(i.id) ? t.jsx(dj, {}) : t.jsx(K4, {
      optical: u,
      biological: i.id === "bio-leaf-structure" || i.environment === "biological",
      anatomical: i.environment === "biological"
    }), t.jsx(i.Scene, {
      p: e.p,
      time: l,
      guides: e.guides,
      change: e.change,
      drag: n,
      release: e.release
    }), i.id === "bio-prokaryote" && t.jsx(cj, {}), (h || J0.has(i.id)) && t.jsx(hj, {
      foregroundOnly: h || dd.has(i.id)
    }), t.jsx(b4, {
      ref: s,
      makeDefault: !0,
      enabled: !a,
      target: i.target,
      minDistance: m ? 2.9 : 1.2,
      maxDistance: m ? 24 : 15,
      maxPolarAngle: f ? Math.PI - .03 : Math.PI / 2 - .04,
      enableDamping: !0,
      dampingFactor: .12
    })]
  });
}
function FS(e) {
  const [s, r] = j.useState(!1);
  j.useEffect(() => r(!1), [e.module]);
  const o = j.useRef(null),
    {
      module: a
    } = e,
    n = a.id === "lens" || a.environment === "optical",
    i = a.environment === "physics-lab",
    l = a.environment === "geography",
    c = Ax.has(a.id),
    d = a.id === "bio-leaf-structure" || a.environment === "biological" || J0.has(a.id),
    u = i ? "#121b27" : l ? c ? "#060b17" : Fx.has(a.id) ? "#101d26" : "#122331" : a.id === "bio-prokaryote" ? "#12212b" : dd.has(a.id) || ud.has(a.id) ? "#171e28" : J0.has(a.id) ? "#203139" : n ? "#0c1427" : d ? "#26322f" : "#29333e",
    h = i || l || a.id === "bio-prokaryote" || J0.has(a.id) || ud.has(a.id);
  return t.jsx(Lg, {
    children: t.jsxs("div", {
      className: "scene-shell",
      "data-scene-ready": s,
      children: [t.jsx("div", {
        className: "scene-labels",
        ref: o
      }), t.jsx(vx.Provider, {
        value: o,
        children: t.jsxs(Dg, {
          shadows: c ? !1 : {
            type: n || l || i ? M3 : w3
          },
          dpr: h ? [1, 1.5] : [1, 1.75],
          camera: {
            position: a.camera,
            fov: 42
          },
          gl: {
            preserveDrawingBuffer: !0
          },
          onCreated: ({
            gl: m
          }) => {
            m.localClippingEnabled = !0, (d || l || i) && (m.toneMapping = ex, m.outputColorSpace = zt, m.toneMappingExposure = 1);
          },
          children: [t.jsx("color", {
            attach: "background",
            args: [u]
          }), !c && t.jsx("fog", {
            attach: "fog",
            args: [u, l ? 17 : 15, 40]
          }), t.jsx(bj, {
            ...e,
            onRendered: () => r(!0)
          })]
        })
      })]
    })
  });
}
function vj(e) {
  e.fragmentShader = e.fragmentShader.replace("#include <opaque_fragment>", `float glassFacing = abs(dot(normalize(normal), normalize(vViewPosition)));
     diffuseColor.a *= 0.24 + 2.8 * pow(1.0 - glassFacing, 3.0);
     #include <opaque_fragment>`);
}
const Qt = {
  color: "#e3f2f1",
  transparent: !0,
  opacity: .19,
  roughness: .075,
  metalness: 0,
  ior: 1.47,
  clearcoat: 1,
  clearcoatRoughness: .08,
  side: ae,
  depthWrite: !1,
  onBeforeCompile: vj,
  customProgramCacheKey: () => "lab-thin-glass-v1"
};
const _a = {
  color: "#d4e6e5",
  transparent: !0,
  opacity: .48,
  roughness: .11,
  metalness: 0,
  clearcoat: 1,
  depthWrite: !1
};
const Ni = {
  transparent: !0,
  opacity: .4,
  roughness: .16,
  metalness: 0,
  depthWrite: !1
};
const Rc = {
  transparent: !0,
  opacity: .36,
  roughness: .085,
  metalness: 0,
  clearcoat: 1,
  clearcoatRoughness: .06,
  side: ae,
  depthWrite: !1
};
const $e = (e, s, r) => Math.max(s, Math.min(r, e));
function R({
  at: e = [0, 0, 0],
  size: s,
  color: r = "#65717c"
}) {
  return t.jsx(Bt, {
    position: e,
    args: s,
    radius: Math.min(.045, ...s.map(o => o / 6)),
    smoothness: 3,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshStandardMaterial", {
      color: r,
      metalness: .78,
      roughness: .32
    })
  });
}
function Me({
  width: e = 6,
  depth: s = 3
}) {
  return t.jsxs("group", {
    children: [t.jsx(Bt, {
      position: [0, -.15, 0],
      args: [e, .24, s],
      radius: .045,
      smoothness: 3,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        color: "#18252e",
        metalness: .35,
        roughness: .38
      })
    }), t.jsx(Bt, {
      position: [0, -.015, 0],
      args: [e - .05, .03, s - .05],
      radius: .008,
      smoothness: 3,
      receiveShadow: !0,
      children: t.jsx("meshPhysicalMaterial", {
        color: "#39474d",
        roughness: .42,
        metalness: .08,
        clearcoat: .3,
        clearcoatRoughness: .3
      })
    }), [-1, 1].map(r => t.jsx(R, {
      at: [0, -.095, r * (s / 2 - .012)],
      size: [e - .12, .012, .012],
      color: "#66767e"
    }, r)), [-1, 1].flatMap(r => [-1, 1].map(o => t.jsxs("group", {
      position: [r * (e / 2 - .25), 0, o * (s / 2 - .25)],
      children: [t.jsx(k, {
        from: [0, -.25, 0],
        to: [0, -.72, 0],
        radius: .065,
        color: "#8b969c"
      }), t.jsxs("mesh", {
        position: [0, -.73, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.095, .095, .07, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#202629",
          roughness: .9
        })]
      })]
    }, `${r}:${o}`)))]
  });
}
function Mo({
  x: e = 0,
  z: s = 0,
  height: r = 3,
  arm: o = 1
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(R, {
      at: [0, .07, 0],
      size: [.75, .14, .65],
      color: "#263744"
    }), t.jsx(k, {
      from: [0, .14, 0],
      to: [0, r, 0],
      radius: .045
    }), t.jsx(k, {
      from: [0, r - .12, 0],
      to: [o, r - .12, 0],
      radius: .035
    }), t.jsx(R, {
      at: [0, r - .12, 0],
      size: [.17, .18, .18],
      color: "#b39660"
    }), t.jsx(k, {
      from: [0, r - .12, 0],
      to: [0, r - .12, .22],
      radius: .025
    }), t.jsxs("mesh", {
      position: [0, r - .12, .23],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.08, .08, .04, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#303a43"
      })]
    })]
  });
}
function U({
  at: e,
  label: s,
  onClick: r
}) {
  return t.jsx(Fr, {
    position: e,
    center: !0,
    zIndexRange: [10, 0],
    children: t.jsx("button", {
      className: "apparatus-action",
      onClick: r,
      children: s
    })
  });
}
function Le({
  length: e = 4,
  max: s = 100,
  unit: r = "cm",
  at: o = [0, 0, 0],
  vertical: a = !1,
  reverse: n = !1
}) {
  const i = j.useMemo(() => {
    const l = document.createElement("canvas");
    l.width = 2048, l.height = 160;
    const c = l.getContext("2d");
    c.fillStyle = "#d9d6c4", c.fillRect(0, 0, 2048, 160), c.fillStyle = "#26313a", c.strokeStyle = "#26313a", c.font = "34px Arial", c.textAlign = "center";
    const d = r === "cm" ? Math.round(s) : 100;
    for (let h = 0; h <= d; h++) {
      const m = h / d * 2048;
      c.lineWidth = h % 10 === 0 ? 3 : 1.5, c.beginPath(), c.moveTo(m, 0), c.lineTo(m, h % 10 === 0 ? 60 : h % 5 === 0 ? 43 : 25), c.stroke(), h % 10 === 0 && c.fillText(String(Number((s * (n ? d - h : h) / d).toFixed(1))), Math.max(42, Math.min(2006, m)), 108);
    }
    c.textAlign = "right", c.font = "25px Arial", c.fillText(r, 2015, 146);
    const u = new es(l);
    return u.colorSpace = zt, u.anisotropy = 4, u;
  }, [s, r, n]);
  return j.useEffect(() => () => i.dispose(), [i]), t.jsxs("group", {
    position: o,
    rotation: [0, 0, a ? Math.PI / 2 : 0],
    children: [t.jsx(R, {
      size: [e, .27, .04],
      color: "#b8bcc1"
    }), t.jsxs("mesh", {
      position: [0, 0, .023],
      children: [t.jsx("planeGeometry", {
        args: [e, .25]
      }), t.jsx("meshBasicMaterial", {
        map: i,
        toneMapped: !1
      })]
    })]
  });
}
function ws({
  at: e = [0, 0, 0],
  grams: s = 100,
  scale: r = 1
}) {
  return t.jsxs("group", {
    position: e,
    scale: r,
    children: [t.jsxs("mesh", {
      position: [0, .16, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.19, .23, .28, 40]
      }), t.jsx("meshStandardMaterial", {
        color: "#a6a7a0",
        metalness: .86,
        roughness: .24
      })]
    }), t.jsxs("mesh", {
      position: [0, .32, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.07, .09, .07, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#a6a7a0",
        metalness: .86,
        roughness: .24
      })]
    }), t.jsx(Fr, {
      position: [0, .16, .24],
      center: !0,
      zIndexRange: [5, 0],
      style: {
        pointerEvents: "none"
      },
      children: t.jsxs("span", {
        className: "mass-engraving",
        children: [s, " g"]
      })
    })]
  });
}
function jn({
  at: e = [0, 0, 0],
  width: s = 1.6,
  height: r = 2,
  depth: o = 1.3,
  level: a = 1.4
}) {
  return t.jsxs("group", {
    position: e,
    children: [a > 0 && t.jsxs("mesh", {
      position: [0, a / 2, 0],
      renderOrder: 1,
      children: [t.jsx("boxGeometry", {
        args: [s - .055, a, o - .055]
      }), t.jsx("meshPhysicalMaterial", {
        ...Ni,
        color: "#389fc5",
        opacity: .3
      })]
    }), a > 0 && t.jsxs("mesh", {
      position: [0, a + .006, 0],
      rotation: [-Math.PI / 2, 0, 0],
      renderOrder: 2,
      children: [t.jsx("planeGeometry", {
        args: [s - .055, o - .055]
      }), t.jsx("meshPhysicalMaterial", {
        ...Rc,
        color: "#93e4ef"
      })]
    }), [-1, 1].map(n => t.jsxs("group", {
      children: [t.jsxs("mesh", {
        position: [n * s / 2, r / 2, 0],
        renderOrder: 5,
        children: [t.jsx("boxGeometry", {
          args: [.025, r, o]
        }), t.jsx("meshPhysicalMaterial", {
          ...Qt,
          opacity: .1
        })]
      }), t.jsxs("mesh", {
        position: [0, r / 2, n * o / 2],
        renderOrder: 5,
        children: [t.jsx("boxGeometry", {
          args: [s, r, .025]
        }), t.jsx("meshPhysicalMaterial", {
          ...Qt,
          opacity: .1
        })]
      })]
    }, n)), [0, r].map(n => t.jsx(q, {
      points: [[-s / 2, n, -o / 2], [s / 2, n, -o / 2], [s / 2, n, o / 2], [-s / 2, n, o / 2], [-s / 2, n, -o / 2]],
      color: "#b8d7de",
      lineWidth: 1.2
    }, n)), [-1, 1].flatMap(n => [-1, 1].map(i => t.jsx(k, {
      from: [n * s / 2, 0, i * o / 2],
      to: [n * s / 2, r, i * o / 2],
      radius: .008,
      color: "#b8d7de"
    }, `${n}:${i}`)))]
  });
}
function Hu({
  at: e = [0, 0, 0],
  value: s,
  max: r = 1,
  unit: o = "A",
  title: a = "直流电流表",
  size: n = 1.1,
  terminals: i = !0
}) {
  const l = j.useMemo(() => {
    const u = document.createElement("canvas");
    u.width = 640, u.height = 440;
    const h = u.getContext("2d");
    h.fillStyle = "#e2e4d8", h.fillRect(0, 0, 640, 440), h.fillStyle = "#283c44", h.strokeStyle = "#283c44", h.textAlign = "center";
    for (let f = 0; f <= 30; f++) {
      const x = Math.PI * .85 - f / 30 * Math.PI * .7,
        p = 320 + 245 * Math.cos(x),
        g = 355 - 245 * Math.sin(x),
        b = f % 5 === 0 ? 216 : 230;
      h.lineWidth = f % 5 === 0 ? 3 : 1, h.beginPath(), h.moveTo(p, g), h.lineTo(320 + b * Math.cos(x), 355 - b * Math.sin(x)), h.stroke(), f % 5 === 0 && (h.font = "24px Arial", h.fillText(String(Number((r * f / 30).toFixed(2))), 320 + 190 * Math.cos(x), 363 - 190 * Math.sin(x)));
    }
    h.font = "44px Arial", h.fillText(o, 320, 280), h.font = "23px Arial", h.fillText(a, 320, 400);
    const m = new es(u);
    return m.colorSpace = zt, m;
  }, [r, o, a]);
  j.useEffect(() => () => l.dispose(), [l]);
  const c = $e(s / r, -.08, 1.04),
    d = Math.PI * .85 - c * Math.PI * .7;
  return t.jsxs("group", {
    position: e,
    scale: n,
    children: [t.jsx(R, {
      size: [1.5, 1.13, .27],
      color: "#293b45"
    }), t.jsxs("mesh", {
      position: [0, .02, .143],
      children: [t.jsx("planeGeometry", {
        args: [1.38, .95]
      }), t.jsx("meshBasicMaterial", {
        map: l,
        toneMapped: !1
      })]
    }), t.jsx(q, {
      points: [[0, -.27, .16], [.52 * Math.cos(d), -.27 + .52 * Math.sin(d), .16]],
      color: "#be4034",
      lineWidth: 2.5
    }), t.jsxs("mesh", {
      position: [0, -.27, .17],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.035, .035, .025, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#232c30"
      })]
    }), i && [-1, 1].map(u => t.jsxs("mesh", {
      position: [u * .5, -.4, .23],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.065, .065, .12, 24]
      }), t.jsx("meshStandardMaterial", {
        color: u > 0 ? "#a53d31" : "#181e21"
      })]
    }, u))]
  });
}
function Bs({
  at: e = [0, 0, 0],
  value: s,
  max: r = 10
}) {
  const o = $e(s / r, 0, 1) * .55;
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(R, {
      at: [0, -.5, 0],
      size: [.33, 1.05, .16],
      color: "#d1c9ad"
    }), t.jsx(Le, {
      at: [0, -.505, .1],
      length: .55,
      max: r,
      unit: "N",
      vertical: !0,
      reverse: !0
    }), t.jsx(q, {
      points: Array.from({
        length: 61
      }, (a, n) => [Math.sin(n / 60 * Math.PI * 20) * .06, -.05 - n / 60 * (.18 + o), .15]),
      color: "#aeb8ba",
      lineWidth: 1.7
    }), t.jsx(Ve, {
      position: [0, -.23 - o, .18],
      size: [.3, .025, .035],
      color: "#d15340"
    }), t.jsx(k, {
      from: [0, -1.02, 0],
      to: [0, -1.16, 0],
      radius: .018
    }), t.jsxs("mesh", {
      position: [0, .08, 0],
      children: [t.jsx("torusGeometry", {
        args: [.07, .015, 8, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#a3b2bc",
        metalness: .7,
        roughness: .3
      })]
    })]
  });
}
function Tc(e, s = !1) {
  const r = e[0].index !== null,
    o = new Set(Object.keys(e[0].attributes)),
    a = new Set(Object.keys(e[0].morphAttributes)),
    n = {},
    i = {},
    l = e[0].morphTargetsRelative,
    c = new Xe();
  let d = 0;
  for (let u = 0; u < e.length; ++u) {
    const h = e[u];
    let m = 0;
    if (r !== (h.index !== null)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."), null;
    for (const f in h.attributes) {
      if (!o.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + '. All geometries must have compatible attributes; make sure "' + f + '" attribute exists among all geometries, or in none of them.'), null;
      n[f] === void 0 && (n[f] = []), n[f].push(h.attributes[f]), m++;
    }
    if (m !== o.size) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". Make sure all geometries have the same number of attributes."), null;
    if (l !== h.morphTargetsRelative) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". .morphTargetsRelative must be consistent throughout all geometries."), null;
    for (const f in h.morphAttributes) {
      if (!a.has(f)) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ".  .morphAttributes must be consistent throughout all geometries."), null;
      i[f] === void 0 && (i[f] = []), i[f].push(h.morphAttributes[f]);
    }
    if (s) {
      let f;
      if (r) f = h.index.count;else if (h.attributes.position !== void 0) f = h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + u + ". The geometry must have either an index or a position attribute"), null;
      c.addGroup(d, f, u), d += f;
    }
  }
  if (r) {
    let u = 0;
    const h = [];
    for (let m = 0; m < e.length; ++m) {
      const f = e[m].index;
      for (let x = 0; x < f.count; ++x) h.push(f.getX(x) + u);
      u += e[m].attributes.position.count;
    }
    c.setIndex(h);
  }
  for (const u in n) {
    const h = pm(n[u]);
    if (!h) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " attribute."), null;
    c.setAttribute(u, h);
  }
  for (const u in i) {
    const h = i[u][0].length;
    if (h === 0) break;
    c.morphAttributes = c.morphAttributes || {}, c.morphAttributes[u] = [];
    for (let m = 0; m < h; ++m) {
      const f = [];
      for (let p = 0; p < i[u].length; ++p) f.push(i[u][p][m]);
      const x = pm(f);
      if (!x) return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + u + " morphAttribute."), null;
      c.morphAttributes[u].push(x);
    }
  }
  return c;
}
function pm(e) {
  let s,
    r,
    o,
    a = -1,
    n = 0;
  for (let d = 0; d < e.length; ++d) {
    const u = e[d];
    if (s === void 0 && (s = u.array.constructor), s !== u.array.constructor) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."), null;
    if (r === void 0 && (r = u.itemSize), r !== u.itemSize) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."), null;
    if (o === void 0 && (o = u.normalized), o !== u.normalized) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."), null;
    if (a === -1 && (a = u.gpuType), a !== u.gpuType) return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."), null;
    n += u.count * r;
  }
  const i = new s(n),
    l = new _s(i, r, o);
  let c = 0;
  for (let d = 0; d < e.length; ++d) {
    const u = e[d];
    if (u.isInterleavedBufferAttribute) {
      const h = c / r;
      for (let m = 0, f = u.count; m < f; m++) for (let x = 0; x < r; x++) {
        const p = u.getComponent(m, x);
        l.setComponent(m + h, x, p);
      }
    } else i.set(u.array, c);
    c += u.count * r;
  }
  return a !== void 0 && (l.gpuType = a), l;
}
function ir(e) {
  const s = e.map(o => {
      if (!o.index) return o;
      const a = o.toNonIndexed();
      return o.dispose(), a;
    }),
    r = Tc(s, !1);
  if (s.forEach(o => o.dispose()), !r) throw new Error("Leaf tissue geometry attributes differ");
  return r.computeBoundingBox(), r;
}
function Nl(e, s) {
  const r = .87 * Math.pow(Math.sin(Math.PI * e), .82) * (1 + .017 * Math.sin(e * 51 * Math.PI) * (1 + .3 * Math.sin(e * 13)));
  return new I(s * r, (e - .5) * 2.8, .1 * (1 - s * s) * Math.sin(Math.PI * e) + .025 * Math.sin(e * 9 + s * 4) + .007 * Math.sin(e * 74 + s * 8) * s * s);
}
function Fj() {
  const e = [],
    s = (r, o) => {
      const a = new ot(r.map(n => n.clone().add(new I(0, 0, .006))));
      e.push(new kr(a, Math.max(12, r.length * 3), o, 5, !1));
    };
  s(Array.from({
    length: 30
  }, (r, o) => Nl(o / 29, 0)), .013);
  for (let r = 0; r < 9; r++) for (const o of [-1, 1]) {
    const a = .12 + r * .084,
      n = .11 + (1 - a) * .04;
    s(Array.from({
      length: 7
    }, (i, l) => {
      const c = l / 6;
      return Nl(a + n * c, o * .93 * c);
    }), .0055 * (1 - a * .5));
    for (let i = 1; i <= 3; i++) {
      const l = i / 4;
      s(Array.from({
        length: 5
      }, (c, d) => {
        const u = d / 4;
        return Nl(a + n * l + .043 * u, o * (.93 * l + .15 * u));
      }), .0018);
    }
  }
  return ir(e);
}
function zc({
  color: e = "#4c8b3d",
  covered: s = 0,
  stained: r = !1,
  positive: o = !0,
  unknown: a = !1,
  detail: n = !1
}) {
  const i = j.useMemo(() => {
      const c = new Xe(),
        d = [],
        u = [],
        h = [],
        m = new B(e),
        f = new B("#151a2b"),
        x = new B("#ba985a"),
        p = n ? 128 : 64,
        g = n ? 40 : 20;
      for (let b = 0; b <= p; b++) for (let v = 0; v <= g; v++) {
        const M = b / p,
          S = v / g * 2 - 1,
          P = (M - .5) * 2.8,
          A = .87 * Math.pow(Math.sin(Math.PI * M), .82),
          T = .1 * (1 - S * S) * Math.sin(Math.PI * M) + .025 * Math.sin(M * 9 + S * 4);
        if (n) {
          const z = Nl(M, S);
          d.push(z.x, z.y, z.z);
        } else d.push(S * A, P, T);
        const F = m.clone();
        r && !a && F.copy(!o || Math.abs(P) < s * 1.4 ? x : f);
        const _ = 1 + .045 * Math.sin(v * 4.1 + b * 7.7) + .025 * Math.cos(b * 2.3);
        F.multiplyScalar(_), u.push(F.r, F.g, F.b);
      }
      for (let b = 0; b < p; b++) for (let v = 0; v < g; v++) {
        const M = b * (g + 1) + v;
        h.push(M, M + 1, M + g + 2, M, M + g + 2, M + g + 1);
      }
      return c.setAttribute("position", new re(d, 3)), c.setAttribute("color", new re(u, 3)), c.setIndex(h), c.computeVertexNormals(), c;
    }, [e, s, r, o, a, n]),
    l = j.useMemo(() => n ? Fj() : null, [n]);
  return j.useEffect(() => () => i.dispose(), [i]), j.useEffect(() => () => l?.dispose(), [l]), t.jsxs(t.Fragment, {
    children: [t.jsx("mesh", {
      geometry: i,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshPhysicalMaterial", {
        vertexColors: !0,
        side: ae,
        roughness: n ? .83 : .57,
        clearcoat: n ? .03 : .18,
        clearcoatRoughness: .5
      })
    }), t.jsx(k, {
      from: [0, -1.8, 0],
      to: [0, -1.35, 0],
      radius: .035,
      color: "#689451"
    }), l ? t.jsx("mesh", {
      geometry: l,
      children: t.jsx("meshStandardMaterial", {
        color: "#7b9856",
        roughness: .85
      })
    }) : t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[0, -1.4, .045], [0, 0, .13], [0, 1.4, .045]],
        color: r ? "#bcb67c" : "#91b968",
        lineWidth: 1.8
      }), Array.from({
        length: 8
      }, (c, d) => {
        const u = .13 + d * .095,
          h = (u - .5) * 2.8,
          m = .87 * Math.pow(Math.sin(Math.PI * (u + .09)), .82);
        return [-1, 1].map(f => t.jsx(q, {
          points: [[0, h, .14], [f * m * .6, h + .2, .12], [f * m * .94, h + .3, .075]],
          color: r ? "#9a9863" : "#7daa5c",
          transparent: !0,
          opacity: .7,
          lineWidth: .8
        }, d + ":" + f));
      })]
    })]
  });
}
function Vu({
  at: e = [0, 0, 0],
  width: s = 7,
  depth: r = 3.5
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(Bt, {
      args: [s, .2, r],
      position: [0, .1, 0],
      radius: .09,
      smoothness: 4,
      receiveShadow: !0,
      castShadow: !0,
      children: t.jsx("meshPhysicalMaterial", {
        color: "#192729",
        roughness: .7,
        metalness: .12
      })
    }), t.jsx(Bt, {
      args: [s - .12, .025, r - .12],
      position: [0, .215, 0],
      radius: .012,
      smoothness: 3,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        color: "#293a35",
        roughness: .88
      })
    })]
  });
}
const Rx = Object.freeze({
  capacity: 200,
  jarRadius: .38,
  jarHeight: 2.16,
  jarFloor: .56,
  jarMouth: .54,
  troughRadius: 1.08,
  jarOuterRadius: .41,
  troughHeight: .94,
  troughFloor: .03,
  initialFraction: .65
});
function bd(e) {
  const s = Rx,
    r = e / s.capacity * Math.PI * s.jarRadius ** 2 * s.jarHeight,
    o = Math.PI * (s.troughRadius ** 2 - s.jarOuterRadius ** 2),
    a = s.initialFraction + r / (o * s.troughHeight),
    n = 1 - e / s.capacity;
  return {
    outsideFraction: a,
    insideFraction: n,
    outsideLevel: s.troughFloor + a * s.troughHeight,
    insideLevel: s.jarFloor + n * s.jarHeight,
    transfer: r
  };
}
const Nj = Object.freeze({
  innerRadius: .815,
  reservoirRadius: 1,
  reservoirHeight: .92,
  initialFraction: .75
});
function Tx(e) {
  const s = Nj,
    r = e * (4 / 3 * Math.PI * s.innerRadius ** 3);
  return {
    reservoirFraction: s.initialFraction - r / (Math.PI * s.reservoirRadius ** 2 * s.reservoirHeight),
    transfer: r
  };
}
function Lj(e, s = 1) {
  let r = 0,
    o = 2 * s;
  for (let a = 0; a < 40; a++) {
    const n = (r + o) / 2;
    n * n * (3 * s - n) / (4 * s ** 3) < e ? r = n : o = n;
  }
  return (r + o) / 2 - s;
}
function Pe({
  at: e = [0, 0, 0],
  radius: s = .6,
  height: r = 2,
  closedTop: o = !1,
  children: a,
  onClick: n
}) {
  return t.jsxs("group", {
    position: e,
    onClick: n ? i => {
      i.stopPropagation(), n();
    } : void 0,
    children: [t.jsxs("mesh", {
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [s, s, r, 64, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), [-1, 1].map(i => t.jsxs("mesh", {
      position: [0, i * r / 2, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [s, .014, 12, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }, i)), t.jsxs("mesh", {
      position: [0, (o ? 1 : -1) * r / 2 + (o ? -.01 : .01), 0],
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [s, s, .02, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt,
        opacity: .22
      })]
    }), a]
  });
}
function tt({
  radius: e,
  height: s,
  fill: r,
  color: o = "#78b5c5"
}) {
  const a = j.useRef(null),
    n = () => Math.max(0, Math.min(1, typeof r == "function" ? r() : r));
  return oe(() => {
    if (a.current) {
      const i = n();
      a.current.visible = i > 1e-4, a.current.scale.y = Math.max(i, 1e-4);
    }
  }), t.jsxs("group", {
    ref: a,
    scale: [1, Math.max(1e-4, n()), 1],
    children: [t.jsxs("mesh", {
      position: [0, s / 2, 0],
      renderOrder: 2,
      children: [t.jsx("cylinderGeometry", {
        args: [e, e, s, 64, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Ni,
        color: o
      })]
    }), t.jsxs("mesh", {
      position: [0, s + .003, 0],
      rotation: [-Math.PI / 2, 0, 0],
      renderOrder: 3,
      children: [t.jsx("circleGeometry", {
        args: [e, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Rc,
        color: o
      })]
    }), t.jsxs("mesh", {
      position: [0, s + .004, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 4,
      children: [t.jsx("torusGeometry", {
        args: [Math.max(.001, e - .006), .006, 8, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a,
        color: o,
        opacity: .4
      })]
    })]
  });
}
function Oa({
  at: e,
  radius: s = .6,
  height: r = 2,
  capacity: o = 200,
  inverted: a = !1
}) {
  const n = j.useMemo(() => {
    const i = document.createElement("canvas");
    i.width = 192, i.height = 768;
    const l = i.getContext("2d");
    l.clearRect(0, 0, i.width, i.height), l.fillStyle = "#dbe9e9", l.strokeStyle = "#dbe9e9", l.font = "28px Arial", l.textAlign = "right";
    for (let d = 0; d <= 20; d++) {
      const u = 40 + (1 - d / 20) * 680;
      l.lineWidth = d % 5 === 0 ? 3 : 1.4, l.beginPath(), l.moveTo(138, u), l.lineTo(d % 5 === 0 ? 188 : 165, u), l.stroke(), d % 5 === 0 && l.fillText(String(Math.round(o * (a ? 20 - d : d) / 20)), 126, u + 9);
    }
    l.font = "25px Arial", l.fillText("mL", 128, 765);
    const c = new es(i);
    return c.colorSpace = zt, c;
  }, [o, a]);
  return j.useEffect(() => () => n.dispose(), [n]), t.jsxs("mesh", {
    position: [e[0], e[1] + r / 2, e[2] + s + .017],
    renderOrder: 8,
    children: [t.jsx("planeGeometry", {
      args: [.3, r * 1.08]
    }), t.jsx("meshBasicMaterial", {
      map: n,
      transparent: !0,
      toneMapped: !1,
      depthWrite: !1
    })]
  });
}
function ye({
  points: e,
  radius: s = .045,
  color: r = "#afc9cd"
}) {
  const o = j.useMemo(() => new kr(new ot(e.map(a => new I(...a)), !1, "centripetal"), 80, s, 12, !1), [JSON.stringify(e), s]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsx("mesh", {
    geometry: o,
    renderOrder: 4,
    children: t.jsx("meshPhysicalMaterial", {
      ...Qt,
      color: r,
      opacity: .55
    })
  });
}
function dt({
  at: e,
  radius: s = .3,
  height: r = .15,
  onClick: o
}) {
  return t.jsxs("mesh", {
    position: e,
    castShadow: !0,
    onClick: o ? a => {
      a.stopPropagation(), o();
    } : void 0,
    children: [t.jsx("cylinderGeometry", {
      args: [s, s * .88, r, 32]
    }), t.jsx("meshStandardMaterial", {
      color: "#454a47",
      roughness: .8
    })]
  });
}
function Dj({
  at: e,
  width: s = .6
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(R, {
      size: [s, .13, .15],
      color: "#aeb8b5"
    }), t.jsx(k, {
      from: [0, 0, -.6],
      to: [0, 0, 0],
      radius: .035
    }), t.jsxs("mesh", {
      position: [0, 0, .08],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.09, .09, .07, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#c69d57",
        metalness: .75,
        roughness: .25
      })]
    })]
  });
}
function Ge({
  x: e = 0,
  z: s = -.7,
  height: r = 4,
  clampAt: o,
  arm: a = 0
}) {
  return t.jsxs("group", {
    children: [t.jsx(R, {
      at: [e, .06, s],
      size: [.8, .12, .65],
      color: "#4a555b"
    }), t.jsx(k, {
      from: [e, .12, s],
      to: [e, r, s],
      radius: .045
    }), t.jsx(k, {
      from: [e, o, s],
      to: [e + a, o, s],
      radius: .035
    }), t.jsx("group", {
      position: [e + a, o, s + .58],
      children: t.jsx(Dj, {
        at: [0, 0, 0]
      })
    })]
  });
}
function Ar({
  at: e = [0, 0, 0],
  time: s,
  on: r = !0,
  size: o = 1
}) {
  const a = j.useMemo(() => [[0, 0], [.065, .025], [.105, .1], [.085, .21], [.05, .32], [.018, .43], [0, .5]].map(([l, c]) => new Re(l, c)), []),
    n = j.useMemo(() => [[0, 0], [.035, .025], [.05, .09], [.034, .18], [.012, .29], [0, .35]].map(([l, c]) => new Re(l, c)), []),
    i = j.useRef(null);
  return oe(() => {
    i.current && (i.current.visible = typeof r == "function" ? r() : r, i.current.scale.set(o * (.96 + .035 * Math.sin(s.current * 37)), o * (1 + .06 * Math.sin(s.current * 23)), o));
  }), t.jsxs("group", {
    ref: i,
    position: e,
    scale: o,
    children: [t.jsxs("mesh", {
      renderOrder: 7,
      children: [t.jsx("latheGeometry", {
        args: [a, 32]
      }), t.jsx("meshBasicMaterial", {
        color: "#ffae36",
        transparent: !0,
        opacity: .42,
        depthWrite: !1,
        toneMapped: !1
      })]
    }), t.jsxs("mesh", {
      position: [0, .025, 0],
      renderOrder: 8,
      children: [t.jsx("latheGeometry", {
        args: [n, 32]
      }), t.jsx("meshBasicMaterial", {
        color: "#fff4c1",
        transparent: !0,
        opacity: .92,
        depthWrite: !1,
        toneMapped: !1
      })]
    }), t.jsxs("mesh", {
      position: [0, .035, 0],
      scale: [1, .65, 1],
      renderOrder: 9,
      children: [t.jsx("sphereGeometry", {
        args: [.065, 24, 16]
      }), t.jsx("meshBasicMaterial", {
        color: "#7dabff",
        transparent: !0,
        opacity: .7,
        depthWrite: !1
      })]
    }), t.jsx("pointLight", {
      position: [0, .22, 0],
      color: "#ffd18a",
      intensity: .5,
      distance: 2
    })]
  });
}
function f0({
  at: e = [0, 0, 0],
  time: s,
  on: r = !0,
  onClick: o
}) {
  const a = j.useMemo(() => [[0, .01], [.23, .01], [.29, .025], [.32, .07], [.32, .18], [.3, .25], [.25, .31], [.18, .34]].map(([n, i]) => new Re(n, i)), []);
  return t.jsxs("group", {
    position: e,
    onClick: o ? n => {
      n.stopPropagation(), o();
    } : void 0,
    children: [e[1] > 0 && t.jsx(R, {
      at: [0, -e[1] / 2, 0],
      size: [.9, e[1], .8],
      color: "#a8ada6"
    }), t.jsxs("mesh", {
      renderOrder: 5,
      children: [t.jsx("latheGeometry", {
        args: [a, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt,
        opacity: .26
      })]
    }), t.jsx("group", {
      position: [0, .035, 0],
      children: t.jsx(tt, {
        radius: .28,
        height: .17,
        fill: 1,
        color: "#d7daca"
      })
    }), t.jsxs("mesh", {
      position: [0, .035, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [.285, .012, 10, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }), t.jsxs("mesh", {
      position: [0, .36, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.18, .21, .06, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#ac9470",
        metalness: .8,
        roughness: .3
      })]
    }), t.jsxs("mesh", {
      position: [0, .395, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.065, .08, .05, 32]
      }), t.jsx("meshStandardMaterial", {
        color: "#d4c4a2",
        metalness: .8,
        roughness: .26
      })]
    }), t.jsxs("mesh", {
      position: [0, .465, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.031, .035, .09, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#e1d8bc",
        roughness: .95
      })]
    }), t.jsx(Ar, {
      at: [0, .51, 0],
      time: s,
      on: r
    }), t.jsxs("mesh", {
      position: [.48, .07, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.16, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2]
      }), t.jsx("meshStandardMaterial", {
        color: "#687277",
        metalness: .78,
        roughness: .28
      })]
    })]
  });
}
function Nc({
  at: e,
  size: s = [1, .17, .46],
  color: r = "#efede0"
}) {
  const o = s[1] * .35;
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("mesh", {
      castShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: s
      }), t.jsx("meshStandardMaterial", {
        color: r,
        roughness: .35
      })]
    }), [-1, 1].map(a => t.jsxs("mesh", {
      position: [0, s[1] / 2 + o / 2, a * (s[2] / 2 - .025)],
      children: [t.jsx("boxGeometry", {
        args: [s[0], o, .05]
      }), t.jsx("meshStandardMaterial", {
        color: r,
        roughness: .35
      })]
    }, a))]
  });
}
function Nt({
  at: e = [0, 0, 0],
  radius: s = .3,
  color: r = "#69324f",
  amount: o = 1
}) {
  return t.jsxs("group", {
    position: e,
    scale: [1, Math.max(.02, o), 1],
    children: [t.jsxs("mesh", {
      position: [0, .035, 0],
      castShadow: !0,
      children: [t.jsx("sphereGeometry", {
        args: [s, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]
      }), t.jsx("meshStandardMaterial", {
        color: r,
        roughness: .95
      })]
    }), Array.from({
      length: 30
    }, (a, n) => t.jsxs("mesh", {
      position: [Math.sin(n * 17.37) * s * .7, .03 + n % 5 / 5 * s * .12, Math.cos(n * 7.3) * s * .6],
      rotation: [n, n * .7, 0],
      children: [t.jsx("octahedronGeometry", {
        args: [.025 + n % 3 * .008]
      }), t.jsx("meshStandardMaterial", {
        color: r,
        roughness: .85
      })]
    }, n))]
  });
}
function zx({
  at: e,
  text: s,
  width: r = .65
}) {
  const o = j.useMemo(() => {
    const a = document.createElement("canvas");
    a.width = 512, a.height = 256;
    const n = a.getContext("2d");
    n.fillStyle = "#efece0", n.fillRect(0, 0, 512, 256), n.strokeStyle = "#b1b8b1", n.lineWidth = 3, n.strokeRect(15, 15, 482, 226), n.fillStyle = "#384c52", n.fillRect(15, 15, 482, 12), n.textAlign = "center", n.textBaseline = "middle", n.font = `600 ${s.length > 8 ? 48 : s.length > 4 ? 64 : 88}px Arial`, n.fillText(s, 256, 140, 454);
    const i = new es(a);
    return i.colorSpace = zt, i.anisotropy = 4, i;
  }, [s]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsxs("mesh", {
    position: e,
    children: [t.jsx("planeGeometry", {
      args: [r, r / 2]
    }), t.jsx("meshStandardMaterial", {
      map: o,
      roughness: .8
    })]
  });
}
function Mt({
  at: e,
  text: s,
  color: r = "#715b39",
  onClick: o
}) {
  const a = j.useMemo(() => [[0, .025], [.24, .025], [.29, .04], [.31, .08], [.31, .61], [.3, .68], [.26, .73], [.19, .77], [.18, .84], [0, .84]].map(([n, i]) => new Re(n, i)), []);
  return t.jsxs("group", {
    position: e,
    onClick: o ? n => {
      n.stopPropagation(), o();
    } : void 0,
    children: [t.jsxs("mesh", {
      castShadow: !0,
      children: [t.jsx("latheGeometry", {
        args: [a, 64]
      }), t.jsx("meshPhysicalMaterial", {
        color: r,
        roughness: .24,
        metalness: .05,
        clearcoat: 1,
        clearcoatRoughness: .14
      })]
    }), t.jsxs("mesh", {
      position: [0, .85, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.2, .2, .16, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#d4d9d1",
        roughness: .42
      })]
    }), [.79, .9].map(n => t.jsxs("mesh", {
      position: [0, n, 0],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [.198, .009, 8, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#aeb9b1",
        roughness: .48
      })]
    }, n)), t.jsx(zx, {
      at: [0, .43, .315],
      text: s,
      width: .49
    })]
  });
}
function wt({
  time: e,
  count: s = 30,
  color: r = "#c4e6ed",
  base: o = [0, 0, 0],
  height: a = 1,
  radius: n = .3,
  active: i = () => !0,
  density: l = () => 1,
  kind: c = "bubbles"
}) {
  const d = j.useRef(null),
    u = j.useMemo(() => new Hr(), []);
  return oe(() => {
    if (!d.current || (d.current.visible = i(), !d.current.visible)) return;
    d.current.count = Math.round(s * Math.max(0, Math.min(1, l())));
    const h = typeof a == "function" ? a() : a;
    for (let m = 0; m < s; m++) {
      // Real boiling is irregular: bubbles nucleate at different times,
      // rise at different speeds, wobble sideways, and shrink near the
      // surface instead of forming equally spaced vertical tracks.
      const sizeSeed = Math.sin(m * 12.9898 + 7.1) * .5 + .5;
      const speedSeed = Math.sin(m * 78.233 + 2.4) * .5 + .5;
      const f = (e.current * (c === "sparks" ? 2 : .45) * (.82 + sizeSeed * .36) + speedSeed) % 1;
      const lateralPhase = m * 12.9898 + 7.1;
      const rise = (.26 * f + .74 * f * f) * (.84 + speedSeed * .3);
      let p = Math.sin(lateralPhase) * n * (.16 + .72 * sizeSeed) + Math.sin(e.current * .72 + lateralPhase) * n * .16,
        g = rise * h,
        b = Math.cos(lateralPhase * .87) * n * (.16 + .72 * speedSeed) + Math.cos(e.current * .61 + lateralPhase) * n * .14,
        v = (.012 + sizeSeed * .032) * (1 - Math.max(0, f - .78) / .22 * .45);
      c === "sparks" && (p = Math.cos(lateralPhase) * f * n, g = (1 - f) * h - .4 * f * f, b = Math.sin(lateralPhase) * f * n, v = .012 + .02 * (1 - f)), c === "dust" && (p = Math.sin(lateralPhase + f) * n, g = .1 + f * h, b = Math.cos(lateralPhase + f) * n, v = .018 + m % 3 * .008), c === "crystals" && (g = (1 - f) * h, p += Math.sin(f * 6 + m) * .035, v = .025 + m % 4 * .009, u.rotation.set(m + f * 2, m * .8 + f * 3, m * .4)), u.position.set(o[0] + p, o[1] + g, o[2] + b), u.scale.set(v, c === "crystals" ? v * .12 : v, v), u.updateMatrix(), d.current.setMatrixAt(m, u.matrix);
    }
    d.current.instanceMatrix.needsUpdate = !0;
  }), t.jsxs("instancedMesh", {
    ref: d,
    args: [void 0, void 0, s],
    frustumCulled: !1,
    renderOrder: c === "bubbles" ? 3 : 1,
    children: [c === "crystals" ? t.jsx("cylinderGeometry", {
      args: [1, 1, .3, 6]
    }) : t.jsx("sphereGeometry", {
      args: [1, 8, 8]
    }), t.jsx("meshStandardMaterial", {
      color: r,
      emissive: c === "sparks" ? "#ff9c26" : "#000000",
      emissiveIntensity: c === "sparks" ? 2 : 0,
      metalness: c === "crystals" ? .5 : .05,
      roughness: c === "crystals" ? .24 : .35,
      transparent: !0,
      opacity: c === "bubbles" ? .4 : .9,
      depthWrite: c !== "bubbles"
    })]
  });
}
function Xo({
  at: e = [0, 0, 0],
  fill: s = .55,
  color: r = "#9cc4d1",
  onClick: o
}) {
  const a = .12 + s * 1.1,
    n = .76 - .48 / 1.22 * a;
  return t.jsxs("group", {
    position: e,
    onClick: o ? i => {
      i.stopPropagation(), o();
    } : void 0,
    children: [t.jsxs("mesh", {
      position: [0, .63, 0],
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [.32, .8, 1.22, 64, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsxs("mesh", {
      position: [0, 1.55, 0],
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [.25, .32, .62, 48, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsxs("mesh", {
      position: [0, .025, 0],
      rotation: [-Math.PI / 2, 0, 0],
      renderOrder: 5,
      children: [t.jsx("circleGeometry", {
        args: [.8, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsxs("mesh", {
      position: [0, 1.87, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [.25, .016, 12, 48]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }), s > 0 && t.jsxs(t.Fragment, {
      children: [t.jsxs("mesh", {
        position: [0, .045 + a / 2, 0],
        renderOrder: 2,
        children: [t.jsx("cylinderGeometry", {
          args: [n, .76, a, 64, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          ...Ni,
          color: r
        })]
      }), t.jsxs("mesh", {
        position: [0, .045 + a, 0],
        rotation: [-Math.PI / 2, 0, 0],
        renderOrder: 3,
        children: [t.jsx("circleGeometry", {
          args: [n, 64]
        }), t.jsx("meshPhysicalMaterial", {
          ...Rc,
          color: r
        })]
      })]
    })]
  });
}
function Nx({
  at: e,
  radius: s = .9,
  fill: r,
  color: o = "#9ebfca"
}) {
  const a = j.useRef(null),
    n = j.useRef(null),
    i = j.useMemo(() => new Ms(new I(0, -1, 0), 0), []),
    l = j.useMemo(() => new I(), []);
  return oe(() => {
    if (!a.current || !n.current) return;
    const c = Math.max(0, Math.min(1, r())),
      d = Lj(c, s - .035);
    a.current.visible = c > 1e-4, n.current.visible = c > 1e-4 && c < .999, a.current.getWorldPosition(l), i.constant = l.y + d, n.current.position.y = d;
    const u = Math.sqrt(Math.max(0, (s - .035) ** 2 - d * d));
    n.current.scale.set(u, u, 1);
    const h = typeof o == "function" ? o() : o;
    a.current.material.color.set(h), n.current.material.color.set(h);
  }), t.jsxs("group", {
    position: e,
    children: [t.jsxs("mesh", {
      renderOrder: 5,
      children: [t.jsx("sphereGeometry", {
        args: [s, 64, 48, 0, Math.PI * 2, 0, Math.acos(-Math.sqrt(1 - (.24 / s) ** 2))]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsxs("mesh", {
      ref: a,
      renderOrder: 2,
      children: [t.jsx("sphereGeometry", {
        args: [s - .035, 48, 40]
      }), t.jsx("meshPhysicalMaterial", {
        ...Ni,
        color: typeof o == "string" ? o : "#9ebfca",
        clippingPlanes: [i]
      })]
    }), t.jsxs("mesh", {
      ref: n,
      rotation: [-Math.PI / 2, 0, 0],
      renderOrder: 3,
      children: [t.jsx("circleGeometry", {
        args: [1, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Rc,
        color: "#9ebfca"
      })]
    })]
  });
}
function Yu(e, s) {
  const r = j.useMemo(() => {
    const o = document.createElement("canvas");
    o.width = 1024, o.height = 192, e(o.getContext("2d"), o);
    const a = new es(o);
    return a.colorSpace = zt, a;
  }, s);
  return j.useEffect(() => () => r.dispose(), [r]), r;
}
function Li({
  at: e,
  volume: s,
  capacity: r = 300
}) {
  const o = j.useRef(null),
    a = Yu(n => {
      n.clearRect(0, 0, 1024, 192), n.strokeStyle = n.fillStyle = "#e4eeec", n.font = "35px Arial";
      for (let i = 0; i <= 30; i++) {
        const l = 34 + i / 30 * 956;
        n.lineWidth = i % 5 === 0 ? 3 : 1.5, n.beginPath(), n.moveTo(l, 12), n.lineTo(l, i % 5 === 0 ? 82 : 48), n.stroke(), i % 5 === 0 && n.fillText(String(Math.round(r * i / 30)), l - 16, 130);
      }
      n.fillText("mL", 942, 182);
    }, [r]);
  return oe(() => {
    o.current && (o.current.position.x = .08 + 2.08 * Math.min(1, Math.max(0, s() / r)));
  }), t.jsxs("group", {
    position: e,
    children: [t.jsx("group", {
      rotation: [0, 0, -Math.PI / 2],
      children: t.jsx(Pe, {
        at: [0, 1.15, 0],
        radius: .19,
        height: 2.2
      })
    }), t.jsx(k, {
      from: [-.16, 0, 0],
      to: [.05, 0, 0],
      radius: .05,
      color: "#b9d7d7"
    }), t.jsxs("mesh", {
      position: [1.12, .005, .204],
      children: [t.jsx("planeGeometry", {
        args: [2.23, .38]
      }), t.jsx("meshBasicMaterial", {
        map: a,
        transparent: !0,
        depthWrite: !1,
        toneMapped: !1
      })]
    }), t.jsxs("group", {
      ref: o,
      position: [.08, 0, 0],
      children: [t.jsxs("mesh", {
        rotation: [0, 0, Math.PI / 2],
        children: [t.jsx("cylinderGeometry", {
          args: [.172, .172, .045, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#424f52",
          roughness: .6
        })]
      }), t.jsx(k, {
        from: [.03, 0, 0],
        to: [.85, 0, 0],
        radius: .035,
        color: "#c5c9c5"
      }), t.jsx(R, {
        at: [.87, 0, 0],
        size: [.06, .43, .34],
        color: "#c1c8c5"
      })]
    }), [.5, 1.8].map(n => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [n, -.96, 0],
        size: [.5, .12, .65],
        color: "#3a4a50"
      }), t.jsx(k, {
        from: [n, -.9, 0],
        to: [n, -.17, 0],
        radius: .033
      }), t.jsxs("mesh", {
        position: [n, 0, 0],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("torusGeometry", {
          args: [.207, .025, 8, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#9da9a7",
          metalness: .7,
          roughness: .3
        })]
      })]
    }, n))]
  });
}
function Gj({
  at: e = [0, 0, 0],
  text: s,
  onClick: r
}) {
  const o = Yu(a => {
    a.fillStyle = "#b6cabb", a.fillRect(0, 0, 1024, 192), a.fillStyle = "#183a2e", a.font = "bold 100px monospace", a.textAlign = "center", a.fillText(s, 512, 135);
  }, [s]);
  return t.jsxs("group", {
    position: e,
    onClick: r ? a => {
      a.stopPropagation(), r();
    } : void 0,
    children: [t.jsx(R, {
      at: [0, .2, 0],
      size: [2.15, .4, 1.45],
      color: "#b6c0ba"
    }), t.jsx(R, {
      at: [0, .43, -.1],
      size: [1.7, .06, 1.1],
      color: "#a2adb0"
    }), t.jsxs("mesh", {
      position: [0, .19, .731],
      children: [t.jsx("planeGeometry", {
        args: [1.55, .29]
      }), t.jsx("meshBasicMaterial", {
        map: o,
        toneMapped: !1
      })]
    })]
  });
}
function x0({
  at: e = [0, 0, 0],
  on: s = !1,
  onClick: r
}) {
  return t.jsxs("group", {
    position: e,
    onClick: r ? o => {
      o.stopPropagation(), r();
    } : void 0,
    children: [t.jsx(R, {
      at: [0, .18, 0],
      size: [2.05, .36, 1.8],
      color: "#596d70"
    }), t.jsx(R, {
      at: [0, .38, 0],
      size: [1.85, .04, 1.6],
      color: "#d8d9cc"
    }), t.jsxs("mesh", {
      position: [-.65, .19, .92],
      children: [t.jsx("sphereGeometry", {
        args: [.045, 12, 12]
      }), t.jsx("meshBasicMaterial", {
        color: s ? "#ebad58" : "#303f43"
      })]
    }), t.jsxs("mesh", {
      position: [.58, .17, .93],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.09, .09, .1, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#c2c9c0",
        roughness: .5
      })]
    })]
  });
}
function Pn({
  at: e,
  onClick: s
}) {
  return t.jsxs("group", {
    position: e,
    onClick: s ? r => {
      r.stopPropagation(), s();
    } : void 0,
    children: [t.jsx(Pe, {
      at: [0, .38, 0],
      radius: .09,
      height: .65
    }), t.jsx(k, {
      from: [0, .06, 0],
      to: [0, -.26, 0],
      radius: .025,
      color: "#abcbd0"
    }), t.jsxs("mesh", {
      position: [0, .83, 0],
      scale: [1, 1.35, 1],
      children: [t.jsx("sphereGeometry", {
        args: [.16, 24, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#4d5656",
        roughness: .75
      })]
    })]
  });
}
function Jl({
  at: e,
  time: s,
  amount: r,
  color: o = "#9772bd",
  height: a = 2,
  radius: n = .55
}) {
  const i = j.useRef(null),
    l = j.useMemo(() => new Hr(), []),
    c = rt(u => u.camera),
    d = Yu((u, h) => {
      h.width = h.height = 128;
      const m = u.createRadialGradient(h.width / 2, h.height / 2, 0, h.width / 2, h.height / 2, h.height / 2);
      m.addColorStop(0, "rgba(255,255,255,.6)"), m.addColorStop(1, "rgba(255,255,255,0)"), u.fillStyle = m, u.fillRect(0, 0, h.width, h.height);
    }, []);
  return oe(() => {
    if (!i.current) return;
    const u = Math.max(0, Math.min(1, r()));
    i.current.visible = u > .001, i.current.material.opacity = .17 * u;
    for (let h = 0; h < 32; h++) {
      const m = (s.current * .16 + h * .6180339) % 1,
        f = h * 2.399;
      l.position.set(Math.sin(f + m) * n * (.3 + m), m * a, Math.cos(f + m) * n * .6), l.quaternion.copy(c.quaternion), l.scale.setScalar(.4 + m * .75), l.updateMatrix(), i.current.setMatrixAt(h, l.matrix);
    }
    i.current.instanceMatrix.needsUpdate = !0;
  }), t.jsx("group", {
    position: e,
    children: t.jsxs("instancedMesh", {
      ref: i,
      args: [void 0, void 0, 32],
      frustumCulled: !1,
      renderOrder: 4,
      children: [t.jsx("planeGeometry", {
        args: [1, 1]
      }), t.jsx("meshBasicMaterial", {
        color: o,
        map: d,
        transparent: !0,
        opacity: .17,
        depthWrite: !1,
        toneMapped: !1
      })]
    })
  });
}
function Uj({
  at: e,
  ice: s = !1,
  onClick: r
}) {
  return t.jsxs("group", {
    position: e,
    onClick: r ? o => {
      o.stopPropagation(), r();
    } : void 0,
    children: [t.jsxs("mesh", {
      scale: [1, .12, 1],
      children: [t.jsx("sphereGeometry", {
        args: [.85, 40, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#d7e8e8",
        transparent: !0,
        opacity: .26,
        roughness: .12,
        side: 2,
        depthWrite: !1
      })]
    }), s && [-.3, 0, .3].map((o, a) => t.jsxs("mesh", {
      position: [o, .08, a % 2 * .15 - .08],
      rotation: [.12, a * .7, .1],
      children: [t.jsx("boxGeometry", {
        args: [.3, .22, .28]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#c8e2ea",
        transparent: !0,
        opacity: .65,
        roughness: .2
      })]
    }, o))]
  });
}
const Bj = {
  H: "#e1e8e1",
  C: "#45525d",
  O: "#cf6c56",
  Fe: "#a8a39b",
  Na: "#bd91cb",
  Cl: "#82aa77",
  Zn: "#a2b8b9"
};
function $j({
  atoms: e,
  at: s = [0, 0, 0],
  scale: r = 1
}) {
  const o = Object.entries(e).flatMap(([a, n]) => Array.from({
    length: n
  }, () => a));
  return t.jsx("group", {
    position: s,
    scale: r,
    children: o.map((a, n) => {
      const i = n * 2.4,
        l = n === 0 ? 0 : .21;
      return t.jsxs("mesh", {
        position: [Math.cos(i) * l, Math.sin(i) * l, n % 2 * .12],
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [a === "H" ? .07 : .105, 20, 16]
        }), t.jsx("meshStandardMaterial", {
          color: Bj[a] || "#b4b6b4",
          roughness: .35
        })]
      }, n);
    })
  });
}
function Dt({
  children: e,
  width: s = 8.5,
  depth: r = 3.5
}) {
  return t.jsxs("group", {
    position: [0, .78, 0],
    children: [t.jsx(Me, {
      width: s,
      depth: r
    }), e]
  });
}
function bn({
  x: e = 0,
  fill: s = .5,
  color: r = "#9abec7",
  children: o
}) {
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsx(Pe, {
      at: [0, 1, 0],
      radius: .68,
      height: 2
    }), t.jsx("group", {
      position: [0, .04, 0],
      children: t.jsx(tt, {
        radius: .64,
        height: 1.88,
        fill: s,
        color: r
      })
    }), t.jsxs("mesh", {
      position: [0, 1.99, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [.69, .022, 12, 64, Math.PI * 1.85]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }), o]
  });
}
function Hj({
  at: e,
  children: s,
  tilt: r = 0
}) {
  return t.jsxs("group", {
    position: e,
    rotation: [0, 0, r],
    children: [t.jsx(Pe, {
      at: [0, 1, 0],
      radius: .28,
      height: 2
    }), s]
  });
}
function Lx() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [0, .1, 0],
      size: [6.4, .2, 1.1],
      color: "#3d565f"
    }), [-2.5, 2.5].map(e => t.jsx(k, {
      from: [e, .2, -.4],
      to: [e, 1.8, -.4],
      radius: .045
    }, e)), t.jsx(k, {
      from: [-2.5, 1.4, -.4],
      to: [2.5, 1.4, -.4],
      radius: .055
    })]
  });
}
function Wj({
  x: e,
  volume: s,
  time: r,
  active: o
}) {
  const a = Rx;
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsx(Pe, {
      at: [0, .5, 0],
      radius: 1.12,
      height: 1
    }), t.jsx("group", {
      position: [0, .03, 0],
      children: t.jsx(tt, {
        radius: a.troughRadius,
        height: a.troughHeight,
        fill: () => bd(s()).outsideFraction
      })
    }), t.jsx(Pe, {
      at: [0, a.jarFloor + a.jarHeight / 2, 0],
      radius: .41,
      height: a.jarHeight,
      closedTop: !0
    }), t.jsx("group", {
      position: [0, a.jarFloor, 0],
      children: t.jsx(tt, {
        radius: a.jarRadius,
        height: a.jarHeight,
        fill: () => bd(s()).insideFraction
      })
    }), t.jsx(Oa, {
      at: [0, a.jarFloor, 0],
      radius: .41,
      height: a.jarHeight,
      capacity: 200,
      inverted: !0
    }), t.jsx(wt, {
      base: [0, a.jarMouth, 0],
      radius: .19,
      height: .45,
      time: r,
      active: o
    }), t.jsx(Ge, {
      x: 1.3,
      height: 3.3,
      clampAt: 2.2,
      arm: -1.3
    })]
  });
}
function Dx() {
  const s = new Uint8Array(65536);
  for (let o = 0; o < 128; o++) for (let a = 0; a < 128; a++) {
    const n = a / 128 * Math.PI * 2,
      i = o / 128 * Math.PI * 2,
      l = 128 + 24 * Math.sin(n * 23 + Math.sin(i * 7)) + 12 * Math.sin(i * 39 + n * 11) + 7 * Math.cos(n * 53 - i * 47),
      c = (o * 128 + a) * 4;
    s.set([l, l, l, 255], c);
  }
  const r = new Jo(s, 128, 128, yo);
  return r.wrapS = r.wrapT = Yo, r.magFilter = $t, r.minFilter = Oi, r.generateMipmaps = !0, r.needsUpdate = !0, r;
}
function Vj(e = !1) {
  const s = Dx(),
    r = (x, p, g = .002) => {
      const b = new ps({
        color: "white",
        vertexColors: !0,
        roughness: x,
        specularIntensity: p,
        ior: 1.38,
        metalness: 0,
        envMapIntensity: .55,
        bumpMap: s,
        bumpScale: g,
        side: ae
      });
      return b.onBeforeCompile = v => {
        v.vertexShader = v.vertexShader.replace("#include <common>", `#include <common>
varying vec3 juniorLocal;`).replace("#include <begin_vertex>", `#include <begin_vertex>
juniorLocal = position;`), v.fragmentShader = v.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 juniorLocal;`).replace("#include <color_fragment>", `#include <color_fragment>
    float softGrain=sin(juniorLocal.x*43.0+sin(juniorLocal.y*31.0))*sin(juniorLocal.z*37.0+juniorLocal.y*23.0);
    float tissueDepth=sin(juniorLocal.x*3.8+juniorLocal.y*2.7+sin(juniorLocal.z*4.0));
    diffuseColor.rgb *= 1.0 + 0.018*softGrain + 0.035*tissueDepth;`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
    float softEdge=pow(1.0-abs(dot(normal,geometryViewDir)),2.5);
    outgoingLight += diffuseColor.rgb*(0.018+0.045*softEdge);`);
      }, b.customProgramCacheKey = () => "junior-biological-tissue-v1", b;
    },
    o = r(.49, .32, .0025),
    a = r(.58, .31, .002),
    n = r(.65, .27, .003),
    i = r(.57, .3, .0015),
    l = r(.46, .34, .001),
    c = r(.73, .23, .004),
    d = r(.54, .28, .0015),
    u = r(.72, .25, .0015),
    h = r(.35, .3, 7e-4);
  h.transparent = !0, h.opacity = .22, h.depthWrite = !1;
  const m = r(.19, .5, 15e-5);
  m.transparent = !0, m.opacity = .3, m.depthWrite = !1, m.ior = 1.38;
  const f = r(.5, .32, .001);
  return f.transparent = !0, f.opacity = .27, f.depthWrite = !1, e && (o.roughness = .48, o.specularIntensity = .42, o.clearcoat = .09, o.clearcoatRoughness = .45, l.roughness = .38, l.specularIntensity = .43, l.clearcoat = .14, l.clearcoatRoughness = .37, m.opacity = .24, m.roughness = .16, m.specularIntensity = .65, m.envMapIntensity = .88, f.opacity = .53, f.roughness = .41, f.envMapIntensity = .67), {
    maps: {
      grain: s
    },
    vascular: o,
    epidermis: a,
    sheath: n,
    plastid: i,
    guard: l,
    bone: c,
    nerve: d,
    petal: u,
    mesophyll: h,
    clear: m,
    cuticle: f
  };
}
function Gx(e = !1) {
  const s = j.useMemo(() => Vj(e), [e]);
  return j.useEffect(() => () => {
    Object.entries(s).forEach(([r, o]) => {
      r !== "maps" && "dispose" in o && o.dispose();
    }), s.maps.grain.dispose();
  }, [s]), s;
}
const Fe = e => {
  const s = Math.sin(e * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function ze(e, s, r = 0) {
  const o = e.getAttribute("position"),
    a = new B(s),
    n = [];
  for (let i = 0; i < o.count; i++) {
    const l = o.getX(i),
      c = o.getY(i),
      d = o.getZ(i),
      u = a.clone().multiplyScalar(.93 + .06 * Math.sin(l * 12 + c * 7 + r) + .025 * Math.cos(d * 19 - l * 5));
    n.push(u.r, u.g, u.b);
  }
  return e.setAttribute("color", new re(n, 3)), e;
}
function Se(e, s, r, o = 0, {
  cut: a = !1,
  box: n = 0,
  detail: i = 32
} = {}) {
  const l = new Ii(1, i, Math.max(12, Math.round(i * .65)), a ? Math.PI : 0, a ? Math.PI : Math.PI * 2),
    c = l.getAttribute("position"),
    d = u => Math.sign(u) * Math.pow(Math.abs(u), 1 - n * .6);
  for (let u = 0; u < c.count; u++) {
    const h = c.getX(u),
      m = c.getY(u),
      f = c.getZ(u),
      x = 1 + .022 * Math.sin(h * 6 + m * 4 + o) * Math.cos(f * 5 + o * .3) + .012 * Math.cos(m * 11 + h * 3);
    c.setXYZ(u, d(h) * s[0] * x + e[0], d(m) * s[1] * x + e[1], d(f) * s[2] * x + e[2]);
  }
  return l.computeVertexNormals(), ze(l, r, o);
}
function Kl(e, s, r, {
  closed: o = !1,
  segments: a = 60,
  sides: n = 9
} = {}) {
  return ze(new kr(new ot(e.map(i => new I(...i)), o, "catmullrom", .4), a, s, n, o), r);
}
function ce(e) {
  if (!e.length) return new Xe();
  const s = e.map(o => {
      const a = o.index ? o.toNonIndexed() : o;
      return a.deleteAttribute("uv1"), a;
    }),
    r = Tc(s, !1);
  if (s.forEach(o => o.dispose()), e.forEach((o, a) => {
    o !== s[a] && o.dispose();
  }), !r) throw new Error("Biology geometry attributes differ");
  return r;
}
function vd(e, s = 0, r = 2, o = .85) {
  const a = [],
    n = [],
    i = [];
  for (let u = 0; u <= 40; u++) for (let h = 0; h <= 20; h++) {
    const m = u / 40,
      f = h / 20 * 2 - 1,
      x = o * Math.pow(Math.sin(Math.PI * m), .6) * (1 + .035 * Math.sin(m * 25 + s));
    a.push(x * f, m * r, .2 * f * f * Math.sin(m * Math.PI) - .36 * m * m + .025 * Math.sin(m * 13 + f * 3 + s)), i.push(h / 20, m);
  }
  for (let u = 0; u < 40; u++) for (let h = 0; h < 20; h++) {
    const m = u * 21 + h;
    n.push(m, m + 1, m + 20 + 2, m, m + 20 + 2, m + 20 + 1);
  }
  const d = new Xe();
  return d.setAttribute("position", new re(a, 3)), d.setAttribute("uv", new re(i, 2)), d.setIndex(n), d.computeVertexNormals(), ze(d, e, s);
}
new ot([[-.4, 1.65], [-1.35, 1.45], [-1.65, .75], [-1.4, -.25], [-.9, -.9], [.4, -1.7], [1.1, -.9], [1.55, .2], [1.4, 1.15], [.6, 1.65]].map(([e, s]) => new I(e, s, 0)), !0, "catmullrom", .35).getPoints(100).map(e => [e.x, e.y, e.z]);
function Ux() {
  const e = j.useMemo(() => {
    const s = Dx(),
      r = (c, d, u) => new ps({
        color: c,
        roughness: d,
        bumpMap: s,
        bumpScale: u,
        specularIntensity: .28,
        envMapIntensity: .5
      }),
      o = r("#d28e89", .57, .0012),
      a = r("#ce9697", .57, .0012),
      n = r("#649792", .7, .002),
      i = r("#a77b5d", .9, .009),
      l = r("#24292a", .94, .003);
    return n.side = ae, {
      grain: s,
      latexLeft: o,
      latexRight: a,
      rubber: n,
      terracotta: i,
      paper: l
    };
  }, []);
  return j.useEffect(() => () => {
    for (const [s, r] of Object.entries(e)) s !== "grain" && "dispose" in r && r.dispose();
    e.grain.dispose();
  }, [e]), e;
}
const En = (e, s) => ({
  key: e,
  label: s,
  min: 0,
  max: 1,
  step: 1,
  unit: "",
  options: [{
    value: 1,
    label: "是"
  }, {
    value: 0,
    label: "否"
  }]
});
const e8 = "https://jyt.hunan.gov.cn/sjyt/jyzbc/zbczcwj/syjx/202506/t20250605_33692362.html";
const Gr = (e, s, r) => Math.max(s, Math.min(r, e));
const ho = Math.PI / 180;
const t8 = Math.PI * 2;
const Ql = 23.44;
const yd = 81;
const qn = 4.25;
const s0 = [{
  name: "北京",
  lat: 39.9,
  lon: 116.4
}, {
  name: "伦敦",
  lat: 51.5,
  lon: -.1
}, {
  name: "纽约",
  lat: 40.7,
  lon: -74
}, {
  name: "悉尼",
  lat: -33.9,
  lon: 151.2
}];
const Xu = (e, s) => (e % s + s) % s;
const Bx = e => Xu(e + 180, 360) - 180;
const L0 = e => {
  const s = Xu(Math.round(e * 60), 1440);
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
const Md = e => {
  const s = new Date(Date.UTC(2025, 0, e));
  return `${s.getUTCMonth() + 1}月${s.getUTCDate()}日`;
};
function Gs(e, s, r = 1) {
  const o = e * ho,
    a = s * ho;
  return [r * Math.cos(o) * Math.cos(a), r * Math.sin(o), -r * Math.cos(o) * Math.sin(a)];
}
function s8(e, s, r) {
  return [Math.atan2(s, Math.hypot(e, r)) / ho, Bx(Math.atan2(-r, e) / ho)];
}
function $o(e, s, r, o) {
  const a = t8 * (e - 172) / 365,
    n = Math.asin(Math.sin(Ql * ho) * Math.cos(a)),
    i = Bx(180 - s * 15),
    l = r * ho,
    c = Math.sin(l) * Math.sin(n),
    d = Math.cos(l) * Math.cos(n),
    u = c + d * Math.cos((o - i) * ho),
    h = d < 1e-12 ? c > 1e-10 ? 24 : c < -1e-10 ? 0 : 12 : 24 * Math.acos(Gr(-c / d, -1, 1)) / Math.PI;
  return {
    phase: a,
    lat: n / ho,
    lon: i,
    dayLength: h,
    noon: 90 - Math.abs(r - n / ho),
    altitude: Math.asin(Gr(u, -1, 1)) / ho,
    isDay: u >= -1e-10,
    localTime: Xu(s + o / 15, 24)
  };
}
const Zu = {
  width: 8.5,
  depth: 5.1,
  segments: 88
};
const en = (e, s, r, o, a, n) => Math.exp(-(((e - r) / a) ** 2 + ((s - o) / n) ** 2));
function r8(e, s) {
  const r = 675 * en(e, s, -.4, -.2, .44, .61),
    o = 525 * en(e, s, .48, -.17, .38, .59),
    a = 225 * en(e, s, .01, -.43, .59, .3),
    n = 120 * en(e, s, .05, .32, .25, .78),
    i = Gr((r + o + a) / 670, 0, 1),
    l = 32 * Math.sin(17 * e + 6 * s + 1.7 * Math.sin(s * 7)) * Math.cos(10 * s - 4 * e),
    c = 10 * Math.sin(35 * e + 13 * s) * Math.cos(28 * s - 12 * e);
  return 160 + r + o + a - n + i * (l + c);
}
const m1 = (e, s, r) => {
  const o = Gr((r - e) / (s - e), 0, 1);
  return o * o * (3 - 2 * o);
};
function o8(e, s) {
  const r = (e + 1) / 2,
    o = 330 * (1 - m1(0, .12, r)),
    a = 22 + 155 * m1(.12, .32, r),
    n = 4220 * m1(.33 + .028 * Math.sin(s * 3), .64 + .045 * Math.sin(s * 2), r),
    i = 480 * en(r, s, .48, .02 + .2 * Math.sin(r * 11), .15, .09),
    l = 2050 * en(r, s, .77, -.48, .1, .36),
    c = 1960 * en(r, s, .935, .08, .034, .82);
  return o - a - n - i + l - c;
}
function Lc(e, s = Zu.segments) {
  const r = e === "sea" ? o8 : r8;
  return {
    n: s,
    values: Float64Array.from({
      length: (s + 1) ** 2
    }, (o, a) => r(a % (s + 1) / s * 2 - 1, Math.floor(a / (s + 1)) / s * 2 - 1))
  };
}
function tn(e, s, r) {
  const {
      n: o,
      values: a
    } = e,
    n = (Gr(s, -1, 1) + 1) * o / 2,
    i = (Gr(r, -1, 1) + 1) * o / 2,
    l = Math.min(o - 1, Math.floor(n)),
    c = Math.min(o - 1, Math.floor(i)),
    d = n - l,
    u = i - c,
    h = c * (o + 1) + l,
    m = a[h],
    f = a[h + 1],
    x = a[h + o + 1],
    p = a[h + o + 2];
  return d + u <= 1 ? m + (f - m) * d + (x - m) * u : p + (x - p) * (1 - d) + (f - p) * (1 - u);
}
function ec(e, s) {
  const {
      n: r,
      values: o
    } = e,
    a = [],
    n = (i, l) => {
      const c = o[i],
        d = o[l];
      if (c < s == d < s) return null;
      const u = (s - c) / (d - c);
      return [(i % (r + 1) * (1 - u) + l % (r + 1) * u) / r * 2 - 1, (Math.floor(i / (r + 1)) * (1 - u) + Math.floor(l / (r + 1)) * u) / r * 2 - 1];
    };
  for (let i = 0; i < r; i++) for (let l = 0; l < r; l++) {
    const c = i * (r + 1) + l,
      d = c + 1,
      u = c + r + 1,
      h = u + 1;
    for (const [m, f, x] of [[c, d, u], [h, u, d]]) {
      const p = [n(m, f), n(f, x), n(x, m)].filter(g => g !== null);
      p.length === 2 && Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]) > 1e-10 && a.push(p);
    }
  }
  return a;
}
const n8 = (e, s, r) => [r.width / 2, r.height / 2];
const qu = __resolvePublicAsset("/geography/earth-day.jpg");
function Cs({
  title: e,
  children: s
}) {
  const r = j.useRef(null),
    [o, a] = j.useState(!1);
  return t.jsxs(Fr, {
    fullscreen: !0,
    calculatePosition: n8,
    zIndexRange: [13, 0],
    style: {
      pointerEvents: "none"
    },
    children: [t.jsxs("section", {
      className: "geo-inset",
      "aria-label": e,
      children: [t.jsx("strong", {
        children: e
      }), s, t.jsx("button", {
        type: "button",
        className: "geo-inset-expand",
        "aria-label": `放大查看 ${e}`,
        "aria-haspopup": "dialog",
        title: "放大查看",
        onClick: () => {
          r.current?.showModal(), a(!0);
        },
        children: t.jsx(F3, {
          size: 15
        })
      })]
    }), t.jsx("dialog", {
      ref: r,
      className: "geo-inset-dialog",
      "aria-label": e,
      onClose: () => a(!1),
      onClick: n => {
        n.target === n.currentTarget && r.current?.close();
      },
      children: o && t.jsxs("div", {
        className: "geo-inset-detail",
        children: [t.jsxs("header", {
          children: [t.jsxs("div", {
            children: [t.jsx("span", {
              children: "放大观察"
            }), t.jsx("h2", {
              children: e
            })]
          }), t.jsx("button", {
            type: "button",
            autoFocus: !0,
            "aria-label": "关闭放大图",
            onClick: () => r.current?.close(),
            children: t.jsx(zg, {
              size: 22
            })
          })]
        }), s]
      })
    })]
  });
}
function is(e, s, r, o, a, n, i, l = 1) {
  const c = rt(f => f.controls),
    d = j.useRef(null),
    u = rt(f => f.gl.domElement);
  j.useEffect(() => () => {
    u.style.cursor = "", d.current && c && (c.enabled = !0);
  }, [c, u]);
  const h = f => a === "x" ? f.nativeEvent.clientX : -f.nativeEvent.clientY,
    m = f => {
      d.current?.id === f.pointerId && (f.stopPropagation(), d.current = null, f.target.releasePointerCapture?.(f.pointerId), c && (c.enabled = !0), i(!1), u.style.cursor = "grab");
    };
  return {
    onPointerDown: f => {
      f.button === 0 && (f.stopPropagation(), d.current = {
        id: f.pointerId,
        start: h(f),
        value: e,
        last: e
      }, f.target.setPointerCapture?.(f.pointerId), c && (c.enabled = !1), i(!0), u.style.cursor = "grabbing");
    },
    onPointerMove: f => {
      const x = d.current;
      if (!x || x.id !== f.pointerId) return;
      f.stopPropagation();
      const p = Gr(Math.round((x.value + (h(f) - x.start) * (r - s) / o) / l) * l, s, r);
      p !== x.last && (x.last = p, n(p));
    },
    onPointerOver: f => {
      f.stopPropagation(), d.current || (u.style.cursor = "grab");
    },
    onPointerOut: () => {
      d.current || (u.style.cursor = "");
    },
    onPointerUp: m,
    onPointerCancel: m
  };
}
function Ss({
  at: e,
  label: s,
  show: r,
  color: o = "#ffe0a0",
  events: a,
  scale: n = 1
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("group", {
      scale: n,
      children: [t.jsxs("mesh", {
        ...a,
        name: s,
        children: [t.jsx("sphereGeometry", {
          args: [.23, 22, 16]
        }), t.jsx("meshBasicMaterial", {
          transparent: !0,
          opacity: 0,
          depthWrite: !1
        })]
      }), t.jsxs("mesh", {
        raycast: () => null,
        children: [t.jsx("sphereGeometry", {
          args: [.092, 22, 16]
        }), t.jsx("meshStandardMaterial", {
          color: o,
          emissive: o,
          emissiveIntensity: .36,
          roughness: .24
        })]
      }), t.jsxs("mesh", {
        raycast: () => null,
        children: [t.jsx("torusGeometry", {
          args: [.16, .014, 8, 32]
        }), t.jsx("meshBasicMaterial", {
          color: o
        })]
      })]
    }), r && t.jsx(y, {
      at: [0, .31, .02],
      children: s
    })]
  });
}
function ct({
  points: e,
  color: s,
  opacity: r = 1
}) {
  const o = j.useMemo(() => {
    const a = new Xe();
    return a.setAttribute("position", new re(e, 3)), a;
  }, [e]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsx("lineSegments", {
    geometry: o,
    children: t.jsx("lineBasicMaterial", {
      color: s,
      transparent: r < 1,
      opacity: r,
      depthWrite: !1
    })
  });
}
function vn({
  from: e,
  to: s,
  color: r = "#f4bf6e"
}) {
  const o = new I(...e),
    a = new I(...s),
    n = a.clone().sub(o),
    i = n.length(),
    l = o.clone().lerp(a, .5),
    c = new I(0, 1, 0),
    d = n.normalize(),
    u = a.clone().addScaledVector(d, -.1);
  return t.jsxs("group", {
    children: [t.jsxs("mesh", {
      position: l,
      onUpdate: h => h.quaternion.setFromUnitVectors(c, d),
      children: [t.jsx("cylinderGeometry", {
        args: [.016, .016, i, 8]
      }), t.jsx("meshBasicMaterial", {
        color: r
      })]
    }), t.jsxs("mesh", {
      position: u,
      onUpdate: h => h.quaternion.setFromUnitVectors(c, d),
      children: [t.jsx("coneGeometry", {
        args: [.063, .2, 12]
      }), t.jsx("meshBasicMaterial", {
        color: r
      })]
    })]
  });
}
const Ae = e => {
  const s = Math.sin(e * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};
function Ju() {
  const e = j.useMemo(() => [760, 75].map((s, r) => {
    const o = new Float32Array(s * 3),
      a = new Float32Array(s * 3),
      n = new B("#89b9e4"),
      i = new B("#f3d9b1"),
      l = new B();
    for (let c = 0; c < s; c++) {
      const d = c + r * 1400,
        u = Math.asin(2 * Ae(d + 17) - 1),
        h = Ae(d + 204) * 2 * Math.PI,
        m = 27 + Ae(d + 909) * 13;
      o.set([m * Math.cos(u) * Math.cos(h), m * Math.sin(u) + 2, m * Math.cos(u) * Math.sin(h)], c * 3), l.copy(n).lerp(i, Ae(d + 28)).multiplyScalar(.4 + Ae(d + 81) * .6).toArray(a, c * 3);
    }
    return {
      positions: o,
      colors: a
    };
  }), []);
  return t.jsx(t.Fragment, {
    children: e.map(({
      positions: s,
      colors: r
    }, o) => t.jsxs("points", {
      raycast: () => null,
      children: [t.jsxs("bufferGeometry", {
        children: [t.jsx("bufferAttribute", {
          attach: "attributes-position",
          args: [s, 3]
        }), t.jsx("bufferAttribute", {
          attach: "attributes-color",
          args: [r, 3]
        })]
      }), t.jsx("pointsMaterial", {
        vertexColors: !0,
        size: o ? .056 : .036,
        transparent: !0,
        opacity: o ? .72 : .46,
        sizeAttenuation: !0,
        depthWrite: !1,
        fog: !1
      })]
    }, o))
  });
}
const wm = -2.8;
const i8 = 2.38;
const l8 = new I(0, 1, 0);
const c8 = new I(0, 0, 1);
const Sm = Ql * Math.PI / 180;
const tc = `
varying vec2 surfaceUv;
varying vec3 sphereNormal, viewNormal, viewDirection, localView;
void main(){
  surfaceUv=uv;
  sphereNormal=normal;
  viewNormal=normalize(normalMatrix*normal);
  vec4 viewPosition=modelViewMatrix*vec4(position,1.0);
  viewDirection=-viewPosition.xyz;
  localView=vec3(dot(viewDirection,modelViewMatrix[0].xyz),
    dot(viewDirection,modelViewMatrix[1].xyz),dot(viewDirection,modelViewMatrix[2].xyz));
  gl_Position=projectionMatrix*viewPosition;
}`;
const d8 = `
uniform sampler2D surfaceMap;
uniform vec3 lightDirection;
uniform float naturalLight;
varying vec2 surfaceUv;
varying vec3 sphereNormal, viewNormal, viewDirection, localView;
float cloudNoise(vec3 p){
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  float a=dot(i,vec3(1.0,57.0,113.0));
  vec4 xy=fract(sin(a+vec4(0.0,1.0,57.0,58.0))*43758.5);
  vec4 zxy=fract(sin(a+113.0+vec4(0.0,1.0,57.0,58.0))*43758.5);
  return mix(mix(mix(xy.x,xy.y,f.x),mix(xy.z,xy.w,f.x),f.y),
             mix(mix(zxy.x,zxy.y,f.x),mix(zxy.z,zxy.w,f.x),f.y),f.z);
}
void main(){
  vec3 n=normalize(sphereNormal);
  vec3 map=texture2D(surfaceMap,surfaceUv).rgb;
  float incidence=dot(n,lightDirection);
  float sun=smoothstep(-0.034,0.075,incidence);
  float lit=.39+.76*pow(max(0.0,incidence),.63);
  float ocean=smoothstep(.008,.048,map.b-max(map.r,map.g))*(1.0-smoothstep(.04,.21,map.r));
  vec3 halfLight=normalize(lightDirection+normalize(localView)+vec3(.0001));
  float highlight=pow(max(0.0,dot(n,halfLight)),27.0)*ocean*sun*.19;
  float wind=cloudNoise(n*4.0+vec3(7.0,1.0,4.0))-.5;
  vec3 cloudsAt=n*vec3(8.0,15.0,8.0)+vec3(wind*2.6,wind*.55,-wind*1.8)+vec3(2.0,3.0,19.0);
  float wisps=.64*cloudNoise(cloudsAt)+.24*cloudNoise(cloudsAt*2.09)+.12*cloudNoise(cloudsAt*4.2);
  float clouds=smoothstep(.55,.81,wisps)*.27;
  vec3 dark=map*vec3(.08,.11,.17)+vec3(.002,.006,.015)+clouds*vec3(.01,.021,.035);
  vec3 day=mix(map*lit,vec3(.81,.89,1.0)*lit,clouds)+highlight*vec3(.81,.89,1.0);
  float rim=pow(1.0-clamp(dot(normalize(viewNormal),normalize(viewDirection)),0.0,1.0),4.2);
  vec3 globe=mix(map*.95,mix(dark,day,sun),naturalLight);
  vec3 haze=vec3(.07,.29,.65)*rim*(.20+.50*mix(1.0,sun,naturalLight));
  float terminator=incidence/.066;
  float twilight=exp(-terminator*terminator)*rim*naturalLight;
  haze+=vec3(.36,.14,.032)*twilight*.27;
  gl_FragColor=vec4(globe+haze,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const u8 = `
varying vec3 viewNormal, viewDirection;
void main(){
  float edge=pow(1.0-abs(dot(normalize(viewNormal),normalize(viewDirection))),4.0);
  gl_FragColor=vec4(.11,.43,.91,edge*.40);
  #include <colorspace_fragment>
}`;
const h8 = `
varying vec3 sphereNormal, viewNormal, viewDirection;
float solarNoise(vec3 p){
  vec3 i=floor(p),f=fract(p);
  f=f*f*(3.0-2.0*f);
  vec2 q=vec2(0.0,1.0);
  float a=dot(i,vec3(1.0,57.0,113.0));
  vec4 xy=fract(sin(a+vec4(0.0,1.0,57.0,58.0))*43758.5);
  vec4 zxy=fract(sin(a+113.0+vec4(0.0,1.0,57.0,58.0))*43758.5);
  return mix(mix(mix(xy.x,xy.y,f.x),mix(xy.z,xy.w,f.x),f.y),
             mix(mix(zxy.x,zxy.y,f.x),mix(zxy.z,zxy.w,f.x),f.y),f.z);
}
void main(){
  vec3 n=normalize(sphereNormal);
  float granule=solarNoise(n*49.0+vec3(23.0,9.0,13.0))-.5;
  float mottling=solarNoise(n*12.0+vec3(8.0,1.0,19.0))-.5;
  float center=abs(dot(normalize(viewNormal),normalize(viewDirection)));
  vec3 color=mix(vec3(.99,.34,.037),vec3(1.0,.82,.34),sqrt(center));
  gl_FragColor=vec4(color*(.93+.14*granule+.19*mottling),1.0);
  #include <colorspace_fragment>
}`;
function Gc({
  radius: e,
  light: s,
  daylit: r = !0,
  onClick: o
}) {
  const a = _c(qu),
    n = j.useRef(null);
  a.colorSpace = zt, a.anisotropy = 8;
  const i = j.useMemo(() => ({
    surfaceMap: {
      value: a
    },
    lightDirection: {
      value: new I()
    },
    naturalLight: {
      value: 1
    }
  }), [a]);
  return i.lightDirection.value.set(...s), i.naturalLight.value = r ? 1 : 0, t.jsxs(t.Fragment, {
    children: [t.jsxs("mesh", {
      ref: n,
      onClick: o ? l => {
        l.delta <= 5 && n.current && o(l, n.current);
      } : void 0,
      children: [t.jsx("sphereGeometry", {
        args: [e, 104, 68]
      }), t.jsx("shaderMaterial", {
        uniforms: i,
        vertexShader: tc,
        fragmentShader: d8
      })]
    }), t.jsxs("mesh", {
      raycast: () => null,
      children: [t.jsx("sphereGeometry", {
        args: [e * 1.027, 80, 50]
      }), t.jsx("shaderMaterial", {
        vertexShader: tc,
        fragmentShader: u8,
        side: Ic,
        blending: Iu,
        transparent: !0,
        depthWrite: !1
      })]
    })]
  });
}
function $x({
  at: e,
  size: s
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("mesh", {
      children: [t.jsx("sphereGeometry", {
        args: [s, 64, 40]
      }), t.jsx("shaderMaterial", {
        vertexShader: tc,
        fragmentShader: h8
      })]
    }), t.jsxs("mesh", {
      raycast: () => null,
      children: [t.jsx("sphereGeometry", {
        args: [s * 1.17, 52, 32]
      }), t.jsx("shaderMaterial", {
        vertexShader: tc,
        fragmentShader: `varying vec3 viewNormal, viewDirection; void main(){
      float a=pow(1.0-abs(dot(normalize(viewNormal),normalize(viewDirection))),2.7);
      gl_FragColor=vec4(1.0,.44,.09,a*.54);
      #include <colorspace_fragment>
    }`,
        side: Ic,
        blending: Iu,
        transparent: !0,
        depthWrite: !1
      })]
    })]
  });
}
const Uo = (e, s) => Array.from({
  length: e
}, (r, o) => [...s(o / e), ...s((o + 1) / e)]).flat();
function m8({
  radius: e,
  full: s
}) {
  const r = j.useMemo(() => {
    const o = e * 1.004;
    return {
      equator: Uo(120, a => Gs(0, a * 360, o)),
      tropics: [-Ql, Ql].flatMap(a => Uo(100, n => Gs(a, n * 360, o))),
      other: [-60, -30, 30, 60].flatMap(a => Uo(100, n => Gs(a, n * 360, o))).concat(Array.from({
        length: 12
      }, (a, n) => Uo(52, i => Gs(-90 + 180 * i, n * 30, o))).flat()),
      meridian: Uo(80, a => Gs(-90 + 180 * a, 0, o))
    };
  }, [e]);
  return t.jsxs(t.Fragment, {
    children: [s && t.jsx(ct, {
      points: r.other,
      color: "#b5d8ec",
      opacity: .42
    }), t.jsx(ct, {
      points: r.equator,
      color: "#8ee1ed",
      opacity: .9
    }), s ? t.jsx(ct, {
      points: r.meridian,
      color: "#ffda8e",
      opacity: .95
    }) : t.jsx(ct, {
      points: r.tropics,
      color: "#c2dbe9",
      opacity: .55
    })]
  });
}
function f8({
  lat: e,
  lon: s,
  radius: r
}) {
  const o = j.useMemo(() => ({
    latitude: Uo(96, a => Gs(e, a * 360, r + .016)),
    longitude: Uo(64, a => Gs(a * 180 - 90, s, r + .022))
  }), [e, s, r]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(ct, {
      points: o.latitude,
      color: "#7de8ec",
      opacity: .85
    }), t.jsx(ct, {
      points: o.longitude,
      color: "#ffd190",
      opacity: .86
    })]
  });
}
function x8({
  lat: e,
  lon: s
}) {
  const r = (s + 180) / 360 * 200,
    o = (90 - e) / 180 * 100;
  return t.jsxs(Cs, {
    title: "平面地图 · 同一坐标",
    children: [t.jsxs("div", {
      className: "geo-map",
      children: [t.jsx("img", {
        src: qu,
        alt: "等距圆柱投影世界地图"
      }), t.jsxs("svg", {
        viewBox: "0 0 200 100",
        "aria-hidden": "true",
        children: [t.jsx("path", {
          d: `M 0 ${o}H200`,
          stroke: "#83e9ed",
          strokeDasharray: "3 2",
          strokeWidth: ".7"
        }), t.jsx("path", {
          d: `M ${r} 0V100`,
          stroke: "#f8d79a",
          strokeDasharray: "3 2",
          strokeWidth: ".7"
        }), t.jsx("circle", {
          cx: r,
          cy: o,
          r: "3",
          fill: "#ffe4a8",
          stroke: "#161522"
        })]
      })]
    }), t.jsxs("small", {
      children: [Math.abs(e).toFixed(1), "°", e >= 0 ? " N" : " S", " · ", Math.abs(s).toFixed(1), "°", s >= 0 ? " E" : " W"]
    })]
  });
}
function D0({
  at: e,
  color: s = "#f7d596"
}) {
  return t.jsxs("mesh", {
    position: e,
    raycast: () => null,
    children: [t.jsx("sphereGeometry", {
      args: [.043, 16, 12]
    }), t.jsx("meshBasicMaterial", {
      color: s
    })]
  });
}
function p8({
  day: e,
  utc: s
}) {
  return t.jsxs(Cs, {
    title: "各地太阳时",
    children: [t.jsx("div", {
      className: "geo-cities",
      children: s0.map(r => {
        const o = $o(e, s, r.lat, r.lon);
        return t.jsxs("div", {
          children: [t.jsx("span", {
            children: r.name
          }), t.jsxs("output", {
            children: [L0(o.localTime), " · ", o.isDay ? "昼" : "夜"]
          })]
        }, r.name);
      })
    }), t.jsx("small", {
      children: "按经度换算的地方太阳时"
    })]
  });
}
function g8({
  day: e,
  lat: s,
  north: r
}) {
  const o = $o(e, qn, -s, 116.4).dayLength;
  return t.jsxs(Cs, {
    title: Md(e) + " · 两半球对照",
    children: [t.jsx("div", {
      className: "geo-daylength",
      children: [r, o].map((a, n) => t.jsxs("div", {
        children: [t.jsxs("div", {
          children: [t.jsxs("span", {
            children: [s, "°", n ? "S" : "N", " 昼长"]
          }), t.jsxs("output", {
            children: [a.toFixed(2), " h"]
          })]
        }), t.jsx("div", {
          className: "geo-daylength-track",
          children: t.jsx("span", {
            style: {
              width: `${a / 24 * 100}%`,
              background: n ? "#85cadc" : "#eac185"
            }
          })
        })]
      }, n))
    }), t.jsx("small", {
      children: "亮色为昼长，整条代表 24 小时"
    })]
  });
}
function j8({
  day: e,
  guides: s,
  drag: r,
  change: o
}) {
  const a = $o(e, 12, 0, 0).phase,
    n = h => [-2.12 * Math.cos(h), 0, 2.12 * Math.sin(h)],
    i = n(a),
    l = is(e, 1, 365, 415, "x", h => o("day", h), r),
    c = j.useMemo(() => Uo(150, h => n(h * Math.PI * 2)), []),
    d = j.useMemo(() => Array.from({
      length: 48
    }, (h, m) => {
      const f = m / 48 * Math.PI * 2,
        [x,, p] = n(f),
        g = m % 12 === 0 ? 1.1 : 1.045;
      return [x, 0, p, x * g, 0, p * g];
    }).flat(), []),
    u = new I(...i).negate().normalize().applyAxisAngle(c8, Sm).toArray();
  return t.jsxs("group", {
    position: [-2.57, 1.48, .02],
    children: [t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      raycast: () => null,
      children: [t.jsx("ringGeometry", {
        args: [2.09, 2.16, 120]
      }), t.jsx("meshBasicMaterial", {
        color: "#79bad6",
        transparent: !0,
        opacity: .2,
        depthWrite: !1,
        side: ae
      })]
    }), t.jsx(ct, {
      points: c,
      color: "#83afc6",
      opacity: .75
    }), t.jsx(ct, {
      points: d,
      color: "#79a9bc",
      opacity: .52
    }), t.jsx($x, {
      at: [0, 0, 0],
      size: .53
    }), [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2].map((h, m) => t.jsx(D0, {
      at: n(h),
      color: "#628da5"
    }, m)), t.jsxs("group", {
      position: i,
      rotation: [0, 0, -Sm],
      children: [t.jsx(Gc, {
        radius: .38,
        light: u
      }), t.jsx(ct, {
        points: [0, -.56, 0, 0, .56, 0],
        color: "#f6dd9a"
      })]
    }), t.jsx(Ss, {
      at: [i[0], .61, i[2]],
      label: "左右拖动日期",
      show: s,
      events: l,
      scale: .82
    }), s && t.jsx(y, {
      at: [0, -.42, 1.3],
      children: "公转轨道 · 地轴方向保持一致"
    })]
  });
}
function Ku({
  p: e,
  guides: s,
  drag: r,
  change: o,
  mode: a
}) {
  const n = a === "graticule",
    i = a === "seasons",
    l = s0[e.city] ?? s0[0],
    c = $o(e.day ?? yd, e.utc ?? qn, n || i ? e.lat : l.lat, n ? e.lon : l.lon),
    d = Gs(c.lat, c.lon),
    u = i ? [2.07, 2.47, 0] : [.4, 2.83, 0],
    h = n ? wm : i ? -2.92 : wm + (e.utc - 8.5) * Math.PI / 12,
    m = i ? 1.93 : i8,
    f = is(e.utc ?? 8.5, 0, 24, 465, "x", v => o("utc", v), r, .25),
    x = (v, M) => {
      v.stopPropagation();
      const S = M.worldToLocal(v.point.clone()),
        [P, A] = s8(S.x, S.y, S.z);
      o("lat", Math.round(P * 10) / 10, {
        lon: Math.round(A * 10) / 10
      });
    },
    p = new I(...d).applyAxisAngle(l8, h),
    g = new I(0, 1, 0).cross(p).normalize(),
    b = j.useMemo(() => {
      const v = new I(...d),
        M = new I(0, 1, 0).cross(v).normalize(),
        S = v.clone().cross(M);
      return Uo(160, P => M.clone().multiplyScalar(Math.cos(P * Math.PI * 2) * (m + .025)).addScaledVector(S, Math.sin(P * Math.PI * 2) * (m + .025)).toArray());
    }, [d[0], d[1], d[2], m]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Ju, {}), i && t.jsx(j8, {
      day: e.day,
      guides: s,
      drag: r,
      change: o
    }), t.jsxs("group", {
      position: u,
      children: [t.jsxs("group", {
        rotation: [0, h, 0],
        children: [t.jsx(Gc, {
          radius: m,
          light: d,
          daylit: !n,
          onClick: n ? x : void 0
        }), (s || n) && t.jsx(m8, {
          radius: m,
          full: n
        }), s && n && t.jsx(f8, {
          lat: e.lat,
          lon: e.lon,
          radius: m
        }), s && !n && t.jsx(ct, {
          points: b,
          color: "#7fb8db",
          opacity: .63
        }), !n && t.jsx(D0, {
          at: Gs(c.lat, c.lon, m + .05),
          color: "#f9c469"
        }), n ? t.jsx(D0, {
          at: Gs(e.lat, e.lon, m + .065)
        }) : i ? [e.lat, -e.lat].map((v, M) => t.jsx(D0, {
          at: Gs(v, 116.4, m + .06),
          color: M ? "#71d6f3" : "#ffe6a4"
        }, M)) : s0.map(({
          name: v,
          lat: M,
          lon: S
        }, P) => t.jsx(D0, {
          at: Gs(M, S, m + .055),
          color: e.city === P ? "#ffe4ac" : "#86dfff"
        }, v))]
      }), !i && !n && t.jsxs(t.Fragment, {
        children: [s && [-.56, 0, .56].map((v, M) => {
          const S = p.clone().multiplyScalar(4.24).addScaledVector(g, v),
            P = p.clone().multiplyScalar(2.64).addScaledVector(g, v);
          return t.jsx(vn, {
            from: S.toArray(),
            to: P.toArray()
          }, M);
        }), t.jsx(Ss, {
          at: [.5, -2.33, 1.18],
          label: "左右拖动自转时间",
          show: s,
          events: f
        })]
      }), s && n && t.jsx(y, {
        at: [-.58, -2.34, 1.4],
        children: "点击地球表面选点"
      })]
    }), s && (n ? t.jsx(x8, {
      lat: e.lat,
      lon: e.lon
    }) : i ? t.jsx(g8, {
      day: e.day,
      lat: e.lat,
      north: c.dayLength
    }) : t.jsx(p8, {
      day: yd,
      utc: e.utc
    }))]
  });
}
const mo = 128;
const Hx = new Uint8Array(mo * mo * 4);
for (let e = 0; e < mo; e++) for (let s = 0; s < mo; s++) {
  const r = s / mo * Math.PI * 2,
    o = e / mo * Math.PI * 2,
    a = Math.sin(11 * r + 7 * o) * Math.cos(8 * o - 9 * r),
    n = Math.sin(4 * o + .54 * Math.sin(3 * r) + .27 * Math.sin(7 * r - 2 * o)),
    i = Ae(s + e * mo) - .5,
    l = 128 + 32 * a + 24 * n + 45 * i;
  Hx.set([l, l, l, 255], (s + e * mo) * 4);
}
const Ns = new Jo(Hx, mo, mo, yo);
Ns.wrapS = Ns.wrapT = Yo;
Ns.magFilter = $t;
Ns.minFilter = Oi;
Ns.generateMipmaps = !0;
Ns.anisotropy = 4;
Ns.needsUpdate = !0;
function kn({
  width: e,
  depth: s,
  top: r = 0,
  thickness: o = .27,
  color: a = "#203745"
}) {
  const n = j.useMemo(() => Array.from({
      length: 31
    }, (l, c) => {
      const d = (c / 30 - .5) * (e - .36),
        u = r - .14,
        h = s / 2 + .004;
      return [d, u, h, d, u - (c % 5 === 0 ? .072 : .033), h];
    }).flat(), [e, s, r]),
    i = j.useMemo(() => [-e / 2 + .11, r - .075, s / 2 + .004, e / 2 - .11, r - .075, s / 2 + .004], [e, s, r]);
  return t.jsxs("group", {
    children: [t.jsx(Bt, {
      args: [e, o, s],
      radius: .06,
      smoothness: 3,
      position: [0, r - o / 2, 0],
      receiveShadow: !0,
      castShadow: !0,
      children: t.jsx("meshPhysicalMaterial", {
        color: a,
        metalness: .47,
        roughness: .34,
        clearcoat: .21
      })
    }), t.jsx(ct, {
      points: i,
      color: "#a4c5cb",
      opacity: .66
    }), t.jsx(ct, {
      points: n,
      color: "#a4c5cb",
      opacity: .55
    })]
  });
}
const jt = Zu.width / 2;
const bt = Zu.depth / 2;
const Un = e => .47 + (e - 110) / 338;
const ua = e => 3.05 + e / 2060;
const fi = Lc("hill");
const Q0 = Lc("sea");
const Uc = e => e.map(s => new B(s));
const M8 = Uc(["#253d2c", "#436b48", "#728752", "#9a9c69", "#a89c84", "#d7c9b1"]);
const w8 = Uc(["#27324b", "#345974", "#437b86", "#80aca3", "#c8bf99", "#71885c"]);
const Cm = Uc(["#362e2d", "#584232", "#75604d", "#aa8966", "#766c54"]);
const Pm = Uc(["#262d3e", "#383c4a", "#555a65", "#7e8986", "#667f83"]);
function km(e, s) {
  const r = Math.min(e.length - 1, Math.max(0, s * (e.length - 1))),
    o = Math.floor(r);
  return e[o].clone().lerp(e[Math.min(e.length - 1, o + 1)], r - o);
}
function S8(e) {
  const s = e ? Q0 : fi,
    {
      n: r,
      values: o
    } = s,
    a = e ? ua : Un,
    n = e ? w8 : M8,
    i = [],
    l = [],
    c = [],
    d = [];
  for (let x = 0; x <= r; x++) for (let p = 0; p <= r; p++) {
    const g = p / r * 2 - 1,
      b = x / r * 2 - 1,
      v = o[x * (r + 1) + p];
    i.push(g * jt, a(v), b * bt), d.push(g * 1.9, b * 1.5);
    const M = e ? (v + 6300) / 6650 : (v - 130) / 720,
      S = Math.sin(g * 19 + b * 7 + Math.sin(b * 17) * 1.2) * Math.cos(b * 15 - g * 5),
      P = 1 + .12 * S + .06 * Math.sin(g * 82 + b * 48) * Math.sin(b * 94 - g * 59) + .13 * (Ae(p + x * 91) - .5),
      A = Math.hypot(o[x * (r + 1) + Math.min(r, p + 1)] - v, o[Math.min(r, x + 1) * (r + 1) + p] - v),
      T = e ? Math.min(.39, A / 535) : Math.min(.62, A / 59) * (.7 + .3 * S),
      F = km(n, M).lerp(e ? Pm[2] : Cm[3], T);
    l.push(...F.multiplyScalar(P).toArray());
  }
  for (let x = 0; x < r; x++) for (let p = 0; p < r; p++) {
    const g = x * (r + 1) + p,
      b = g + 1,
      v = g + r + 1,
      M = v + 1;
    c.push(g, v, b, M, b, v);
  }
  const u = e ? -.14 : .02,
    h = [x => [x, 0], x => [r, x], x => [r - x, r], x => [0, r - x]],
    m = [0, .15, .32, .53, .72, .91, 1];
  for (const x of h) {
    const p = i.length / 3;
    for (let g = 0; g < m.length; g++) for (let b = 0; b <= r; b++) {
      const [v, M] = x(b),
        S = v / r * 2 - 1,
        P = M / r * 2 - 1,
        A = m[g],
        T = a(o[M * (r + 1) + v]),
        F = .028 * Math.sin(S * 9 + P * 8 + g) + .014 * Math.cos(S * 24 - P * 17);
      i.push(S * jt, u + (T - u) * A + F * Math.sin(Math.PI * A), P * bt), d.push(b / r * 3.7, (u + (T - u) * A) * .75), l.push(...km(e ? Pm : Cm, A + .11 * Math.sin(S * 13 - P * 16 + g)).multiplyScalar(.87 + .17 * Math.sin(S * 42 - P * 35 + g * 2)).toArray());
    }
    for (let g = 0; g < m.length - 1; g++) for (let b = 0; b < r; b++) {
      const v = p + g * (r + 1) + b,
        M = v + 1,
        S = v + r + 1,
        P = S + 1;
      c.push(v, S, M, M, S, P);
    }
  }
  const f = new Xe();
  return f.setAttribute("position", new re(i, 3)), f.setAttribute("color", new re(l, 3)), f.setAttribute("uv", new re(d, 2)), f.setIndex(c), f.computeVertexNormals(), f;
}
function Wx({
  sea: e
}) {
  const s = j.useMemo(() => S8(e), [e]);
  return j.useEffect(() => () => s.dispose(), [s]), t.jsxs(t.Fragment, {
    children: [t.jsx("mesh", {
      geometry: s,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        vertexColors: !0,
        roughness: .84,
        bumpMap: Ns,
        bumpScale: e ? .035 : .048,
        side: ae
      })
    }), t.jsx(kn, {
      width: jt * 2 + .25,
      depth: bt * 2 + .22,
      top: e ? -.13 : .025,
      thickness: e ? .245 : .32,
      color: e ? "#172f3d" : "#34413a"
    })]
  });
}
const Yx = (e, s, r) => e.map((o, a) => `${a === 0 ? "M" : "L"}${(a / (e.length - 1) * 192).toFixed(2)},${(75 - (o - s) / (r - s) * 67).toFixed(2)}`).join("");
const Xx = (e, s) => Array.from({
  length: 129
}, (r, o) => tn(e ? Q0 : fi, o / 64 - 1, s));
function vt(e, s) {
  const r = s.reduce((o, a) => o + a.seconds, 0);
  return {
    duration: r,
    sample(o) {
      let a = Math.max(0, Math.min(o, r));
      for (const [n, i] of s.entries()) {
        if (a >= i.seconds && n < s.length - 1) {
          a -= i.seconds;
          continue;
        }
        const l = Math.max(0, Math.min((a - .6) / (i.seconds - 1.6), 1)),
          c = l * l * (3 - 2 * l),
          d = {
            ...i.from
          };
        for (const [u, h] of Object.entries(i.to)) {
          const m = i.from[u],
            f = e[u];
          d[u] = Number((Math.round((m + (h - m) * c) / f) * f).toFixed(3));
        }
        return {
          parameters: d,
          caption: i.caption
        };
      }
      throw new Error("A demonstration needs at least one chapter");
    }
  };
}
const Xs = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const ll = (e, s, r) => ({
  key: e,
  label: s,
  min: 0,
  max: r.length - 1,
  step: 1,
  unit: "",
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const Ua = {
  environment: "geography",
  guideInitiallyExpanded: !1,
  source: e8
};
const _m = {
  camera: [3.6, 6.02, 10.75],
  target: [0, .77, 0]
};
const Om = {
  camera: [.72, 4.5, 9.5],
  target: [.08, 2.74, 0]
};
const sc = (e, s, r) => e === 0 ? "0°" : `${Math.abs(e).toFixed(1)}°${e >= 0 ? s : r}`;
const V8 = 4.24;
const Jx = 2.26;
const xi = .46;
const xs = V8;
const gr = Jx;
const pi = xi;
const Di = e => .32 * Math.sin((e - .3) * 1.86) + .17 * Math.sin((e - .3) * 3.63);
const Kx = new B("#846249");
const Y8 = new B("#40564a");
const X8 = new B("#667451");
const Ad = new B("#bd9a69");
const Qx = new B("#102e40");
const cl = (e, s, r, o, a, n) => Math.exp(-(((e - r) / a) ** 2 + ((s - o) / n) ** 2));
function Zo(e, s, r) {
  const o = e - Di(s);
  if (r && o <= 0) return pi;
  const a = .48 * cl(e, s, 2.72, -1.52, 1.22, 1.02) + .4 * cl(e, s, 3.49, -1.77, .68, .7) + .31 * cl(e, s, 1.72, -1.35, .77, .86) + (r ? 0 : .46 * cl(e, s, -2.4, -1.33, 1.13, 1.02)),
    n = .035 * (1 + Math.sin(e * 4.6 + s * 2.2) * Math.cos(s * 5.3 - e * 1.5));
  return pi + (r ? Math.min(o / .9, 1) : 1) * (a + n);
}
function Z8(e) {
  const s = new Ea(xs * 2, gr * 2, 112, 64).rotateX(-Math.PI / 2),
    r = s.getAttribute("position"),
    o = s.getAttribute("uv"),
    a = new Float32Array(r.count * 3),
    n = new B();
  for (let i = 0; i < r.count; i++) {
    const l = r.getX(i),
      c = r.getZ(i),
      d = Zo(l, c, e),
      u = l - Di(c);
    r.setY(i, d), o.setXY(i, (l + xs) * .43, (c + gr) * .48);
    const h = .48 + .23 * Math.sin(4.8 * l + 2.4 * c) * Math.cos(c * 5.2 - l * 1.2) + .19 * Ae(i + 919);
    n.copy(Y8).lerp(X8, h), n.lerp(Kx, Math.min(.66, Math.max(0, (d - pi - .14) * 1.3) + .12 * h)), e && n.lerp(Ad, Math.exp(-Math.abs(u) * 5) * .86), e && u < 0 && n.copy(Qx).lerp(Ad, .24 * Math.exp(u * 4)), n.toArray(a, i * 3);
  }
  return s.setAttribute("color", new _s(a, 3)), s.computeVertexNormals(), s;
}
function q8(e) {
  const s = [],
    r = [],
    o = [],
    a = [],
    n = new B(),
    i = [[-xs, gr, xs, gr], [xs, gr, xs, -gr], [xs, -gr, -xs, -gr], [-xs, -gr, -xs, gr]];
  for (const [c, d, u, h] of i) {
    const m = s.length / 3;
    for (let f = 0; f <= 64; f++) {
      const x = f / 64,
        p = c + (u - c) * x,
        g = d + (h - d) * x,
        b = Zo(p, g, e);
      for (const v of [0, .38, .73, 1]) s.push(p, .315 + v * (b - .315), g), o.push(x * 3, v * .7), n.copy(Kx).lerp(Ad, v * .35).multiplyScalar(.66 + v * .31 + .09 * Ae(f + 330)), e && p < Di(g) && n.lerp(Qx, v * .64), r.push(n.r, n.g, n.b);
      if (f > 0) for (let v = 0; v < 3; v++) {
        const M = m + (f - 1) * 4 + v,
          S = M + 4;
        a.push(M, S, M + 1, S, S + 1, M + 1);
      }
    }
  }
  const l = new Xe();
  return l.setAttribute("position", new _s(Float32Array.from(s), 3)), l.setAttribute("color", new _s(Float32Array.from(r), 3)), l.setAttribute("uv", new _s(Float32Array.from(o), 2)), l.setIndex(a), l.computeVertexNormals(), l;
}
const J8 = `
varying vec2 waterUv;
varying vec3 waterPosition;
void main(){
  waterUv=uv;
  waterPosition=(modelMatrix*vec4(position,1.0)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(waterPosition,1.0);
}`;
const K8 = `
uniform float seconds;
uniform float sun;
varying vec2 waterUv;
varying vec3 waterPosition;
void main(){
  vec2 p=waterPosition.xz;
  float swell=sin(p.y*2.1+p.x*1.5)+.44*sin(p.x*4.4-p.y*3.1);
  float a=sin(p.x*18.0+p.y*5.1+swell*3.6+seconds*1.3);
  float b=sin(p.x*38.0-p.y*14.0+swell*5.4-seconds*.9);
  float c=sin(p.x*20.0+p.y*29.0+sin(p.x*8.1-p.y*3.9)*2.0+seconds*.8);
  vec3 n=normalize(vec3(a*.067+b*.024,1.0,c*.032+b*.022));
  vec3 view=normalize(cameraPosition-waterPosition);
  vec3 sunRay=normalize(vec3(-.52,.78,.35));
  float glint=pow(max(dot(n,normalize(sunRay+view)),0.0),27.0);
  float fresnel=pow(1.0-max(dot(view,n),0.0),3.0);
  float nearShore=pow(waterUv.x,5.0);
  vec3 color=mix(vec3(.009,.055,.092),vec3(.041,.24,.234),nearShore);
  color=color*(.88+.046*a+.023*b+.044*swell)*(.40+.60*sun);
  color+=vec3(.09,.19,.24)*fresnel*(.64+.36*sun);
  color+=vec3(.34,.42,.40)*glint*(.21+.79*sun);
  float foam=pow(waterUv.x,39.0)*smoothstep(.36,.83,.56+.19*a+.12*b);
  color=mix(color,vec3(.43,.60,.55),foam*.39);
  gl_FragColor=vec4(color,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function Q8({
  time: e,
  daylight: s
}) {
  const r = j.useMemo(() => {
      const a = new Ea(xs, gr * 2, 16, 64).rotateX(-Math.PI / 2),
        n = a.getAttribute("position");
      for (let i = 0; i < n.count; i++) {
        const l = n.getZ(i),
          c = (n.getX(i) + xs / 2) / xs;
        n.setXYZ(i, -xs + (xs + Di(l)) * c, pi + .012, l);
      }
      return a;
    }, []),
    o = j.useMemo(() => ({
      seconds: {
        value: 0
      },
      sun: {
        value: 1
      }
    }), []);
  return o.sun.value = s, j.useEffect(() => () => r.dispose(), [r]), oe(() => {
    o.seconds.value = e.current;
  }), t.jsx("mesh", {
    geometry: r,
    raycast: () => null,
    children: t.jsx("shaderMaterial", {
      uniforms: o,
      vertexShader: J8,
      fragmentShader: K8
    })
  });
}
function e6({
  coast: e
}) {
  const s = j.useRef(null);
  return j.useEffect(() => {
    const r = s.current;
    if (!r) return;
    const o = new Hr(),
      a = new B(),
      n = new B("#314e3e"),
      i = new B("#5b6d48");
    let l = 0;
    for (let c = 0; c < 420; c++) {
      const d = (Ae(c + 1101) * 2 - 1) * (xs - .12),
        u = -gr + .13 + Ae(c + 375) * 3.12;
      if (e && d < Di(u) + .42) continue;
      const h = Zo(d, u, e),
        m = .4 + .3 * Math.sin(d * 2.25 + u * 2.9) * Math.cos(u * 1.7 - d);
      if (h < pi + .095 || Ae(c + 853) > m) continue;
      const f = .56 + Ae(c + 615) * .77;
      o.position.set(d, h + .069 * f, u), o.scale.set(f * (.8 + .28 * Ae(c + 81)), f * (.91 + .45 * Ae(c + 541)), f), o.rotation.y = Ae(c + 1258) * 6.28, o.updateMatrix(), r.setMatrixAt(l, o.matrix), r.setColorAt(l, a.copy(n).lerp(i, Ae(c + 510))), l++;
    }
    r.count = l, r.instanceMatrix.needsUpdate = !0, r.instanceColor && (r.instanceColor.needsUpdate = !0);
  }, [e]), t.jsxs("instancedMesh", {
    ref: s,
    args: [void 0, void 0, 420],
    castShadow: !0,
    frustumCulled: !1,
    raycast: () => null,
    children: [t.jsx("icosahedronGeometry", {
      args: [.105, 1]
    }), t.jsx("meshStandardMaterial", {
      roughness: .96
    })]
  });
}
function ep({
  time: e,
  coast: s = !1,
  daylight: r = 1
}) {
  const o = j.useMemo(() => Z8(s), [s]),
    a = j.useMemo(() => q8(s), [s]),
    n = j.useMemo(() => new B(), []);
  return n.setRGB(.55 + .45 * r, .63 + .37 * r, .76 + .24 * r), j.useEffect(() => () => {
    o.dispose(), a.dispose();
  }, [o, a]), t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.74,
      depth: 4.79,
      top: .315,
      thickness: .43,
      color: "#344450"
    }), t.jsx("mesh", {
      geometry: o,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        color: n,
        vertexColors: !0,
        bumpMap: Ns,
        bumpScale: .058,
        roughness: .92
      })
    }), t.jsx("mesh", {
      geometry: a,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        vertexColors: !0,
        bumpMap: Ns,
        bumpScale: .032,
        roughness: .9
      })
    }), s && t.jsx(Q8, {
      time: e,
      daylight: r
    }), t.jsx(e6, {
      coast: s
    })]
  });
}
const tp = "#f6c894";
const sp = "#8bd4f6";
function rp({
  path: e,
  color: s,
  time: r,
  phase: o = 0,
  accent: a = !0,
  strength: n = 1
}) {
  const i = j.useRef(null),
    l = j.useMemo(() => new ot(e.map(f => new I(...f))), [e]),
    c = j.useMemo(() => l.getPoints(44), [l]),
    [d, u, h] = j.useMemo(() => [new Hr(), new I(0, 1, 0), new I()], []),
    m = a ? 5 : 3;
  return oe(() => {
    const f = i.current;
    if (f) {
      for (let x = 0; x < m; x++) {
        const p = (x / m + r.current * (.16 + .09 * n) + o) % 1;
        l.getPointAt(p, d.position), l.getTangentAt(p, h), d.quaternion.setFromUnitVectors(u, h);
        const g = .37 + .63 * Math.sin(Math.PI * p);
        d.scale.set(.68 * g, (a ? 3.85 : 2.75) * g, .68 * g), d.updateMatrix(), f.setMatrixAt(x, d.matrix);
      }
      f.instanceMatrix.needsUpdate = !0;
    }
  }), t.jsxs(t.Fragment, {
    children: [t.jsx(q, {
      points: c,
      color: s,
      lineWidth: a ? 1.9 : 1,
      transparent: !0,
      opacity: (a ? .58 : .23) * n,
      depthWrite: !1
    }), a && t.jsx(vn, {
      from: l.getPointAt(.83).toArray(),
      to: l.getPointAt(.99).toArray(),
      color: s
    }), t.jsxs("instancedMesh", {
      ref: i,
      args: [void 0, void 0, m],
      frustumCulled: !1,
      raycast: () => null,
      children: [t.jsx("sphereGeometry", {
        args: [.026, 8, 6]
      }), t.jsx("meshBasicMaterial", {
        color: s,
        transparent: !0,
        opacity: (a ? .94 : .4) * n,
        depthWrite: !1
      })]
    })]
  });
}
const g1 = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const j1 = (e, s, r) => ({
  key: e,
  label: s,
  min: 0,
  max: r.length - 1,
  step: 1,
  unit: "",
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const b1 = {
  environment: "geography",
  guideInitiallyExpanded: !1,
  camera: [2.12, 5.5, 11.65],
  target: [.04, 1.39, 0]
};
const Qu = e => Math.max(0, Math.min(1, e));
const pr = 4.14;
const Et = 2.25;
function yn(e, s, r = 0) {
  const o = Math.floor(e),
    a = Math.floor(s),
    n = e - o,
    i = s - a,
    l = n * n * (3 - 2 * n),
    c = i * i * (3 - 2 * i),
    d = (m, f) => {
      const x = Math.imul(m + r, 1836311903) ^ Math.imul(f - r, 2971215073);
      return (Math.imul(x ^ x >>> 13, 1597334677) >>> 0) / 4294967296 - .5;
    },
    u = d(o, a) * (1 - l) + d(o + 1, a) * l,
    h = d(o, a + 1) * (1 - l) + d(o + 1, a + 1) * l;
  return u * (1 - c) + h * c;
}
const M6 = new I(0, 1, 0);
function bi({
  routes: e,
  time: s,
  scale: r = 1
}) {
  const o = j.useRef(null),
    a = j.useMemo(() => new Hr(), []),
    n = j.useMemo(() => e.map(({
      points: l,
      ...c
    }) => {
      const d = new ot(l.map(h => new I(...h))),
        u = d.getSpacedPoints(50);
      return {
        ...c,
        samples: u,
        head: d.getPointAt(.66),
        orientation: new ys().setFromUnitVectors(M6, d.getTangentAt(.66))
      };
    }), [e]),
    i = 4;
  return j.useLayoutEffect(() => {
    const l = o.current;
    if (!l) return;
    const c = new B();
    n.forEach(({
      color: d,
      opacity: u = 1
    }, h) => {
      c.set(d).multiplyScalar(.42 + .58 * u);
      for (let m = 0; m < i; m++) l.setColorAt(h * i + m, c);
    }), l.instanceColor && (l.instanceColor.needsUpdate = !0);
  }, [n]), oe(() => {
    const l = o.current;
    l && (n.forEach(({
      samples: c,
      speed: d = .19
    }, u) => {
      for (let h = 0; h < i; h++) {
        const m = (s.current * d + h / i + u * .127) % 1,
          f = m * (c.length - 1),
          x = Math.min(c.length - 2, Math.floor(f));
        a.position.copy(c[x]).lerp(c[x + 1], f - x);
        const p = c[x],
          g = c[x + 1];
        a.lookAt(g);
        const b = Math.min(1, m * 11, (1 - m) * 11);
        a.scale.set(r * b, r * b, r * b * 2.8), p.distanceToSquared(g) < 1e-8 && a.scale.setScalar(0), a.updateMatrix(), l.setMatrixAt(u * i + h, a.matrix);
      }
    }), l.instanceMatrix.needsUpdate = !0);
  }), t.jsxs(t.Fragment, {
    children: [n.map(({
      samples: l,
      color: c,
      opacity: d = .65,
      head: u,
      orientation: h,
      arrows: m = !0
    }, f) => t.jsxs("group", {
      children: [t.jsx(q, {
        points: l,
        color: c,
        lineWidth: (m ? 1.7 : 1.05) * r,
        transparent: !0,
        opacity: d,
        depthWrite: !1
      }), m && t.jsxs("mesh", {
        position: u,
        quaternion: h,
        scale: r,
        raycast: () => null,
        children: [t.jsx("coneGeometry", {
          args: [.055, .165, 9]
        }), t.jsx("meshBasicMaterial", {
          color: c,
          transparent: !0,
          opacity: Math.min(1, d + .28),
          depthWrite: !1
        })]
      })]
    }, f)), n.length > 0 && t.jsxs("instancedMesh", {
      ref: o,
      args: [void 0, void 0, n.length * i],
      frustumCulled: !1,
      raycast: () => null,
      children: [t.jsx("sphereGeometry", {
        args: [.024, 8, 6]
      }), t.jsx("meshBasicMaterial", {
        toneMapped: !1
      })]
    })]
  });
}
const oc = Math.PI / 180;
const th = Math.PI * 2;
const P6 = __resolvePublicAsset("/geography/lroc-color.jpg");
const k6 = __resolvePublicAsset("/geography/lola-relief.jpg");
const A6 = `
varying vec3 spherePoint;
varying vec2 discUv;
void main(){
  spherePoint=normalize(position);discUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}
`;
const F6 = `
uniform sampler2D albedo;
uniform sampler2D relief;
uniform vec3 sun;
uniform float observerDisc;
varying vec3 spherePoint;
varying vec2 discUv;
void main(){
  vec3 n=normalize(spherePoint);
  if(observerDisc>.5){
    vec2 disk=discUv*2.0-1.0;
    float radius=dot(disk,disk);
    if(radius>1.0)discard;
    n=vec3(disk,sqrt(1.0-radius));
  }
  vec2 uv=vec2(.5+atan(n.x,n.z)/6.283185,.5+asin(clamp(n.y,-1.0,1.0))/3.141593);
  float dx=texture2D(relief,uv+vec2(.00145,0)).r-texture2D(relief,uv-vec2(.00145,0)).r;
  float dy=texture2D(relief,uv+vec2(0,.0019)).r-texture2D(relief,uv-vec2(0,.0019)).r;
  vec3 east=normalize(vec3(n.z,0.0,-n.x)+vec3(.0001,0.0,0.0));
  vec3 north=cross(n,east);
  float incidence=max(0.0,dot(normalize(n-east*dx*2.6-north*dy*2.6),sun));
  float lit=smoothstep(-.008,.010,dot(n,sun));
  vec3 stone=texture2D(albedo,uv).rgb;
  vec3 earthshine=stone*vec3(.027,.035,.049)+vec3(.0011,.0017,.0035);
  vec3 exposed=stone*(.30+1.33*pow(incidence,.57));
  gl_FragColor=vec4(mix(earthshine,exposed,lit),1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function Vm({
  radius: e,
  light: s,
  observer: r = !1
}) {
  const [o, a] = _c([P6, k6]);
  o.colorSpace = zt;
  const n = j.useMemo(() => ({
    albedo: {
      value: o
    },
    relief: {
      value: a
    },
    sun: {
      value: new I()
    },
    observerDisc: {
      value: r ? 1 : 0
    }
  }), [o, a, r]);
  return n.sun.value.set(...s), t.jsxs("mesh", {
    children: [r ? t.jsx("planeGeometry", {
      args: [e * 2, e * 2]
    }) : t.jsx("sphereGeometry", {
      args: [e, 84, 54]
    }), t.jsx("shaderMaterial", {
      uniforms: n,
      vertexShader: A6,
      fragmentShader: F6
    })]
  });
}
const ic = .25;
const cp = [-3.52, .41, 2.52, 3.52, .41, 2.52];
const Ur = (e, s) => Array.from({
  length: e + 1
}, (r, o) => s(o / e));
const y1 = ["#544638", "#75634d", "#a78b60", "#675c40"].map(e => new B(e));
const l0 = (e, s) => yn(e * 6.2, s * 5.6, 9) + .43 * yn(e * 18.2, s * 16.9, 72);
function Y6(e, s) {
  const r = [],
    o = [],
    a = [],
    n = [],
    i = new B(),
    l = (u, h, m, f, x = !1) => {
      const p = r.length / 3;
      for (let g = 0; g <= h; g++) for (let b = 0; b <= u; b++) {
        const v = b / u,
          M = g / h,
          S = m(v, M);
        if (r.push(...S), f(S, v, M), o.push(i.r, i.g, i.b), a.push(v * 3.6, M * 1.7), b && g) {
          const P = p + g * (u + 1) + b,
            A = P - u - 1,
            T = A - 1,
            F = P - 1;
          n.push(...(x ? [T, A, F, A, P, F] : [T, F, A, A, F, P]));
        }
      }
    };
  l(94, 64, (u, h) => {
    const m = (2 * u - 1) * pr,
      f = (2 * h - 1) * Et;
    return [m, e(m, f), f];
  }, ([u,, h]) => s(u, h, i));
  const c = [[-pr, Et, pr, Et], [pr, Et, pr, -Et], [pr, -Et, -pr, -Et], [-pr, -Et, -pr, Et]];
  for (const [u, h, m, f] of c) for (let x = 0; x < y1.length; x++) l(60, 4, (p, g) => {
    const b = u + (m - u) * p,
      v = h + (f - h) * p,
      M = (x + g) / y1.length,
      S = M + .035 * Math.sin(b * 1.6 + v * 3.6) * Math.sin(Math.PI * M);
    return [b, ic + (e(b, v) - ic) * S, v];
  }, ([p,, g], b, v) => i.copy(y1[x]).multiplyScalar(.82 + .16 * v + .17 * l0(p, g) + .04 * Ae(Math.round(b * 801))), !0);
  const d = new Xe();
  return d.setAttribute("position", new re(r, 3)), d.setAttribute("color", new re(o, 3)), d.setAttribute("uv", new re(a, 2)), d.setIndex(n), d.computeVertexNormals(), d;
}
function hp({
  height: e,
  shade: s
}) {
  const r = j.useMemo(() => Y6(e, s), [e, s]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.64,
      depth: 4.86,
      top: ic,
      thickness: .42,
      color: "#344650"
    }), t.jsx("mesh", {
      geometry: r,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        vertexColors: !0,
        bumpMap: Ns,
        bumpScale: .051,
        roughness: .93,
        side: ae
      })
    })]
  });
}
const X6 = `
varying vec2 channelUv;
varying vec3 channelPos;
void main(){
  channelUv=uv;channelPos=(modelMatrix*vec4(position,1.0)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(channelPos,1.0);
}`;
const Z6 = `
uniform vec3 tint;
uniform float seconds;
varying vec2 channelUv;
varying vec3 channelPos;
void main(){
  float banks=sin(channelUv.x*3.141593);
  float detail=sin(channelUv.y*83.0-seconds*5.1+channelUv.x*3.2+sin(channelUv.y*29.0)*1.8);
  float wind=sin(channelUv.y*51.0-seconds*3.4-channelUv.x*8.0);
  vec3 n=normalize(vec3(wind*.10,1.0,detail*.09));
  vec3 view=normalize(cameraPosition-channelPos);
  float sheen=pow(max(dot(n,normalize(view+vec3(-.33,.90,.28))),0.0),24.0);
  vec3 color=tint*(.58+.55*banks+.15*detail)+vec3(.11,.21,.24)*sheen*(.45+.55*banks);
  gl_FragColor=vec4(color,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function mp({
  points: e,
  height: s,
  time: r,
  tint: o = "#458d98"
}) {
  const a = j.useMemo(() => {
      const i = [],
        l = [],
        c = [];
      e.forEach(({
        x: u,
        z: h,
        radius: m
      }, f) => {
        for (const x of [-1, 1]) {
          const p = u + m * x;
          i.push(p, s(p, h) + .025, h), l.push(x === -1 ? 0 : 1, f / (e.length - 1));
        }
        if (f) {
          const x = f * 2;
          c.push(x - 2, x, x - 1, x - 1, x, x + 1);
        }
      });
      const d = new Xe();
      return d.setAttribute("position", new re(i, 3)), d.setAttribute("uv", new re(l, 2)), d.setIndex(c), d.computeVertexNormals(), d;
    }, [e, s]),
    n = j.useMemo(() => ({
      tint: {
        value: new B(o)
      },
      seconds: {
        value: 0
      }
    }), [o]);
  return j.useEffect(() => () => a.dispose(), [a]), oe(() => {
    n.seconds.value = r.current;
  }), t.jsx("mesh", {
    geometry: a,
    raycast: () => null,
    children: t.jsx("shaderMaterial", {
      uniforms: n,
      vertexShader: X6,
      fragmentShader: Z6,
      side: ae
    })
  });
}
const C0 = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const P0 = (e, s, r) => ({
  key: e,
  label: s,
  min: 0,
  max: r.length - 1,
  step: 1,
  unit: "",
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const k0 = {
  environment: "geography",
  guideInitiallyExpanded: !1
};
const S1 = e => e + "%";
const Kr = "https://openstax.org/books/university-physics-volume-";
const go = 9.81;
const G0 = (e, s) => e * s * s / 2;
const $c = (e, s) => e * s * s / 2;
const xp = 10;
const pp = .09;
function gp(e, s) {
  const r = Math.PI * e / s,
    o = r * pp,
    a = o === 0 ? 1 : (Math.sin(o) / o) ** 2;
  return Math.cos(r) ** 2 * a;
}
const Br = "#5ab9d5";
const Rs = "#f6ba72";
const Hc = "#bdcbd1";
const e2 = "#22282c";
const hb = .76;
const un = 2 * Math.PI;
function Co({
  children: e,
  width: s = 7.6,
  depth: r = 3.4
}) {
  return t.jsxs("group", {
    position: [0, hb, 0],
    children: [t.jsx(Me, {
      width: s,
      depth: r
    }), e]
  });
}
function J({
  at: e = [0, 0, 0],
  size: s,
  color: r = Hc,
  metal: o = .72,
  rough: a = .29,
  radius: n = .035,
  rotation: i = [0, 0, 0]
}) {
  return t.jsx(Bt, {
    position: e,
    rotation: i,
    args: s,
    radius: Math.min(n, ...s.map(l => l * .32)),
    smoothness: 3,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshPhysicalMaterial", {
      color: r,
      metalness: o,
      roughness: a,
      clearcoat: o < .4 ? .18 : .05
    })
  });
}
function kt({
  at: e,
  radius: s,
  length: r,
  color: o = Hc,
  rotation: a,
  metal: n = .72
}) {
  return t.jsxs("mesh", {
    position: e,
    rotation: a,
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("cylinderGeometry", {
      args: [s, s, r, 32]
    }), t.jsx("meshStandardMaterial", {
      color: o,
      metalness: n,
      roughness: .29
    })]
  });
}
function Ls({
  at: e,
  front: s = !1
}) {
  return t.jsxs("group", {
    position: e,
    rotation: s ? [Math.PI / 2, 0, 0] : [0, 0, 0],
    children: [t.jsxs("mesh", {
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.038, .043, .028, 6]
      }), t.jsx("meshStandardMaterial", {
        color: "#bac5c7",
        roughness: .34,
        metalness: .86
      })]
    }), t.jsx(J, {
      at: [0, .016, 0],
      size: [.048, .004, .008],
      color: "#343f44"
    })]
  });
}
function rh({
  at: e,
  color: s = "#2b3a43",
  radius: r = .18,
  axis: o = "y",
  index: a = 0
}) {
  return t.jsxs("group", {
    position: e,
    rotation: o === "z" ? [Math.PI / 2, 0, 0] : [0, 0, 0],
    children: [t.jsx(kt, {
      at: [0, 0, 0],
      radius: r,
      length: .12,
      color: s,
      metal: .3
    }), t.jsx(kt, {
      at: [0, .063, 0],
      radius: r * .79,
      length: .014,
      color: "#8c9899"
    }), Array.from({
      length: 12
    }, (n, i) => t.jsx("group", {
      rotation: [0, i * un / 12, 0],
      children: t.jsx(J, {
        at: [r, .006, 0],
        size: [.022, .098, .027],
        color: s,
        metal: .27
      })
    }, i)), t.jsx("group", {
      rotation: [0, a, 0],
      children: t.jsx(J, {
        at: [r * .52, .073, 0],
        size: [r * .5, .009, .022],
        color: "#f2d6a0",
        metal: .08
      })
    })]
  });
}
function qt({
  points: e,
  color: s = "#263642",
  radius: r = .027,
  metal: o = 0,
  segments: a = 28
}) {
  const n = j.useMemo(() => new ot(e.map(i => new I(...i))), [e]);
  return t.jsxs("mesh", {
    castShadow: !0,
    children: [t.jsx("tubeGeometry", {
      args: [n, a, r, 8, !1]
    }), t.jsx("meshStandardMaterial", {
      color: s,
      metalness: o,
      roughness: .36
    })]
  });
}
function Ts({
  at: e,
  size: s,
  lines: r,
  rotation: o,
  color: a = "#d9e6e4",
  background: n = "#1d303a",
  bright: i = !1
}) {
  const l = r.join(`
`),
    c = s[0] / s[1],
    d = j.useMemo(() => {
      const u = document.createElement("canvas");
      u.width = 768, u.height = Math.max(64, Math.round(u.width / c));
      const h = u.getContext("2d"),
        m = u.width,
        f = u.height,
        x = l.split(`
`);
      h.fillStyle = n, h.fillRect(0, 0, m, f), h.strokeStyle = i ? "#44645e" : "#67808a", h.lineWidth = 4, h.strokeRect(6, 6, m - 12, f - 12), h.textAlign = "center", h.textBaseline = "middle", h.fillStyle = a;
      for (const [g, b] of x.entries()) {
        const v = Math.min(f / (x.length + 1.2) * (g === 0 && x.length > 1 ? .68 : 1.13), 125);
        h.font = `${g === 0 ? 500 : 700} ${v}px ${i ? "Consolas, monospace" : "Arial, sans-serif"}`, h.fillText(b, m / 2, f * (g + 1) / (x.length + 1), m - 34);
      }
      const p = new es(u);
      return p.colorSpace = zt, p.anisotropy = 4, p;
    }, [l, c, a, n, i]);
  return j.useEffect(() => () => d.dispose(), [d]), t.jsxs("mesh", {
    position: e,
    rotation: o,
    children: [t.jsx("planeGeometry", {
      args: s
    }), t.jsx("meshBasicMaterial", {
      map: d,
      toneMapped: !1
    })]
  });
}
function $r({
  at: e,
  label: s,
  value: r,
  min: o,
  max: a,
  step: n,
  pixels: i = 300,
  axis: l = "x",
  onChange: c,
  drag: d,
  size: u = [.55, .55, .55],
  enabled: h = !0
}) {
  const m = is(r, o, a, i, l, c, d, n);
  return h ? t.jsxs("mesh", {
    position: e,
    name: s,
    ...m,
    children: [t.jsx("boxGeometry", {
      args: u
    }), t.jsx("meshBasicMaterial", {
      visible: !1
    })]
  }) : null;
}
function Po({
  title: e,
  axes: s,
  range: r,
  traces: o,
  children: a
}) {
  const [n, i, l, c] = r,
    d = h => 25 + (h - n) / (i - n) * 160,
    u = h => 85 - (h - l) / (c - l) * 65;
  return t.jsxs(Cs, {
    title: e,
    children: [t.jsxs("svg", {
      viewBox: "0 0 202 109",
      role: "img",
      "aria-label": s[1] + " 随 " + s[0] + " 的变化",
      children: [t.jsx("path", {
        d: "M25 20H185M25 36H185M25 53H185M25 69H185M25 85H185M25 20V85M65 20V85M105 20V85M145 20V85M185 20V85",
        stroke: "#35505b",
        strokeWidth: ".55",
        fill: "none"
      }), t.jsx("path", {
        d: "M25 17V85H188",
        stroke: "#a5bac2",
        strokeWidth: ".85",
        fill: "none"
      }), l < 0 && c > 0 && t.jsx("path", {
        d: `M25 ${u(0)}H185`,
        stroke: "#708c96",
        strokeWidth: ".65",
        strokeDasharray: "3 3"
      }), t.jsx("text", {
        x: "6",
        y: "13",
        fill: "#adbec5",
        fontSize: "9",
        children: s[1]
      }), t.jsx("text", {
        x: "25",
        y: "98",
        fill: "#adbec5",
        fontSize: "8",
        textAnchor: "middle",
        children: n
      }), t.jsx("text", {
        x: "25",
        y: "26",
        dx: "-3",
        fill: "#adbec5",
        fontSize: "7",
        textAnchor: "end",
        children: c
      }), t.jsx("text", {
        x: "185",
        y: "98",
        fill: "#adbec5",
        fontSize: "8",
        textAnchor: "middle",
        children: i
      }), t.jsx("text", {
        x: "105",
        y: "104",
        fill: "#adbec5",
        fontSize: "9",
        textAnchor: "middle",
        children: s[0]
      }), o.map(({
        points: h,
        color: m,
        dots: f,
        line: x
      }, p) => t.jsxs("g", {
        children: [x !== !1 && t.jsx("polyline", {
          points: h.map(([g, b]) => d(g) + "," + u(b)).join(" "),
          stroke: m,
          fill: "none",
          strokeWidth: "1.65"
        }), (f || h.length === 1) && h.map(([g, b], v) => t.jsx("circle", {
          cx: d(g),
          cy: u(b),
          r: v === h.length - 1 ? 2.9 : 1.85,
          fill: m
        }, v))]
      }, p))]
    }), a]
  });
}
const Ud = [0, 0, Math.PI / 2];
const A0 = [Math.PI / 2, 0, 0];
const Gi = [-Math.PI / 2, 0, 0];
const vi = e => Array.from({
  length: e
}, (s, r) => r);
const Bd = (e, s) => vi(e).map(s);
function oh({
  at: e = [0, .13, 0],
  angle: s = 0,
  children: r
}) {
  return t.jsxs("group", {
    position: e,
    rotation: [0, 0, -s],
    children: [t.jsx(J, {
      at: [0, .04, 0],
      size: [6.35, .16, .89],
      color: "#43525c"
    }), [-.286, .286].map(o => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [0, .127, o],
        size: [6.32, .065, .12],
        color: "#b5c2c7"
      }), t.jsx(J, {
        at: [0, .082, o * 1.39],
        size: [6.24, .039, .023],
        color: "#879ba4"
      })]
    }, o)), [-3.09, 3.09].map(o => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [o, .173, 0],
        size: [.13, .3, .89],
        color: "#243743",
        metal: .28
      }), t.jsx(Ls, {
        at: [o, .328, -.27]
      }), t.jsx(Ls, {
        at: [o, .328, .27]
      })]
    }, o)), r]
  });
}
function hc({
  x: e,
  color: s = Br,
  fan: r = !1,
  angle: o = 0,
  weights: a = 0,
  flag: n = !1,
  travel: i = 0
}) {
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsx(J, {
      at: [0, .397, 0],
      size: [.69, .19, .68],
      color: s,
      metal: .42
    }), t.jsx(J, {
      at: [0, .491, 0],
      size: [.63, .05, .62],
      color: "#909ea4"
    }), [-.235, .235].flatMap(l => [-.286, .286].map(c => t.jsxs("group", {
      position: [l, .285, c],
      rotation: [0, 0, -i / .125],
      children: [t.jsx(kt, {
        at: [0, 0, 0],
        radius: .125,
        length: .095,
        color: e2,
        rotation: A0,
        metal: .08
      }), t.jsx(kt, {
        at: [0, 0, c * .17],
        radius: .068,
        length: .025,
        rotation: A0
      }), [0, 1, 2].map(d => t.jsx(kt, {
        at: [.048 * Math.cos(d * un / 3), .048 * Math.sin(d * un / 3), c * .22],
        radius: .008,
        length: .009,
        color: "#44585f",
        rotation: A0
      }, d))]
    }, l + ":" + c))), [-1, 1].map(l => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [l * .37, .398, 0],
        size: [.055, .125, .46],
        color: e2,
        metal: .09
      }), t.jsx(Ls, {
        at: [l * .25, .52, .25]
      })]
    }, l)), vi(a).map(l => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [.12, .54 + l * .047, 0],
        size: [.27, .046, .4],
        color: "#ae946d",
        metal: .76
      }), t.jsx(J, {
        at: [.12, .554 + l * .047, .204],
        size: [.21, .009, .01],
        color: "#e4c38e"
      })]
    }, l)), n && t.jsx(J, {
      at: [0, .68, -.06],
      size: [.038, .33, .32],
      color: "#2f4149",
      metal: .22
    }), r && t.jsxs("group", {
      position: [-.15, .745, -.04],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx(J, {
        at: [0, 0, 0],
        size: [.48, .48, .22],
        color: "#2e3c44",
        metal: .43
      }), t.jsx(kt, {
        at: [0, 0, -.124],
        radius: .205,
        length: .022,
        color: "#111e25",
        rotation: A0,
        metal: .08
      }), t.jsxs("group", {
        position: [0, 0, -.14],
        rotation: [0, 0, o],
        children: [vi(5).map(l => t.jsx("group", {
          rotation: [0, 0, l * un / 5],
          children: t.jsx(J, {
            at: [.1, 0, 0],
            size: [.145, .062, .025],
            color: "#bbcbd0",
            rotation: [0, 0, .25]
          })
        }, l)), t.jsx(kt, {
          at: [0, 0, 0],
          radius: .058,
          length: .052,
          color: "#657880",
          rotation: A0
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, -.165],
        children: [t.jsx("torusGeometry", {
          args: [.19, .012, 10, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#97a7ad",
          metalness: .8,
          roughness: .27
        })]
      })]
    })]
  });
}
function mb({
  points: e,
  end: s
}) {
  return t.jsxs("group", {
    position: [0, 0, .48],
    children: [t.jsx(J, {
      at: [(s - 3.15) / 2, .222, 0],
      size: [s + 3.15, .018, .22],
      color: "#e2d1ac",
      metal: 0,
      rough: .88
    }), e.map((r, o) => t.jsxs("mesh", {
      position: [-2.7 + r * 4, .234, 0],
      rotation: Gi,
      children: [t.jsx("circleGeometry", {
        args: [.015, 12]
      }), t.jsx("meshBasicMaterial", {
        color: o === e.length - 1 ? "#9f392b" : "#292c29"
      })]
    }, o))]
  });
}
function $d({
  at: e,
  color: s = Hc,
  r = .098,
  metalness: o = .87
}) {
  return t.jsxs("mesh", {
    position: e,
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("sphereGeometry", {
      args: [r, 36, 24]
    }), t.jsx("meshPhysicalMaterial", {
      color: s,
      metalness: o,
      roughness: .21,
      clearcoat: .22
    })]
  });
}
function jp({
  at: e,
  size: s
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(J, {
      at: [0, .06, 0],
      size: [s[0], .12, s[2]],
      color: "#263d45",
      metal: .13,
      rough: .8
    }), [-1, 1].map(r => t.jsx(J, {
      at: [0, .122, r * (s[2] / 2 - .045)],
      size: [s[0] - .08, .012, .025],
      color: "#ba9458",
      metal: .23
    }, r))]
  });
}
const sr = -2.47;
const si = .098;
const Dl = {
  shot: -.38,
  drop: .64
};
function vb({
  height: e,
  ready: s
}) {
  const {
      shot: r,
      drop: o
    } = Dl,
    a = -3.2,
    n = e + .39;
  return t.jsxs(t.Fragment, {
    children: [t.jsx(J, {
      at: [a, .085, -.5],
      size: [.59, .17, .9],
      color: "#3a505a"
    }), t.jsx(k, {
      from: [a, .17, -.68],
      to: [a, n + .09, -.68],
      radius: .058
    }), t.jsx(J, {
      at: [a, n, -.68],
      size: [.22, .17, .24],
      color: "#6d8590"
    }), t.jsx(k, {
      from: [a, n, -.68],
      to: [a, n, o],
      radius: .045
    }), t.jsx(J, {
      at: [a, n, r],
      size: [.19, .13, .16],
      color: "#6d8590"
    }), t.jsx(k, {
      from: [a, n, r],
      to: [a, e + .13, r],
      radius: .033
    }), t.jsx(J, {
      at: [sr - .52, e, r],
      size: [.62, .3, .36],
      color: "#293e4b"
    }), t.jsx(kt, {
      at: [sr - .23, e, r],
      radius: .129,
      length: .23,
      color: "#8ca2ae",
      rotation: Ud
    }), t.jsx(kt, {
      at: [sr - .115, e, r],
      radius: .087,
      length: .016,
      color: "#273a45",
      rotation: Ud
    }), s && t.jsx(k, {
      from: [sr - .11, e, r],
      to: [sr - si, e, r],
      radius: .029,
      color: "#bb9760"
    }), t.jsx(Ls, {
      at: [sr - .56, e + .155, r]
    }), t.jsx(k, {
      from: [a, n, o],
      to: [sr, n, o],
      radius: .037
    }), t.jsx(J, {
      at: [sr - .16, e + .32, o],
      size: [.48, .16, .25],
      color: "#34515d"
    }), t.jsx(kt, {
      at: [sr, e + .205, o],
      radius: .088,
      length: 2 * (.205 - si),
      color: "#91aab4"
    }), t.jsx(Ls, {
      at: [sr - .19, e + .41, o]
    })]
  });
}
const bp = [Math.PI / 2, 0, 0];
const U0 = [0, 0, Math.PI / 2];
const t2 = [-Math.PI / 2, 0, 0];
const ba = "#a74c3f";
const Mn = "#253238";
const Wc = [-1, 1];
function wo({
  at: e,
  positive: s = !1,
  front: r = !1
}) {
  const o = r ? bp : [0, 0, 0];
  return t.jsxs("group", {
    position: e,
    rotation: o,
    children: [t.jsx(kt, {
      at: [0, 0, 0],
      radius: .083,
      length: .057,
      color: s ? ba : Mn,
      metal: .22
    }), t.jsx(kt, {
      at: [0, .034, 0],
      radius: .045,
      length: .023,
      color: "#c0ac86"
    }), t.jsx(kt, {
      at: [0, .048, 0],
      radius: .027,
      length: .012,
      color: "#323737",
      metal: .3
    })]
  });
}
function mc({
  x: e,
  z: s,
  name: r,
  value: o,
  polarity: a = !1
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(J, {
      at: [0, .37, 0],
      size: [1.28, .72, .63],
      color: "#344b54",
      metal: .35
    }), t.jsx(J, {
      at: [0, .47, .317],
      size: [1.13, .44, .036],
      color: "#283d43",
      metal: .3
    }), t.jsx(Ts, {
      at: [0, .489, .337],
      size: [1.05, .37],
      bright: !0,
      lines: [r, o]
    }), t.jsx(J, {
      at: [0, .148, .317],
      size: [1.16, .23, .035],
      color: "#73858a"
    }), t.jsx(wo, {
      at: [-.38, .151, .334],
      positive: a,
      front: !0
    }), t.jsx(wo, {
      at: [.38, .151, .334],
      positive: !a,
      front: !0
    }), t.jsx(Ls, {
      at: [-.51, .75, -.19]
    }), t.jsx(Ls, {
      at: [.51, .75, -.19]
    })]
  });
}
function vp({
  x: e,
  z: s,
  title: r,
  value: o
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(J, {
      at: [0, .25, 0],
      size: [1.25, .47, .78],
      color: "#3a505a",
      metal: .38
    }), t.jsx(J, {
      at: [0, .279, .39],
      size: [1.14, .31, .04],
      color: "#68828c"
    }), t.jsx(Ts, {
      at: [0, .283, .413],
      size: [1.03, .265],
      bright: !0,
      lines: [r, o]
    }), Wc.map(a => t.jsxs("group", {
      children: [t.jsx(wo, {
        at: [a * .42, .487, .18],
        positive: a === 1
      }), t.jsx(Ls, {
        at: [a * .5, .49, -.28]
      })]
    }, a)), t.jsx(J, {
      at: [0, .015, 0],
      size: [1.02, .045, .61],
      color: "#283137",
      metal: .12
    })]
  });
}
function yp({
  x: e,
  z: s,
  closed: r
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(J, {
      at: [0, .077, 0],
      size: [.9, .15, .54],
      color: "#5b5142",
      metal: .18
    }), Wc.map(o => t.jsxs("group", {
      children: [t.jsx(kt, {
        at: [o * .3, .215, 0],
        radius: .079,
        length: .14,
        color: "#ae9160"
      }), t.jsx(wo, {
        at: [o * .39, .155, .13],
        positive: o === 1
      })]
    }, o)), t.jsxs("group", {
      position: [-.3, .285, 0],
      rotation: [0, 0, r ? 0 : .67],
      children: [t.jsx(J, {
        at: [.3, 0, 0],
        size: [.65, .041, .086],
        color: "#cbad72"
      }), t.jsx(J, {
        at: [.47, .08, 0],
        size: [.22, .15, .14],
        color: "#494036",
        metal: .09
      })]
    })]
  });
}
function wb({
  load: e
}) {
  const o = 1.6500000000000001 + (e - 2) / 16 * .9;
  return t.jsxs("group", {
    children: [t.jsx(J, {
      at: [2.1, .072, -.94],
      size: [1.75, .14, .76],
      color: "#3b4e55"
    }), t.jsx(kt, {
      at: [2.1, .33, -.94],
      radius: .151,
      length: 1.21,
      color: "#828c7d",
      rotation: U0,
      metal: .11
    }), Array.from({
      length: 30
    }, (a, n) => t.jsxs("mesh", {
      position: [2.1 - .59 + n * .041, .33, -.94],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("torusGeometry", {
        args: [.154, .015, 7, 26]
      }), t.jsx("meshStandardMaterial", {
        color: "#a17c60",
        roughness: .37,
        metalness: .77
      })]
    }, n)), t.jsx(k, {
      from: [2.1 - .65, .6, -.94],
      to: [2.1 + .65, .6, -.94],
      radius: .035
    }), Wc.map(a => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [2.1 + a * .655, .383, -.94],
        size: [.13, .49, .39],
        color: "#91a1a6"
      }), t.jsx(Ls, {
        at: [2.1 + a * .65, .639, -.94]
      }), t.jsx(wo, {
        at: [2.1 + a * .63, .165, -.94 + .24],
        positive: a === 1
      })]
    }, a)), t.jsx(J, {
      at: [o, .615, -.94],
      size: [.16, .19, .19],
      color: "#b79762"
    }), t.jsx(J, {
      at: [o, .537, -.94 + .078],
      size: [.065, .19, .048],
      color: "#ad926a"
    }), t.jsx(rh, {
      at: [o, .758, -.94],
      color: "#38494c",
      radius: .115
    }), t.jsx(qt, {
      points: [[o, .618, -.94], [o, .81, -.94 - .3], [2.45, .38, -.94 - .5], [2.74, .211, -.94 + .24]],
      color: "#394245",
      radius: .021
    })]
  });
}
function s2({
  x: e,
  z: s,
  color: r = "#b79c72"
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(J, {
      at: [0, .148, 0],
      size: [.22, .13, .54],
      color: "#65757a"
    }), t.jsx(J, {
      at: [0, .258, 0],
      size: [.14, .1, .26],
      color: r
    }), t.jsx(rh, {
      at: [0, .34, 0],
      radius: .095,
      color: "#38515a"
    }), t.jsx(wo, {
      at: [0, .211, .19],
      positive: !0
    })]
  });
}
function Cb({
  diameter: e
}) {
  return t.jsxs("group", {
    position: [2.72, 0, 1.05],
    rotation: [0, .2, 0],
    children: [t.jsx(J, {
      at: [-.06, .055, 0],
      size: [1.56, .11, .9],
      color: "#405760"
    }), t.jsx("group", {
      position: [-.28, .227, -.02],
      rotation: t2,
      children: t.jsxs("mesh", {
        castShadow: !0,
        receiveShadow: !0,
        children: [t.jsx("torusGeometry", {
          args: [.288, .068, 12, 54, Math.PI * 1.48]
        }), t.jsx("meshStandardMaterial", {
          color: "#528a9a",
          roughness: .35,
          metalness: .63
        })]
      })
    }), t.jsx(kt, {
      at: [-.056, .23, .232],
      radius: .057,
      length: .19,
      rotation: U0
    }), t.jsx(kt, {
      at: [.075 + e * .04, .23, .232],
      radius: .046,
      length: .26,
      rotation: U0
    }), t.jsx(kt, {
      at: [.255 + e * .04, .23, .232],
      radius: .095,
      length: .19,
      color: "#8f9da0",
      rotation: U0
    }), t.jsx(kt, {
      at: [.39, .23, .232],
      radius: .069,
      length: .1,
      color: "#5d686b",
      rotation: U0
    }), t.jsx(Ts, {
      at: [-.06, .112, -.33],
      size: [1.07, .18],
      rotation: t2,
      lines: [e.toFixed(2) + " mm"]
    })]
  });
}
const Mp = .6;
const Bn = .99;
function Ab({
  turns: e
}) {
  const s = Math.round(e / 9);
  return t.jsxs("group", {
    position: [Mp, Bn, 0],
    children: [t.jsx(J, {
      at: [0, -.918, 0],
      size: [1.33, .14, 1.12],
      color: "#334d57"
    }), t.jsx(J, {
      at: [0, -.595, 0],
      size: [.81, .59, .55],
      color: "#48636b"
    }), t.jsxs("mesh", {
      rotation: [0, 0, Math.PI / 2],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.405, .405, .78, 48, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#50646a",
        metalness: .22,
        roughness: .37,
        side: 2
      })]
    }), Wc.map(r => t.jsxs("mesh", {
      position: [r * .407, 0, 0],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("torusGeometry", {
        args: [.43, .058, 14, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#546b74",
        metalness: .56,
        roughness: .28
      })]
    }, r)), Array.from({
      length: s
    }, (r, o) => t.jsxs("mesh", {
      position: [-.357 + o * .714 / (s - 1), 0, 0],
      rotation: [0, Math.PI / 2, 0],
      children: [t.jsx("torusGeometry", {
        args: [.426, .014, 8, 36]
      }), t.jsx("meshPhysicalMaterial", {
        color: o % 5 === 0 ? "#bc8761" : "#c78761",
        metalness: .86,
        roughness: .29
      })]
    }, o)), t.jsx(wo, {
      at: [-.42, -.88, .45]
    }), t.jsx(wo, {
      at: [.42, -.88, .45],
      positive: !0
    }), t.jsx(qt, {
      points: [[-.35, -.2, .38], [-.51, -.4, .44], [-.5, -.67, .54], [-.42, -.82, .45]],
      color: "#b87957",
      radius: .019
    }), t.jsx(qt, {
      points: [[.35, -.2, .38], [.51, -.4, .44], [.5, -.67, .54], [.42, -.82, .45]],
      color: "#b87957",
      radius: .019
    })]
  });
}
const qa = -.94;
const tr = .99;
const wp = 1.67;
const Sp = [0, -Math.PI / 2, 0];
const Eb = ["#ff554b", "#a9ff77", "#80afff"];
function k1({
  x: e
}) {
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsx(J, {
      at: [0, .14, 0],
      size: [.53, .19, .76],
      color: "#a08458"
    }), t.jsx(J, {
      at: [0, .24, 0],
      size: [.35, .047, .39],
      color: "#cfad78"
    }), t.jsx(k, {
      from: [0, .23, 0],
      to: [0, tr, 0],
      radius: .042,
      color: "#ad976d"
    }), t.jsx(rh, {
      at: [0, .17, .421],
      radius: .095,
      axis: "z",
      color: "#584d3b"
    }), t.jsx(Ls, {
      at: [.14, .244, -.245]
    })]
  });
}
function _b({
  separation: e
}) {
  const s = e * .95,
    r = s * pp,
    o = .62,
    a = o - (s + r) / 2;
  return t.jsxs("group", {
    position: [qa, tr, 0],
    rotation: Sp,
    children: [[-1, 1].map(n => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [n * (o - a / 2), 0, 0],
        size: [a, 1.18, .085],
        color: "#53616a"
      }), t.jsx(J, {
        at: [n * .653, 0, .002],
        size: [.085, 1.19, .114],
        color: "#b39c74"
      }), t.jsx(J, {
        at: [0, n * .468, .006],
        size: [1.24, .236, .092],
        color: "#5f6d73"
      }), t.jsx(Ls, {
        at: [n * .645, .43, .064],
        front: !0
      })]
    }, n)), t.jsx(J, {
      size: [s - r, .7, .08],
      color: "#53616a"
    }), t.jsx(Ts, {
      at: [0, -.457, .055],
      size: [.72, .155],
      lines: ["DOUBLE SLIT   /   " + e.toFixed(2) + " mm"]
    })]
  });
}
function Ob({
  spacing: e,
  color: s
}) {
  const r = j.useMemo(() => {
    const o = document.createElement("canvas");
    o.width = 512, o.height = 236;
    const a = o.getContext("2d"),
      n = a.createImageData(o.width, o.height),
      i = new B(Eb[s]).convertLinearToSRGB(),
      l = Array.from({
        length: o.width
      }, (d, u) => gp((2 * (u + .5) / o.width - 1) * xp, e));
    for (let d = 0; d < o.height; d++) {
      const u = Math.exp(-((d / o.height - .5) ** 2) * 17);
      for (let h = 0; h < o.width; h++) {
        const m = l[h] ** .62 * u,
          f = (h * 239 + d * 811 + h * d * 17) % 31 / 31 * 6,
          x = 4 * (d * o.width + h);
        n.data[x] = 13 + f + m * (40 + 215 * i.r), n.data[x + 1] = 19 + f + m * (29 + 199 * i.g), n.data[x + 2] = 25 + f + m * (20 + 190 * i.b), n.data[x + 3] = 255;
      }
    }
    a.putImageData(n, 0, 0);
    const c = new es(o);
    return c.colorSpace = zt, c.anisotropy = 4, c;
  }, [e, s]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsxs("mesh", {
    position: [0, 0, .075],
    children: [t.jsx("planeGeometry", {
      args: [wp, .83]
    }), t.jsx("meshBasicMaterial", {
      map: r,
      toneMapped: !1
    })]
  });
}
const nt = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const Gl = (e, s, r) => ({
  key: e,
  label: s,
  min: 0,
  max: r.length - 1,
  step: 1,
  unit: "",
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const xl = nt("progress", "观察进度", 0, 100, 2, "%");
const o2 = Gl("closed", "回路状态", ["断开", "闭合"]);
const A1 = e => e ? "闭合" : "断开";
const Y = (e, s = 3) => {
  const r = 10 ** s,
    o = Math.round((Math.abs(e) + Number.EPSILON) * r) / r;
  return (e < 0 && o ? -o : o).toFixed(s);
};
const Qr = (e, s, ...r) => ({
  title: e,
  value: s,
  details: r
});
const eo = {
  environment: "physics-lab",
  guideInitiallyExpanded: !1
};
function $n(e, s, r, o, a, n, i = 6) {
  return vt({
    [s]: a
  }, [{
    seconds: i,
    from: {
      ...e,
      [s]: r
    },
    to: {
      [s]: o
    },
    caption: n
  }]);
}
function pl(e) {
  return {
    positionField: "progress",
    create: s => $n(s, "progress", 0, 100, 2, e)
  };
}
const ah = j.createContext(null);
function Vc({
  children: e,
  width: s = 7.8,
  depth: r = 3.6,
  anatomy: o = !1
}) {
  const a = Gx(o);
  return t.jsxs(ah.Provider, {
    value: a,
    children: [!o && t.jsx(Vu, {
      width: s,
      depth: r
    }), " ", e]
  });
}
function Ra({
  children: e,
  bench: s = !1
}) {
  const r = Gx(!0);
  return t.jsxs(ah.Provider, {
    value: r,
    children: [s && t.jsx(Vu, {
      at: [0, -.075, 0],
      width: 9.1,
      depth: 4.5
    }), e]
  });
}
function me({
  geometry: e,
  kind: s = "vascular",
  onClick: r,
  transparent: o = !1,
  shadows: a = !0
}) {
  const n = j.useContext(ah);
  if (!n) throw new Error("BioMesh outside BioSpecimen");
  const i = o ? n.mesophyll : s in n ? n[s] : n.vascular;
  return t.jsx("mesh", {
    geometry: e,
    material: i,
    dispose: null,
    userData: {
      excludeJuniorAO: !a
    },
    castShadow: a && !o && (!("bone" in n) || !i.transparent),
    receiveShadow: a,
    onClick: r ? l => {
      l.stopPropagation(), r();
    } : void 0
  });
}
function Lt(e, s) {
  const r = j.useMemo(e, s);
  return j.useEffect(() => () => Object.values(r).forEach(o => o.dispose()), [r]), r;
}
function et({
  at: e = [0, 0, 0],
  rotation: s = 0,
  children: r
}) {
  const o = j.useRef(null),
    a = j.useRef({
      at: e,
      rotation: s
    });
  return oe((n, i) => {
    if (o.current) {
      for (let l = 0; l < 3; l++) o.current.position.setComponent(l, Ce.damp(o.current.position.getComponent(l), e[l], 13, Math.min(i, .05)));
      o.current.rotation.z = Ce.damp(o.current.rotation.z, s, 13, Math.min(i, .05));
    }
  }), t.jsx("group", {
    ref: o,
    position: a.current.at,
    rotation: [0, 0, a.current.rotation],
    children: r
  });
}
function bs({
  at: e,
  text: s,
  show: r
}) {
  return r ? t.jsx(y, {
    at: e,
    children: s
  }) : null;
}
function Cp(e) {
  const s = e.getIndex();
  if (s) for (let r = 0; r < s.count; r += 3) {
    const o = s.getX(r);
    s.setX(r, s.getX(r + 2)), s.setX(r + 2, o);
  } else for (const r of Object.values(e.attributes)) for (let o = 0; o < r.count; o += 3) for (let a = 0; a < r.itemSize; a++) {
    const n = r.array[o * r.itemSize + a];
    r.array[o * r.itemSize + a] = r.array[(o + 2) * r.itemSize + a], r.array[(o + 2) * r.itemSize + a] = n;
  }
  return e.computeVertexNormals(), e;
}
function vo(e, s, r, o, a = 0, n = 0, i = 56) {
  const l = Se(e, s, o, a, {
      cut: !0,
      box: n,
      detail: i
    }),
    c = l.clone(),
    d = l.getAttribute("position"),
    u = c.getAttribute("position");
  for (let v = 0; v < u.count; v++) u.setXYZ(v, ...s.map((M, S) => e[S] + (d.getComponent(v, S) - e[S]) * (1 - r / M)));
  Cp(c), ze(c, o, a + 3);
  const h = Math.max(12, Math.round(i * .65)),
    m = i + 1,
    f = [...Array.from({
      length: h + 1
    }, (v, M) => M * m), ...Array.from({
      length: h + 1
    }, (v, M) => (h - M) * m + i)],
    x = [],
    p = [],
    g = [];
  f.forEach((v, M) => {
    for (const S of [d, u]) x.push(S.getX(v), S.getY(v), S.getZ(v)), p.push(M / f.length, S === d ? 0 : 1);
    if (M < f.length - 1) {
      const S = M * 2;
      g.push(S, S + 1, S + 2, S + 2, S + 1, S + 3);
    }
  });
  const b = new Xe();
  return b.setAttribute("position", new re(x, 3)), b.setAttribute("uv", new re(p, 2)), b.setIndex(g), b.computeVertexNormals(), ze(b, o, a + 1), ce([l, c, b]);
}
function Ui(e, s, r, o = 0, a = 48, n = 7, i = !0) {
  const l = new ot(e.map(h => new I(...h)), !1, "centripetal"),
    c = new kr(l, a, s, n, !1),
    d = c.getAttribute("position");
  for (let h = 0; h <= a; h++) {
    const m = h / a,
      f = l.getPointAt(m),
      x = (.91 + .09 * Math.sin(m * 17 + o)) * (i ? 1 - .65 * m : 1);
    for (let p = 0; p <= n; p++) {
      const g = h * (n + 1) + p,
        b = new I().fromBufferAttribute(d, g).sub(f).multiplyScalar(x).add(f);
      d.setXYZ(g, b.x, b.y, b.z);
    }
  }
  c.computeVertexNormals();
  const u = c.getAttribute("normal");
  for (let h = 0; h <= a; h++) {
    const m = h * (n + 1),
      f = m + n,
      x = new I().fromBufferAttribute(u, m).add(new I().fromBufferAttribute(u, f)).normalize();
    u.setXYZ(m, x.x, x.y, x.z), u.setXYZ(f, x.x, x.y, x.z);
  }
  return ze(c, r, o);
}
function Db(e) {
  const s = [vo(e, [.6, .5, .4], .025, "#9d839f", 8, 0, 48), Se([e[0] - .06, e[1] + .01, e[2] - .12], [.16, .14, .12], "#78617e", 3, {
    detail: 32
  })];
  for (let r = 0; r < 16; r++) {
    const o = r * 2.399,
      a = .18 + .13 * Fe(r);
    s.push(Ui(Array.from({
      length: 22
    }, (n, i) => {
      const l = i / 21;
      return [e[0] + Math.cos(o + l * 6) * a, e[1] + Math.sin(o + l * 5) * a * .83, e[2] - .1 - .14 * Math.sin(l * Math.PI)];
    }), .0075, "#b59abd", r, 36, 6, !1));
  }
  for (let r = 0; r < 14; r++) {
    const o = r / 14 * Math.PI * 2,
      a = ze(new sx(.023, .006, 6, 14), "#d1bbce", r);
    a.translate(e[0] + Math.cos(o) * .5, e[1] + Math.sin(o) * .39, e[2] - .18), s.push(a);
  }
  return ce(s);
}
const Kb = (e, s, r) => [r.width / 2, r.height / 2];
function Ko({
  label: e,
  onClick: s,
  secondary: r
}) {
  return t.jsx(Fr, {
    fullscreen: !0,
    calculatePosition: Kb,
    zIndexRange: [10, 0],
    style: {
      pointerEvents: "none"
    },
    children: t.jsxs("div", {
      className: "heart-scene-actions heart-scene-actions-right",
      children: [t.jsx("button", {
        className: "apparatus-action",
        onClick: s,
        children: e
      }), r && t.jsx("button", {
        className: "apparatus-action",
        onClick: r.onClick,
        children: r.label
      })]
    })
  });
}
const Ke = Math.PI * 2;
function Ye(e, s, r, o = !1) {
  const a = [],
    n = [],
    i = [];
  for (let c = 0; c <= s; c++) for (let d = 0; d <= e; d++) {
    const u = d / e,
      h = c / s;
    a.push(...r(u, h)), n.push(u, h);
  }
  for (let c = 0; c < s; c++) for (let d = 0; d < e; d++) {
    const u = c * (e + 1) + d,
      h = u + e + 1;
    i.push(...(o ? [u, h, u + 1, u + 1, h, h + 1] : [u, u + 1, h, u + 1, h + 1, h]));
  }
  const l = new Xe();
  return l.setAttribute("position", new re(a, 3)), l.setAttribute("uv", new re(n, 2)), l.setIndex(i), l.computeVertexNormals(), l;
}
const Bi = e => new ot(e.map(s => new I(...s)), !1, "centripetal");
function nr(e, s, r, {
  length: o = 64,
  sides: a = 28,
  wall: n = .18,
  opening: i = 0,
  rotate: l = 0,
  openingToward: c
} = {}) {
  const d = Bi(e),
    u = d.computeFrenetFrames(o, !1),
    h = Array.from({
      length: o + 1
    }, (b, v) => d.getPointAt(v / o)),
    m = c ? new I(...c) : null,
    f = h.map((b, v) => l + (m ? Math.atan2(m.dot(u.binormals[v]), m.dot(u.normals[v])) : 0)),
    x = (b, v, M) => {
      const S = Math.round(v * o),
        P = f[S] + i / 2 + b * (Ke - i),
        [A, T] = s(v);
      return h[S].clone().addScaledVector(u.normals[S], Math.cos(P) * A * M).addScaledVector(u.binormals[S], Math.sin(P) * T * M).toArray();
    },
    p = 1 - n,
    g = [ze(Ye(a, o, (b, v) => x(b, v, 1)), r), ze(Ye(a, o, (b, v) => x(b, v, p), !0), r, 4), ...[0, 1].map(b => ze(Ye(a, 1, (v, M) => x(v, b, p + n * M), b === 1), r, 2))];
  if (i > 0) for (const b of [0, 1]) g.push(ze(Ye(1, o, (v, M) => x(b, M, p + n * v), b === 1), r, 2));
  return ce(g);
}
function Ie(e, s, r, o = 64, a = 12) {
  const n = Bi(e),
    i = new kr(n, o, 1, a),
    l = i.getAttribute("position");
  for (let d = 0; d <= o; d++) {
    const u = d / o,
      h = n.getPointAt(u),
      m = s(u);
    for (let f = 0; f <= a; f++) {
      const x = d * (a + 1) + f;
      l.setXYZ(x, h.x + m * (l.getX(x) - h.x), h.y + m * (l.getY(x) - h.y), h.z + m * (l.getZ(x) - h.z));
    }
  }
  i.computeVertexNormals();
  const c = i.getAttribute("normal");
  for (let d = 0; d <= o; d++) {
    const u = d * (a + 1),
      h = u + a,
      m = new I().fromBufferAttribute(c, u).add(new I().fromBufferAttribute(c, h)).normalize();
    c.setXYZ(u, m.x, m.y, m.z), c.setXYZ(h, m.x, m.y, m.z);
  }
  return ze(i, r);
}
function kp(e, s) {
  const r = Math.round(s);
  return e ? [{
    cells: 1,
    chromosomes: 4,
    dna: 8,
    chromatids: 8
  }, {
    cells: 1,
    chromosomes: 4,
    dna: 8,
    chromatids: 8
  }, {
    cells: 2,
    chromosomes: 2,
    dna: 4,
    chromatids: 4
  }, {
    cells: 2,
    chromosomes: 4,
    dna: 4,
    chromatids: 0
  }, {
    cells: 4,
    chromosomes: 2,
    dna: 2,
    chromatids: 0
  }][r] : [{
    cells: 1,
    chromosomes: 4,
    dna: 8,
    chromatids: 8
  }, {
    cells: 1,
    chromosomes: 4,
    dna: 8,
    chromatids: 8
  }, {
    cells: 1,
    chromosomes: 8,
    dna: 8,
    chromatids: 0
  }, {
    cells: 2,
    chromosomes: 4,
    dna: 4,
    chromatids: 0
  }][r];
}
function Ap(e, s = 1) {
  return {
    shrink: s && e === 1 ? .67 : 1,
    recovered: !!s && e === 2,
    value: s ? e === 1 ? "原生质体失水收缩" : e === 2 ? "可逆处理后吸水复原" : "原生质体贴近细胞壁" : "失活细胞：不作正常质壁分离 / 复原判据"
  };
}
function Fp(e, s = 0) {
  return {
    shape: e === 1 ? "crenated" : e === 2 ? s ? "lysed" : "swollen" : "disc",
    direction: e === 1 ? "净失水" : e === 2 ? "净吸水" : "动态平衡"
  };
}
function Ip(e, s = 1) {
  const r = Math.max(0, Math.round(e)),
    o = s === 1;
  return {
    valid: o,
    total: o ? 2 ** r : 1,
    value: o ? `理想总双链数 ${2 ** r} 倍` : "体系缺少引物：不发生所设PCR扩增"
  };
}
const Ep = ["Met", "Ala", "Phe"];
function av(e, s) {
  const r = [];
  if (e) {
    if (s === 0) for (let o = 0; o < 2; o++) for (let a = 0; a < 2; a++) r.push({
      x: (a ? 1 : -1) * .28,
      y: (o ? 1 : -1) * .65,
      pair: o,
      copy: a,
      duplicated: !0
    });else if (s === 1 || s === 2) for (let o = 0; o < 2; o++) for (let a = 0; a < 2; a++) r.push({
      x: (o ? 1 : -1) * (s === 1 ? 1.1 : 1.65),
      y: (a ? 1 : -1) * .5,
      pair: a,
      copy: o,
      duplicated: !0
    });else if (s === 3) for (let o = 0; o < 2; o++) for (let a = 0; a < 2; a++) for (let n = 0; n < 2; n++) r.push({
      x: (o ? 1 : -1) * 1.65 + (n ? -.25 : .25),
      y: (a ? 1 : -1) * .65,
      pair: n,
      copy: o,
      duplicated: !1
    });else for (let o = 0; o < 4; o++) for (let a = 0; a < 2; a++) r.push({
      x: (o % 2 ? 1 : -1) * 1.65 + (a ? -.24 : .24),
      y: (o < 2 ? 1 : -1) * .98,
      pair: a,
      copy: o % 2,
      duplicated: !1
    });
  } else if (s < 2) for (let o = 0; o < 4; o++) r.push({
    x: s === 0 ? o % 2 ? -.5 : .55 : 0,
    y: (o - 1.5) * .86,
    pair: o % 2,
    copy: Math.floor(o / 2),
    duplicated: !0
  });else for (let o = 0; o < 2; o++) for (let a = 0; a < 4; a++) r.push({
    x: (o ? 1 : -1) * (s === 2 ? 1.15 : 1.65) + (a % 2 ? .31 : -.31),
    y: (Math.floor(a / 2) ? 1 : -1) * .59,
    pair: a % 2,
    copy: Math.floor(a / 2),
    duplicated: !1
  });
  return r;
}
function E1(e, s) {
  const r = [vo(e, [.31, .15, .14], .015, "#bc9879", s, 0, 32)];
  for (let o = 0; o < 7; o++) {
    const a = e[0] - .22 + o * .068;
    r.push(Ui([[a, e[1] - .09, e[2] - .04], [a - .028, e[1] - .01, e[2] + .025], [a + .025, e[1] + .09, e[2] - .04]], .011, "#a27666", o, 16, 6, !1));
  }
  return ce(r);
}
function dv(e) {
  const s = vo([0, 0, 0], [2.35, 1.8, 1.25], e ? .07 : .018, e ? "#a8b582" : "#cb9f91", 2, e ? .78 : 0, 64),
    r = vo([0, 0, -.002], e ? [2.25, 1.7, 1.15] : [2.31, 1.76, 1.21], .018, e ? "#9faf7b" : "#bd8b84", 2, e ? .76 : 0, 64),
    o = Se([0, 0, -.08], [2.12, 1.57, 1.02], e ? "#b8bd81" : "#d6b998", 2, {
      cut: !0,
      box: e ? .74 : 0,
      detail: 56
    }),
    a = Db(e ? [-1.47, -.87, .02] : [-.62, .28, .08]),
    n = [],
    i = [];
  for (let c = 0; c < 9; c++) {
    const d = c * 2.4,
      u = e ? 1.87 : 1.3,
      h = Math.cos(d) * u,
      m = Math.sin(d) * (e ? 1.3 : 1.05),
      f = -.16 - .17 * Fe(c + 91);
    if (e) {
      n.push(vo([h, m, f], [.245, .135, .12], .012, "#5c8452", c, 0, 32));
      for (let x = 0; x < 4; x++) for (let p = 0; p < 4; p++) i.push(Se([h - .14 + x * .086, m - .029 + p * .019, f - .018], [.035, .008, .047], "#779d58", c + x, {
        detail: 12
      }));
      i.push(Ui([[h - .16, m - .005, f - .014], [h, m + .009, f - .02], [h + .15, m - .005, f - .014]], .007, "#92ac68", c, 12, 5, !1));
    } else n.push(E1([h, m, f], c));
  }
  const l = [];
  for (let c = 0; c < 7; c++) {
    const d = vd("#c7a5a7", c, .85, .32);
    d.rotateZ(-.9), d.translate(.3 + c * .11, .5 - c * .14, -.1), l.push(d);
    for (let u = 0; u < 9; u++) {
      const h = u / 8;
      l.push(Se([.38 + c * .11 + h * .54, .53 - c * .14 + h * .29, -.13], [.019, .017, .015], "#8f7b82", c * 9 + u, {
        detail: 8
      }));
    }
  }
  l.push(Kl([[-.05, .28, -.09], [.2, .37, -.1], [.35, .5, -.1]], .025, "#b99b9e"));
  for (let c = 0; c < 6; c++) {
    const d = vd("#b9a58d", c, .7, .3);
    d.rotateZ(-1.55), d.translate(.8, -.85 + c * .08, .1), l.push(d);
  }
  for (let c = 0; c < 9; c++) l.push(Se([1.53 + .22 * Fe(c), -.89 + c * .074, -.03 + .13 * Fe(c + 17)], [.036 + .02 * Fe(c + 1), .035, .036], "#b8a68e", c, {
    detail: 12
  }));
  for (let c = 0; c < 180; c++) {
    const d = (Fe(c) - .5) * 3.8,
      u = (Fe(c + 100) - .5) * 2.7,
      h = -.18 - Fe(c + 31) * .44;
    d * d / 4.41 + u * u / 2.4 < .86 && (d + .62) ** 2 / .6 ** 2 + (u - .28) ** 2 / .5 ** 2 > 1.3 && l.push(Se([d, u, h], [.018 + .009 * Fe(c), .017, .015], "#8d7d73", c, {
      detail: 8
    }));
  }
  return {
    wall: s,
    membrane: r,
    cytoplasm: o,
    nuclear: a,
    plastids: ce(n),
    grana: ce(i),
    vacuole: Se([.25, .12, -.08], [1.1, 1.02, .69], "#c3d3b5", 1, {
      box: .45,
      detail: 64
    }),
    extras: ce(l),
    plantMito: ce([E1([-.85, 1.36, -.12], 2), E1([1.45, -1.17, -.14], 5)])
  };
}
function _p({
  plant: e,
  ...s
}) {
  const {
      p: r,
      guides: o,
      change: a
    } = s,
    n = Lt(() => dv(e), [e]),
    i = r.spread / 100,
    l = c => r.part === 0 || r.part === c;
  return t.jsx(Vc, {
    children: t.jsxs("group", {
      position: [.35, 2.25, 0],
      children: [l(1) && t.jsxs(et, {
        at: [-i * 1.2, i * .2, -i * .65],
        children: [t.jsx(me, {
          geometry: n.wall,
          kind: "sheath",
          onClick: () => a("part", 1)
        }), t.jsx(me, {
          geometry: n.membrane,
          kind: "epidermis"
        }), t.jsx(bs, {
          show: o,
          at: [-2.2, 1.55, .1],
          text: e ? "细胞壁 · 内侧紧邻细胞膜" : "细胞膜 · 开放剖面"
        })]
      }), l(2) && t.jsxs(t.Fragment, {
        children: [t.jsx(me, {
          geometry: n.cytoplasm,
          transparent: !0,
          onClick: () => a("part", 2)
        }), e && t.jsx(me, {
          geometry: n.plantMito
        })]
      }), l(3) && t.jsxs(et, {
        at: [i * .1, -i * .1, i * .9],
        children: [t.jsx(me, {
          geometry: n.nuclear,
          kind: "guard",
          onClick: () => a("part", 3)
        }), t.jsx(bs, {
          show: o,
          at: [e ? -1.4 : -.6, e ? -1.4 : 1, .45],
          text: "细胞核 · 核仁与染色质"
        })]
      }), e && l(4) && t.jsxs(et, {
        at: [0, i * .4, i * .25],
        children: [t.jsx(me, {
          geometry: n.vacuole,
          transparent: !0,
          onClick: () => a("part", 4)
        }), t.jsx(bs, {
          show: o,
          at: [.4, .4, .8],
          text: "中央液泡"
        })]
      }), l(e ? 5 : 4) && t.jsxs(et, {
        at: [i * .8, 0, i * .8],
        children: [t.jsx(me, {
          geometry: n.plastids,
          onClick: () => a("part", e ? 5 : 4)
        }), e && t.jsx(me, {
          geometry: n.grana,
          kind: "plastid"
        }), t.jsx(bs, {
          show: o,
          at: [1.9, 1.35, .3],
          text: e ? "叶绿体 · 基粒放大示意" : "线粒体 · 可见内膜嵴"
        })]
      }), !e && l(5) && t.jsxs(et, {
        at: [i * .8, i * .6, i * .5],
        children: [t.jsx(me, {
          geometry: n.extras,
          onClick: () => a("part", 5)
        }), t.jsx(bs, {
          show: o,
          at: [1.35, -1, .4],
          text: "内膜系统与核糖体"
        })]
      }), o && t.jsx(U, {
        at: [0, 2.35, 0],
        label: i ? "合拢细胞结构" : "分开观察结构",
        onClick: () => a("spread", i ? 0 : 70)
      })]
    })
  });
}
const jv = new Int32Array([0, 265, 515, 778, 1030, 1295, 1541, 1804, 2060, 2309, 2575, 2822, 3082, 3331, 3593, 3840, 400, 153, 915, 666, 1430, 1183, 1941, 1692, 2460, 2197, 2975, 2710, 3482, 3219, 3993, 3728, 560, 825, 51, 314, 1590, 1855, 1077, 1340, 2620, 2869, 2111, 2358, 3642, 3891, 3129, 3376, 928, 681, 419, 170, 1958, 1711, 1445, 1196, 2988, 2725, 2479, 2214, 4010, 3747, 3497, 3232, 1120, 1385, 1635, 1898, 102, 367, 613, 876, 3180, 3429, 3695, 3942, 2154, 2403, 2665, 2912, 1520, 1273, 2035, 1786, 502, 255, 1013, 764, 3580, 3317, 4095, 3830, 2554, 2291, 3065, 2800, 1616, 1881, 1107, 1370, 598, 863, 85, 348, 3676, 3925, 3167, 3414, 2650, 2899, 2137, 2384, 1984, 1737, 1475, 1226, 966, 719, 453, 204, 4044, 3781, 3535, 3270, 3018, 2755, 2505, 2240, 2240, 2505, 2755, 3018, 3270, 3535, 3781, 4044, 204, 453, 719, 966, 1226, 1475, 1737, 1984, 2384, 2137, 2899, 2650, 3414, 3167, 3925, 3676, 348, 85, 863, 598, 1370, 1107, 1881, 1616, 2800, 3065, 2291, 2554, 3830, 4095, 3317, 3580, 764, 1013, 255, 502, 1786, 2035, 1273, 1520, 2912, 2665, 2403, 2154, 3942, 3695, 3429, 3180, 876, 613, 367, 102, 1898, 1635, 1385, 1120, 3232, 3497, 3747, 4010, 2214, 2479, 2725, 2988, 1196, 1445, 1711, 1958, 170, 419, 681, 928, 3376, 3129, 3891, 3642, 2358, 2111, 2869, 2620, 1340, 1077, 1855, 1590, 314, 51, 825, 560, 3728, 3993, 3219, 3482, 2710, 2975, 2197, 2460, 1692, 1941, 1183, 1430, 666, 915, 153, 400, 3840, 3593, 3331, 3082, 2822, 2575, 2309, 2060, 1804, 1541, 1295, 1030, 778, 515, 265, 0]);
const bv = new Int32Array([-1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 8, 3, 9, 8, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 2, 10, 0, 2, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 8, 3, 2, 10, 8, 10, 9, 8, -1, -1, -1, -1, -1, -1, -1, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 11, 2, 8, 11, 0, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 11, 2, 1, 9, 11, 9, 8, 11, -1, -1, -1, -1, -1, -1, -1, 3, 10, 1, 11, 10, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 10, 1, 0, 8, 10, 8, 11, 10, -1, -1, -1, -1, -1, -1, -1, 3, 9, 0, 3, 11, 9, 11, 10, 9, -1, -1, -1, -1, -1, -1, -1, 9, 8, 10, 10, 8, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 3, 0, 7, 3, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 1, 9, 4, 7, 1, 7, 3, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 4, 7, 3, 0, 4, 1, 2, 10, -1, -1, -1, -1, -1, -1, -1, 9, 2, 10, 9, 0, 2, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, 2, 10, 9, 2, 9, 7, 2, 7, 3, 7, 9, 4, -1, -1, -1, -1, 8, 4, 7, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 4, 7, 11, 2, 4, 2, 0, 4, -1, -1, -1, -1, -1, -1, -1, 9, 0, 1, 8, 4, 7, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, 4, 7, 11, 9, 4, 11, 9, 11, 2, 9, 2, 1, -1, -1, -1, -1, 3, 10, 1, 3, 11, 10, 7, 8, 4, -1, -1, -1, -1, -1, -1, -1, 1, 11, 10, 1, 4, 11, 1, 0, 4, 7, 11, 4, -1, -1, -1, -1, 4, 7, 8, 9, 0, 11, 9, 11, 10, 11, 0, 3, -1, -1, -1, -1, 4, 7, 11, 4, 11, 9, 9, 11, 10, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 5, 4, 1, 5, 0, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 5, 4, 8, 3, 5, 3, 1, 5, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 1, 2, 10, 4, 9, 5, -1, -1, -1, -1, -1, -1, -1, 5, 2, 10, 5, 4, 2, 4, 0, 2, -1, -1, -1, -1, -1, -1, -1, 2, 10, 5, 3, 2, 5, 3, 5, 4, 3, 4, 8, -1, -1, -1, -1, 9, 5, 4, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 11, 2, 0, 8, 11, 4, 9, 5, -1, -1, -1, -1, -1, -1, -1, 0, 5, 4, 0, 1, 5, 2, 3, 11, -1, -1, -1, -1, -1, -1, -1, 2, 1, 5, 2, 5, 8, 2, 8, 11, 4, 8, 5, -1, -1, -1, -1, 10, 3, 11, 10, 1, 3, 9, 5, 4, -1, -1, -1, -1, -1, -1, -1, 4, 9, 5, 0, 8, 1, 8, 10, 1, 8, 11, 10, -1, -1, -1, -1, 5, 4, 0, 5, 0, 11, 5, 11, 10, 11, 0, 3, -1, -1, -1, -1, 5, 4, 8, 5, 8, 10, 10, 8, 11, -1, -1, -1, -1, -1, -1, -1, 9, 7, 8, 5, 7, 9, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 3, 0, 9, 5, 3, 5, 7, 3, -1, -1, -1, -1, -1, -1, -1, 0, 7, 8, 0, 1, 7, 1, 5, 7, -1, -1, -1, -1, -1, -1, -1, 1, 5, 3, 3, 5, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 7, 8, 9, 5, 7, 10, 1, 2, -1, -1, -1, -1, -1, -1, -1, 10, 1, 2, 9, 5, 0, 5, 3, 0, 5, 7, 3, -1, -1, -1, -1, 8, 0, 2, 8, 2, 5, 8, 5, 7, 10, 5, 2, -1, -1, -1, -1, 2, 10, 5, 2, 5, 3, 3, 5, 7, -1, -1, -1, -1, -1, -1, -1, 7, 9, 5, 7, 8, 9, 3, 11, 2, -1, -1, -1, -1, -1, -1, -1, 9, 5, 7, 9, 7, 2, 9, 2, 0, 2, 7, 11, -1, -1, -1, -1, 2, 3, 11, 0, 1, 8, 1, 7, 8, 1, 5, 7, -1, -1, -1, -1, 11, 2, 1, 11, 1, 7, 7, 1, 5, -1, -1, -1, -1, -1, -1, -1, 9, 5, 8, 8, 5, 7, 10, 1, 3, 10, 3, 11, -1, -1, -1, -1, 5, 7, 0, 5, 0, 9, 7, 11, 0, 1, 0, 10, 11, 10, 0, -1, 11, 10, 0, 11, 0, 3, 10, 5, 0, 8, 0, 7, 5, 7, 0, -1, 11, 10, 5, 7, 11, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 0, 1, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 8, 3, 1, 9, 8, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, 1, 6, 5, 2, 6, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 6, 5, 1, 2, 6, 3, 0, 8, -1, -1, -1, -1, -1, -1, -1, 9, 6, 5, 9, 0, 6, 0, 2, 6, -1, -1, -1, -1, -1, -1, -1, 5, 9, 8, 5, 8, 2, 5, 2, 6, 3, 2, 8, -1, -1, -1, -1, 2, 3, 11, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 0, 8, 11, 2, 0, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 2, 3, 11, 5, 10, 6, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 1, 9, 2, 9, 11, 2, 9, 8, 11, -1, -1, -1, -1, 6, 3, 11, 6, 5, 3, 5, 1, 3, -1, -1, -1, -1, -1, -1, -1, 0, 8, 11, 0, 11, 5, 0, 5, 1, 5, 11, 6, -1, -1, -1, -1, 3, 11, 6, 0, 3, 6, 0, 6, 5, 0, 5, 9, -1, -1, -1, -1, 6, 5, 9, 6, 9, 11, 11, 9, 8, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 3, 0, 4, 7, 3, 6, 5, 10, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 5, 10, 6, 8, 4, 7, -1, -1, -1, -1, -1, -1, -1, 10, 6, 5, 1, 9, 7, 1, 7, 3, 7, 9, 4, -1, -1, -1, -1, 6, 1, 2, 6, 5, 1, 4, 7, 8, -1, -1, -1, -1, -1, -1, -1, 1, 2, 5, 5, 2, 6, 3, 0, 4, 3, 4, 7, -1, -1, -1, -1, 8, 4, 7, 9, 0, 5, 0, 6, 5, 0, 2, 6, -1, -1, -1, -1, 7, 3, 9, 7, 9, 4, 3, 2, 9, 5, 9, 6, 2, 6, 9, -1, 3, 11, 2, 7, 8, 4, 10, 6, 5, -1, -1, -1, -1, -1, -1, -1, 5, 10, 6, 4, 7, 2, 4, 2, 0, 2, 7, 11, -1, -1, -1, -1, 0, 1, 9, 4, 7, 8, 2, 3, 11, 5, 10, 6, -1, -1, -1, -1, 9, 2, 1, 9, 11, 2, 9, 4, 11, 7, 11, 4, 5, 10, 6, -1, 8, 4, 7, 3, 11, 5, 3, 5, 1, 5, 11, 6, -1, -1, -1, -1, 5, 1, 11, 5, 11, 6, 1, 0, 11, 7, 11, 4, 0, 4, 11, -1, 0, 5, 9, 0, 6, 5, 0, 3, 6, 11, 6, 3, 8, 4, 7, -1, 6, 5, 9, 6, 9, 11, 4, 7, 9, 7, 11, 9, -1, -1, -1, -1, 10, 4, 9, 6, 4, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 10, 6, 4, 9, 10, 0, 8, 3, -1, -1, -1, -1, -1, -1, -1, 10, 0, 1, 10, 6, 0, 6, 4, 0, -1, -1, -1, -1, -1, -1, -1, 8, 3, 1, 8, 1, 6, 8, 6, 4, 6, 1, 10, -1, -1, -1, -1, 1, 4, 9, 1, 2, 4, 2, 6, 4, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 1, 2, 9, 2, 4, 9, 2, 6, 4, -1, -1, -1, -1, 0, 2, 4, 4, 2, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 3, 2, 8, 2, 4, 4, 2, 6, -1, -1, -1, -1, -1, -1, -1, 10, 4, 9, 10, 6, 4, 11, 2, 3, -1, -1, -1, -1, -1, -1, -1, 0, 8, 2, 2, 8, 11, 4, 9, 10, 4, 10, 6, -1, -1, -1, -1, 3, 11, 2, 0, 1, 6, 0, 6, 4, 6, 1, 10, -1, -1, -1, -1, 6, 4, 1, 6, 1, 10, 4, 8, 1, 2, 1, 11, 8, 11, 1, -1, 9, 6, 4, 9, 3, 6, 9, 1, 3, 11, 6, 3, -1, -1, -1, -1, 8, 11, 1, 8, 1, 0, 11, 6, 1, 9, 1, 4, 6, 4, 1, -1, 3, 11, 6, 3, 6, 0, 0, 6, 4, -1, -1, -1, -1, -1, -1, -1, 6, 4, 8, 11, 6, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 10, 6, 7, 8, 10, 8, 9, 10, -1, -1, -1, -1, -1, -1, -1, 0, 7, 3, 0, 10, 7, 0, 9, 10, 6, 7, 10, -1, -1, -1, -1, 10, 6, 7, 1, 10, 7, 1, 7, 8, 1, 8, 0, -1, -1, -1, -1, 10, 6, 7, 10, 7, 1, 1, 7, 3, -1, -1, -1, -1, -1, -1, -1, 1, 2, 6, 1, 6, 8, 1, 8, 9, 8, 6, 7, -1, -1, -1, -1, 2, 6, 9, 2, 9, 1, 6, 7, 9, 0, 9, 3, 7, 3, 9, -1, 7, 8, 0, 7, 0, 6, 6, 0, 2, -1, -1, -1, -1, -1, -1, -1, 7, 3, 2, 6, 7, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 11, 10, 6, 8, 10, 8, 9, 8, 6, 7, -1, -1, -1, -1, 2, 0, 7, 2, 7, 11, 0, 9, 7, 6, 7, 10, 9, 10, 7, -1, 1, 8, 0, 1, 7, 8, 1, 10, 7, 6, 7, 10, 2, 3, 11, -1, 11, 2, 1, 11, 1, 7, 10, 6, 1, 6, 7, 1, -1, -1, -1, -1, 8, 9, 6, 8, 6, 7, 9, 1, 6, 11, 6, 3, 1, 3, 6, -1, 0, 9, 1, 11, 6, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 8, 0, 7, 0, 6, 3, 11, 0, 11, 6, 0, -1, -1, -1, -1, 7, 11, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 8, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 1, 9, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 1, 9, 8, 3, 1, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, 10, 1, 2, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 3, 0, 8, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, 2, 9, 0, 2, 10, 9, 6, 11, 7, -1, -1, -1, -1, -1, -1, -1, 6, 11, 7, 2, 10, 3, 10, 8, 3, 10, 9, 8, -1, -1, -1, -1, 7, 2, 3, 6, 2, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 7, 0, 8, 7, 6, 0, 6, 2, 0, -1, -1, -1, -1, -1, -1, -1, 2, 7, 6, 2, 3, 7, 0, 1, 9, -1, -1, -1, -1, -1, -1, -1, 1, 6, 2, 1, 8, 6, 1, 9, 8, 8, 7, 6, -1, -1, -1, -1, 10, 7, 6, 10, 1, 7, 1, 3, 7, -1, -1, -1, -1, -1, -1, -1, 10, 7, 6, 1, 7, 10, 1, 8, 7, 1, 0, 8, -1, -1, -1, -1, 0, 3, 7, 0, 7, 10, 0, 10, 9, 6, 10, 7, -1, -1, -1, -1, 7, 6, 10, 7, 10, 8, 8, 10, 9, -1, -1, -1, -1, -1, -1, -1, 6, 8, 4, 11, 8, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 6, 11, 3, 0, 6, 0, 4, 6, -1, -1, -1, -1, -1, -1, -1, 8, 6, 11, 8, 4, 6, 9, 0, 1, -1, -1, -1, -1, -1, -1, -1, 9, 4, 6, 9, 6, 3, 9, 3, 1, 11, 3, 6, -1, -1, -1, -1, 6, 8, 4, 6, 11, 8, 2, 10, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 3, 0, 11, 0, 6, 11, 0, 4, 6, -1, -1, -1, -1, 4, 11, 8, 4, 6, 11, 0, 2, 9, 2, 10, 9, -1, -1, -1, -1, 10, 9, 3, 10, 3, 2, 9, 4, 3, 11, 3, 6, 4, 6, 3, -1, 8, 2, 3, 8, 4, 2, 4, 6, 2, -1, -1, -1, -1, -1, -1, -1, 0, 4, 2, 4, 6, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 9, 0, 2, 3, 4, 2, 4, 6, 4, 3, 8, -1, -1, -1, -1, 1, 9, 4, 1, 4, 2, 2, 4, 6, -1, -1, -1, -1, -1, -1, -1, 8, 1, 3, 8, 6, 1, 8, 4, 6, 6, 10, 1, -1, -1, -1, -1, 10, 1, 0, 10, 0, 6, 6, 0, 4, -1, -1, -1, -1, -1, -1, -1, 4, 6, 3, 4, 3, 8, 6, 10, 3, 0, 3, 9, 10, 9, 3, -1, 10, 9, 4, 6, 10, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 9, 5, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 4, 9, 5, 11, 7, 6, -1, -1, -1, -1, -1, -1, -1, 5, 0, 1, 5, 4, 0, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, 11, 7, 6, 8, 3, 4, 3, 5, 4, 3, 1, 5, -1, -1, -1, -1, 9, 5, 4, 10, 1, 2, 7, 6, 11, -1, -1, -1, -1, -1, -1, -1, 6, 11, 7, 1, 2, 10, 0, 8, 3, 4, 9, 5, -1, -1, -1, -1, 7, 6, 11, 5, 4, 10, 4, 2, 10, 4, 0, 2, -1, -1, -1, -1, 3, 4, 8, 3, 5, 4, 3, 2, 5, 10, 5, 2, 11, 7, 6, -1, 7, 2, 3, 7, 6, 2, 5, 4, 9, -1, -1, -1, -1, -1, -1, -1, 9, 5, 4, 0, 8, 6, 0, 6, 2, 6, 8, 7, -1, -1, -1, -1, 3, 6, 2, 3, 7, 6, 1, 5, 0, 5, 4, 0, -1, -1, -1, -1, 6, 2, 8, 6, 8, 7, 2, 1, 8, 4, 8, 5, 1, 5, 8, -1, 9, 5, 4, 10, 1, 6, 1, 7, 6, 1, 3, 7, -1, -1, -1, -1, 1, 6, 10, 1, 7, 6, 1, 0, 7, 8, 7, 0, 9, 5, 4, -1, 4, 0, 10, 4, 10, 5, 0, 3, 10, 6, 10, 7, 3, 7, 10, -1, 7, 6, 10, 7, 10, 8, 5, 4, 10, 4, 8, 10, -1, -1, -1, -1, 6, 9, 5, 6, 11, 9, 11, 8, 9, -1, -1, -1, -1, -1, -1, -1, 3, 6, 11, 0, 6, 3, 0, 5, 6, 0, 9, 5, -1, -1, -1, -1, 0, 11, 8, 0, 5, 11, 0, 1, 5, 5, 6, 11, -1, -1, -1, -1, 6, 11, 3, 6, 3, 5, 5, 3, 1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 10, 9, 5, 11, 9, 11, 8, 11, 5, 6, -1, -1, -1, -1, 0, 11, 3, 0, 6, 11, 0, 9, 6, 5, 6, 9, 1, 2, 10, -1, 11, 8, 5, 11, 5, 6, 8, 0, 5, 10, 5, 2, 0, 2, 5, -1, 6, 11, 3, 6, 3, 5, 2, 10, 3, 10, 5, 3, -1, -1, -1, -1, 5, 8, 9, 5, 2, 8, 5, 6, 2, 3, 8, 2, -1, -1, -1, -1, 9, 5, 6, 9, 6, 0, 0, 6, 2, -1, -1, -1, -1, -1, -1, -1, 1, 5, 8, 1, 8, 0, 5, 6, 8, 3, 8, 2, 6, 2, 8, -1, 1, 5, 6, 2, 1, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 3, 6, 1, 6, 10, 3, 8, 6, 5, 6, 9, 8, 9, 6, -1, 10, 1, 0, 10, 0, 6, 9, 5, 0, 5, 6, 0, -1, -1, -1, -1, 0, 3, 8, 5, 6, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 10, 5, 6, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 5, 10, 7, 5, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 11, 5, 10, 11, 7, 5, 8, 3, 0, -1, -1, -1, -1, -1, -1, -1, 5, 11, 7, 5, 10, 11, 1, 9, 0, -1, -1, -1, -1, -1, -1, -1, 10, 7, 5, 10, 11, 7, 9, 8, 1, 8, 3, 1, -1, -1, -1, -1, 11, 1, 2, 11, 7, 1, 7, 5, 1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 1, 2, 7, 1, 7, 5, 7, 2, 11, -1, -1, -1, -1, 9, 7, 5, 9, 2, 7, 9, 0, 2, 2, 11, 7, -1, -1, -1, -1, 7, 5, 2, 7, 2, 11, 5, 9, 2, 3, 2, 8, 9, 8, 2, -1, 2, 5, 10, 2, 3, 5, 3, 7, 5, -1, -1, -1, -1, -1, -1, -1, 8, 2, 0, 8, 5, 2, 8, 7, 5, 10, 2, 5, -1, -1, -1, -1, 9, 0, 1, 5, 10, 3, 5, 3, 7, 3, 10, 2, -1, -1, -1, -1, 9, 8, 2, 9, 2, 1, 8, 7, 2, 10, 2, 5, 7, 5, 2, -1, 1, 3, 5, 3, 7, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 8, 7, 0, 7, 1, 1, 7, 5, -1, -1, -1, -1, -1, -1, -1, 9, 0, 3, 9, 3, 5, 5, 3, 7, -1, -1, -1, -1, -1, -1, -1, 9, 8, 7, 5, 9, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 5, 8, 4, 5, 10, 8, 10, 11, 8, -1, -1, -1, -1, -1, -1, -1, 5, 0, 4, 5, 11, 0, 5, 10, 11, 11, 3, 0, -1, -1, -1, -1, 0, 1, 9, 8, 4, 10, 8, 10, 11, 10, 4, 5, -1, -1, -1, -1, 10, 11, 4, 10, 4, 5, 11, 3, 4, 9, 4, 1, 3, 1, 4, -1, 2, 5, 1, 2, 8, 5, 2, 11, 8, 4, 5, 8, -1, -1, -1, -1, 0, 4, 11, 0, 11, 3, 4, 5, 11, 2, 11, 1, 5, 1, 11, -1, 0, 2, 5, 0, 5, 9, 2, 11, 5, 4, 5, 8, 11, 8, 5, -1, 9, 4, 5, 2, 11, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 5, 10, 3, 5, 2, 3, 4, 5, 3, 8, 4, -1, -1, -1, -1, 5, 10, 2, 5, 2, 4, 4, 2, 0, -1, -1, -1, -1, -1, -1, -1, 3, 10, 2, 3, 5, 10, 3, 8, 5, 4, 5, 8, 0, 1, 9, -1, 5, 10, 2, 5, 2, 4, 1, 9, 2, 9, 4, 2, -1, -1, -1, -1, 8, 4, 5, 8, 5, 3, 3, 5, 1, -1, -1, -1, -1, -1, -1, -1, 0, 4, 5, 1, 0, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 8, 4, 5, 8, 5, 3, 9, 0, 5, 0, 3, 5, -1, -1, -1, -1, 9, 4, 5, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 11, 7, 4, 9, 11, 9, 10, 11, -1, -1, -1, -1, -1, -1, -1, 0, 8, 3, 4, 9, 7, 9, 11, 7, 9, 10, 11, -1, -1, -1, -1, 1, 10, 11, 1, 11, 4, 1, 4, 0, 7, 4, 11, -1, -1, -1, -1, 3, 1, 4, 3, 4, 8, 1, 10, 4, 7, 4, 11, 10, 11, 4, -1, 4, 11, 7, 9, 11, 4, 9, 2, 11, 9, 1, 2, -1, -1, -1, -1, 9, 7, 4, 9, 11, 7, 9, 1, 11, 2, 11, 1, 0, 8, 3, -1, 11, 7, 4, 11, 4, 2, 2, 4, 0, -1, -1, -1, -1, -1, -1, -1, 11, 7, 4, 11, 4, 2, 8, 3, 4, 3, 2, 4, -1, -1, -1, -1, 2, 9, 10, 2, 7, 9, 2, 3, 7, 7, 4, 9, -1, -1, -1, -1, 9, 10, 7, 9, 7, 4, 10, 2, 7, 8, 7, 0, 2, 0, 7, -1, 3, 7, 10, 3, 10, 2, 7, 4, 10, 1, 10, 0, 4, 0, 10, -1, 1, 10, 2, 8, 7, 4, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 9, 1, 4, 1, 7, 7, 1, 3, -1, -1, -1, -1, -1, -1, -1, 4, 9, 1, 4, 1, 7, 0, 8, 1, 8, 7, 1, -1, -1, -1, -1, 4, 0, 3, 7, 4, 3, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 4, 8, 7, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 9, 10, 8, 10, 11, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 0, 9, 3, 9, 11, 11, 9, 10, -1, -1, -1, -1, -1, -1, -1, 0, 1, 10, 0, 10, 8, 8, 10, 11, -1, -1, -1, -1, -1, -1, -1, 3, 1, 10, 11, 3, 10, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 2, 11, 1, 11, 9, 9, 11, 8, -1, -1, -1, -1, -1, -1, -1, 3, 0, 9, 3, 9, 11, 1, 2, 9, 2, 11, 9, -1, -1, -1, -1, 0, 2, 11, 8, 0, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 3, 2, 11, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 8, 2, 8, 10, 10, 8, 9, -1, -1, -1, -1, -1, -1, -1, 9, 10, 2, 0, 9, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 2, 3, 8, 2, 8, 10, 0, 1, 8, 1, 10, 8, -1, -1, -1, -1, 1, 10, 2, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 1, 3, 8, 9, 1, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 9, 1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, 0, 3, 8, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1, -1]);
const vv = jv;
const gl = bv;
const d2 = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
function $0(e, s, r, o) {
  const [a, n, i] = r.map((M, S) => Math.ceil((M - s[S]) / o) + 1),
    l = a * n,
    c = new Float32Array(l * i);
  for (let M = 0, S = 0; M < i; M++) for (let P = 0; P < n; P++) for (let A = 0; A < a; A++, S++) c[S] = e(s[0] + A * o, s[1] + P * o, s[2] + M * o);
  const d = [],
    u = [],
    h = [],
    m = new Map(),
    f = M => [s[0] + M % a * o, s[1] + Math.floor(M / a) % n * o, s[2] + Math.floor(M / l) * o],
    x = new I();
  function p(M, S) {
    const P = Math.min(M, S) * c.length + Math.max(M, S),
      A = m.get(P);
    if (A !== void 0) return A;
    const T = f(M),
      F = f(S),
      _ = c[M] / (c[M] - c[S]),
      [z, L, $] = T.map((le, ie) => le + (F[ie] - le) * _),
      H = .004;
    x.set(e(z + H, L, $) - e(z - H, L, $), e(z, L + H, $) - e(z, L - H, $), e(z, L, $ + H) - e(z, L, $ - H)).normalize();
    const X = d.length / 3;
    return d.push(z, L, $), u.push(x.x, x.y, x.z), m.set(P, X), X;
  }
  const g = new Int32Array(8),
    b = new Int32Array(12);
  for (let M = 0; M < i - 1; M++) for (let S = 0; S < n - 1; S++) for (let P = 0; P < a - 1; P++) {
    const A = P + S * a + M * l;
    g[0] = A, g[1] = A + 1, g[2] = A + 1 + a, g[3] = A + a, g[4] = A + l, g[5] = A + 1 + l, g[6] = A + 1 + a + l, g[7] = A + a + l;
    let T = 0;
    for (let F = 0; F < 8; F++) c[g[F]] < 0 && (T |= 1 << F);
    if (!(T === 0 || T === 255)) {
      for (let F = 0; F < 12; F++) vv[T] & 1 << F && (b[F] = p(g[d2[F][0]], g[d2[F][1]]));
      for (let F = T * 16; gl[F] !== -1; F += 3) h.push(b[gl[F]], b[gl[F + 2]], b[gl[F + 1]]);
    }
  }
  const v = new Xe();
  return v.setAttribute("position", new re(d, 3)), v.setAttribute("normal", new re(u, 3)), v.setIndex(h), v;
}
function uh() {
  const e = j.useMemo(() => {
    const s = (o, a, n, i, l) => {
        const c = o === "medulla",
          d = new ps({
            vertexColors: !0,
            side: ae,
            metalness: 0,
            ior: 1.39,
            envMapIntensity: .76,
            specularIntensity: .42,
            ...a
          });
        return d.onBeforeCompile = u => {
          const h = c ? "varying vec2 renalUv;" : "";
          u.vertexShader = u.vertexShader.replace("#include <common>", `#include <common>
varying vec3 specimenPoint;
${h}`).replace("#include <begin_vertex>", `#include <begin_vertex>
specimenPoint=position;
${c ? "renalUv=uv;" : ""}`), u.fragmentShader = u.fragmentShader.replace("#include <common>", `#include <common>
     varying vec3 specimenPoint;
     ${h}
     float tissueWave(float v){return sin(v)*exp(-.35*pow(fwidth(v),2.0));}`).replace("#include <color_fragment>", `#include <color_fragment>
      vec3 sp=specimenPoint;
      float broad=sin(sp.x*9.4+sin(sp.y*7.1))*cos(sp.z*7.7+sp.y*9.6);
      float speck=tissueWave((sp.x*48.0+sp.y*36.0)*${n.toFixed(2)}+sin(sp.z*43.0))
        *tissueWave((sp.z*45.0-sp.y*57.0)*${n.toFixed(2)}+sin(sp.x*34.0));
      float fibres=${c ? "tissueWave(renalUv.x*123.0+1.6*sin(renalUv.y*8.0+renalUv.x*12.0))*tissueWave(renalUv.x*27.0+renalUv.y*3.0)*smoothstep(.03,.16,renalUv.y)" : "0.0"};
      diffuseColor.rgb*=1.0+.048*broad+.029*speck+.09*fibres;`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+.043*broad-.028*speck,.18,.88);`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      float height=(.75*speck+.25*broad+.61*fibres)*${i.toFixed(5)};
      vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
      vec3 rx=cross(sy,normal),ry=cross(normal,sx);
      float det=dot(sx,rx);
      normal=normalize(max(abs(det),1e-8)*normal-sign(det)*(dFdx(height)*rx+dFdy(height)*ry));`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `
      vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
      float edge=pow(1.0-abs(dot(normal,geometryViewDir)),2.5);
      outgoingLight+=diffuseColor.rgb*(.012+${l.toFixed(3)}*edge);`);
        }, d.customProgramCacheKey = () => `anatomy-specimen-r180-${o}`, d;
      },
      r = (o, a, n) => new ps({
        vertexColors: !0,
        side: ae,
        transparent: !0,
        depthWrite: !1,
        opacity: o,
        roughness: a,
        ior: n,
        envMapIntensity: .95,
        specularIntensity: .68,
        clearcoat: .18,
        clearcoatRoughness: .2
      });
    return {
      cortex: s("cortex", {
        roughness: .54,
        clearcoat: .09,
        clearcoatRoughness: .48
      }, 1.3, .0016, .074),
      medulla: s("medulla", {
        roughness: .63,
        clearcoat: .07,
        clearcoatRoughness: .56
      }, .8, .0011, .052),
      vessel: s("vessel", {
        roughness: .45,
        clearcoat: .13,
        clearcoatRoughness: .43
      }, 1.1, 7e-4, .073),
      pelvis: s("pelvis", {
        roughness: .43,
        clearcoat: .17,
        clearcoatRoughness: .45
      }, .9, 7e-4, .065),
      flowing: s("flowing", {
        roughness: .48,
        transparent: !0,
        opacity: .53,
        depthWrite: !1
      }, 1, 6e-4, .042),
      sclera: s("sclera", {
        roughness: .56,
        clearcoat: .11,
        clearcoatRoughness: .45
      }, 1.6, .00115, .045),
      uvea: s("uvea", {
        roughness: .61,
        clearcoat: .06
      }, 1.1, .00115, .056),
      retina: s("retina", {
        roughness: .48,
        clearcoat: .16,
        clearcoatRoughness: .45
      }, .9, 43e-5, .085),
      iris: s("iris", {
        roughness: .53,
        clearcoat: .09
      }, 1.5, .0012, .048),
      nerve: s("nerve", {
        roughness: .56
      }, 1.1, 72e-5, .055),
      cornea: r(.18, .128, 1.376),
      lens: r(.27, .18, 1.43),
      capsule: r(.35, .39, 1.38),
      skin: s("skin", {
        roughness: .57,
        clearcoat: .11,
        clearcoatRoughness: .51
      }, 1.05, .00125, .081),
      bone: s("bone", {
        roughness: .68,
        specularIntensity: .31
      }, 1.35, .00145, .036),
      membrane: r(.59, .35, 1.39),
      chamber: r(.2, .5, 1.336),
      labyrinth: s("labyrinth", {
        roughness: .44,
        clearcoat: .2,
        clearcoatRoughness: .44
      }, 1.2, 55e-5, .07)
    };
  }, []);
  return j.useEffect(() => () => Object.values(e).forEach(s => s.dispose()), [e]), e;
}
new B("#9b463d"), new B("#84332f"), new B("#c38b65"), new B("#bd6a58"), new B("#8d3f39"), new B("#906060"), new B("#aa5248");
const Gy = (e, s, r) => [r.width / 2, r.height / 2];
function jc({
  children: e,
  note: s
}) {
  return t.jsxs(Fr, {
    fullscreen: !0,
    calculatePosition: Gy,
    zIndexRange: [10, 0],
    style: {
      pointerEvents: "none"
    },
    children: [s && t.jsx("div", {
      className: "heart-scene-actions",
      children: t.jsx("span", {
        className: "apparatus-label",
        children: s
      })
    }), t.jsx("div", {
      className: "heart-scene-actions heart-scene-actions-right",
      children: e
    })]
  });
}
function va({
  children: e,
  onClick: s
}) {
  return t.jsx("button", {
    className: "apparatus-action",
    onClick: s,
    children: e
  });
}
function pe({
  geometry: e,
  material: s,
  onClick: r,
  meshRef: o,
  detail: a = !1
}) {
  const n = !s.transparent && !a;
  return t.jsx("mesh", {
    ref: o,
    args: [e, s],
    dispose: null,
    userData: {
      excludeJuniorAO: !n
    },
    castShadow: n,
    receiveShadow: !s.transparent,
    onClick: r ? i => {
      i.stopPropagation(), r();
    } : void 0
  });
}
function rn({
  points: e,
  color: s,
  mode: r = "dot",
  count: o = 6,
  speed: a = .22
}) {
  const n = j.useMemo(() => Bi(e), [e]),
    i = j.useRef(null),
    l = j.useRef(.05),
    {
      marker: c,
      axis: d,
      tangent: u,
      position: h
    } = j.useMemo(() => ({
      marker: new Hr(),
      axis: new I(0, 0, 1),
      tangent: new I(),
      position: new I()
    }), []);
  return oe((m, f) => {
    const x = i.current;
    if (x) {
      l.current = (l.current + Math.min(f, .05) * a) % 1;
      for (let p = 0; p < o; p++) {
        const g = (l.current + p / o) % 1,
          b = Math.min(1, .1 + g * 13, .1 + (1 - g) * 13);
        c.position.copy(n.getPointAt(g, h)), c.quaternion.setFromUnitVectors(d, n.getTangentAt(g, u)), c.scale.setScalar(b * (r === "wave" ? .88 + .12 * Math.sin(g * 9) : 1)), c.updateMatrix(), x.setMatrixAt(p, c.matrix);
      }
      x.instanceMatrix.needsUpdate = !0;
    }
  }), t.jsxs("instancedMesh", {
    ref: i,
    args: [void 0, void 0, o],
    frustumCulled: !1,
    userData: {
      excludeJuniorAO: !0
    },
    children: [r === "wave" ? t.jsx("torusGeometry", {
      args: [.153, .01, 6, 29]
    }) : t.jsx("sphereGeometry", {
      args: [.019, 10, 8]
    }), t.jsx("meshBasicMaterial", {
      color: s,
      toneMapped: !1,
      transparent: !0,
      opacity: r === "wave" ? .58 : .91,
      depthWrite: !1
    })]
  });
}
function Ky(e, s, r, o) {
  const a = [];
  for (const n of s ? [-1, 1] : [-1]) {
    const i = Array.from({
      length: 34
    }, (l, c) => {
      const d = c / 33,
        u = (d - .53) * r;
      return [n * (.038 + .18 * Math.pow(Math.abs(d - .47) * 2, 1.1)) + .032 * Math.sin(d * 6 + o), u, .055 * Math.sin(d * 5.5 + n) + .018 * n];
    });
    a.push(Ie(i, l => {
      const c = 1 - .35 * Math.exp(-((l - .5) ** 2) / .009);
      return (.095 + .014 * Math.sin(l * 27 + o)) * c * (.37 + .63 * Math.pow(Math.sin(l * Math.PI), .32));
    }, e, 49, 14));
    for (let l = 0; l < 2; l++) a.push(Ie(i.map(([c, d, u], h) => [c + .032 * Math.sin(h * .54 + l * 2), d, u + .044 * Math.cos(h * .54 + l * 2)]), c => .015 + .019 * Math.sin(Math.PI * c), e, 46, 7));
  }
  return a.push(Se([.028 * Math.sin(o), -.025, .015], [.083, .064, .068], "#d4b4a6", o, {
    detail: 22
  })), ce(a);
}
function Qy(e, s, r) {
  const o = [];
  for (let a = 0; a < 94; a++) {
    const n = a * 2.39996,
      i = Math.sqrt(Fe(a + 3)) * .87,
      l = -.22 - r * .61 * Fe(a + 106),
      c = .017 + .033 * Fe(a + 71);
    o.push(Se([e * i * Math.cos(n), s * i * Math.sin(n), l], [c, c * .79, c * .78], a % 5 ? "#b98891" : "#e1a9a1", a, {
      detail: 10
    }));
  }
  return ce(o);
}
const f5 = e => [.09 * Math.sin(e * 4), .16 * Math.cos(e * 3), .12 * Math.sin(e * 2)];
function O2(e, s, r) {
  const o = e.pair * 7 + e.copy,
    a = new I(r * .082 + .032 * Math.sin(.47 * 6 + o), -.04, .055 * Math.sin(.47 * 5.5 + r) + .018 * r);
  return a.applyEuler(new _i(...f5(s))).add(new I(e.x, e.y, .2)), a.toArray();
}
function x5({
  meiosis: e,
  ...s
}) {
  const {
      p: r,
      guides: o,
      change: a
    } = s,
    n = r.stage,
    i = kp(e, n),
    l = av(e, n).map(p => ({
      ...p,
      y: !e && n < 2 ? p.y * .83 : p.y
    })),
    c = Lt(() => {
      const p = {};
      for (let b = 0; b < 2; b++) for (let v = 0; v < 2; v++) for (const M of [!1, !0]) p[`${b}:${v}:${M}`] = Ky(v ? "#78a9bf" : "#cc817b", M, b ? .65 : .96, b * 7 + v);
      const g = {
        one: [2.73, 1.68, .81],
        two: [1.45, 1.38, .67],
        four: [1.25, .93, .55]
      };
      for (const b of Object.keys(g)) {
        const [v, M, S] = g[b];
        p[b] = vo([0, 0, -.01], [v, M, S], .041, "#b67c91", 7, 0, 66), p[b + "gel"] = Se([0, 0, -.039], [v * .96, M * .94, S * .92], "#a86282", 2, {
          cut: !0,
          detail: 58
        }), p[b + "grain"] = Qy(v, M, S);
      }
      return p;
    }, []),
    d = i.cells === 1 ? "one" : i.cells === 2 ? "two" : "four",
    u = i.cells === 1 ? [[0, 0, -.03]] : i.cells === 2 ? [[-1.65, 0, -.03], [1.65, 0, -.03]] : [[-1.65, .98, -.03], [1.65, .98, -.03], [-1.65, -.98, -.03], [1.65, -.98, -.03]],
    h = () => a("stage", (n + 1) % (e ? 5 : 4)),
    m = e ? n < 2 || n === 3 : n === 1 || n === 2,
    f = m ? n === 3 ? [-1.65, 1.65].flatMap(p => [-1.07, 1.07].map(g => [p, g, -.32])) : [[-2.08, .015, -.32], [2.08, .015, -.32]] : [],
    x = Lt(() => ({
      poles: ce(f.flatMap(([p, g, b]) => [Se([p - .052, g, b], [.106, .058, .057], "#d8ae91", 1, {
        detail: 16
      }), Se([p + .052, g, b], [.055, .102, .057], "#bb8e78", 2, {
        detail: 16
      }), ...Array.from({
        length: 9
      }, (v, M) => {
        const S = M * Ke / 9;
        return Ie([[p, g, b], [p + .13 * Math.cos(S), g + .13 * Math.sin(S), b - .04], [p + .22 * Math.cos(S), g + .22 * Math.sin(S), b - .05]], P => .011 - .007 * P, "#a48376", 7, 5);
      })])),
      fibers: ce(n <= 2 ? l.flatMap((p, g) => {
        if (n === 0 && !e || n === 2 && e) return [];
        const b = i.cells === 1 ? 0 : p.x > 0 ? 1.65 : -1.65;
        return (p.duplicated ? [-1, 1] : [-1]).flatMap(M => [-1, 1].map(S => {
          const P = p.duplicated && !(e && n <= 1) ? M : (e ? p.copy === 0 : p.x - b < 0) ? -1 : 1,
            A = b + P * (i.cells === 1 ? 2.08 : 1.12);
          return Ie([[A, .015 + S * .028, -.32], [A * .54 + p.x * .46, p.y * .63 + S * .062, -.25 + S * .044], O2(p, g, M)], T => .013 + .008 * Math.sin(T * Math.PI), "#c4b9b5", 26, 7);
        }));
      }) : e && n === 3 ? l.map((p, g) => {
        const b = p.x > 0 ? 1.65 : -1.65,
          v = p.y > 0 ? 1 : -1;
        return Ie([[b, v * 1.07, -.32], [p.x, p.y, -.18], O2(p, g, -1)], M => .013 + .007 * Math.sin(M * Math.PI), "#c4b9b5", 22, 7);
      }) : [])
    }), [n, e]);
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.08, 2.57, 0],
      children: [u.map((p, g) => t.jsxs(et, {
        at: p,
        children: [t.jsx(me, {
          geometry: c[d],
          kind: "epidermis",
          shadows: !1,
          onClick: h
        }), t.jsx(me, {
          geometry: c[d + "gel"],
          transparent: !0,
          shadows: !1
        }), t.jsx(me, {
          geometry: c[d + "grain"],
          kind: "sheath",
          shadows: !1
        })]
      }, "cell" + g)), m && t.jsx(eM, {
        geometry: x,
        phase: n
      }), l.map((p, g) => t.jsx(et, {
        at: [p.x, p.y, .2],
        children: t.jsx("group", {
          rotation: f5(g),
          children: t.jsx(me, {
            geometry: c[`${p.pair}:${p.copy}:${p.duplicated}`],
            kind: "guard",
            onClick: h
          })
        })
      }, "chrom" + g)), o && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [.65, 2.01, 0],
          children: e ? "减数分裂 · 2n = 4" : "有丝分裂 · 2n = 4"
        }), e && n === 0 && t.jsx(y, {
          at: [.15, -1.51, .48],
          children: "同源染色体成对排列，姐妹染色单体朝同一极"
        }), !e && n === 1 && t.jsx(y, {
          at: [.03, -1.52, .48],
          children: "姐妹染色单体分别朝向两极"
        }), t.jsxs(y, {
          at: [-.2, -1.99, .1],
          children: ["每个当前细胞：", i.chromosomes, "条染色体 / ", i.dna, "个DNA分子"]
        }), t.jsx(Ko, {
          label: "进入下一观察阶段",
          onClick: h
        })]
      })]
    })
  });
}
function eM({
  geometry: e,
  phase: s
}) {
  const r = j.useRef(null),
    o = j.useRef({
      phase: s,
      elapsed: 0
    });
  return oe((a, n) => {
    o.current.phase !== s && (o.current = {
      phase: s,
      elapsed: 0
    }), o.current.elapsed += n, r.current && (r.current.visible = o.current.elapsed > .43);
  }), t.jsxs(t.Fragment, {
    children: [t.jsx(me, {
      geometry: e.poles,
      kind: "guard",
      shadows: !1
    }), t.jsx("group", {
      ref: r,
      children: t.jsx(me, {
        geometry: e.fibers,
        kind: "nerve",
        shadows: !1
      })
    })]
  });
}
const on = ["#d6b687", "#75ad9c", "#cf897b", "#9b91c1"];
const Jd = (e, s) => r => {
  const o = r * Ke * 3 + s * Math.PI;
  return [-2.79 + r * 5.58, e + Math.cos(o) * .394, Math.sin(o) * .394];
};
function ya(e, s, r) {
  return Ie([e, s], o => .027 + .027 * Math.sin(Math.PI * o) ** .7, r, 5, 8);
}
function Kn(e, s, r = 0, o = 1) {
  const a = Array.from({
      length: 110
    }, (l, c) => e(r + (o - r) * c / 109)),
    n = Ie(a, l => .054 + .009 * Math.sin(l * Ke * 20), s, Math.max(22, Math.ceil((o - r) * 145)), 11),
    i = [];
  for (let l = Math.ceil(r * 27); l <= Math.floor(o * 27); l++) {
    const c = e(l / 27);
    i.push(Se(c, [.083, .072, .069], s, l, {
      detail: 12
    }));
  }
  return ce([n, ...i]);
}
function Kd(e, s, r, o = 0, a = 1, n = !1, i) {
  const l = Jd(e, 0),
    c = Jd(e, 1),
    d = [Kn(l, s, o, a), Kn(c, r, o, a)];
  for (let u = Math.ceil(o * 27); u <= Math.floor(a * 27); u++) {
    const h = u / 27,
      m = l(h),
      f = c(h),
      x = m.map((g, b) => (g + f[b]) * .5),
      p = i ? "ATGC".indexOf(i[u % i.length]) : (u * 7 + Math.floor(u / 6)) % 4;
    d.push(ya(m, x, on[n ? p ^ 1 : p]), ya(f, x, on[n ? p : p ^ 1]));
  }
  return ce(d);
}
const oa = (e, s, r) => ({
  key: e,
  label: s,
  min: 0,
  max: r.length - 1,
  step: 1,
  unit: "",
  options: r.map((o, a) => ({
    value: a,
    label: o
  }))
});
const Pl = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const xM = new Set(["bio-mitosis", "bio-meiosis", "bio-dna-replication", "bio-protein", "bio-plasmolysis", "bio-pigments", "bio-pcr", "bio-red-cell"]);
const pM = "本模型为原创放大结构与分步观察示意，不是显微扫描重建或实物尺寸测量；细胞、分子及器官比例、颜色为可读性调整。展开只用于观察，不代表自然组织脱离；过渡动画不是生理或反应速率。";
function g5({
  at: e,
  fill: s,
  onClick: r
}) {
  const o = j.useMemo(() => [[0, .02], [.65, .02], [.71, .06], [.72, .14], [.72, 1.25], [.68, 1.45], [.51, 1.65], [.25, 1.82], [.2, 1.9], [.2, 2.1]].map(([a, n]) => new Re(a, n)), []);
  return t.jsxs("group", {
    position: e,
    onClick: r ? a => {
      a.stopPropagation(), r();
    } : void 0,
    children: [t.jsxs("mesh", {
      renderOrder: 5,
      children: [t.jsx("latheGeometry", {
        args: [o, 64]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsx("group", {
      position: [0, .035, 0],
      children: t.jsx(tt, {
        radius: .68,
        height: 1.3,
        fill: s
      })
    }), t.jsxs("mesh", {
      position: [0, 2.1, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [.2, .018, 12, 48]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }), Array.from({
      length: 5
    }, (a, n) => t.jsxs("mesh", {
      position: [(n % 3 - 1) * .2, .065, Math.floor(n / 3) * .18 - .1],
      children: [t.jsx("dodecahedronGeometry", {
        args: [.055, 0]
      }), t.jsx("meshStandardMaterial", {
        color: "#c6c5b3",
        roughness: .95
      })]
    }, n))]
  });
}
function bM({
  from: e,
  to: s,
  cooling: r
}) {
  const o = new I(...e),
    a = new I(...s),
    n = a.clone().sub(o),
    i = n.length(),
    l = new ys().setFromUnitVectors(new I(0, 1, 0), n.normalize()),
    c = j.useMemo(() => [[.09, .03], [.2, .03], [.2, i - .03], [.09, i - .03], [.09, .03]].map(([d, u]) => new Re(d, u)), [i]);
  return t.jsxs("group", {
    position: e,
    quaternion: l,
    children: [t.jsxs("mesh", {
      position: [0, i / 2, 0],
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [.22, .22, i, 64, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), t.jsxs("mesh", {
      position: [0, i / 2, 0],
      renderOrder: 5,
      children: [t.jsx("cylinderGeometry", {
        args: [.082, .082, i + .4, 40, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt
      })]
    }), [0, i].map(d => t.jsxs("group", {
      position: [0, d, 0],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        renderOrder: 5,
        children: [t.jsx("ringGeometry", {
          args: [.085, .22, 48]
        }), t.jsx("meshPhysicalMaterial", {
          ...Qt
        })]
      }), t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        renderOrder: 6,
        children: [t.jsx("torusGeometry", {
          args: [.22, .018, 12, 48]
        }), t.jsx("meshPhysicalMaterial", {
          ..._a
        })]
      })]
    }, d)), r && t.jsxs("mesh", {
      renderOrder: 2,
      children: [t.jsx("latheGeometry", {
        args: [c, 48]
      }), t.jsx("meshPhysicalMaterial", {
        ...Ni,
        color: "#86b6cd",
        opacity: .18
      })]
    }), t.jsx(ye, {
      points: [[0, .25, -.18], [0, .25, -.55]],
      radius: .045
    }), t.jsx(ye, {
      points: [[0, i - .25, .18], [0, i - .25, .55]],
      radius: .045
    })]
  });
}
function su({
  time: e,
  from: s,
  to: r,
  active: o,
  count: a = 7
}) {
  const n = j.useRef(null),
    i = new I(...s),
    l = new I(...r);
  return oe(() => {
    n.current && (n.current.visible = o(), n.current.children.forEach((c, d) => {
      const u = (e.current * .9 + d / a) % 1;
      c.position.copy(i).lerp(l, u);
    }));
  }), t.jsx("group", {
    ref: n,
    children: Array.from({
      length: a
    }, (c, d) => t.jsxs("mesh", {
      children: [t.jsx("sphereGeometry", {
        args: [.027, 12, 10]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#a2d3de",
        roughness: .04,
        transparent: !0,
        opacity: .75,
        depthWrite: !1
      })]
    }, d))
  });
}
function vM({
  x: e,
  sensor: s,
  top: r = 4.1
}) {
  return t.jsxs("group", {
    children: [t.jsxs("mesh", {
      position: [e, (s + r) / 2, .02],
      renderOrder: 6,
      children: [t.jsx("cylinderGeometry", {
        args: [.045, .045, r - s, 24]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt,
        opacity: .4
      })]
    }), t.jsxs("mesh", {
      position: [e, s, .02],
      children: [t.jsx("sphereGeometry", {
        args: [.07, 24, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#a6604b",
        roughness: .3
      })]
    }), t.jsxs("mesh", {
      position: [e, (s + r - .1) / 2, .02],
      children: [t.jsx("cylinderGeometry", {
        args: [.011, .011, r - .1 - s, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#b56c51"
      })]
    }), t.jsxs("mesh", {
      position: [e, r, .02],
      children: [t.jsx("sphereGeometry", {
        args: [.065, 16, 12]
      }), t.jsx("meshStandardMaterial", {
        color: "#76918b"
      })]
    })]
  });
}
const st = Object.freeze({
  R: 8.314462618,
  T: 298.15,
  P: 101325,
  F: 96485.33212,
  Fe: 55.845,
  O: 15.999,
  K: 39.0983,
  Mn: 54.938044,
  PAtom: 30.973762,
  Pb: 207.2,
  I: 126.90447
});
const bo = Object.freeze({
  KMnO4: st.K + st.Mn + 4 * st.O,
  K2MnO4: 2 * st.K + st.Mn + 4 * st.O,
  MnO2: st.Mn + 2 * st.O,
  O2: 2 * st.O,
  Fe3O4: 3 * st.Fe + 4 * st.O,
  Fe2O3: 2 * st.Fe + 3 * st.O,
  CO: 12.011 + st.O,
  CO2: 12.011 + 2 * st.O,
  PbI2: st.Pb + 2 * st.I
});
const ns = e => e * st.R * st.T / st.P * 1e6;
const Jc = e => e / (st.R * st.T / st.P * 1e6);
const At = e => Math.max(0, Math.min(1, e));
const Ue = (e = 10) => At(e / 10);
function d0(e, s = 10) {
  const r = Ue(s),
    o = e.heat === 1 && e.cool === 1,
    a = At((r - .3) / .7),
    n = o ? e.water * e.fraction / 100 * a : 0,
    i = e.water - n,
    l = i + e.salt,
    c = e.salt / l * 100;
  return {
    progress: r,
    valid: o,
    phase: a,
    distilled: n,
    waterLeft: i,
    sourceMass: l,
    saltLeft: e.salt,
    distillateSalt: 0,
    saltFraction: c,
    active: e.heat === 1 && r > .3 && r < 1,
    value: r === 0 ? "先冷却，后加热；接收端与大气相通" : e.heat !== 1 ? "未加热：没有所示蒸馏转移" : e.cool !== 1 ? "未设冷却：不预测实际收集量" : `理想收集水 ${n.toFixed(1)} g`,
    details: [o ? `剩水 ${i.toFixed(2)} g · 源液NaCl ${e.salt.toFixed(2)} g · 盐质量分数 ${c.toFixed(2)}%` : "不满足本项定量模型条件，保留初始装填供辨认", "指定蒸出比例是控制量，不由加热时间推算；水先汽化再冷凝，NaCl留在源瓶", e.thermometer === void 0 ? "简易版：接收管置冷水浴，蒸气接触冷壁凝结" : e.thermometer === 1 ? "温度计感温端位于蒸气支管处；冷凝水低口进、高口出" : e.thermometer === 0 ? "感温端浸入源液，不能代表蒸气出口温度" : "感温端高于蒸气通道，测点不合适", "仅限水/非挥发NaCl理想分离，忽略夹带、挥发杂质与热量；不把蒸馏等同所有污染物去除"]
  };
}
const b5 = Object.freeze({
  sourceReferenceWater: 200,
  sourceRadius: .68,
  sourceHeight: 1.3,
  receiverCapacity: 100
});
function v5(e) {
  const s = b5;
  return s.sourceRadius ** 2 * s.sourceHeight * s.receiverCapacity / (s.sourceReferenceWater * e ** 2);
}
function y5(e, s = 10) {
  const r = d0(e, s),
    o = b5;
  return {
    source: r.waterLeft / o.sourceReferenceWater,
    receiver: r.distilled / o.receiverCapacity
  };
}
function $i({
  release: e,
  label: s = "开始观察",
  x: r = 1.8
}) {
  return t.jsx(U, {
    at: [r, .08, 1.4],
    label: s,
    onClick: e
  });
}
function SM({
  at: e,
  amount: s
}) {
  const r = j.useMemo(() => Array.from({
    length: 60
  }, (o, a) => [Math.sin(a * 8.3) * .23, Math.floor(a / 12) * .07, Math.cos(a * 4.1) * .23]), []);
  return t.jsx("group", {
    position: e,
    visible: s > 0,
    scale: [1, Math.max(.01, s), 1],
    children: r.map((o, a) => t.jsxs("mesh", {
      position: o,
      children: [t.jsx("sphereGeometry", {
        args: [.055 + a % 3 * .015, 12, 10]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#e0eee9",
        roughness: .1,
        transparent: !0,
        opacity: .65,
        depthWrite: !1
      })]
    }, a))
  });
}
const r0 = (e, s, r, o, a, n, i = "") => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  initial: n,
  unit: i
});
const Wn = (e, s, r, o = 1) => ({
  ...r0(e, s, 0, r.length - 1, 1, o),
  options: r.map((a, n) => ({
    label: a,
    value: n
  }))
});
const Qa = (e, s, r = 1) => Wn(e, s, ["无 / 否", "有 / 是"], r);
const vr = (e, s = 4) => e.toFixed(s);
const N2 = [r0("water", "初始水质量", 40, 100, 10, 80, "g"), r0("salt", "初始NaCl质量", 1, 4, 1, 2, "g"), r0("fraction", "指定蒸出初始水比例", 10, 40, 10, 20, "%"), Qa("cool", "冷却装置工作"), Qa("heat", "加热")];
const L2 = (e, s) => {
  const r = d0(e, s),
    o = r.valid || e.heat === 0;
  return [o ? vr(r.distilled) : "不求解", o ? vr(r.waterLeft) : "不求解", vr(r.saltLeft), o ? vr(r.sourceMass) : "不求解", o ? vr(r.saltFraction) : "不求解", o ? vr(r.distillateSalt) : "不求解"];
};
const D2 = ["模型收集水/g", "模型剩水/g", "源瓶NaCl/g", "模型源液/g", "模型源液盐质量分数/%", "模型馏出NaCl/g"];
function nu(e, s = 10, r = "co2") {
  const o = Ue(s),
    a = r === "hcl" || e.absorbent === 1,
    n = e.sealed === 1 && e.trigger === 1 && a,
    i = n ? .65 * At((o - .12) / .8) : 0;
  return {
    progress: o,
    works: n,
    fill: i,
    jet: n && o > .12 && o < .92,
    value: o === 0 ? "等待引发" : e.sealed ? e.trigger ? a ? "气体被吸收，外压推动液体进入" : "清水对照：不保证明显喷泉" : "未引发" : "漏气，未形成持续喷泉",
    details: [r === "co2" ? "CO₂ + 2NaOH → Na₂CO₃ + H₂O（碱足量）" : "HCl(g) → H⁺(aq) + Cl⁻(aq)", r === "co2" ? a ? "足量NaOH吸收CO₂；酚酞保持红色（碱仍过量）" : "CO₂在清水中溶解有限，不与HCl等同" : "水溶解HCl；紫色石蕊遇酸变红", "气压与喷高只作定性示意，不输出预测压力"]
  };
}
function S5(e, s = 10) {
  const r = Ue(s),
    o = e.aging > 0,
    a = e.aging < 100,
    n = r >= .6,
    i = n ? e.test === 0 ? o ? "加酸有气泡" : "加酸无CO₂" : e.test === 1 ? o ? "白色BaCO₃沉淀" : "无白色沉淀" : a ? "除碳酸根后，酚酞变红" : "除碳酸根后，酚酞不变红" : "等待分样检验";
  return {
    progress: r,
    carbonate: o,
    hydroxide: a,
    precipitate: o && e.test !== 0 && n,
    gas: o && e.test === 0 && r > .2 && r < .85,
    pink: a && e.test === 2 && n,
    value: i,
    details: ["2NaOH + CO₂ → Na₂CO₃ + H₂O", "检验剩余NaOH：先用过量中性BaCl₂沉淀碳酸根，取上清液加酚酞", "原液加酚酞不能区分NaOH与Na₂CO₃；此模型不从颜色推算变质百分比"]
  };
}
function C5(e, s = 10) {
  const r = Ue(s),
    o = e.acid === 1,
    a = e.sample === 0,
    n = e.sample === 1 && !o,
    i = (a || n) && e.barium === 1 && r > .55;
  return {
    progress: r,
    precipitate: i,
    gas: e.sample === 1 && o && r > .1 && r < .5,
    value: r < .55 ? "先处理试样，再加BaCl₂" : e.barium ? a ? "白色沉淀：支持存在硫酸根" : n ? "白色沉淀，但碳酸根干扰未排除" : "未见硫酸钡沉淀" : "未加入检验试剂",
    details: ["稀HCl酸化 → 排除CO₃²⁻等干扰 → BaCl₂", "Ba²⁺ + SO₄²⁻ → BaSO₄↓", "不使用H₂SO₄酸化，避免自行引入待检硫酸根；定性检验不推出含量"]
  };
}
function lu(e, s = 10, r = "carbon") {
  const o = Ue(s),
    a = e.ignite === 1 && o > 0;
  return {
    progress: o,
    active: a,
    done: !1,
    bright: e.gas === 1,
    value: o === 0 ? "等待点燃" : e.ignite ? r === "sulfur" ? a ? e.gas === 1 ? "氧气中蓝紫色火焰" : "空气中微弱淡蓝色火焰" : "燃烧观察结束" : a ? e.gas === 1 ? "氧气中更明亮、放热更剧烈" : "空气中红热、较缓慢燃烧" : "燃烧观察结束" : "未引燃对照",
    details: [r === "sulfur" ? "S + O₂ → SO₂；SO₂是无色气体，不能画成蓝紫色烟雾" : "C + O₂ → CO₂（充分供氧的主反应）；CO₂无色", r === "sulfur" ? "集气瓶底部有碱液，结束后覆盖并吸收SO₂" : "选定充分燃烧主产物，不声称缺氧时也只生成CO₂", "同量初始样品；观察结束仍保留燃烧状态，不从10s动画比较实际反应速率"]
  };
}
const Kc = e => s => {
  s.stopPropagation(), e();
};
function Ps({
  release: e,
  label: s = "开始观察",
  x: r = 1.7
}) {
  return t.jsx(U, {
    at: [r, .08, 1.4],
    label: s,
    onClick: e
  });
}
function Qc({
  at: e,
  kind: s = "zinc",
  visible: r = !0,
  scale: o = 1
}) {
  return t.jsxs("mesh", {
    position: e,
    visible: r,
    scale: o,
    castShadow: !0,
    children: [t.jsx("dodecahedronGeometry", {
      args: [.2, 0]
    }), t.jsx("meshStandardMaterial", {
      color: s === "carbon" ? "#292c2d" : s === "sulfur" ? "#e2ce55" : "#9ca5a0",
      metalness: s === "zinc" ? .7 : .05,
      roughness: .65
    })]
  });
}
function RM({
  kind: e,
  p: s,
  time: r,
  guides: o,
  change: a,
  release: n
}) {
  const i = e === "chem-hcl-fountain",
    l = () => nu(s, r.current, i ? "hcl" : "co2"),
    c = l(),
    d = i ? "#da8c92" : s.absorbent === 1 ? "#ca86ae" : "#a5bdc6";
  return t.jsxs(Dt, {
    width: 7.5,
    children: [t.jsx(Nx, {
      at: [0, 3.1, 0],
      radius: .85,
      fill: () => l().fill,
      color: d
    }), t.jsx(Pe, {
      at: [0, 2.08, 0],
      radius: .24,
      height: .4
    }), t.jsx(dt, {
      at: [0, 1.88, 0],
      radius: .24,
      onClick: () => a("sealed", 1 - s.sealed)
    }), t.jsx(Pe, {
      at: [0, .5, 0],
      radius: 1.05,
      height: 1
    }), t.jsx("group", {
      position: [0, .04, 0],
      children: t.jsx(tt, {
        radius: 1,
        height: .92,
        fill: () => Tx(l().fill).reservoirFraction,
        color: i ? "#a59bbf" : s.absorbent === 1 ? "#bd91b0" : "#9bbcc9"
      })
    }), t.jsx(ye, {
      points: [[0, .12, 0], [0, 1.88, 0], [0, 3.15, 0]],
      radius: .055
    }), t.jsx(Ge, {
      x: -1.55,
      height: 4.35,
      clampAt: 2.1,
      arm: 1.55
    }), c.jet && [-1, 1].map(u => t.jsx(ye, {
      points: [[0, 3.15, 0], [u * .12, 3.6, 0], [u * .4, 3.26, 0], [u * .5, 2.8, 0]],
      radius: .02,
      color: d
    }, u)), t.jsx(wt, {
      time: r,
      base: [0, 3.15, 0],
      height: .45,
      radius: .18,
      active: () => l().jet,
      color: d
    }), t.jsx(Pn, {
      at: [2, 1.7, 0],
      onClick: () => a("trigger", 1 - s.trigger)
    }), t.jsx(Ge, {
      x: 2.5,
      height: 2.7,
      clampAt: 2.4,
      arm: -.5
    }), !i && t.jsx(Mt, {
      at: [-2.5, 0, 0],
      text: s.absorbent ? "NaOH" : "H₂O",
      color: "#526e71",
      onClick: () => a("absorbent", 1 - s.absorbent)
    }), o && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 4.45, 0],
        children: i ? "HCl · 紫石蕊遇酸变红" : "CO₂ · 足量NaOH吸收版本"
      }), t.jsx(de, {
        from: [.75, 1.3, 0],
        to: [.75, 2.1, 0]
      }), t.jsx(y, {
        at: [-2.2, 2.9, 0],
        children: "耗气减压 · 外压推动进液"
      }), t.jsx(y, {
        at: [2, 1.05, .2],
        children: "点击滴管：引发 / 不引发"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换密封 / 漏气",
      onClick: () => a("sealed", 1 - s.sealed)
    }), t.jsx(Ps, {
      release: n,
      label: "注液观察喷泉"
    })]
  });
}
function LM({
  kind: e,
  p: s,
  time: r,
  guides: o,
  change: a,
  release: n
}) {
  const i = e === "chem-naoh-aging",
    l = i ? S5({
      ...s,
      aging: [0, 50, 100][s.aging]
    }, r.current) : C5(s, r.current);
  return t.jsxs(Dt, {
    width: 8.2,
    children: [t.jsx(Lx, {}), [-1.7, 0, 1.7].map((c, d) => {
      const u = i ? d === s.test : d === 2,
        h = i && d === 2 && "pink" in l && l.pink ? "#ca77a4" : "#9cbfc9",
        m = u && l.precipitate && !(i && s.test === 2);
      return t.jsxs(Hj, {
        at: [c, .2, 0],
        children: [t.jsx("group", {
          position: [0, .04, 0],
          children: t.jsx(tt, {
            radius: .245,
            height: 1.25,
            fill: .55,
            color: h
          })
        }), m && t.jsx(Nt, {
          at: [0, .06, 0],
          radius: .22,
          amount: .28,
          color: "#e4e3d6"
        }), t.jsx(wt, {
          time: r,
          base: [0, .12, 0],
          height: .5,
          radius: .14,
          active: () => u && l.gas
        }), o && t.jsx(y, {
          at: [0, 2.55, 0],
          children: i ? ["加盐酸", "中性BaCl₂", "上清液 + 酚酞"][d] : ["原试样", "盐酸酸化", "再加 BaCl₂"][d]
        })]
      }, c);
    }), i && s.test === 2 && l.precipitate && t.jsxs(t.Fragment, {
      children: [t.jsx(Nc, {
        at: [2.85, .13, -.65],
        size: [.75, .14, .5]
      }), t.jsx(Nt, {
        at: [2.85, .22, -.65],
        radius: .25,
        amount: .25,
        color: "#e4e3d6"
      }), o && t.jsx(y, {
        at: [2.8, 1.6, -.4],
        children: "已分离的BaCO₃沉淀"
      })]
    }), t.jsx(Mt, {
      at: [-3.1, 0, -.15],
      text: "HCl",
      color: "#738c87",
      onClick: () => i ? a("test", 0) : a("acid", 1 - s.acid)
    }), t.jsx(Mt, {
      at: [3.1, 0, .1],
      text: "BaCl₂",
      color: "#6d7f81",
      onClick: () => i ? a("test", 1) : a("barium", 1 - s.barium)
    }), t.jsx(Pn, {
      at: [i ? [-1.7, 0, 1.7][s.test] : 1.7, 3, 0],
      onClick: n
    }), o && t.jsx(y, {
      at: [0, 3.9, 0],
      children: i ? ["未变质", "部分变质", "全部变质"][s.aging] + " · 独立分样检验" : ["硫酸盐样品", "碳酸盐干扰样品", "NaCl空白"][s.sample]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: i ? "切换检验支路" : "切换对照样品",
      onClick: () => i ? a("test", (s.test + 1) % 3) : a("sample", (s.sample + 1) % 3)
    }), t.jsx(Ps, {
      release: n,
      label: "加试剂并观察"
    })]
  });
}
function BM({
  kind: e,
  p: s,
  time: r,
  guides: o,
  change: a,
  release: n
}) {
  const i = e === "chem-sulfur-burning",
    l = () => lu(s, r.current, i ? "sulfur" : "carbon"),
    c = l(),
    d = j.useRef(null);
  return oe(() => {
    d.current && (d.current.position.y = 2.7 - .8 * Math.min(1, r.current / 2));
  }), t.jsxs(Dt, {
    width: 7.6,
    children: [t.jsx(Pe, {
      at: [0, 1.5, 0],
      radius: 1,
      height: 3
    }), i && t.jsx("group", {
      position: [0, .04, 0],
      children: t.jsx(tt, {
        radius: .96,
        height: .35,
        fill: 1
      })
    }), t.jsx(Ge, {
      x: -1.65,
      height: 4.5,
      clampAt: 3.7,
      arm: 1.65
    }), t.jsxs("group", {
      ref: d,
      position: [0, 2.7, 0],
      children: [t.jsx(k, {
        from: [0, 0, 0],
        to: [0, 2, 0],
        radius: .035
      }), t.jsxs("mesh", {
        position: [0, 0, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.32, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]
        }), t.jsx("meshStandardMaterial", {
          color: "#758181",
          metalness: .8,
          roughness: .3,
          side: ae
        })]
      }), t.jsx(Qc, {
        at: [0, -.06, 0],
        kind: i ? "sulfur" : "carbon",
        scale: c.done ? .5 : 1
      }), !i && t.jsxs("mesh", {
        position: [0, -.06, 0],
        visible: c.active,
        children: [t.jsx("dodecahedronGeometry", {
          args: [.205, 0]
        }), t.jsx("meshStandardMaterial", {
          color: s.gas ? "#e9b476" : "#bb633f",
          emissive: s.gas ? "#d87c33" : "#82301c",
          emissiveIntensity: s.gas ? 2 : 1
        })]
      }), i && t.jsxs("mesh", {
        position: [0, .17, 0],
        visible: c.active,
        scale: [s.gas ? .9 : .6, s.gas ? 1.7 : .8, s.gas ? .9 : .6],
        children: [t.jsx("sphereGeometry", {
          args: [.23, 32, 24]
        }), t.jsx("meshBasicMaterial", {
          color: s.gas ? "#8e91ed" : "#8eb1db",
          transparent: !0,
          opacity: .65,
          depthWrite: !1
        })]
      })]
    }), t.jsx(Mt, {
      at: [2.3, 0, 0],
      text: i ? "S" : "C",
      color: i ? "#b9a458" : "#464d50",
      onClick: () => a("ignite", 1 - s.ignite)
    }), t.jsx(R, {
      at: [-2.1, .08, .8],
      size: [1, .08, 1],
      color: "#7d8b8a"
    }), o && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 4.85, 0],
        children: [s.gas ? "氧气瓶" : "空气对照", " · 同量初始样品"]
      }), t.jsx(y, {
        at: [0, .6, 1.15],
        children: i ? "底部碱液 · 结束后吸收无色SO₂" : "CO₂无色 · 不添加有色烟"
      }), t.jsx(y, {
        at: [2.2, 2.5, 0],
        children: i ? "蓝色为火焰，不是产物颜色" : "木炭红热发光，氧气中更明亮"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "空气 / 氧气",
      onClick: () => a("gas", 1 - s.gas)
    }), t.jsx(Ps, {
      release: n,
      label: "入瓶观察"
    })]
  });
}
const Tr = (e, s, r, o, a, n, i = "") => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  initial: n,
  unit: i
});
const ms = (e, s, r, o = 1) => ({
  ...Tr(e, s, 0, r.length - 1, 1, o),
  options: r.map((a, n) => ({
    label: a,
    value: n
  }))
});
const lt = (e, s, r = 1) => ms(e, s, ["无 / 否", "有 / 是"], r);
const E0 = "https://edu.rsc.org/";
const U2 = ["辨认倒置气体瓶、密封塞、喷管和下方供液槽", "选择气密性与起始注液条件，点击瓶塞或台面按钮操作", "开始演示，观察上瓶进液与下槽液面下降", "改变一个条件再演示，记录现象与原因"];
const Zt = Object.freeze({
  Cu: 63.546,
  O: 15.999,
  Ca: 40.078,
  C: 12.011,
  H: 1.008,
  Cl: 35.45,
  Na: 22.98976928,
  Al: 26.9815385,
  I: 126.90447,
  CaCO3: 100.086,
  CaOH2: 74.092,
  CO2: 44.009,
  Na2O2: 77.97753856,
  Na2CO3: 105.98753856,
  CuO: 79.545
});
function ko({
  children: e,
  width: s = 8.4
}) {
  return t.jsxs("group", {
    position: [0, .78, 0],
    children: [t.jsx(Me, {
      width: s,
      depth: 3.4
    }), e]
  });
}
function Ta({
  release: e,
  label: s = "开始演示",
  x: r = 1.8
}) {
  return t.jsx(U, {
    at: [r, .08, 1.35],
    label: s,
    onClick: e
  });
}
const L5 = e => s => {
  s.stopPropagation(), e();
};
function D5({
  at: e = [0, 0, 0],
  radius: s = .7
}) {
  return t.jsxs("mesh", {
    position: [e[0], e[1] + .07, e[2]],
    castShadow: !0,
    children: [t.jsx("cylinderGeometry", {
      args: [s, s * .9, .14, 48]
    }), t.jsx("meshStandardMaterial", {
      color: "#dbdbce",
      roughness: .4
    })]
  });
}
const Ds = (e, s, r, o, a, n = "") => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const ca = (e, s, r) => ({
  ...Ds(e, s, Math.min(...r.map(o => o[0])), Math.max(...r.map(o => o[0])), 1),
  options: r.map(([o, a]) => ({
    value: o,
    label: a
  }))
});
const qs = (e, s, r = "有", o = "无") => ca(e, s, [[0, o], [1, r]]);
const ve = (e, s = 3) => e.toFixed(s);
const Cr = e => e === 1 ? "是" : "否";
const so = {
  camera: [4.2, 4.6, 11.9],
  target: [0, 2.2, 0],
  guideInitiallyExpanded: !1
};
function aa(e, s, r) {
  return {
    ...e,
    result: o => s(o),
    record: o => r(o),
    simulation: {
      duration: () => 10,
      label: "开始演示",
      clockLabel: "演示时钟",
      runningLabel: "演示中",
      endLabel: "演示完成",
      recordPendingLabel: "演示完成后记录",
      result: s,
      record: r
    }
  };
}
const So = e => s => {
  s.stopPropagation(), e();
};
function Ao({
  children: e,
  width: s = 7.6,
  depth: r = 3.1
}) {
  return t.jsxs("group", {
    position: [0, .78, 0],
    children: [t.jsx(Me, {
      width: s,
      depth: r
    }), e]
  });
}
function Qo({
  release: e,
  label: s = "开始演示",
  x: r = 1.5,
  z: o = 1.25
}) {
  return t.jsx(U, {
    at: [r, .08, o],
    label: s,
    onClick: e
  });
}
const Ks = (e, s, r, o, a, n = "") => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const Vl = (e, s, r) => ({
  ...Ks(e, s, Math.min(...r.map(o => o[0])), Math.max(...r.map(o => o[0])), 1),
  options: r.map(([o, a]) => ({
    value: o,
    label: a
  }))
});
const Is = (e, s, r = "具备", o = "缺少") => Vl(e, s, [[0, o], [1, r]]);
const ue = (e, s = 2) => Number(e).toFixed(s);
function Lo(e, s, r) {
  return {
    ...e,
    result: o => s(o),
    record: o => r(o),
    simulation: {
      duration: () => 10,
      label: "开始演示",
      clockLabel: "演示时钟",
      runningLabel: "演示中",
      endLabel: "演示完成",
      recordPendingLabel: "演示完成后记录",
      result: s,
      record: r
    }
  };
}
const l9 = [4.2, 4.4, 10.7];
const c9 = [0, 2.15, 0];
const ro = {
  camera: l9,
  target: c9,
  guideInitiallyExpanded: !1
};
const Jt = 9.81;
const Fa = (e, s, r) => Math.max(s, Math.min(r, e));
function G5(e, s, r, o) {
  const a = s * Jt,
    i = a > 0 ? e / a : .85 / e,
    l = Fa(o ?? i, 0, i),
    c = l >= i - 1e-10,
    d = a > 0 ? Math.max(0, e - a * l) : e,
    u = e * l - .5 * a * l * l,
    h = a > 0 && c,
    m = .5 * r * d ** 2,
    f = r * a * u;
  return {
    duration: i,
    time: l,
    distance: u,
    velocity: d,
    acceleration: h ? 0 : -a,
    force: h ? 0 : r * a,
    kinetic: m,
    loss: f,
    initialEnergy: .5 * r * e ** 2,
    stopped: h,
    ended: c,
    stage: h ? "阻力使小车停止" : c ? "观察结束 · 小车仍在匀速运动" : s === 0 ? "理想无阻力 · 匀速前进" : "受阻力 · 逐渐减速"
  };
}
const _0 = new Map();
function u9(e, s, r, o) {
  const a = [e, s, r, o].join(":");
  if (_0.has(a)) return _0.get(a);
  const n = .5 * e * s ** 2,
    i = .14,
    l = r,
    c = 160,
    d = g => Math.sqrt((i + g) ** 2 - l * l),
    u = g => e + n * (1 - l * l / (i + g) ** 2) / (l * l),
    h = g => Math.sqrt(2 * u(g * g) / (e * Jt)),
    m = [{
      q: 0,
      time: 0
    }];
  let f = 0;
  for (let g = 1; g <= c; g++) {
    const b = Math.sqrt(o) * (g - 1) / c,
      v = Math.sqrt(o) * g / c;
    f += (v - b) * (h(b) + 4 * h((b + v) / 2) + h(v)) / 6, m.push({
      q: v,
      time: f
    });
  }
  const p = {
    inertia: n,
    initialFreeHeight: i,
    free: d,
    effective: u,
    angular: g => (d(g) - d(0)) / l - Math.asin(l / i) + Math.asin(l / (i + g)),
    rows: m,
    downTime: f,
    duration: 2 * f
  };
  return _0.size >= 48 && _0.clear(), _0.set(a, p), p;
}
function U5(e, s, r, o, a) {
  const n = u9(e, s, r, o),
    i = Fa(a ?? n.duration, 0, n.duration),
    l = i >= n.duration - 1e-10,
    c = i >= n.downTime,
    d = c ? n.duration - i : i;
  let u = 0,
    h = n.rows.length - 1;
  for (; h - u > 1;) {
    const X = u + h >> 1;
    n.rows[X].time < d ? u = X : h = X;
  }
  const m = n.rows[u],
    f = n.rows[h],
    x = Fa((d - m.time) / (f.time - m.time), 0, 1),
    p = m.q + (f.q - m.q) * x,
    g = l ? 0 : p * p,
    b = n.initialFreeHeight + g,
    v = r,
    M = Math.sqrt(1 - v * v / (b * b)),
    S = Math.sqrt(2 * e * Jt * g / n.effective(g)),
    P = l ? 0 : (c ? -1 : 1) * S,
    A = -S * M / v,
    T = -(c ? 2 * n.angular(o) - n.angular(g) : n.angular(g)),
    F = l ? 0 : (e * Jt - n.inertia * S * S / (b * b * b)) / n.effective(g),
    _ = .5 * e * S * S,
    z = .5 * n.inertia * A * A,
    L = e * Jt * (o - g),
    $ = n.free(g),
    H = n.free(o) - $;
  return {
    duration: n.duration,
    time: i,
    downTime: n.downTime,
    inertia: n.inertia,
    acceleration: F,
    verticalStringAcceleration: Jt / (1 + n.inertia / (e * v * v)),
    descent: g,
    downwardVelocity: P,
    angle: T,
    omega: A,
    translation: _,
    rotation: z,
    potential: L,
    energy: _ + z + L,
    tension: e * (Jt - F) / (2 * M),
    woundLength: H,
    freeLength: $,
    totalStringLength: n.free(o),
    tangentX: (c ? 1 : -1) * v * M,
    tangentRise: v * v / b,
    rising: c,
    ended: l,
    stage: l ? "回到起点 · 保持销锁定" : c ? "重新绕绳 · 回升" : "放绳下降 · 转动加快"
  };
}
const o0 = .25;
const O0 = new Map();
const as = 25 * Math.PI / 180;
const ai = 5 / 7;
const Mi = e => ({
  x: o0 * Math.sin(e),
  y: o0 * (1 - Math.cos(e)),
  angle: e
});
function B2(e, s, r) {
  const o = o0,
    a = 96;
  let n = 0;
  const i = c => o / Math.sqrt(2 * ai * Jt * (e - o * (1 - Math.cos(c)))),
    l = [{
      angle: s,
      time: 0,
      rate: 1 / i(s)
    }];
  for (let c = 1; c <= a; c++) {
    const d = s + (r - s) * (c - 1) / a,
      u = s + (r - s) * c / a;
    n += (u - d) / 6 * (i(d) + 4 * i((d + u) / 2) + i(u)), l.push({
      angle: u,
      time: n,
      rate: 1 / i(u)
    });
  }
  return {
    items: l,
    duration: n
  };
}
function Th(e, s) {
  const r = `${e}:${s}`;
  if (O0.has(r)) return O0.get(r);
  const o = s * Math.PI / 180,
    a = Mi(-as),
    n = Mi(o),
    i = (e - a.y) / Math.sin(as),
    l = ai * Jt * Math.sin(as),
    c = Math.sqrt(2 * i / l),
    d = B2(e, -as, 0),
    u = o > 0 ? B2(e, 0, o) : {
      items: [],
      duration: 0
    },
    h = Math.sqrt(2 * ai * Jt * (e - n.y)),
    m = ai * Jt * Math.sin(o),
    f = o > 0 ? (e - n.y) / Math.sin(o) : .9,
    x = o > 0 ? h / m : f / h,
    p = {
      x: a.x - i * Math.cos(as),
      y: e,
      angle: -as
    },
    g = c + d.duration,
    b = g + u.duration,
    v = {
      height: e,
      rightAngle: o,
      start: p,
      left: a,
      right: n,
      leftLength: i,
      rightLength: f,
      leftAcceleration: l,
      rightAcceleration: m,
      leftTime: c,
      leftArc: d,
      rightArc: u,
      rightSpeed: h,
      bottomTime: g,
      rightStraightTime: b,
      straightTime: x,
      duration: b + x
    };
  return O0.size >= 48 && O0.clear(), O0.set(r, v), v;
}
const H2 = .08;
const ni = .002;
const W0 = .005;
const Yl = .002;
function $5(e, s, r, o, a) {
  const n = s * Jt,
    i = .18,
    l = i / e,
    c = e / n,
    d = e * e / (2 * n) > H2,
    u = d ? (e - Math.sqrt(e * e - 2 * n * H2)) / n : 0,
    h = n * u,
    m = .5 * n * u ** 2,
    f = o + Yl + ni / 2,
    x = W0 + ni / 2,
    p = Math.sqrt(2 * (f - x) / Jt),
    g = u + p,
    b = d ? Math.max(l, g) : l,
    v = Fa(a ?? b, 0, b),
    M = Math.min(i, e * v);
  let S,
    P = f,
    A,
    T = 0,
    F,
    _ = !1;
  if (d && v >= u) {
    const L = Math.min(v - u, p);
    S = m + h * L, P = f - .5 * Jt * L * L, _ = v >= g - 1e-10, A = _ ? 0 : h, T = _ ? 0 : -Jt * L, F = _ ? "硬币落入杯底" : "失去支撑 · 硬币下落";
  } else {
    const L = Math.min(v, c);
    S = .5 * n * L * L + e * Math.max(0, v - c), A = Math.min(e, n * v), F = v < c ? "卡片摩擦使硬币加速" : "硬币随卡片移动";
  }
  const z = v >= b - 1e-10;
  return z && !d && (F = "观察结束 · 硬币仍随卡片移动"), {
    duration: b,
    time: v,
    cardX: M,
    cardVelocity: !d || v < l ? e : 0,
    coinX: S,
    coinY: P,
    vx: A,
    vy: T,
    landed: _,
    ended: z,
    losesSupport: d,
    releaseTime: u,
    landingTime: g,
    relative: M - S,
    friction: (!d || v < u) && v < c ? r * n : 0,
    kinetic: .5 * r * (A * A + T * T),
    stage: F
  };
}
const q1 = .15;
function H5(e, s, r, o, a, n) {
  const i = q1 / e,
    l = e / s,
    c = r * Jt,
    d = !a && l > c + 1e-12,
    u = d ? c : l,
    h = e / u,
    m = i + Math.max(s, h),
    f = Fa(n ?? m, 0, m),
    x = Math.max(0, f - i),
    p = Math.min(x, s),
    g = Math.min(x, h),
    b = f <= i,
    v = b ? e * f : q1 + e * p - .5 * l * p * p,
    M = b ? e * f : q1 + e * g - .5 * u * g * g,
    S = b ? e : Math.max(0, e - l * x),
    P = b ? e : Math.max(0, e - u * x),
    A = M - v,
    T = f >= m - 1e-10,
    F = d ? o * c * A : 0;
  return {
    duration: m,
    time: f,
    brakeStart: i,
    brakeDeceleration: l,
    loadDeceleration: u,
    cartDistance: v,
    loadDistance: M,
    cartSpeed: S,
    loadSpeed: P,
    relative: A,
    slipping: d,
    ended: T,
    frictionHeat: F,
    loadKinetic: .5 * o * P ** 2,
    loadForce: b || P === 0 ? 0 : -o * u,
    stage: T ? d ? "小车与载荷均停止 · 载荷前移" : "小车与载荷一同停止" : b ? "共同匀速前进" : a ? "固定带约束 · 随车制动" : d ? "小车制动 · 载荷继续向前滑动" : "静摩擦足够 · 载荷随车制动"
  };
}
const Hi = e => s => {
  s.stopPropagation(), e();
};
function Bo({
  at: e,
  size: s,
  color: r = "#a38a64"
}) {
  return t.jsxs("mesh", {
    position: e,
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("boxGeometry", {
      args: s
    }), t.jsx("meshStandardMaterial", {
      color: r,
      roughness: .78
    })]
  });
}
function W5({
  wheels: e,
  length: s = .18,
  width: r = .11,
  wheelRadius: o = .022,
  deck: a = .065,
  children: n
}) {
  const i = o * 1.28,
    l = s * .35;
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [0, (i + a) / 2, 0],
      size: [s, a - i, r],
      color: "#42666b"
    }), t.jsx(Bo, {
      at: [0, a - .003, 0],
      size: [s - .008, .006, r - .006],
      color: "#9c8a65"
    }), [-1, 1].map(c => t.jsx(k, {
      from: [c * l, o, -r * .63],
      to: [c * l, o, r * .63],
      radius: .003,
      color: "#bcc5c4"
    }, c)), [-1, 1].flatMap((c, d) => [-1, 1].map((u, h) => t.jsxs("group", {
      ref: m => {
        m && (e.current[d * 2 + h] = m);
      },
      position: [c * l, o, u * r * .59],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [o, o, .013, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#252b2d",
          roughness: .7
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, u * .007],
        children: [t.jsx("torusGeometry", {
          args: [o * .65, .002, 8, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#acb6b5",
          metalness: .8,
          roughness: .24
        })]
      }), t.jsx(k, {
        from: [0, 0, u * .008],
        to: [o * .7, 0, u * .008],
        radius: .0018,
        color: "#ccb874"
      })]
    }, `${c}:${u}`))), n]
  });
}
function f9({
  radius: e,
  axle: s,
  rotor: r
}) {
  return t.jsx(t.Fragment, {
    children: t.jsxs("group", {
      ref: r,
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [e, e, .015, 72]
        }), t.jsx("meshStandardMaterial", {
          color: "#c19047",
          metalness: .82,
          roughness: .27
        })]
      }), [-1, 1].map(o => t.jsxs("group", {
        position: [0, 0, o * .008],
        children: [t.jsxs("mesh", {
          children: [t.jsx("torusGeometry", {
            args: [e * .9, .0018, 10, 64]
          }), t.jsx("meshStandardMaterial", {
            color: "#e6ca82",
            metalness: .86,
            roughness: .22
          })]
        }), [0, 1, 2].map(a => t.jsx("group", {
          rotation: [0, 0, a * Math.PI / 3],
          children: t.jsx(k, {
            from: [-e * .7, 0, 0],
            to: [e * .7, 0, 0],
            radius: .0018,
            color: "#71512d"
          })
        }, a))]
      }, o)), t.jsx(k, {
        from: [0, 0, -.13],
        to: [0, 0, .13],
        radius: s,
        color: "#bfc6c3"
      })]
    })
  });
}
function p9({
  points: e,
  width: s = .15,
  thickness: r = .012
}) {
  const o = j.useMemo(() => {
    const a = [],
      n = (l, c, d, u) => a.push(...l, ...c, ...d, ...l, ...d, ...u);
    for (let l = 0; l < e.length - 1; l++) {
      const c = e[l],
        d = e[l + 1],
        u = [c.surfaceX, c.surfaceY, -s / 2],
        h = [c.surfaceX, c.surfaceY, s / 2],
        m = [d.surfaceX, d.surfaceY, -s / 2],
        f = [d.surfaceX, d.surfaceY, s / 2],
        x = [c.surfaceX + r * Math.sin(c.angle), c.surfaceY - r * Math.cos(c.angle), -s / 2],
        p = [x[0], x[1], s / 2],
        g = [d.surfaceX + r * Math.sin(d.angle), d.surfaceY - r * Math.cos(d.angle), -s / 2],
        b = [g[0], g[1], s / 2];
      n(u, h, f, m), n(x, g, b, p), n(u, m, g, x), n(h, p, b, f), l === 0 && n(u, x, p, h), l === e.length - 2 && n(m, f, b, g);
    }
    const i = new Xe();
    return i.setAttribute("position", new re(a, 3)), i.computeVertexNormals(), i;
  }, [e, s, r]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsxs(t.Fragment, {
    children: [t.jsx("mesh", {
      geometry: o,
      castShadow: !0,
      receiveShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        color: "#8e7551",
        roughness: .66,
        side: ae
      })
    }), [-1, 1].map(a => t.jsx(q, {
      points: e.map(n => [n.surfaceX, n.surfaceY + .003, a * (s / 2 - .005)]),
      color: "#b6bdb2",
      lineWidth: 2
    }, a))]
  });
}
const fs = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const Al = (e, s, r) => {
  const o = Math.min(...r.map(l => l[0])),
    a = Math.max(...r.map(l => l[0])),
    n = (l, c) => c ? n(c, l % c) : l,
    i = r.map(l => Math.round((l[0] - o) * 1e3)).reduce(n, 0) / 1e3;
  return {
    ...fs(e, s, o, a, i || 1, ""),
    options: r.map(([l, c]) => ({
      value: l,
      label: c
    }))
  };
};
const he = (e, s = 3) => e.toFixed(s);
const V2 = "https://openstax.org/books/college-physics-2e/pages/4-2-newtons-first-law-of-motion-inertia";
const mn = 9.81;
const y9 = 4;
const Os = .65;
function Uh(e, s, r, o = !1) {
  const a = e * mn,
    n = s * a;
  return {
    normal: a,
    friction: n,
    tension: n,
    distance: r,
    heat: n * r,
    frictionOnBlock: o ? n : -n,
    holdingOnBlock: o ? -n : n,
    blockDisplacement: o ? 0 : r,
    relativeDisplacement: r
  };
}
function Bh(e, s) {
  const r = s * y9;
  return e === "board" ? {
    boardX: -1 + r,
    blockX: 0,
    boardHalf: 2.3,
    blockHalf: .5
  } : e === "stack" ? {
    boardX: -.4 + r,
    blockX: 0,
    boardHalf: 1.6,
    blockHalf: .4
  } : {
    blockX: -1.5 + r,
    boardX: 0,
    boardHalf: 3.2,
    blockHalf: .5
  };
}
function Sn(e, s, r, o, a = 0) {
  const n = j.useRef(!1),
    i = j.useRef(0),
    l = j.useRef(new I()),
    c = new Ms(new I(0, 0, 1), -a),
    d = u => {
      n.current && (u.stopPropagation(), n.current = !1, u.target.releasePointerCapture?.(u.pointerId), o(!1));
    };
  return {
    onPointerDown: u => {
      u.stopPropagation(), u.ray.intersectPlane(c, l.current) && (i.current = s(l.current) - e, n.current = !0, u.target.setPointerCapture?.(u.pointerId), o(!0));
    },
    onPointerMove: u => {
      n.current && (u.stopPropagation(), u.ray.intersectPlane(c, l.current) && r(s(l.current) - i.current));
    },
    onPointerUp: d,
    onPointerCancel: d
  };
}
function Vo({
  at: e,
  size: s,
  dark: r = !1
}) {
  const o = j.useMemo(() => {
    const a = document.createElement("canvas");
    a.width = 512, a.height = 256;
    const n = a.getContext("2d");
    n.fillStyle = r ? "#6b4c32" : "#b58b56", n.fillRect(0, 0, 512, 256);
    for (let l = 0; l < 76; l++) {
      const c = l * 3.5;
      n.strokeStyle = l % 4 === 0 ? "#4c32162b" : "#eacb9625", n.lineWidth = l % 4 === 0 ? 1.3 : .7, n.beginPath();
      for (let d = 0; d <= 512; d += 8) {
        const u = c + Math.sin(d * .018 + l * .5) * 1.7 + Math.sin(d * .004 + l) * 3;
        d === 0 ? n.moveTo(d, u) : n.lineTo(d, u);
      }
      n.stroke();
    }
    const i = new es(a);
    return i.colorSpace = zt, i.anisotropy = 4, i;
  }, [r]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsx(Bt, {
    position: e,
    args: s,
    radius: .018,
    smoothness: 2,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshStandardMaterial", {
      map: o,
      roughness: .74
    })
  });
}
function wi({
  x: e = 0,
  z: s = 0,
  top: r,
  grams: o
}) {
  return o > 0 ? t.jsx(ws, {
    at: [e, r - .014, s],
    grams: o,
    scale: .7
  }) : null;
}
function u0({
  at: e
}) {
  return t.jsxs("mesh", {
    position: e,
    children: [t.jsx("torusGeometry", {
      args: [.055, .012, 10, 24]
    }), t.jsx("meshStandardMaterial", {
      color: "#aab5b5",
      metalness: .8,
      roughness: .24
    })]
  });
}
function Cn({
  hook: e,
  value: s,
  max: r = 10,
  direction: o = 1
}) {
  return t.jsx("group", {
    position: [e[0] + o * 1.16 * Os, e[1], e[2]],
    rotation: [0, 0, -o * Math.PI / 2],
    scale: Os,
    children: t.jsx(Bs, {
      value: s,
      max: r
    })
  });
}
function e1({
  min: e = -2.7,
  max: s = 3.4,
  y: r,
  z: o
}) {
  return t.jsxs(t.Fragment, {
    children: [[e, s].map(a => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [a, .06, o],
        size: [.35, .12, .34]
      }), t.jsx(k, {
        from: [a, .12, o],
        to: [a, r, o],
        radius: .035
      })]
    }, a)), t.jsx(k, {
      from: [e, r, o],
      to: [s, r, o],
      radius: .035
    })]
  });
}
function Si({
  at: e,
  railZ: s
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [e[0], e[1], s],
      size: [.22, .2, .22],
      color: "#7b8b91"
    }), t.jsx(k, {
      from: [e[0], e[1], s],
      to: e,
      radius: .025
    }), t.jsxs("mesh", {
      position: e,
      children: [t.jsx("sphereGeometry", {
        args: [.085, 24, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#934f3e",
        roughness: .35
      })]
    })]
  });
}
function Z5({
  at: e,
  z: s = -1
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [e[0], .06, s],
      size: [.4, .12, .45]
    }), t.jsx(k, {
      from: [e[0], .12, s],
      to: [e[0], e[1], s],
      radius: .04
    }), t.jsx(k, {
      from: [e[0], e[1], s],
      to: e,
      radius: .03
    }), t.jsx(R, {
      at: [e[0], e[1], s],
      size: [.16, .16, .16],
      color: "#aa9164"
    })]
  });
}
function t1({
  zero: e,
  length: s,
  max: r,
  y: o,
  z: a,
  pointer: n
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Le, {
      at: [e + s / 2, o, a],
      length: s,
      max: r,
      unit: "cm"
    }), t.jsx(R, {
      at: [e + s / 2, o - .155, a],
      size: [s, .04, .12],
      color: "#7a8586"
    }), t.jsx(k, {
      from: [n, o + .2, a + .05],
      to: [n, o + .135, a + .05],
      radius: .008,
      color: "#c25a45"
    })]
  });
}
const Rt = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const J1 = "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction";
const K1 = "这是规定相对滑动方向下的匀速取样；行程0是取样起点，不是静摩擦状态。拖动改变取样位置，不把鼠标速度当真实速度；未模拟启动、加速或最大静摩擦。忽略测力计质量与外接点伸长，读数为理论值。";
const Fl = (e, s = !1) => Uh(e.mass / 1e3, e.mu, e.distance / 100, s);
const wa = 9.81;
const Be = 10;
function fn(e, s, r) {
  const o = s * r,
    a = e * o,
    n = a * wa;
  return {
    density: e,
    area: s,
    height: r,
    side: Math.sqrt(s),
    volume: o,
    mass: a,
    force: n,
    pressure: n / s
  };
}
function J5(e, s, r, o, a, n, i) {
  const l = Math.min(a, n) * i,
    c = [{
      area: r,
      height: a
    }, {
      area: o,
      height: n
    }].map(({
      area: d,
      height: u
    }) => {
      const h = e === "force" ? s / (d * u) : s / (wa * u),
        m = fn(h, d, u),
        f = fn(h, d, u - l),
        x = fn(h, d, l);
      return {
        density: h,
        area: d,
        height: u,
        cut: l,
        initial: m,
        remaining: f,
        removed: x
      };
    });
  return {
    mode: e,
    cut: l,
    specimens: c
  };
}
const vs = .32;
const qo = .75;
const Kt = (e, s = 2) => e.toFixed(s);
function s1(e, s, r, o) {
  const a = j.useRef(!1),
    n = j.useRef(0),
    i = j.useRef(new I()),
    l = j.useRef(new Ms(new I(0, 0, 1), 0)),
    c = d => {
      a.current && (d.stopPropagation(), a.current = !1, d.target.releasePointerCapture?.(d.pointerId), o(!1));
    };
  return {
    onPointerDown: d => {
      d.stopPropagation(), d.ray.intersectPlane(l.current, i.current) && (n.current = s(i.current.y) - e, a.current = !0, d.target.setPointerCapture?.(d.pointerId), o(!0));
    },
    onPointerMove: d => {
      a.current && (d.stopPropagation(), d.ray.intersectPlane(l.current, i.current) && r(s(i.current.y) - n.current));
    },
    onPointerUp: c,
    onPointerCancel: c
  };
}
function xn({
  at: e,
  text: s,
  width: r = 1.5,
  height: o = .28,
  color: a = "#bfd8ce"
}) {
  const n = j.useMemo(() => {
    const i = document.createElement("canvas");
    i.width = 1024, i.height = 192;
    const l = i.getContext("2d");
    l.fillStyle = "#14252b", l.fillRect(0, 0, 1024, 192), l.strokeStyle = "#567078", l.lineWidth = 8, l.strokeRect(4, 4, 1016, 184), l.fillStyle = a, l.font = "54px Arial", l.textAlign = "center", l.textBaseline = "middle", l.fillText(s, 512, 96, 980);
    const c = new es(i);
    return c.colorSpace = zt, c;
  }, [s, a]);
  return j.useEffect(() => () => n.dispose(), [n]), t.jsxs("mesh", {
    position: e,
    children: [t.jsx("planeGeometry", {
      args: [r, o]
    }), t.jsx("meshBasicMaterial", {
      map: n,
      toneMapped: !1
    })]
  });
}
function r1({
  x: e = 0,
  z: s = 0,
  force: r,
  caption: o = "压力"
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [[-.72, .72].flatMap(a => [-.58, .58].map(n => t.jsxs("mesh", {
      position: [a, .035, n],
      children: [t.jsx("cylinderGeometry", {
        args: [.08, .08, .07, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#11191d",
        roughness: .8
      })]
    }, `${a}:${n}`))), t.jsx(R, {
      at: [0, .14, 0],
      size: [1.9, .22, 1.65],
      color: "#3f5964"
    }), t.jsx(R, {
      at: [0, .285, 0],
      size: [1.88, .07, 1.58],
      color: "#b5c1c1"
    }), t.jsx(xn, {
      at: [0, .145, .834],
      text: `${o}  ${Kt(r)} N`,
      width: 1.42,
      height: .14
    }), t.jsxs("mesh", {
      position: [.82, .15, .84],
      children: [t.jsx("sphereGeometry", {
        args: [.022, 12, 8]
      }), t.jsx("meshStandardMaterial", {
        color: "#8dd5ad",
        emissive: "#417c58"
      })]
    })]
  });
}
function Ci({
  x: e = 0,
  z: s = 0,
  bottom: r = vs,
  area: o,
  height: a,
  color: n = "#aa7957"
}) {
  const i = Math.sqrt(o) * Be,
    l = a * Be;
  return l < 1e-8 ? null : t.jsxs("mesh", {
    position: [e, r + l / 2, s],
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("boxGeometry", {
      args: [i, l, i]
    }), t.jsx("meshStandardMaterial", {
      color: n,
      metalness: .22,
      roughness: .46
    }), t.jsx(ui, {
      color: "#d6c2a4",
      threshold: 20
    })]
  });
}
function Pi({
  x: e = 0,
  z: s = 0,
  y: r = vs,
  area: o,
  color: a = "#e0c181"
}) {
  const n = Math.sqrt(o) * Be / 2;
  return t.jsx(q, {
    points: [[e - n, r + .006, s - n], [e + n, r + .006, s - n], [e + n, r + .006, s + n], [e - n, r + .006, s + n], [e - n, r + .006, s - n]],
    color: a,
    lineWidth: 2
  });
}
function eg({
  x: e,
  z: s = 0
}) {
  return t.jsxs("group", {
    position: [e, 0, s],
    children: [t.jsx(R, {
      at: [0, .05, 0],
      size: [1.95, .1, 1.85],
      color: "#58666b"
    }), [-1, 1].map(r => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [r * .96, .13, 0],
        size: [.03, .16, 1.85]
      }), t.jsx(R, {
        at: [0, .13, r * .91],
        size: [1.95, .16, .03]
      })]
    }, r))]
  });
}
function o1({
  x: e,
  z: s = 0,
  bottom: r = vs,
  max: o = 30
}) {
  const a = o / 100 * Be;
  return t.jsxs("group", {
    children: [t.jsx(R, {
      at: [e, .05, s - .12],
      size: [.42, .1, .45]
    }), t.jsx(k, {
      from: [e, .1, s - .12],
      to: [e, r + a + .08, s - .12],
      radius: .024
    }), [r + .12, r + a - .12].map(n => t.jsx(k, {
      from: [e, n, s - .12],
      to: [e, n, s - .02],
      radius: .014
    }, n)), t.jsx(Le, {
      at: [e, r + a / 2, s],
      vertical: !0,
      length: a,
      max: o,
      unit: "cm"
    })]
  });
}
function tg({
  p: e,
  guides: s,
  change: r,
  drag: o,
  equalPressure: a
}) {
  const n = J5(a ? "pressure" : "force", a ? e.initialPressure : e.mass, e.areaA / 1e4, e.areaB / 1e4, e.heightA / 100, e.heightB / 100, e.cut / 100),
    i = Math.min(e.heightA, e.heightB) / 100,
    l = s1(e.cut, c => (e.heightA / 100 - (c - qo - vs) / Be) / i * 100, c => r("cut", Math.round($e(c, 0, 80))), o);
  return t.jsxs("group", {
    position: [.5, qo, 0],
    children: [t.jsx(Me, {
      width: 7.1,
      depth: 5.5
    }), n.specimens.map((c, d) => {
      const u = d ? 1.35 : -1.35,
        h = .7,
        m = vs + c.remaining.height * Be,
        f = c.initial.side * Be;
      return t.jsxs("group", {
        children: [t.jsx(r1, {
          x: u,
          z: h,
          force: c.remaining.force
        }), t.jsx(Ci, {
          x: u,
          z: h,
          area: c.area,
          height: c.remaining.height,
          color: d ? "#839eaa" : "#b48b65"
        }), t.jsx(Pi, {
          x: u,
          z: h,
          area: c.area
        }), t.jsx(eg, {
          x: u,
          z: -1.4
        }), t.jsx(Ci, {
          x: u,
          z: -1.4,
          bottom: .1,
          area: c.area,
          height: c.removed.height,
          color: d ? "#839eaa" : "#b48b65"
        }), t.jsxs("group", {
          ...(d === 0 ? l : {}),
          children: [t.jsx(Pi, {
            x: u,
            z: h,
            y: m,
            area: c.area,
            color: "#f2b06b"
          }), t.jsxs("mesh", {
            position: [u, m, h + f / 2 + .07],
            children: [t.jsx("sphereGeometry", {
              args: [.075, 20, 12]
            }), t.jsx("meshStandardMaterial", {
              color: "#e3a45d",
              metalness: .55,
              roughness: .28
            })]
          })]
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsxs(y, {
            at: [u, m + .28, h],
            children: [d ? "乙" : "甲", " 剩余 ", Kt(c.remaining.height * 100, 1), " cm"]
          }), t.jsxs(y, {
            at: [u, .66, 1.78],
            children: [Kt(c.remaining.pressure / 1e3, 3), " kPa"]
          }), t.jsx(y, {
            at: [u, .1 + c.removed.height * Be + .3, -1.4],
            children: c.removed.height > 0 ? `已移走 ${Kt(c.removed.mass, 3)} kg` : "切下部分存放区"
          })]
        }), t.jsx(xn, {
          at: [u, vs + .13, h + f / 2 + .01],
          text: `${d ? "乙" : "甲"} ρ ${Kt(c.density, 0)} kg/m³`,
          width: f * .93,
          height: .13
        })]
      }, d);
    }), t.jsx(o1, {
      x: -2.6,
      z: .7
    }), s && t.jsxs(y, {
      at: [0, 4, -.2],
      children: ["共同切厚 ", Kt(n.cut * 100, 1), " cm · 后方托盘独立承重"]
    }), t.jsx(U, {
      at: [-1, .05, 2.35],
      label: "拖动甲的橙色切面",
      onClick: () => r("cut", e.cut >= 80 ? 0 : Math.min(80, e.cut + 10))
    }), t.jsx(U, {
      at: [1.45, .05, 2.35],
      label: "恢复未切割",
      onClick: () => r("cut", 0)
    })]
  });
}
function N9(e) {
  return t.jsx(tg, {
    ...e,
    equalPressure: !1
  });
}
function L9(e) {
  return t.jsx(tg, {
    ...e,
    equalPressure: !0
  });
}
function D9({
  holes: e
}) {
  const s = j.useMemo(() => {
    const r = new Mr();
    return r.moveTo(-.75, 0), r.lineTo(.75, 0), r.lineTo(.75, 5.3), r.lineTo(-.75, 5.3), r.closePath(), e.forEach(o => {
      const a = new Ei();
      a.absarc(0, o, .035, 0, Math.PI * 2, !0), r.holes.push(a);
    }), r;
  }, [e.join(",")]);
  return t.jsxs("mesh", {
    position: [-1.75, .17, 0],
    rotation: [0, Math.PI / 2, 0],
    children: [t.jsx("extrudeGeometry", {
      args: [s, {
        depth: .018,
        bevelEnabled: !1,
        curveSegments: 24
      }]
    }), t.jsx("meshPhysicalMaterial", {
      color: "#b4e3e6",
      transparent: !0,
      opacity: .17,
      roughness: .13,
      side: ae,
      depthWrite: !1
    })]
  });
}
const Ct = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const mu = "https://openstax.org/books/college-physics-2e/pages/11-3-pressure";
const uf = (e, s) => J5(s ? "pressure" : "force", s ? e.initialPressure : e.mass, e.areaA / 1e4, e.areaB / 1e4, e.heightA / 100, e.heightB / 100, e.cut / 100);
const R0 = {
  areaA: 80,
  areaB: 160,
  heightA: 20,
  heightB: 30,
  cut: 0
};
function ff(e) {
  const s = e ? "equal-pressure-cut" : "equal-force-cut",
    r = e ? {
      initialPressure: 2e3
    } : {
      mass: 1
    };
  return {
    id: s,
    Scene: e ? L9 : N9,
    defaults: {
      ...R0,
      ...r
    },
    camera: [5.1, 5.2, 10.8],
    target: [.25, 1.9, 0],
    model: e ? "水平切割 · 初压强相同" : "水平切割 · 初压力相同",
    goal: e ? "构造两个初压强相同的均匀柱体，切去相同厚度后比较剩余压强" : "构造两个初压力相同的均匀柱体，切去相同厚度后比较剩余压力和压强",
    fields: [e ? Ct("initialPressure", "共同初始压强", 1e3, 5e3, 250, "Pa") : Ct("mass", "共同初始质量", .6, 2, .1, "kg"), Ct("areaA", "甲底面积", 60, 120, 10, "cm²"), Ct("areaB", "乙底面积", 120, 180, 10, "cm²"), Ct("heightA", "甲原高", 12, 24, 1, "cm"), Ct("heightB", "乙原高", 18, 30, 1, "cm"), Ct("cut", "切除厚度 / 较矮柱原高", 0, 80, 1, "%")],
    presets: [{
      label: "未切割比较",
      values: {
        ...R0,
        ...r
      }
    }, {
      label: "切去等厚",
      values: {
        ...R0,
        ...r,
        cut: 40
      }
    }, {
      label: "原高相同",
      values: {
        ...R0,
        ...r,
        heightA: 20,
        heightB: 20,
        cut: 40
      }
    }, {
      label: "切去更多",
      values: {
        ...R0,
        ...r,
        cut: 80
      }
    }],
    steps: [e ? "确认两柱初压强相同，注意两侧初压力通常不同" : "确认两柱初质量与初压力相同，注意初压强通常不同", "读取两柱底面积、原高及由约束条件生成的密度", "拖动甲柱的橙色切面，两柱切去相同厚度；切下部分移到后方独立托盘", "比较切前/后数据，再将两柱原高设为相同，检验保持相等的条件"],
    principle: e ? "均匀竖直柱初压强 p₀=ρgh。为保证题设相同，本例按每柱高度生成 ρ=p₀/(gh)。切去共同厚度 d 后，p′=p₀(1−d/h)，原高较小者压强减少比例较大。" : "水平面上的柱体初压力 F₀=mg。本例把两柱初质量设为同一值，并按各自底面积和高度生成 ρ=m/(Ah)。切去共同厚度 d 后，F′=F₀(1−d/h)，p′=F′/A；等初压力不意味着等初压强。",
    limitation: "均匀刚性方柱、水平接触、g=9.81m/s²，显示平均压强。高度/底面积改变时代表重新制备满足初始约束的新样品，其密度自动改变，非同一实物拉伸。切除量参数以较矮柱原高为基准，但实际切厚对两柱完全相同；最多80%，保留正高度。后方托盘独立承重，移走部分不再压原柱；重置表示重新取完整样品，不模拟锯切、碎屑或材料应力。1m=10场景单位。",
    source: mu,
    result: o => {
      const a = uf(o, e),
        [n, i] = a.specimens;
      return {
        title: "相同切厚后的比较",
        value: e ? `甲 ${n.remaining.pressure.toFixed(1)} / 乙 ${i.remaining.pressure.toFixed(1)} Pa` : `甲 ${n.remaining.force.toFixed(3)} / 乙 ${i.remaining.force.toFixed(3)} N`,
        details: [`共同切厚 ${(a.cut * 100).toFixed(2)} cm`, `切前：甲 ${n.initial.force.toFixed(3)} N、${n.initial.pressure.toFixed(1)} Pa；乙 ${i.initial.force.toFixed(3)} N、${i.initial.pressure.toFixed(1)} Pa`, `切后：甲 ${n.remaining.pressure.toFixed(1)} Pa；乙 ${i.remaining.pressure.toFixed(1)} Pa`, `密度：甲 ${n.density.toFixed(1)}、乙 ${i.density.toFixed(1)} kg/m³`]
      };
    },
    headers: [e ? "共同初压强/Pa" : "共同初质量/kg", "甲面积/cm²", "乙面积/cm²", "甲原高/cm", "乙原高/cm", "切除比例/%", "共同切厚/cm", "甲密度/(kg/m³)", "乙密度/(kg/m³)", "甲剩余压力/N", "乙剩余压力/N", "甲剩余压强/Pa", "乙剩余压强/Pa", "甲移走质量/kg", "乙移走质量/kg"],
    record: o => {
      const a = uf(o, e),
        [n, i] = a.specimens;
      return [e ? o.initialPressure : o.mass, o.areaA, o.areaB, o.heightA, o.heightB, o.cut, (a.cut * 100).toFixed(3), n.density.toFixed(3), i.density.toFixed(3), n.remaining.force.toFixed(4), i.remaining.force.toFixed(4), n.remaining.pressure.toFixed(3), i.remaining.pressure.toFixed(3), n.removed.mass.toFixed(4), i.removed.mass.toFixed(4)].map(String);
    }
  };
}
const sg = 9.81;
const yc = 1e3;
const ki = .08;
const Lr = 12;
function ag(e, s, r, o) {
  const a = j.useRef(!1),
    n = j.useRef(0),
    i = j.useRef(0),
    l = j.useRef(new I()),
    c = j.useRef(new Ms(new I(0, 0, 1), 0)),
    d = u => {
      a.current && (u.stopPropagation(), a.current = !1, o(!1), u.target.releasePointerCapture?.(u.pointerId));
    };
  return {
    onPointerDown: u => {
      u.stopPropagation(), u.ray.intersectPlane(c.current, l.current) && (a.current = !0, n.current = l.current[s], i.current = e, o(!0), u.target.setPointerCapture?.(u.pointerId));
    },
    onPointerMove: u => {
      a.current && (u.stopPropagation(), u.ray.intersectPlane(c.current, l.current) && r(i.current + l.current[s] - n.current));
    },
    onPointerUp: d,
    onPointerCancel: d
  };
}
function V0({
  at: e,
  text: s,
  width: r = 1,
  height: o = .2,
  color: a = "#d8dcd5"
}) {
  const n = j.useMemo(() => {
    const i = document.createElement("canvas");
    i.width = 768, i.height = 128;
    const l = i.getContext("2d");
    l.textAlign = "center", l.textBaseline = "middle", l.fillStyle = a, l.font = "50px Arial, sans-serif", l.fillText(s, 384, 64, 730);
    const c = new es(i);
    return c.colorSpace = zt, c;
  }, [s, a]);
  return j.useEffect(() => () => n.dispose(), [n]), t.jsxs("mesh", {
    position: e,
    children: [t.jsx("planeGeometry", {
      args: [r, o]
    }), t.jsx("meshBasicMaterial", {
      map: n,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1
    })]
  });
}
function Tn({
  at: e
}) {
  return t.jsxs("group", {
    children: [t.jsx(R, {
      at: [e[0], e[1], (-.475 + e[2] - .09) / 2],
      size: [.13, .13, e[2] - .09 + .475],
      color: "#34474e"
    }), t.jsxs("mesh", {
      position: [e[0], e[1], e[2] - .045],
      rotation: [Math.PI / 2, 0, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.05, .05, .09, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#c9b47d",
        metalness: .85,
        roughness: .25
      })]
    })]
  });
}
const ng = ["电热器", "电水壶", "照明", "风扇"];
const W9 = [2200, 1800, 100, 200];
function V9({
  kind: e,
  x: s,
  powered: r,
  toggle: o
}) {
  return t.jsxs("group", {
    position: [s, .85, 0],
    onClick: a => {
      a.stopPropagation(), o();
    },
    children: [t.jsx(R, {
      at: [0, .64, -.355],
      size: [1.16, 1.5, .24],
      color: "#51616a"
    }), [-.47, .47].flatMap(a => [.02, 1.25].map(n => t.jsxs("mesh", {
      position: [a, n, -.23],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.02, .02, .012, 12]
      }), t.jsx("meshStandardMaterial", {
        color: "#253640",
        metalness: .7,
        roughness: .4
      })]
    }, `${a}:${n}`))), e === 0 && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [0, .61, -.05],
        size: [.85, .85, .24],
        color: "#aeb6b8"
      }), t.jsx(Ve, {
        position: [0, .61, .085],
        size: [.7, .67, .025],
        color: "#353d40"
      }), [-.22, 0, .22].map(a => t.jsxs("group", {
        children: [t.jsx(k, {
          from: [a, .32, .13],
          to: [a, .92, .13],
          radius: .026,
          color: r ? "#d47743" : "#71655a"
        }), [-.04, .04].map(n => t.jsx(k, {
          from: [a + n, .32, .17],
          to: [a + n, .92, .17],
          radius: .009,
          color: "#bbc1be"
        }, n))]
      }, a))]
    }), e === 1 && t.jsxs(t.Fragment, {
      children: [t.jsxs("mesh", {
        position: [0, .58, .05],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.23, .31, .65, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#b7c3c9",
          metalness: .85,
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [0, .92, .05],
        children: [t.jsx("cylinderGeometry", {
          args: [.24, .24, .04, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#465159",
          metalness: .45
        })]
      }), t.jsx(k, {
        from: [-.22, .6, .05],
        to: [-.43, .83, .05],
        radius: .075,
        color: "#afbec6"
      }), t.jsx(q, {
        points: [[.21, .83, .05], [.4, .8, .05], [.43, .48, .05], [.23, .39, .05]],
        color: "#20292e",
        lineWidth: 11
      }), t.jsx(R, {
        at: [0, .22, .05],
        size: [.7, .1, .6],
        color: "#26363e"
      })]
    }), e === 2 && t.jsxs(t.Fragment, {
      children: [t.jsx(k, {
        from: [0, .25, 0],
        to: [0, .7, 0],
        radius: .035
      }), t.jsxs("mesh", {
        position: [0, .29, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.29, .34, .1, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#b9b9aa"
        })]
      }), t.jsxs("mesh", {
        position: [0, .78, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.21, 32, 24]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#fff1c4" : "#d5dbd5",
          emissive: "#ffce6b",
          emissiveIntensity: r ? .8 : 0,
          roughness: .3
        })]
      }), t.jsxs("mesh", {
        position: [0, .8, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.13, .4, .38, 48, 1, !0]
        }), t.jsx("meshStandardMaterial", {
          color: "#9ab7b8",
          side: 2,
          metalness: .3,
          roughness: .4
        })]
      })]
    }), e === 3 && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [0, .24, 0],
        size: [.65, .1, .45],
        color: "#bed0d0"
      }), t.jsx(k, {
        from: [0, .29, 0],
        to: [0, .65, 0],
        radius: .04
      }), t.jsxs("mesh", {
        position: [0, .78, .02],
        children: [t.jsx("torusGeometry", {
          args: [.34, .035, 12, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#b6c6c9",
          metalness: .8
        })]
      }), [0, 1, 2].map(a => t.jsx("group", {
        position: [0, .78, .03],
        rotation: [0, 0, a * Math.PI * 2 / 3],
        children: t.jsxs("mesh", {
          position: [.13, 0, 0],
          scale: [.19, .075, .023],
          children: [t.jsx("sphereGeometry", {
            args: [1, 20, 12]
          }), t.jsx("meshStandardMaterial", {
            color: "#719da4"
          })]
        })
      }, a)), Array.from({
        length: 12
      }, (a, n) => t.jsx(k, {
        from: [0, .78, .09],
        to: [Math.cos(n * Math.PI / 6) * .31, .78 + Math.sin(n * Math.PI / 6) * .31, .09],
        radius: .007,
        color: "#d1dcdf"
      }, n))]
    }), t.jsx(V0, {
      at: [0, .06, .12],
      text: `${ng[e]} ${W9[e]} W`,
      width: 1.05,
      height: .14
    }), t.jsxs("mesh", {
      position: [.42, .15, .12],
      children: [t.jsx("sphereGeometry", {
        args: [.035, 16, 12]
      }), t.jsx("meshStandardMaterial", {
        color: r ? "#a0e8b4" : "#48545c",
        emissive: r ? "#4fa373" : "#000",
        emissiveIntensity: r ? .5 : 0
      })]
    })]
  });
}
function ig({
  center: e,
  radius: s,
  planes: r
}) {
  const o = j.useMemo(() => {
    const a = new Ii(s, 80, 56),
      n = a.attributes.position;
    for (let i = 0; i < n.count; i++) {
      let l = n.getX(i) + e[0],
        c = n.getY(i) + e[1],
        d = n.getZ(i) + e[2];
      for (const u of r) {
        const h = u.normal,
          m = l * h[0] + c * h[1] + d * h[2] - u.offset;
        m < 0 && (l -= h[0] * m, c -= h[1] * m, d -= h[2] * m);
      }
      n.setXYZ(i, l - e[0], c - e[1], d - e[2]);
    }
    return a.computeVertexNormals(), a;
  }, [...e, s, JSON.stringify(r)]);
  return j.useEffect(() => () => o.dispose(), [o]), t.jsx("mesh", {
    geometry: o,
    position: e,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshPhysicalMaterial", {
      color: "#d2a861",
      roughness: .5,
      metalness: .02,
      clearcoat: .25
    })
  });
}
function Ma({
  center: e,
  direction: s,
  value: r,
  color: o,
  label: a
}) {
  if (r < 1e-8) return null;
  const n = r * .12,
    i = Math.min(.14, n * .3),
    l = [e[0], e[1], e[2] + 1.03],
    c = [l[0] + s[0] * n, l[1] + s[1] * n, l[2]];
  return t.jsxs(t.Fragment, {
    children: [t.jsx(q, {
      points: [l, c],
      color: o,
      lineWidth: 2
    }), t.jsx(q, {
      points: [[c[0] - s[0] * i - s[1] * i * .45, c[1] - s[1] * i + s[0] * i * .45, c[2]], c, [c[0] - s[0] * i + s[1] * i * .45, c[1] - s[1] * i - s[0] * i * .45, c[2]]],
      color: o,
      lineWidth: 2
    }), t.jsxs(y, {
      at: [c[0] + s[0] * .22, c[1] + s[1] * .22, c[2]],
      children: [a, " ", r.toFixed(2), " N"]
    })]
  });
}
const Vn = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
function ed(e) {
  const {
    observations: s,
    ...r
  } = e;
  return {
    ...r,
    headers: [...e.fields.map(o => `${o.label}${o.unit ? "/" + o.unit : ""}`), ...s.map(o => o.label)],
    record: o => [...e.fields.map(a => a.options?.find(n => n.value === o[a.key])?.label ?? String(o[a.key])), ...s.map(a => a.read(o))]
  };
}
const xf = e => e > 0 ? "存在间隙" : e === 0 ? "刚好接触，未受压" : "接触并受压";
const xu = 9.81;
function Ai(e, s, r, o) {
  const a = j.useRef(!1),
    n = j.useRef(new I()),
    i = j.useRef(new I()),
    l = c => {
      a.current && (c.stopPropagation(), a.current = !1, c.target.releasePointerCapture?.(c.pointerId), o(!1));
    };
  return {
    onPointerDown: c => {
      c.stopPropagation(), c.ray.intersectPlane(e, i.current) && (n.current.copy(i.current).sub(new I(...s)), a.current = !0, c.target.setPointerCapture?.(c.pointerId), o(!0));
    },
    onPointerMove: c => {
      a.current && (c.stopPropagation(), c.ray.intersectPlane(e, i.current) && r(i.current.clone().sub(n.current)));
    },
    onPointerUp: l,
    onPointerCancel: l
  };
}
function jf({
  at: e,
  angle: s,
  moving: r = !1
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("group", {
      rotation: [0, 0, s],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.265, .265, .14, 48]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#c9ae73" : "#a5b6bb",
          metalness: .8,
          roughness: .26
        })]
      }), [-.09, .09].map(o => t.jsxs("mesh", {
        position: [0, 0, o],
        children: [t.jsx("torusGeometry", {
          args: [.27, .018, 10, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#cad2cf",
          metalness: .8,
          roughness: .22
        })]
      }, o)), [0, 1, 2].map(o => t.jsx("group", {
        rotation: [0, 0, o * Math.PI / 3],
        children: t.jsx(k, {
          from: [-.21, 0, .1],
          to: [.21, 0, .1],
          radius: .018,
          color: "#526b74"
        })
      }, o))]
    }), t.jsx(k, {
      from: [0, 0, -.16],
      to: [0, 0, .16],
      radius: .035
    }), [-.14, .14].map(o => t.jsx(k, {
      from: [0, 0, o],
      to: [0, r ? -.38 : .38, o],
      radius: .024
    }, o)), t.jsx(k, {
      from: [0, r ? -.38 : .38, -.14],
      to: [0, r ? -.38 : .38, .14],
      radius: .024
    })]
  });
}
const Js = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const ug = 9.81;
const ci = .28;
function mg(e, s, r, o = !1) {
  const a = o ? 2 : 1,
    n = e * ug,
    i = s * n,
    l = i / a,
    c = a * r;
  return {
    strands: a,
    normal: n,
    friction: i,
    force: l,
    distance: r,
    ropeDistance: c,
    inputWork: l * c,
    frictionWork: i * r
  };
}
function dw(e, s = !1) {
  const r = ci,
    o = e * .03,
    a = -1.7 + o,
    n = s ? 0 : -r,
    i = .44,
    l = s ? -.65 + o : 1.4,
    c = s ? 1.2 + 2 * o : 1.1 - o,
    d = [2.2, i, -r],
    u = Array.from({
      length: 49
    }, (m, f) => [l + (s ? -1 : 1) * r * Math.sin(f * Math.PI / 48), i, -r * Math.cos(f * Math.PI / 48)]),
    h = s ? [d, [l, i, -r], ...u, [c, i, r]] : [[a + .38, i, -r], [l, i, -r], ...u, [c, i, r]];
  return {
    travel: o,
    blockX: a,
    blockZ: n,
    wheelX: l,
    freeX: c,
    y: i,
    anchor: d,
    points: h,
    wheelAngle: (s ? 1 : -1) * o / r,
    gaugeX: c + (s ? 1.16 * .55 : -.08 * .55)
  };
}
function Sc(e, s, r, o, a = !1) {
  const n = j.useRef(!1),
    i = j.useRef(0),
    l = j.useRef(new I()),
    c = j.useRef(new Ms(new I(...(a ? [0, 1, 0] : [0, 0, 1])), a ? -1.19 : 0)),
    d = u => {
      n.current && (u.stopPropagation(), n.current = !1, u.target.releasePointerCapture?.(u.pointerId), o(!1));
    };
  return {
    onPointerDown: u => {
      u.stopPropagation(), u.ray.intersectPlane(c.current, l.current) && (i.current = s(l.current) - e, n.current = !0, u.target.setPointerCapture?.(u.pointerId), o(!0));
    },
    onPointerMove: u => {
      n.current && (u.stopPropagation(), u.ray.intersectPlane(c.current, l.current) && r(s(l.current) - i.current));
    },
    onPointerUp: d,
    onPointerCancel: d
  };
}
function gu({
  at: e,
  angle: s,
  horizontal: r = !1,
  moving: o = !1
}) {
  return t.jsxs("group", {
    position: e,
    rotation: [r ? -Math.PI / 2 : 0, 0, 0],
    children: [t.jsxs("group", {
      rotation: [0, 0, s],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [ci - .012, ci - .012, .12, 56]
        }), t.jsx("meshStandardMaterial", {
          color: o ? "#bbaa7c" : "#9bafb1",
          metalness: .84,
          roughness: .26
        })]
      }), [-.075, .075].map(a => t.jsxs("mesh", {
        position: [0, 0, a],
        children: [t.jsx("torusGeometry", {
          args: [ci, .018, 12, 56]
        }), t.jsx("meshStandardMaterial", {
          color: "#c4cecb",
          metalness: .9,
          roughness: .2
        })]
      }, a)), [0, 1, 2].map(a => t.jsx("group", {
        rotation: [0, 0, a * Math.PI / 3],
        children: t.jsx(k, {
          from: [-.19, 0, .085],
          to: [.19, 0, .085],
          radius: .015,
          color: "#5e7476"
        })
      }, a))]
    }), t.jsx(k, {
      from: [0, 0, -.16],
      to: [0, 0, .16],
      radius: .038,
      color: "#777f78"
    }), [.17, -.17].map(a => t.jsxs("mesh", {
      position: [0, 0, a],
      children: [t.jsx("sphereGeometry", {
        args: [.055, 16, 10]
      }), t.jsx("meshStandardMaterial", {
        color: "#b59b61",
        metalness: .8,
        roughness: .27
      })]
    }, a))]
  });
}
function Mf({
  x: e,
  y: s,
  up: r = !1
}) {
  const o = r ? .38 : -.38;
  return t.jsxs(t.Fragment, {
    children: [[-.14, .14].map(a => t.jsx(k, {
      from: [e, s, a],
      to: [e, s + o, a],
      radius: .023
    }, a)), t.jsx(k, {
      from: [e, s + o, -.14],
      to: [e, s + o, .14],
      radius: .023
    })]
  });
}
function hw({
  x: e,
  y: s,
  z: r,
  value: o
}) {
  return t.jsx("group", {
    position: [e, s, r],
    rotation: [-Math.PI / 2, 0, 0],
    children: t.jsx("group", {
      rotation: [0, 0, -Math.PI / 2],
      scale: .55,
      children: t.jsx(Bs, {
        value: o,
        max: 10
      })
    })
  });
}
function fg({
  p: e,
  guides: s,
  change: r,
  drag: o,
  moving: a
}) {
  const n = dw(e.distance, a),
    i = mg(e.mass / 1e3, e.coefficient, e.distance / 100, a),
    l = u => r("distance", Math.round($e(u, 0, 35))),
    c = Sc(e.distance, u => (u.x - .5 + 1.7) / .03, l, o, !0),
    d = Sc(e.distance, u => (u.x - .5 - (a ? 1.2 + 1.16 * .55 : 1.1 - .08 * .55)) / (a ? .06 : -.03), l, o, !0);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: a ? 8.4 : 6.3,
      depth: 3.1
    }), t.jsxs("mesh", {
      position: [-.7, .11, -.05],
      castShadow: !0,
      receiveShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: [4, .22, 1.1]
      }), t.jsx("meshStandardMaterial", {
        color: "#8f7653",
        roughness: .87
      })]
    }), Array.from({
      length: 25
    }, (u, h) => t.jsx(k, {
      from: [-2.6 + h * .15, .223, -.57],
      to: [-2.6 + h * .15, .223, .46],
      radius: .0025,
      color: "#a48b60"
    }, h)), t.jsxs("group", {
      position: [n.blockX, n.y, n.blockZ],
      ...c,
      children: [t.jsxs("mesh", {
        castShadow: !0,
        receiveShadow: !0,
        children: [t.jsx("boxGeometry", {
          args: [.76, .44, .54]
        }), t.jsx("meshStandardMaterial", {
          color: "#b69b6d",
          roughness: .78
        })]
      }), e.mass > 300 && t.jsx(ws, {
        at: [0, .208, 0],
        grams: e.mass - 300,
        scale: .6
      })]
    }), t.jsx(gu, {
      at: [n.wheelX, n.y, 0],
      horizontal: !0,
      angle: n.wheelAngle,
      moving: a
    }), a ? t.jsxs(t.Fragment, {
      children: [t.jsx(k, {
        from: [n.blockX + .38, n.y, n.blockZ],
        to: [n.blockX + .45, n.y, n.blockZ],
        radius: .03
      }), t.jsx(k, {
        from: [n.blockX + .45, n.y - .14, 0],
        to: [n.blockX + .45, n.y + .14, 0],
        radius: .024
      }), [-.14, .14].map(u => t.jsx(k, {
        from: [n.blockX + .45, n.y + u, 0],
        to: [n.wheelX, n.y + u, 0],
        radius: .024
      }, u)), t.jsx(R, {
        at: [2.2, .1, -.28],
        size: [.45, .2, .5],
        color: "#3b535a"
      }), t.jsx(k, {
        from: [2.2, .2, -.28],
        to: [2.2, n.y, -.28],
        radius: .045
      })]
    }) : t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [n.wheelX, .1, 0],
        size: [.55, .2, .7],
        color: "#3b535a"
      }), t.jsx(k, {
        from: [n.wheelX, .2, 0],
        to: [n.wheelX, n.y - .15, 0],
        radius: .06
      })]
    }), t.jsx(q, {
      points: n.points,
      color: "#e4d1a7",
      lineWidth: 3.2
    }), t.jsx("group", {
      ...d,
      children: t.jsx(hw, {
        x: n.gaugeX,
        y: n.y,
        z: .28,
        value: i.force
      })
    }), t.jsx(R, {
      at: [-1.7 + .525, .11, .71],
      size: [1.15, .22, .34],
      color: "#3b535a"
    }), t.jsx("group", {
      position: [0, .24, .71],
      rotation: [-Math.PI / 2, 0, 0],
      children: t.jsx(Le, {
        at: [-1.7 + .525, 0, 0],
        length: 1.05,
        max: 35,
        unit: "cm"
      })
    }), t.jsx(k, {
      from: [n.blockX, .27, n.blockZ + .27],
      to: [n.blockX, .27, .75],
      radius: .009,
      color: "#b54736"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [n.blockX, 1.25, n.blockZ],
        children: ["木块+配重 ", e.mass, " g · 拖动取样"]
      }), t.jsxs(y, {
        at: [n.gaugeX, .85, .6],
        children: [a ? "向右拉绳" : "向左拉绳", " ", i.ropeDistance * 100, " cm · ", i.force.toFixed(2), " N"]
      }), t.jsx(de, {
        from: [n.blockX, .8, n.blockZ + .35],
        to: [n.blockX + .5, .8, n.blockZ + .35],
        color: "#8cd7df"
      }), t.jsx(de, {
        from: [n.blockX, .66, n.blockZ + .35],
        to: [n.blockX - .5, .66, n.blockZ + .35],
        color: "#e4b06c"
      }), t.jsx(y, {
        at: [a ? 2.2 : 1.4, 1.05, -.4],
        children: a ? "绳端固定点" : "轮轴固定"
      })]
    }), t.jsx(U, {
      at: [-1.8, .15, 1.15],
      label: "移动 5 cm",
      onClick: () => r("distance", Math.min(35, e.distance + 5))
    }), t.jsx(U, {
      at: [0, .15, 1.15],
      label: "返回起点",
      onClick: () => r("distance", 0)
    }), t.jsx(U, {
      at: [1.75, .15, 1.15],
      label: "切换粗糙面",
      onClick: () => r("coefficient", e.coefficient < .3 ? .4 : .2)
    })]
  });
}
function mw(e) {
  return t.jsx(fg, {
    ...e,
    moving: !1
  });
}
function fw(e) {
  return t.jsx(fg, {
    ...e,
    moving: !0
  });
}
const a0 = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const xg = "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines";
const Sf = (e, s) => mg(e.mass / 1e3, e.coefficient, e.distance / 100, s);
function Cf(e) {
  return {
    id: e ? "horizontal-moving" : "horizontal-fixed",
    Scene: e ? fw : mw,
    defaults: {
      mass: 600,
      coefficient: .2,
      distance: 15
    },
    camera: e ? [3.7, 5.5, 11.5] : [3.5, 5.1, 9.7],
    target: e ? [.6, 1.4, 0] : [.1, 1.35, 0],
    model: e ? "水平动滑轮 · 两段绳牵引" : "水平定滑轮 · 改变拉力方向",
    goal: e ? "水平匀速拉动摩擦木块，检验自由端位移是木块位移的两倍、拉力是摩擦力的一半" : "通过水平定滑轮反向拉绳，观察木块移动方向并比较拉力与滑动摩擦力",
    fields: [a0("mass", "木块与配重总质量", 300, 1200, 100, "g"), a0("coefficient", "滑动摩擦因数", .1, .5, .05, ""), a0("distance", "木块向右位移", 0, 35, 1, "cm")],
    presets: [{
      label: "标准取样",
      values: {
        mass: 600,
        coefficient: .2,
        distance: 15
      }
    }, {
      label: "载荷加倍",
      values: {
        mass: 1200,
        coefficient: .2,
        distance: 15
      }
    }, {
      label: "更粗糙表面",
      values: {
        mass: 600,
        coefficient: .4,
        distance: 15
      }
    }, {
      label: "位移加倍",
      values: {
        mass: 600,
        coefficient: .2,
        distance: 30
      }
    }],
    steps: [e ? "辨认右侧固定绳端与木块相连的随动轮轴，两个绳段都向右牵引" : "确认轮轴固定在右侧支座，绳子绕过水平轮后改变方向", e ? "向右拖动测力计，或直接拖动木块，选取匀速滑动状态" : "向左拖动测力计，观察木块沿木板向右移动", "保持接触面不变，改变总质量；再固定质量改变摩擦因数", e ? "记录 F、自由端 s、木块 x，检验 2F=μmg、s=2x 与 Fs=fx" : "记录 F、自由端 s、木块 x，检验 F=μmg、s=x 与 Fs=fx"],
    principle: e ? "木块匀速滑动时受到的滑动摩擦力 f=μmg。两段水平绳对随动轮轴的合拉力为 2F，因此 F=f/2；绳长约束给出自由端 s=2x。输入功 Fs 等于克服摩擦的功 fx。" : "木块匀速滑动时，定滑轮只改变拉力方向，不改变理想绳张力的大小。F=f=μmg，自由绳端与木块移动距离相等、方向相反，Fs=fx。",
    limitation: "准静态匀速向右滑动取样，输入位移代表从零点到该采样位置，不由鼠标速度求解动力学。木块基础质量300 g，金属配重显示附加质量；轻绳不可伸长，忽略轮轴摩擦、轮与叉架质量、绳重和加速度。不模拟静摩擦或真实测力计误差；零位移仍显示匀速状态所需理论拉力。",
    source: xg,
    result: r => {
      const o = Sf(r, e);
      return {
        title: "水平匀速取样",
        value: `拉力 ${o.force.toFixed(3)} N`,
        details: [`滑动摩擦力 ${o.friction.toFixed(3)} N · ${o.strands} 段牵引绳`, `木块 ${r.distance} cm · 自由端 ${(o.ropeDistance * 100).toFixed(0)} cm`, `输入功 = 摩擦功 = ${o.inputWork.toFixed(4)} J`]
      };
    },
    headers: ["木块与配重/g", "滑动摩擦因数", "木块位移/cm", "牵引绳段数", "滑动摩擦力/N", "自由端拉力/N", "自由端位移/cm", "输入功/J", "摩擦功/J"],
    record: r => {
      const o = Sf(r, e);
      return [r.mass, r.coefficient, r.distance, o.strands, o.friction.toFixed(4), o.force.toFixed(4), (o.ropeDistance * 100).toFixed(2), o.inputWork.toFixed(5), o.frictionWork.toFixed(5)].map(String);
    }
  };
}
function pg(e) {
  const s = e * .44,
    r = s * 1.08,
    o = .024,
    a = .65;
  return {
    radius: e,
    portRadius: s,
    flapRadius: r,
    thickness: o,
    openAngle: a,
    hingeX: -r,
    hingeY: o / 2,
    seatThickness: .03,
    openTop: o / 2 + 2 * r * Math.sin(a) + o / 2 * Math.cos(a)
  };
}
function Af({
  radius: e,
  flap: s
}) {
  const r = pg(e);
  return t.jsxs(t.Fragment, {
    children: [[0, -.03].map(o => t.jsxs("mesh", {
      position: [0, o, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("ringGeometry", {
        args: [r.portRadius, e - .012, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#bf9d62",
        metalness: .8,
        roughness: .26,
        side: ae
      })]
    }, o)), t.jsxs("mesh", {
      position: [0, -.03 / 2, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [r.portRadius, r.portRadius, r.seatThickness, 48, 1, !0]
      }), t.jsx("meshStandardMaterial", {
        color: "#927349",
        metalness: .8,
        roughness: .3,
        side: ae
      })]
    }), t.jsxs("mesh", {
      position: [0, -.03 / 2, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [e - .012, e - .012, r.seatThickness, 48, 1, !0]
      }), t.jsx("meshStandardMaterial", {
        color: "#927349",
        metalness: .8,
        roughness: .3
      })]
    }), t.jsxs("mesh", {
      position: [0, -.012, 0],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [e - .012, .012, 12, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#282c2b",
        roughness: .7
      })]
    }), t.jsx(k, {
      from: [r.hingeX, r.hingeY, -r.flapRadius],
      to: [r.hingeX, r.hingeY, r.flapRadius],
      radius: .012
    }), t.jsx("group", {
      position: [r.hingeX, r.hingeY, 0],
      ref: s,
      children: t.jsxs("mesh", {
        position: [r.flapRadius, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [r.flapRadius, r.flapRadius, r.thickness, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#aa7943",
          metalness: .78,
          roughness: .3
        })]
      })
    })]
  });
}
const rr = Object.freeze({
  ambient: 293.15,
  ratedTemperature: 2700,
  ratedVoltage: 2.5,
  ratedCurrent: .3,
  exponent: 1.2
});
function sd(e) {
  return rr.ratedVoltage / rr.ratedCurrent / (rr.ratedTemperature / rr.ambient) ** rr.exponent * (Math.max(rr.ambient, e) / rr.ambient) ** rr.exponent;
}
function yw(e) {
  const {
    ambient: s,
    ratedTemperature: r,
    ratedVoltage: o,
    ratedCurrent: a
  } = rr;
  return o * a * (.9 * (e ** 4 - s ** 4) / (r ** 4 - s ** 4) + .1 * (e - s) / (r - s));
}
function $h(e, s = 0, r = !0) {
  if (!r || e <= 0) return {
    current: 0,
    voltage: 0,
    power: 0,
    resistance: sd(rr.ambient),
    temperature: rr.ambient,
    seriesPower: 0,
    totalPower: 0,
    brightness: 0
  };
  let o = rr.ambient,
    a = 6e3;
  for (let u = 0; u < 90; u++) {
    const h = (o + a) / 2,
      m = sd(h),
      f = e / (m + s);
    f * f * m > yw(h) ? o = h : a = h;
  }
  const n = (o + a) / 2,
    i = sd(n),
    l = e / (i + s),
    c = l * i,
    d = c * l;
  return {
    current: l,
    voltage: c,
    power: d,
    resistance: i,
    temperature: n,
    seriesPower: l * l * s,
    totalPower: l * e,
    brightness: Math.max(0, Math.min(1.5, (n - 900) / (rr.ratedTemperature - 900)))
  };
}
function or({
  points: e,
  color: s = "#b34837",
  radius: r = .025
}) {
  const o = j.useMemo(() => new ot(e.map(a => new I(...a))), [JSON.stringify(e)]);
  return t.jsxs("mesh", {
    castShadow: !0,
    children: [t.jsx("tubeGeometry", {
      args: [o, Math.max(24, e.length * 12), r, 10, !1]
    }), t.jsx("meshStandardMaterial", {
      color: s,
      roughness: .5
    })]
  });
}
function Cc({
  text: e,
  at: s,
  width: r = .8,
  height: o = .18,
  color: a = "#dfdfce"
}) {
  const n = j.useMemo(() => {
    const i = document.createElement("canvas");
    i.width = 768, i.height = 128;
    const l = i.getContext("2d");
    l.clearRect(0, 0, i.width, i.height), l.fillStyle = a, l.textAlign = "center", l.textBaseline = "middle", l.font = "52px Arial, sans-serif", l.fillText(e, 384, 64, 740);
    const c = new es(i);
    return c.colorSpace = zt, c;
  }, [e, a]);
  return j.useEffect(() => () => n.dispose(), [n]), t.jsxs("mesh", {
    position: s,
    children: [t.jsx("planeGeometry", {
      args: [r, o]
    }), t.jsx("meshBasicMaterial", {
      map: n,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1
    })]
  });
}
function an({
  at: e,
  positive: s = !1,
  selected: r = !1,
  onClick: o
}) {
  return t.jsxs("group", {
    position: e,
    onClick: a => {
      o && (a.stopPropagation(), o());
    },
    children: [t.jsxs("mesh", {
      position: [0, .04, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.075, .085, .08, 24]
      }), t.jsx("meshStandardMaterial", {
        color: s ? "#a84235" : "#20262b",
        roughness: .42
      })]
    }), t.jsxs("mesh", {
      position: [0, .105, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.04, .045, .055, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#c6b17b",
        metalness: .88,
        roughness: .22
      })]
    }), r && t.jsxs("mesh", {
      position: [0, .02, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [.135, .015, 8, 32]
      }), t.jsx("meshBasicMaterial", {
        color: "#ffdc79"
      })]
    }), o && t.jsxs("mesh", {
      position: [0, .1, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.18, 12, 8]
      }), t.jsx("meshBasicMaterial", {
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      })]
    })]
  });
}
function Sa({
  at: e,
  width: s = .22,
  depth: r = .35
}) {
  return t.jsx(R, {
    at: e,
    size: [s, .1, r],
    color: "#3a4548"
  });
}
function Hh({
  at: e,
  voltage: s,
  currentMode: r = !1
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(R, {
      at: [0, .32, 0],
      size: [1.3, .64, .85],
      color: "#c1c4bc"
    }), t.jsx(Ve, {
      position: [0, .32, .432],
      size: [1.19, .5, .022],
      color: "#263a40"
    }), t.jsx(Ve, {
      position: [-.17, .43, .45],
      size: [.66, .19, .025],
      color: "#102a28"
    }), t.jsx(Cc, {
      text: `${s.toFixed(1)} ${r ? "A" : "V"}`,
      at: [-.17, .43, .47],
      width: .62,
      height: .13,
      color: "#a3e2be"
    }), t.jsxs("mesh", {
      position: [.4, .41, .48],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.11, .11, .11, 32]
      }), t.jsx("meshStandardMaterial", {
        color: "#5b6563",
        metalness: .7,
        roughness: .3
      })]
    }), t.jsx(Cc, {
      text: r ? "恒流电源" : "直流电源",
      at: [0, .17, .453],
      width: .85,
      height: .13
    }), [-1, 1].map(o => t.jsxs("mesh", {
      position: [o * .4, .035, .2],
      children: [t.jsx("cylinderGeometry", {
        args: [.08, .08, .07, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#151b1e"
      })]
    }, o))]
  });
}
function Wh({
  at: e,
  closed: s,
  onClick: r
}) {
  return t.jsxs("group", {
    position: e,
    onClick: o => {
      o.stopPropagation(), r();
    },
    children: [t.jsx(R, {
      at: [0, .06, 0],
      size: [1.12, .12, .55],
      color: "#8a6d43"
    }), [-.45, .45].map(o => t.jsx(R, {
      at: [o, .17, 0],
      size: [.15, .18, .14],
      color: "#b7a16e"
    }, o)), t.jsx(k, {
      from: [-.45, .24, 0],
      to: [s ? .45 : .22, s ? .24 : .76, 0],
      radius: .038,
      color: "#d5b675"
    }), t.jsxs("mesh", {
      position: [s ? .27 : .09, s ? .29 : .7, 0],
      children: [t.jsx("boxGeometry", {
        args: [.23, .11, .12]
      }), t.jsx("meshStandardMaterial", {
        color: "#902f26",
        roughness: .42
      })]
    }), t.jsxs("mesh", {
      position: [0, .4, 0],
      children: [t.jsx("boxGeometry", {
        args: [1.2, .8, .7]
      }), t.jsx("meshBasicMaterial", {
        transparent: !0,
        opacity: 0,
        depthWrite: !1
      })]
    })]
  });
}
function Mg({
  at: e,
  brightness: s
}) {
  const r = j.useMemo(() => Array.from({
    length: 97
  }, (o, a) => [-.1 + a / 96 * .2, .63 + Math.sin(a / 96 * Math.PI * 16) * .018, Math.cos(a / 96 * Math.PI * 16) * .018]), []);
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("mesh", {
      position: [0, .06, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.35, .4, .12, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#dad6c8",
        roughness: .34
      })]
    }), t.jsxs("mesh", {
      position: [0, .23, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.16, .21, .23, 40]
      }), t.jsx("meshStandardMaterial", {
        color: "#ac9868",
        metalness: .85,
        roughness: .25
      })]
    }), [.15, .19, .23, .27, .31].map(o => t.jsxs("mesh", {
      position: [0, o, 0],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [.17, .012, 8, 36]
      }), t.jsx("meshStandardMaterial", {
        color: "#d7bd7f",
        metalness: .85,
        roughness: .24
      })]
    }, o)), t.jsxs("mesh", {
      position: [0, .62, 0],
      scale: [.28, .36, .28],
      renderOrder: 2,
      children: [t.jsx("sphereGeometry", {
        args: [1, 40, 32]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#dce9df",
        transparent: !0,
        opacity: .15,
        roughness: .05,
        metalness: .08,
        clearcoat: 1,
        side: ae,
        depthWrite: !1
      })]
    }), [-1, 1].map(o => t.jsx(k, {
      from: [o * .05, .29, 0],
      to: [o * .1, .63, 0],
      radius: .006,
      color: "#64686c"
    }, o)), t.jsx(q, {
      points: r,
      color: s > .1 ? "#ffc17a" : "#625644",
      lineWidth: 2.5
    }), s > 0 && t.jsxs(t.Fragment, {
      children: [t.jsxs("mesh", {
        position: [0, .63, 0],
        scale: [.115, .027, .025],
        children: [t.jsx("sphereGeometry", {
          args: [1, 20, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#ffd09a",
          emissive: "#ff8d2e",
          emissiveIntensity: s * 3
        })]
      }), t.jsx("pointLight", {
        position: [0, .7, 0],
        intensity: s * .9,
        distance: 2.6,
        color: "#ffad5a"
      })]
    }), t.jsx(Cc, {
      text: "2.5 V · 0.3 A",
      at: [0, .12, .38],
      width: .55,
      height: .095
    })]
  });
}
function Of({
  at: e,
  value: s,
  max: r,
  unit: o,
  title: a
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsx(R, {
      at: [0, .08, -.05],
      size: [1.3, .16, .75],
      color: "#28363c"
    }), t.jsx(k, {
      from: [0, .15, -.05],
      to: [0, .63, -.05],
      radius: .04
    }), t.jsx(Hu, {
      at: [0, .7, 0],
      value: s,
      max: r,
      unit: o,
      title: a,
      size: .8
    })]
  });
}
function kw({
  length: e,
  angle: s
}) {
  const r = j.useMemo(() => {
    const o = [],
      a = [];
    for (let d = 0; d <= 64; d++) {
      const u = d / 64 * Math.PI * 2,
        h = .083 * Math.cos(u),
        m = .083 * Math.sin(u);
      o.push(h, 0, m, h, e + Math.tan(s) * h, m);
    }
    for (let d = 0; d < 64; d++) {
      const u = d * 2;
      a.push(u, u + 1, u + 2, u + 1, u + 3, u + 2);
    }
    const l = o.length / 3;
    o.push(0, e, 0);
    for (let d = 0; d < 64; d++) a.push(l, d * 2 + 1, (d + 1) * 2 + 1);
    const c = new Xe();
    return c.setAttribute("position", new re(o, 3)), c.setIndex(a), c.computeVertexNormals(), c;
  }, [e, s]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsx("mesh", {
    geometry: r,
    children: t.jsx("meshStandardMaterial", {
      color: "#b7cbd1",
      metalness: .95,
      roughness: .12,
      side: ae
    })
  });
}
const da = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const T0 = (e, s, r) => ({
  ...da(e, s, 0, r.length - 1, 1, ""),
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
function _l(e) {
  const {
    observations: s,
    ...r
  } = e;
  return {
    ...r,
    headers: [...e.fields.map(o => `${o.label}${o.unit ? "/" + o.unit : ""}`), ...s.map(o => o.label)],
    record: o => [...e.fields.map(a => a.options?.find(n => n.value === o[a.key])?.label ?? String(Number(o[a.key].toFixed(4)))), ...s.map(a => a.read(o))]
  };
}
const pn = 9.81;
function Vh(e, s, r, o) {
  const a = j.useRef(!1),
    n = j.useRef(0),
    i = j.useRef(new Ms(new I(0, 0, 1), 0)),
    l = j.useRef(new I()),
    c = d => {
      a.current && (d.stopPropagation(), a.current = !1, d.target.releasePointerCapture?.(d.pointerId), o(!1));
    };
  return {
    onPointerDown: d => {
      d.stopPropagation(), d.ray.intersectPlane(i.current, l.current) && (n.current = s(l.current) - e, a.current = !0, d.target.setPointerCapture?.(d.pointerId), o(!0));
    },
    onPointerMove: d => {
      a.current && (d.stopPropagation(), d.ray.intersectPlane(i.current, l.current) && r(s(l.current) - n.current));
    },
    onPointerUp: c,
    onPointerCancel: c
  };
}
const no = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const Ol = e => e === null ? "尚无位移" : `${(e * 100).toFixed(1)}%`;
function Nf(e, s) {
  if (!(e > 0 && s > 0)) throw new RangeError("Length and gravity must be positive");
  return 2 * Math.PI * Math.sqrt(e / s);
}
function Fi(e, s) {
  if (!(e > 0 && s > 0)) throw new RangeError("Distances must be positive");
  if (Math.abs(e - s) < 1e-9) return {
    imageDistance: null,
    magnification: null,
    kind: "infinity",
    description: "不成有限距离的像"
  };
  const r = s * e / (e - s),
    o = -r / e;
  return {
    imageDistance: r,
    magnification: o,
    kind: r > 0 ? "real" : "virtual",
    description: r > 0 ? `倒立${Math.abs(Math.abs(o) - 1) < 1e-6 ? "等大" : Math.abs(o) > 1 ? "放大" : "缩小"}实像` : "正立放大虚像"
  };
}
function vu(e, s, r) {
  const o = Fi(e, s);
  if (o.kind !== "real" || o.imageDistance === null) return {
    focused: !1,
    error: null,
    blur: 1
  };
  const a = Math.abs(r - o.imageDistance);
  return {
    focused: a <= .003,
    error: a,
    blur: Math.min(1, a / .12)
  };
}
const $w = 7.2;
const Qe = 2.15;
const Ka = 1.9;
function Qn({
  at: e,
  size: s,
  dark: r = !1
}) {
  return t.jsx(Bt, {
    position: e,
    args: s,
    radius: .035,
    smoothness: 3,
    castShadow: !0,
    receiveShadow: !0,
    children: t.jsx("meshStandardMaterial", {
      color: r ? "#705022" : "#d4a450",
      metalness: .86,
      roughness: r ? .32 : .24
    })
  });
}
function Ca({
  at: e,
  radius: s,
  height: r,
  rotation: o = [0, 0, 0]
}) {
  return t.jsxs("mesh", {
    position: e,
    rotation: o,
    castShadow: !0,
    children: [t.jsx("cylinderGeometry", {
      args: [s, s, r, 48]
    }), t.jsx("meshStandardMaterial", {
      color: "#dfb66b",
      metalness: .88,
      roughness: .22
    })]
  });
}
function yu({
  top: e
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Qn, {
      at: [0, .65, 0],
      size: [.28, .17, .65]
    }), t.jsx(Qn, {
      at: [0, .76, 0],
      size: [.24, .08, .38],
      dark: !0
    }), t.jsx(Ca, {
      at: [0, (.8 + e) / 2, 0],
      radius: .045,
      height: e - .8
    }), t.jsx(Ca, {
      at: [0, .86, 0],
      radius: .085,
      height: .18
    }), t.jsx(Ca, {
      at: [0, .65, .39],
      radius: .11,
      height: .09,
      rotation: [Math.PI / 2, 0, 0]
    }), Array.from({
      length: 24
    }, (s, r) => {
      const o = r / 24 * Math.PI * 2;
      return t.jsxs("mesh", {
        position: [Math.sin(o) * .105, .65 + Math.cos(o) * .105, .39],
        children: [t.jsx("boxGeometry", {
          args: [.008, .014, .075]
        }), t.jsx("meshStandardMaterial", {
          color: "#8b642b",
          metalness: .8,
          roughness: .3
        })]
      }, r);
    }), t.jsxs("mesh", {
      position: [0, .65, .44],
      children: [t.jsx("boxGeometry", {
        args: [.065, .009, .006]
      }), t.jsx("meshStandardMaterial", {
        color: "#5d431e"
      })]
    }), t.jsxs("mesh", {
      position: [0, .51, .4],
      children: [t.jsx("coneGeometry", {
        args: [.025, .07, 3]
      }), t.jsx("meshStandardMaterial", {
        color: "#242019"
      })]
    })]
  });
}
function Hw() {
  const e = document.createElement("canvas");
  e.width = 3072, e.height = 192;
  const s = e.getContext("2d"),
    r = s.createLinearGradient(0, 0, 0, 192);
  r.addColorStop(0, "#f5d693"), r.addColorStop(.3, "#cba05a"), r.addColorStop(.65, "#dfba76"), r.addColorStop(1, "#a67835"), s.fillStyle = r, s.fillRect(0, 0, 3072, 192), s.fillStyle = "#322816", s.textAlign = "center", s.font = "38px Georgia";
  for (let a = 0; a <= 1200; a++) {
    const n = a / 1200 * 3072,
      i = a % 100 === 0,
      l = a % 10 === 0;
    s.fillRect(Math.min(3070, n), 7, i ? 2 : 1.2, i ? 65 : l ? 40 : a % 5 === 0 ? 28 : 17), i && (s.textAlign = a === 0 ? "left" : a === 1200 ? "right" : "center", s.fillText(String(a / 10), n, 140));
  }
  s.font = "23px sans-serif", s.textAlign = "right", s.fillText("cm", 3048, 182);
  const o = new es(e);
  return o.colorSpace = zt, o.anisotropy = 8, o;
}
function Ww() {
  const e = j.useMemo(Hw, []);
  return j.useEffect(() => () => e.dispose(), [e]), t.jsxs("group", {
    children: [t.jsx(Qn, {
      at: [0, .38, 0],
      size: [7.65, .3, .54],
      dark: !0
    }), t.jsx(Qn, {
      at: [0, .49, 0],
      size: [7.65, .12, .68]
    }), [-.22, .22].map(s => t.jsx(Ca, {
      at: [0, .57, s],
      radius: .045,
      height: 7.55,
      rotation: [0, 0, Math.PI / 2]
    }, s)), t.jsxs("mesh", {
      position: [0, .36, .276],
      children: [t.jsx("planeGeometry", {
        args: [$w, .3]
      }), t.jsx("meshStandardMaterial", {
        map: e,
        metalness: .45,
        roughness: .42
      })]
    }), [-1, 1].map(s => t.jsxs("group", {
      position: [s * 3.85, 0, 0],
      children: [t.jsx(Qn, {
        at: [0, .32, 0],
        size: [.2, .56, .7]
      }), t.jsx(Qn, {
        at: [0, .07, 0],
        size: [.43, .12, .98]
      }), [-.36, .36].map(r => t.jsxs("mesh", {
        position: [0, .012, r],
        children: [t.jsx("cylinderGeometry", {
          args: [.1, .11, .025, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#10121a",
          roughness: .8
        })]
      }, r)), t.jsx(Ca, {
        at: [0, .62, 0],
        radius: .06,
        height: .02
      }), t.jsxs("mesh", {
        position: [0, .635, 0],
        children: [t.jsx("boxGeometry", {
          args: [.07, .004, .012]
        }), t.jsx("meshStandardMaterial", {
          color: "#5d431e"
        })]
      })]
    }, s))]
  });
}
function Lf(e) {
  e.beginPath(), e.moveTo(0, -1), e.bezierCurveTo(.12, -.4, .42, .22, .2, .68), e.bezierCurveTo(.1, .98, -.15, 1, -.23, .55), e.bezierCurveTo(-.38, .1, -.05, -.55, 0, -1), e.closePath();
}
function Pg(e, s, r, o, a = !0) {
  if (e.save(), e.translate(s, r), e.scale(o, o), a) {
    const i = e.createRadialGradient(0, 0, 0, 0, 0, 1.7);
    i.addColorStop(0, "rgba(255,204,70,.8)"), i.addColorStop(.25, "rgba(255,151,28,.32)"), i.addColorStop(1, "rgba(255,140,10,0)"), e.fillStyle = i, e.fillRect(-1.8, -1.8, 3.6, 3.6);
  }
  const n = e.createLinearGradient(0, -1, 0, 1);
  n.addColorStop(0, "#ffe9a0"), n.addColorStop(.35, "#fffde4"), n.addColorStop(.7, "#ffec98"), n.addColorStop(.91, "#ffb52e"), n.addColorStop(1, "#587ee8"), e.fillStyle = n, Lf(e), e.fill(), e.scale(.42, .7), e.fillStyle = "#fffef0", Lf(e), e.fill(), e.restore();
}
function Vw() {
  const e = j.useRef(null),
    s = j.useMemo(() => {
      const o = document.createElement("canvas");
      o.width = 128, o.height = 128;
      const a = o.getContext("2d"),
        n = a.createRadialGradient(64, 64, 0, 64, 64, 64);
      n.addColorStop(0, "rgba(255,206,92,.65)"), n.addColorStop(.2, "rgba(255,152,25,.24)"), n.addColorStop(1, "rgba(255,120,10,0)"), a.fillStyle = n, a.fillRect(0, 0, 128, 128);
      const i = new es(o);
      return i.colorSpace = zt, i;
    }, []),
    r = j.useMemo(() => {
      const o = document.createElement("canvas");
      o.width = 256, o.height = 512, Pg(o.getContext("2d"), 128, 256, 126, !1);
      const a = new es(o);
      return a.colorSpace = zt, a;
    }, []);
  return j.useEffect(() => () => {
    s.dispose(), r.dispose();
  }, [s, r]), oe(({
    clock: o
  }) => {
    if (e.current) {
      const a = o.elapsedTime;
      e.current.scale.y = 1 + .025 * Math.sin(a * 7.3), e.current.rotation.z = .025 * Math.sin(a * 4.1);
    }
  }), t.jsxs("group", {
    position: [0, Qe, 0],
    children: [t.jsx("sprite", {
      scale: [.95, 1.25, 1],
      children: t.jsx("spriteMaterial", {
        map: s,
        transparent: !0,
        opacity: .65,
        blending: Iu,
        depthWrite: !1
      })
    }), t.jsx("group", {
      ref: e,
      children: t.jsx("sprite", {
        scale: [.5, 1, 1],
        children: t.jsx("spriteMaterial", {
          map: r,
          transparent: !0,
          depthWrite: !1,
          toneMapped: !1
        })
      })
    }), t.jsx("pointLight", {
      intensity: 1.5,
      color: "#ffb34c",
      distance: 3,
      decay: 2
    })]
  });
}
function Yw() {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(yu, {
      top: Qe - .84
    }), t.jsx(Ca, {
      at: [0, Qe - .82, 0],
      radius: .15,
      height: .04
    }), t.jsx(Ca, {
      at: [0, Qe - .78, 0],
      radius: .105,
      height: .07
    }), t.jsxs("mesh", {
      position: [0, Qe - .54, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.087, .095, .49, 48]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#f5dca3",
        roughness: .6,
        clearcoat: .15
      })]
    }), [-1.8, -.3, .8, 2.4].map((e, s) => t.jsxs("mesh", {
      position: [Math.sin(e) * .082, Qe - .34 - s * .015, Math.cos(e) * .082],
      scale: [.018, .04 + s * .013, .018],
      castShadow: !0,
      children: [t.jsx("sphereGeometry", {
        args: [1, 16, 16]
      }), t.jsx("meshStandardMaterial", {
        color: "#ffe4a7",
        roughness: .5
      })]
    }, e)), t.jsxs("mesh", {
      position: [0, Qe - .27, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.008, .009, .09, 12]
      }), t.jsx("meshBasicMaterial", {
        color: "#332015"
      })]
    }), t.jsx(Vw, {})]
  });
}
function Xw(e) {
  const s = document.createElement("canvas");
  s.width = 768, s.height = 768;
  const r = s.getContext("2d"),
    o = r.createLinearGradient(0, 0, 768, 768);
  o.addColorStop(0, "#d6d5dc"), o.addColorStop(.5, "#f1eade"), o.addColorStop(1, "#bdbec8"), r.fillStyle = o, r.fillRect(0, 0, 768, 768);
  const a = vu(e.object / 100, e.focal / 100, e.screen / 100);
  if (Fi(e.object / 100, e.focal / 100).kind === "real") {
    const l = -e.screen / e.object,
      c = 768 / Ka;
    r.save(), r.translate(384, 384), r.scale(Math.abs(l), l), r.filter = `blur(${a.blur * 30}px)`, r.globalAlpha = 1 - a.blur * .6, r.fillStyle = "rgba(101,79,48,.22)", r.fillRect(-.09 * c, .3 * c, .18 * c, .49 * c), r.fillStyle = "#a58c67", r.fillRect(-.006 * c, .23 * c, .012 * c, .08 * c), Pg(r, 0, 0, .245 * c), r.restore();
  }
  const i = new es(s);
  return i.colorSpace = zt, i;
}
const Mu = 9.81;
function Jw({
  depth: e,
  footprint: s
}) {
  const r = j.useMemo(() => {
    const o = new Ea(3.8, 2.8, 80, 60);
    o.rotateX(-Math.PI / 2);
    const a = o.attributes.position;
    for (let n = 0; n < a.count; n++) {
      const i = Math.max(0, Math.abs(a.getX(n)) - s[0] / 2),
        l = Math.max(0, Math.abs(a.getZ(n)) - s[1] / 2),
        c = Math.hypot(i, l);
      a.setY(n, .64 - e * Math.exp(-c * c / .035));
    }
    return o.computeVertexNormals(), o;
  }, [e, s[0], s[1]]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsxs(t.Fragment, {
    children: [t.jsx(Ve, {
      position: [0, .05, 0],
      size: [3.8, .1, 2.8],
      color: "#b19a63"
    }), [-1, 1].map(o => t.jsxs("group", {
      children: [t.jsx(Ve, {
        position: [o * 1.88, .32, 0],
        size: [.04, .64, 2.8],
        color: "#b19a63"
      }), t.jsx(Ve, {
        position: [0, .32, o * 1.38],
        size: [3.8, .64, .04],
        color: "#b19a63"
      })]
    }, o)), t.jsx("mesh", {
      geometry: r,
      receiveShadow: !0,
      castShadow: !0,
      children: t.jsx("meshStandardMaterial", {
        color: "#c6ae75",
        roughness: 1,
        side: ae
      })
    })]
  });
}
const Ya = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const h0 = 9.81;
function kc(e, s) {
  return e * h0 * s;
}
const Tt = {
  arm: 1.4,
  pivotY: 1.5,
  lowerPivotY: .94,
  riderStart: -1.2,
  riderSpan: 2.4
};
function $f({
  dial: e = !1
}) {
  const s = j.useMemo(() => {
    const r = document.createElement("canvas");
    r.width = e ? 800 : 2048, r.height = e ? 320 : 220;
    const o = r.getContext("2d");
    if (o.fillStyle = "#e7e1cf", o.fillRect(0, 0, r.width, r.height), o.strokeStyle = "#29393a", o.fillStyle = "#29393a", o.textAlign = "center", e) {
      for (let n = -5; n <= 5; n++) {
        const i = n * .032,
          l = -Math.sin(i) * .84,
          c = Tt.pivotY + Math.cos(i) * .84;
        o.lineWidth = n === 0 ? 5 : 2, o.beginPath(), o.moveTo(400 + l / .62 * 800, 160 - (c - 2.29) / .28 * 320), o.lineTo(400 + l / .62 * 800, 160 - (c - 2.29) / .28 * 320 + (n === 0 ? 65 : 38)), o.stroke();
      }
      o.font = "42px Arial", o.fillText("0", 400, 265);
    } else {
      for (let n = 0; n <= 50; n++) {
        const i = n / 50 * 2048;
        o.lineWidth = n % 10 === 0 ? 4 : 2, o.beginPath(), o.moveTo(i, 0), o.lineTo(i, n % 10 === 0 ? 86 : n % 5 === 0 ? 64 : 43), o.stroke(), n % 10 === 0 && (o.font = "48px Arial", o.fillText(String(n / 10), Math.max(32, Math.min(2016, i)), 151));
      }
      o.font = "30px Arial", o.textAlign = "right", o.fillText("g   /   0.1 g", 2010, 199);
    }
    const a = new es(r);
    return a.colorSpace = zt, a.anisotropy = 8, a;
  }, [e]);
  return j.useEffect(() => () => s.dispose(), [s]), t.jsxs("mesh", {
    children: [t.jsx("planeGeometry", {
      args: e ? [.62, .28] : [Tt.riderSpan, .26]
    }), t.jsx("meshBasicMaterial", {
      map: s,
      toneMapped: !1
    })]
  });
}
function Ac({
  points: e,
  radius: s = .035,
  glass: r = !1,
  water: o = !1
}) {
  const a = j.useMemo(() => new ot(e.map(n => new I(...n))), [JSON.stringify(e)]);
  return t.jsxs("mesh", {
    children: [t.jsx("tubeGeometry", {
      args: [a, 48, s, 12, !1]
    }), t.jsx("meshPhysicalMaterial", {
      color: o ? "#399fc4" : r ? "#b9dce4" : "#9a8261",
      roughness: r || o ? .08 : .66,
      transparent: r || o,
      opacity: o ? .72 : r ? .2 : 1,
      depthWrite: !r && !o
    })]
  });
}
const ft = (e, s, r, o, a, n) => ({
  key: e,
  label: s,
  min: r,
  max: o,
  step: a,
  unit: n
});
const Xa = (e, s, r) => ({
  ...ft(e, s, 0, r.length - 1, 1, ""),
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const io = e => `https://openstax.org/books/college-physics-2e/pages/${e}`;
function lo(e) {
  const {
    observations: s,
    ...r
  } = e;
  return {
    ...r,
    camera: e.camera ?? [4.8, 4.3, 8.8],
    target: e.target ?? [-.45, 1.7, 0],
    headers: [...e.fields.map(o => `${o.label}${o.unit ? "/" + o.unit : ""}`), ...s.map(o => o.label)],
    record: o => [...e.fields.map(a => a.options?.find(n => n.value === o[a.key])?.label ?? String(Number(o[a.key].toFixed(3)))), ...s.map(a => a.read(o))]
  };
}

export { $0, $3, $4, $5, $c, $d, $e, $f, $g, $h, $i, $j, $n, $o, $r, $t, $u, $w, $x, A0, A1, A3, A4, A6, AS, Aa, Ab, Ac, Ad, Ae, Af, Ai, Al, Ao, Ap, Ar, At, Au, Ax, B, B2, B3, B4, BM, Bd, Be, Bg, Bh, Bi, Bj, Bn, Bo, Br, Bs, Bt, Bu, Bx, C0, C3, C4, C5, Ca, Cb, Cc, Ce, Cf, Ci, Cm, Cn, Co, Cp, Cr, Cs, Ct, Cx, D0, D2, D3, D4, D5, D9, Db, Dg, Di, Dj, Dl, Ds, Dt, Du, Dx, E0, E1, E3, E4, Ea, Eb, Ec, Ei, En, Ep, Et, Eu, F3, F4, F6, FS, Fa, Fc, Fe, Fi, Fj, Fl, Fn, Fp, Fr, Fu, Fx, G0, G3, G4, G5, Gc, Ge, Gg, Gi, Gj, Gl, Go, Gr, Gs, Gu, Gx, Gy, H2, H3, H4, H5, Hc, Hg, Hh, Hi, Hj, Ho, Hr, Hu, Hw, Hx, I, I3, I4, Ia, Ic, Ie, Ii, In, Ip, Is, Iu, J, J0, J1, J3, J4, J5, J8, Jc, Jd, Jf, Jg, Jh, Ji, Jl, Jo, Jr, Js, Jt, Ju, Jw, Jx, K0, K1, K4, K8, Ka, Kb, Kc, Kd, Ke, Kf, Kg, Kh, Ki, Kl, Kn, Ko, Kr, Ks, Kt, Ku, Kx, Ky, L0, L2, L3, L4, L5, L9, LM, Lc, Le, Lf, Lg, Li, Lj, Lo, Lr, Ls, Lt, Lu, Lx, M3, M4, M6, M8, Ma, Md, Me, Mf, Mg, Mi, Mn, Mo, Mp, Mr, Ms, Mt, Mu, Mx, N2, N3, N4, N9, Nc, Nf, Ng, Ni, Nj, Nl, Nr, Ns, Nt, Nu, Nx, O0, O2, O3, O4, Oa, Ob, Oc, Of, Oi, Ol, Om, Os, Ou, P0, P3, P4, P6, PS, Pa, Pe, Pg, Pi, Pl, Pm, Pn, Po, Pr, Ps, Pu, Px, Q0, Q4, Q8, Qa, Qc, Qe, Qf, Qg, Qh, Qi, Ql, Qn, Qo, Qr, Qt, Qu, Qx, Qy, R, R0, R3, R4, RM, Ra, Rc, Re, Rg, Ri, Rr, Rs, Rt, Ru, Rx, S1, S3, S4, S5, S8, SM, Sa, Sc, Se, Sf, Si, Sm, Sn, So, Sp, Ss, Sx, T0, T3, T4, Ta, Tc, Tg, Th, Ti, Tl, Tn, Tr, Ts, Tt, Tu, Tx, U, U0, U2, U3, U4, U5, Ua, Uc, Ud, Ue, Ug, Uh, Ui, Uj, Un, Uo, Ur, Uu, Ux, V0, V2, V3, V4, V8, V9, Vc, Ve, Vg, Vh, Vj, Vl, Vm, Vn, Vo, Vs, Vu, Vw, W0, W3, W4, W5, W9, Wc, Wg, Wh, Wj, Wn, Wo, Ww, Wx, X3, X4, X6, X8, Xa, Xe, Xf, Xg, Xi, Xn, Xo, Xs, Xu, Xw, Xx, Y, Y3, Y4, Y6, Y8, Ya, Ye, Yf, Yg, Yi, Yl, Yn, Yo, Yt, Yu, Yw, Yx, Z3, Z4, Z5, Z6, Z8, Zf, Zg, Zi, Zl, Zo, Zt, Zu, _0, _3, _4, _a, _b, _c, _i, _l, _m, _p, _s, _u, a0, a1, a3, a4, aa, ad, ae, ag, ah, ai, aj, am, an, as, av, ax, b1, b3, b4, b5, bM, ba, bd, be, bi, bj, bn, bo, bp, bs, bt, bv, bx, c1, c3, c4, c8, c9, ca, cd, ce, ci, cj, cl, cm, co, cp, ct, cx, d0, d1, d2, d3, d4, d8, da, dd, de, dj, dm, dt, dv, dw, dx, e0, e1, e2, e3, e4, e6, e8, eM, ec, ed, eg, ej, el, em, en, eo, ep, es, et, ex, f0, f3, f4, f5, f8, f9, ff, fg, fi, fj, fm, fn, fs, ft, fw, fx, g1, g3, g4, g5, g8, gj, gl, gn, go, gp, gr, gu, gx, h0, h3, h4, h8, hb, hc, he, hi, hj, hm, ho, hp, hw, hx, i0, i1, i3, i4, i8, ic, id, ig, ij, im, io, ir, is, ix, j, j1, j3, j4, j8, jc, jf, jj, jn, jp, js, jt, jv, jx, k, k0, k1, k3, k4, k6, kS, ka, kc, ki, km, kn, ko, kp, kr, kt, ku, kw, kx, l0, l1, l3, l4, l8, l9, ld, lj, ll, lm, ln, lo, lr, lt, lu, lx, m0, m1, m3, m4, m8, mb, mc, me, mg, mj, mm, mn, mo, mp, ms, mu, mw, mx, n0, n1, n3, n4, n8, nd, ng, ni, nj, nm, nn, no, nr, ns, nt, nu, nx, o0, o1, o2, o3, o4, o8, oa, oc, od, oe, oh, oj, ol, om, on, or, ot, ox, p3, p4, p8, p9, pM, pa, pe, pg, pi, pl, pm, pn, po, pp, pr, ps, px, q, q0, q1, q4, q8, qa, qf, qg, qh, qi, ql, qn, qo, qr, qs, qt, qu, r0, r1, r3, r4, r8, re, rh, rj, rl, rm, rn, ro, rp, rr, rs, rt, rx, s0, s1, s2, s3, s4, s8, sc, sd, sg, si, sj, sl, sm, so, sp, sr, ss, st, su, sx, t, t0, t1, t2, t3, t4, t8, tc, tg, th, tj, tl, tm, tn, tp, tr, ts, tt, tx, u0, u1, u3, u4, u8, u9, ua, ud, ue, uf, ug, uh, ui, uj, um, un, ux, v0, v3, v4, v5, vM, va, vb, vd, ve, vi, vj, vn, vo, vp, vr, vs, vt, vu, vv, vx, w3, w4, w8, wa, wb, wi, wm, wo, wp, ws, wt, wx, x0, x3, x4, x5, x8, xM, xa, xf, xg, xi, xl, xm, xn, xp, xs, xu, xx, y, y0, y1, y3, y4, y5, y9, ya, yc, yd, ye, yn, yo, yp, yr, ys, yt, yu, yw, yx, z3, z4, zc, ze, zg, zi, zl, zr, zs, zt, zu, zx };


import { createRoot as __zlCreateRoot } from "./vendor-index.js";

export function __resolvePublicAsset(relPath) {
  // 自包含：组件包内的静态资源统一放在 _shared/assets/，不再回指仓库的 public/
  const clean = String(relPath || "").replace(/^\/+/, "");
  return new URL("./assets/" + clean, import.meta.url).href;
}

export function ensureWorkspaceStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("zl-components-workspace-css")) return;
  const link = document.createElement("link");
  link.id = "zl-components-workspace-css";
  link.rel = "stylesheet";
  link.href = new URL("./lab-workspace.css", import.meta.url).href;
  document.head.appendChild(link);
}

export function __createBioSpecimenConfig(e, z2Override, gMOverride) {
  const s = e.id;
  const r = xM.has(s);
  const o = s === "bio-red-cell" ? "tonicity" : "stage";
  const a = r
    ? [oa(o, s === "bio-red-cell" ? "外液相对张力" : "分步观察", e.parts.map((u) => u[0]))]
    : [oa("part", "观察要点", ["整体观察", ...e.parts.map((u) => u[0])])];
  const n = r ? { [o]: 0 } : { part: 0 };
  if (!r && s !== "bio-membrane") {
    a.push(Pl("spread", "观察展开量", 0, 100, 5, "%"));
    n.spread = ["bio-flower", "bio-seed", "bio-plant-cell", "bio-animal-cell"].includes(s) ? 50 : 0;
  }
  if (s === "bio-seed") { a.push(oa("kind", "种子类型", ["菜豆 · 双子叶", "玉米 · 单子叶"])); n.kind = 0; }
  if (s === "bio-joint") { a.push(Pl("angle", "膝关节屈曲角", 0, 60, 5, "°（示意）")); n.angle = 0; }
  if (s === "bio-membrane") { a.push(Pl("position", "膜蛋白侧向位置", -80, 80, 10, "%示意行程")); n.position = 0; }
  if (s === "bio-protein") { a.push(oa("codon", "翻译读码位置", ["AUG · Met", "GCU · Ala", "UUU · Phe", "UAA · 终止", "释放肽链"])); n.codon = 0; }
  if (s === "bio-plasmolysis") { a.push(oa("alive", "细胞状态", ["已失活", "仍存活 · 处理可逆"])); n.alive = 1; }
  if (s === "bio-pigments") { a.push(oa("submerged", "起始线与液面", ["起始线高于液面", "起始线被液面淹没"])); n.submerged = 0; }
  if (s === "bio-pcr") { a.push(Pl("cycles", "已完成循环数（理论）", 0, 15, 1, "次"), oa("primers", "引物条件", ["缺少引物", "两种适配引物齐全"])); n.cycles = 3; n.primers = 1; }
  if (s === "bio-red-cell") { a.push(oa("exposure", "低渗处理观察点", ["吸水膨胀阶段", "足够低渗 / 时间导致溶血"])); n.exposure = 0; }

  const i = (u) => {
    const h = r ? u[o] : u.part - 1;
    const m = e.parts[h];
    let f = m?.[0] ?? e.name;
    const x = m ? [m[1]] : e.parts.map((p) => p[1]);
    if (s === "bio-mitosis" || s === "bio-meiosis") {
      const p = kp(s === "bio-meiosis", u.stage);
      x.push(`当前${p.cells}个细胞；每个${p.chromosomes}条染色体 / ${p.dna}个DNA分子`, p.chromatids ? `每个细胞${p.chromatids}条姐妹染色单体` : "姐妹已分离，不再称姐妹染色单体");
    }
    if (s === "bio-seed") x.push(u.kind ? "玉米：1片子叶（盾片），营养主要在胚乳" : "菜豆：2片子叶，营养主要在子叶");
    if (s === "bio-plasmolysis") f = Ap(u.stage, u.alive).value;
    if (s === "bio-red-cell") {
      const p = Fp(u.tonicity, u.exposure);
      f = ({ disc: "双面凹圆盘", crenated: "皱缩", swollen: "膨胀", lysed: "溶血" }[p.shape]) ?? p.shape;
      x.push(p.direction);
    }
    if (s === "bio-pcr") {
      f = Ip(u.cycles, u.primers).value;
      x.push(`单循环观察：${["95°C变性", "55°C退火", "72°C延伸"][u.stage]}`, "总双链数不等于所有产物均为精确目标长度");
    }
    if (s === "bio-pigments" && u.stage === 2 && u.submerged) {
      f = "起始线浸入层析液：不能据此判定有效分离";
      x.push("色素可能溶入缸底液体；调整液面后重新建立实验。");
    }
    if (s === "bio-protein" && u.stage === 2) {
      f = u.codon < 3 ? `读取${["AUG", "GCU", "UUU"][u.codon]} → ${Ep[u.codon]}` : u.codon === 3 ? "UAA：终止，不添加氨基酸" : "释放 Met–Ala–Phe";
      x.push("mRNA方向5′→3′；终止密码子不对应tRNA携带的氨基酸");
    }
    return { title: r ? "当前观察状态" : "结构与功能", value: f, details: x };
  };

  const l = r
    ? e.parts.map((u, h) => ({ label: u[0], values: { [o]: h } }))
    : [
        { label: "整体观察", values: { part: 0, ...("spread" in n ? { spread: 0 } : {}) } },
        { label: s === "bio-membrane" ? "侧向移位" : "展开观察", values: s === "bio-membrane" ? { part: 0, position: 60 } : { part: 0, spread: 75 } },
      ];
  if (s === "bio-joint") l.push({ label: "屈曲45°", values: { part: 0, angle: 45, spread: 0 } });
  if (s === "bio-seed") l.push({ label: "玉米颖果", values: { kind: 1, part: 0, spread: 60 } });

  const c = (u) => {
    const h = i(u);
    return [...a.map((m) => m.options?.find((f) => f.value === u[m.key])?.label ?? String(u[m.key])), h.value, h.details.join("；")];
  };
  const d = r
    ? ["先观察默认状态，读清实验对象与给定条件", "点击场景中的推进按钮或右侧分步选项，逐步比较状态", "调整对照条件；返回相同步骤，检查画面与观察结论是否一致", "记录当前观察并导出CSV；步骤索引与过渡动画不代表真实过程耗时"]
    : ["先整体观察剖面，辨认对象的方向与组织关系", "点选实体或右侧观察要点，阅读对应结构与功能", "调整展开量或本实验的类型 / 活动参数，旋转模型观察内部", "恢复完整状态，记录不同观察条件并导出CSV"];

  return {
    id: s,
    environment: "biological",
    guideInitiallyExpanded: false,
    defaults: n,
    fields: a,
    camera: z2Override?.camera ?? (s === "bio-flower" ? [3.4, 4.9, 7.3] : s === "bio-root-tip" ? [5, 5.7, 11.5] : s === "bio-membrane" ? [5, 5.7, 11] : [2.8, 4.1, 10.2]),
    target: z2Override?.target ?? [0.3, s === "bio-root-tip" ? 2.8 : 2.45, 0],
    model: e.name + " · " + (r ? "分步条件观察" : "原创结构剖面"),
    goal: r ? "操控给定阶段与对照条件，比较" + e.parts.map((u) => u[0]).join("、") : "从整体到局部观察" + e.name + "，对照结构位置与功能",
    steps: d,
    principle: e.principle,
    limitation: pM + (gMOverride ?? ""),
    source: e.source,
    presets: l,
    result: i,
    headers: [...a.map((u) => u.label + (u.unit ? "/" + u.unit : "")), "当前观察", "条件与说明"],
    record: c,
  };
}

export function __createChemConfigV1(e) {
  const s = Object.fromEntries(e.controls.map((a) => [a.key, a.initial]));
  const r = (a, n = 10) => {
    const i = e.trial(a, n);
    return { title: e.model, value: i.value, details: i.details };
  };
  const o = (a, n = 10) => {
    const i = e.trial(a, n);
    return [...e.controls.map((l) => l.options?.find((c) => c.value === a[l.key])?.label ?? String(a[l.key])), (i.progress * 100).toFixed(0), ...e.extra(a, n), i.value, i.details.join("；")];
  };
  return {
    id: e.id,
    defaults: s,
    fields: e.controls.map(({ initial: a, ...n }) => n),
    camera: e.id.includes("distillation") ? [3.7, 4.8, 14] : [4.2, 4.5, 11.9],
    target: e.id.includes("distillation") ? [-0.8, 2.1, 0] : [0, 2.1, 0],
    guideInitiallyExpanded: false,
    model: e.model,
    goal: e.goal,
    steps: e.steps,
    principle: e.principle,
    limitation: e.limitation,
    source: e.source,
    presets: e.presets,
    result: (a) => r(a),
    record: (a) => o(a),
    headers: [...e.controls.map((a) => a.label + (a.unit ? "/" + a.unit : "")), "演示进度/%", ...e.extraHeaders, "观察", "模型说明"],
    simulation: {
      duration: () => 10,
      label: "开始演示",
      clockLabel: "演示时钟",
      runningLabel: "演示中",
      endLabel: "演示完成",
      recordPendingLabel: "演示完成后记录",
      result: r,
      record: o,
    },
  };
}

export function __createChemConfigV2(e) {
  const s = Object.fromEntries(e.controls.map((a) => [a.key, a.initial]));
  const r = (a, n = 10) => {
    const i = e.trial(a, n);
    return { title: e.title, value: i.value, details: i.details };
  };
  const o = (a, n = 10) => {
    const i = e.trial(a, n);
    return [
      ...e.controls.map((l) => l.options?.find((c) => c.value === a[l.key])?.label ?? String(a[l.key])),
      ...(e.static ? [] : [(i.progress * 100).toFixed(0)]),
      ...(e.metrics ?? []).map(([l, , c]) => Number(i[l]).toFixed(c)),
      i.value,
      i.details.join("；"),
    ];
  };
  return {
    id: e.id,
    defaults: s,
    fields: e.controls.map(({ initial: a, ...n }) => n),
    camera: [4.4, 4.7, 12.8],
    target: [0, 2.15, 0],
    guideInitiallyExpanded: false,
    model: e.title,
    goal: e.goal,
    steps: e.steps,
    principle: e.principle,
    limitation: e.limitation,
    source: e.source,
    presets: e.presets,
    result: (a) => r(a),
    record: (a) => o(a),
    headers: [...e.controls.map((a) => a.label + (a.unit ? "/" + a.unit : "")), ...(e.static ? [] : ["演示进度/%"]), ...(e.metrics ?? []).map(([, a]) => a), "观察", "模型说明"],
    ...(e.static
      ? {}
      : {
          simulation: {
            duration: () => 10,
            label: "开始演示",
            clockLabel: "演示时钟",
            runningLabel: "演示中",
            endLabel: "演示完成",
            recordPendingLabel: "演示完成后记录",
            result: r,
            record: o,
          },
        }),
  };
}

export function mountExperiment(experiment, target, options = {}) {
  const container = typeof target === "string" ? document.querySelector(target) : target;
  if (!container) throw new Error("mountExperiment: target container not found");
  ensureWorkspaceStyles();
  const root = __zlCreateRoot(container);
  let params = { ...(experiment.defaults || {}), ...(options.initialParams || {}) };
  let guides = options.showGuides ?? (experiment.guideInitiallyExpanded ?? true);
  let running = Boolean(options.running);
  let cameraKey = 0;
  const duration = experiment.simulation ? experiment.simulation.duration(params) : 0;
  const timeRef = { current: typeof options.time === "number" ? options.time : 0 };

  function renderView() {
    root.render(
      j.createElement(
        j.Suspense,
        { fallback: null },
        j.createElement(FS, {
          module: experiment,
          p: params,
          time: timeRef,
          running,
          duration,
          cameraKey,
          guides,
          change: (k, v) => {
            params = { ...params, [k]: v };
            renderView();
            options.onChange?.(params, k, v);
          },
          release: () => options.onRelease?.(params),
          onTime: (tm) => options.onTime?.(tm),
          onComplete: () => {
            running = false;
            renderView();
            options.onComplete?.(params);
          },
        })
      )
    );
  }
  renderView();
  return {
    sceneId: experiment.id,
    experiment,
    getParams: () => ({ ...params }),
    setParams: (patch) => {
      params = { ...params, ...patch };
      renderView();
    },
    reset: () => {
      params = { ...(experiment.defaults || {}) };
      timeRef.current = 0;
      running = false;
      cameraKey++;
      renderView();
    },
    resetCamera: () => {
      cameraKey++;
      renderView();
    },
    setGuides: (next) => {
      guides = Boolean(next);
      renderView();
    },
    setRunning: (next) => {
      running = Boolean(next);
      renderView();
    },
    evaluate: () => {
      if (experiment.simulation?.result) return experiment.simulation.result(params, timeRef.current);
      return experiment.result ? experiment.result(params, timeRef.current) : null;
    },
    record: () => {
      if (experiment.simulation?.record) return experiment.simulation.record(params, timeRef.current);
      return experiment.record ? experiment.record(params, timeRef.current) : null;
    },
    unmount: () => root.unmount(),
  };
}

export function mountApparatus(Component, spec, target, options = {}) {
  const container = typeof target === "string" ? document.querySelector(target) : target;
  if (!container) throw new Error("mountApparatus: target container not found");
  ensureWorkspaceStyles();
  const root = __zlCreateRoot(container);
  let props = { ...(spec?.defaults || {}), ...(options.props || options.initialProps || {}) };
  let showBench = options.showBench ?? (spec?.showBench ?? true);
  let cameraKey = 0;
  const timeRef = { current: typeof options.time === "number" ? options.time : 0 };

  function StableApparatusScene({ p: curProps, time, change }) {
    const { __showBench, ...clean } = curProps;
    if (spec?.needsTime && clean.time === undefined) clean.time = time;
    if (spec?.interactiveToggle && !clean.onClick) {
      const toggleKey = spec.interactiveToggle;
      clean.onClick = () => change(toggleKey, clean[toggleKey] ? 0 : 1);
    }
    const content = j.createElement(Component, clean);
    if (__showBench) {
      return j.createElement(
        "group",
        { position: [0, 0.75, 0] },
        j.createElement(Me, { width: spec?.benchSize?.[0] ?? 4.6, depth: spec?.benchSize?.[1] ?? 2.6 }),
        content
      );
    }
    return content;
  }

  const stableModule = {
    id: "apparatus-" + (spec?.id || "custom"),
    environment: spec?.environment || "default",
    Scene: StableApparatusScene,
    camera: options.camera || spec?.camera || [2.2, 2.3, 4.0],
    target: options.target || spec?.target || [0, 1.05, 0],
    defaults: props,
  };

  function renderView() {
    root.render(
      j.createElement(
        j.Suspense,
        { fallback: null },
        j.createElement(FS, {
          module: stableModule,
          p: { ...props, __showBench: showBench },
          time: timeRef,
          running: true,
          duration: 1e7,
          cameraKey,
          guides: options.showGuides ?? true,
          change: (k, v) => {
            props = { ...props, [k]: v };
            renderView();
            options.onChange?.(props, k, v);
          },
          release: () => options.onRelease?.(props),
          onTime: (tm) => options.onTime?.(tm),
          onComplete: () => {},
        })
      )
    );
  }
  renderView();
  return {
    apparatusId: spec?.id || "",
    manifest: spec,
    getProps: () => ({ ...props }),
    setProps: (patch) => {
      props = { ...props, ...patch };
      renderView();
    },
    setBench: (next) => {
      showBench = Boolean(next);
      renderView();
    },
    reset: () => {
      props = { ...(spec?.defaults || {}) };
      timeRef.current = 0;
      cameraKey++;
      renderView();
    },
    resetCamera: () => {
      cameraKey++;
      renderView();
    },
    unmount: () => root.unmount(),
  };
}

export function Viewport3D(props) {
  return j.createElement(j.Suspense, { fallback: null }, j.createElement(FS, props));
}

export { j as React, t as jsxRuntime, __zlCreateRoot as createRoot };
