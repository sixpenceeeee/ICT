// 3D 交互场景组件：叶片结构 (bio-leaf-structure)
import { $t, B, Ce, Ea, Ei, I, Ii, Jo, Kf, Mr, Oi, U, Vu, Wo, Xe, Yo, _i, ae, i0, ir, j, k, kr, oe, ot, ps, re, rt, t, y, yo, zc } from "../../../_shared/runtime.js";
import { gd } from "./model.js";

const os = e => {
  const s = Math.sin(e * 127.17 + 19.47) * 43758.5453;
  return s - Math.floor(s);
};
const Zn = (e, s, r) => e + (s - e) * r;
function Ix(e) {
  return [e.reduce((s, r) => s + r[0], 0) / e.length, e.reduce((s, r) => s + r[1], 0) / e.length];
}
function xd(e, s, r, o) {
  const a = [];
  for (let n = 0; n < e.length; n++) {
    const i = e[n],
      l = e[(n + 1) % e.length],
      c = s * i[0] + r * i[1] - o,
      d = s * l[0] + r * l[1] - o;
    if (c <= 1e-8 && a.push(i), c < 0 != d < 0) {
      const u = c / (c - d);
      a.push([Zn(i[0], l[0], u), Zn(i[1], l[1], u)]);
    }
  }
  return a;
}
function Ex(e, s, r) {
  const o = [];
  for (let a = 0; a < s; a++) for (let n = 0; n < e; n++) o.push([-2.65 + (n + .5 + (os(r + n * 3 + a * 17) - .5) * .66) * 5.3 / e, -.84 + (a + .5 + (os(r + 7 + n * 5 + a * 13) - .5) * .65) * 1.68 / s]);
  return o.map((a, n) => {
    let i = [[-2.65, -.84], [2.65, -.84], [2.65, .84], [-2.65, .84]];
    return o.forEach((l, c) => {
      c !== n && i.length && (i = xd(i, l[0] - a[0], l[1] - a[1], (l[0] ** 2 + l[1] ** 2 - a[0] ** 2 - a[1] ** 2) / 2));
    }), i;
  });
}
function yj(e, s) {
  const [r, o] = Ix(e),
    a = e.map(([l, c]) => {
      const d = Math.hypot(l - r, c - o),
        u = Math.max(.65, 1 - s / d);
      return [r + (l - r) * u, -(o + (c - o) * u)];
    }),
    n = new Mr(),
    i = .26;
  for (let l = 0; l < a.length; l++) {
    const c = a[(l + a.length - 1) % a.length],
      d = a[l],
      u = a[(l + 1) % a.length],
      h = [Zn(d[0], c[0], i), Zn(d[1], c[1], i)],
      m = [Zn(d[0], u[0], i), Zn(d[1], u[1], i)];
    if (l === 0) n.moveTo(...h);else {
      const f = a[(l + a.length - 1) % a.length],
        x = (d[0] + f[0]) / 2,
        p = (d[1] + f[1]) / 2,
        g = .028 * Math.sin(x * 23 + p * 37);
      n.quadraticCurveTo(x + g, p + g, h[0], h[1]);
    }
    n.quadraticCurveTo(d[0], d[1], m[0], m[1]);
  }
  return n.closePath(), n;
}
function Mj(e) {
  if (Math.max(...e.map(o => o[0])) < 1.01 || Math.min(...e.map(o => o[0])) > 1.59 || Math.max(...e.map(o => o[1])) < -.05 || Math.min(...e.map(o => o[1])) > .71) return [e];
  const s = [];
  let r = e;
  for (let o = 0; o < 20 && r.length >= 3; o++) {
    const a = o / 20 * Math.PI * 2,
      n = (o + 1) / 20 * Math.PI * 2,
      i = [1.3 + .29 * Math.cos(a), .33 + .38 * Math.sin(a)],
      l = [1.3 + .29 * Math.cos(n), .33 + .38 * Math.sin(n)],
      c = l[1] - i[1],
      d = -(l[0] - i[0]),
      u = c * i[0] + d * i[1],
      h = xd(r, -c, -d, -u);
    h.length >= 3 && s.push(h), r = xd(r, c, d, u);
  }
  return s;
}
function Dr(e, s, r, o = .08) {
  const a = e.getAttribute("position"),
    n = e.getAttribute("normal"),
    i = new B(s),
    l = [],
    c = .94 + os(r) * .13;
  for (let d = 0; d < a.count; d++) {
    const u = a.getX(d),
      h = a.getY(d),
      m = a.getZ(d),
      f = Math.sin(u * 43 + Math.sin(m * 18)) * Math.sin(h * 31 + m * 29) * .016,
      x = 1 - o * Math.max(0, -n.getY(d)),
      p = (c + f) * x;
    l.push(i.r * p, i.g * p, i.b * p);
  }
  return e.setAttribute("color", new re(l, 3)), e;
}
function _x(e) {
  e.computeVertexNormals();
  const s = e.getAttribute("position"),
    r = e.getAttribute("normal"),
    o = new Map(),
    a = n => `${Math.round(s.getX(n) * 1e5)},${Math.round(s.getY(n) * 1e5)},${Math.round(s.getZ(n) * 1e5)}`;
  for (let n = 0; n < s.count; n++) {
    const i = a(n),
      l = o.get(i) || new I();
    l.x += r.getX(n), l.y += r.getY(n), l.z += r.getZ(n), o.set(i, l);
  }
  for (const n of o.values()) n.normalize();
  for (let n = 0; n < s.count; n++) {
    const i = o.get(a(n));
    r.setXYZ(n, i.x, i.y, i.z);
  }
}
function wj(e, s, r, o, a) {
  const n = new i0(yj(e, .008), {
    depth: s - 2 * r,
    bevelEnabled: !0,
    bevelSize: r * .45,
    bevelThickness: r,
    bevelSegments: 3,
    steps: 1,
    curveSegments: 3
  });
  return n.rotateX(-Math.PI / 2), n.translate(0, -(s - 2 * r) / 2, 0), _x(n), Dr(n, o, a, .1);
}
function Ox(e, s, r, o, a = .09) {
  const n = new Ii(1, 28, 20),
    i = n.getAttribute("position");
  for (let l = 0; l < i.count; l++) {
    const c = i.getX(l),
      d = i.getY(l),
      u = i.getZ(l),
      h = Math.atan2(u, c),
      m = 1 + a * Math.sin(h * 3 + r) * Math.max(0, 1 - d * d) + .035 * Math.sin(d * 7 + r + c * 2);
    i.setXYZ(l, c * m * s.x + e.x, d * (1 + .035 * Math.cos(h * 2 + r)) * s.y + e.y, u * m * s.z + e.z);
  }
  return n.computeVertexNormals(), Dr(n, o, r, .12);
}
function Wu(e, s, r = "#35672f") {
  const o = new Ii(1, 10, 7),
    a = new Wo().makeRotationFromEuler(new _i(s % 3, s % 5, s % 2));
  return o.applyMatrix4(a), o.scale(.036 + os(s) * .012, .018, .026), o.translate(e.x, e.y, e.z), Dr(o, r, s, .03);
}
function gm(e = !1) {
  const s = Ex(14, 3, e ? 741 : 91),
    r = [];
  return s.forEach((o, a) => {
    const n = e ? a % 3 ? "#a7b784" : "#b4be8e" : a % 4 ? "#b0bf86" : "#bfca97";
    (e ? Mj(o) : [o]).forEach(l => {
      if (l.length >= 3) {
        const c = wj(l, e ? .15 : .21, .04, n, a + 12);
        c.translate(0, e ? .025 : -.045, 0), r.push(c);
      }
    });
  }), ir(r);
}
function Sj() {
  const e = [],
    s = [];
  return Ex(15, 3, 279).forEach((r, o) => {
    const [a, n] = Ix(r),
      i = .82 + os(o + 28) * .1,
      l = new Ii(1, 24, 22),
      c = l.getAttribute("position"),
      d = .148 + os(o + 5) * .016,
      u = .218 + os(o + 6) * .018;
    for (let h = 0; h < c.count; h++) {
      const m = c.getY(h),
        f = c.getX(h),
        x = c.getZ(h),
        p = Math.sqrt(Math.max(0, 1 - m * m)),
        g = Math.sqrt(Math.max(0, 1 - Math.abs(m) ** 4)),
        b = 1 + .045 * Math.sin(Math.atan2(x, f) * 3 + o) + .018 * Math.sin(m * 8 + o),
        v = p > 1e-5 ? f / p * g : 0,
        M = p > 1e-5 ? x / p * g : 0;
      c.setXYZ(h, a + v * d * b + .013 * Math.sin(m * 2 + o), m * i / 2, n + M * u * b + .008 * Math.cos(m * 3 + o));
    }
    l.computeVertexNormals(), e.push(Dr(l, o % 3 ? "#89ad64" : "#98b975", o + 19, .08));
    for (let h = 0; h < 11; h++) {
      const m = os(o * 23 + h * 7) * Math.PI * 2,
        f = (os(o * 47 + h * 11) - .5) * i * .76,
        x = f / (i / 2),
        p = Math.sqrt(Math.max(0, 1 - Math.abs(x) ** 4));
      s.push(Wu(new I(a + Math.cos(m) * d * p * .5 + .013 * Math.sin(x * 2 + o), f, n + Math.sin(m) * u * p * .65 + .008 * Math.cos(x * 3 + o)), o * 11 + h));
    }
  }), {
    bodies: ir(e),
    plastids: ir(s)
  };
}
function Cj() {
  const e = [],
    s = [];
  for (let r = 0; r < 29; r++) {
    const o = -2.4 + r % 10 * .52;
    if (Math.abs(o - .2) < .85) continue;
    const a = new I(o + (os(r + 33) - .5) * .13, Math.sin(r * 2.8) * .25, -.5 + Math.floor(r / 10) * .53 + (os(r + 77) - .5) * .14),
      n = new I(.25 + os(r + 2) * .036, .19 + os(r + 4) * .05, .235 + os(r + 9) * .035);
    e.push(Ox(a, n, r + 57, r % 3 ? "#9bb579" : "#afc28a", .13));
    for (let i = 0; i < 7; i++) {
      const l = os(r * 31 + i * 11) * Math.PI * 2;
      s.push(Wu(new I(a.x + Math.cos(l) * n.x * .55, a.y + (os(r * 17 + i * 2) - .5) * n.y, a.z + Math.sin(l) * n.z * .55), r * 7 + i + 200, "#4b773c"));
    }
  }
  return {
    bodies: ir(e),
    plastids: ir(s)
  };
}
function jm(e, s, r) {
  const o = new Mr();
  o.absarc(0, 0, e, 0, Math.PI * 2, !1);
  const a = new Ei();
  a.absarc(0, 0, s, 0, Math.PI * 2, !0), o.holes.push(a);
  const n = new i0(o, {
    depth: r,
    bevelEnabled: !0,
    bevelThickness: .005,
    bevelSize: .004,
    bevelSegments: 2,
    curveSegments: 22,
    steps: 1
  });
  return n.translate(0, 0, -r / 2), n;
}
function Pj() {
  const e = [],
    s = [],
    r = [],
    o = [];
  for (let a = 0; a < 17; a++) {
    const n = a / 17 * Math.PI * 2,
      i = new Mr();
    i.absellipse(0, 0, .061, .075, 0, Math.PI * 2, !1, 0);
    const l = new i0(i, {
      depth: 1.63,
      bevelEnabled: !0,
      bevelSize: .008,
      bevelThickness: .008,
      bevelSegments: 3,
      curveSegments: 14
    });
    l.rotateZ(n), l.translate(Math.cos(n) * .405, Math.sin(n) * .383, -.815), _x(l), e.push(Dr(l, "#b5bd85", a + 150, .08));
  }
  return [-.22, 0, .22].forEach((a, n) => {
    const i = n === 1 ? .119 : .103,
      l = jm(i, i * .69, 1.67);
    l.translate(a, .22, 0), s.push(Dr(l, "#c3ae79", n));
    const c = Array.from({
      length: 125
    }, (u, h) => {
      const m = h / 124,
        f = m * Math.PI * 2 * 5 + n;
      return new I(a + Math.cos(f) * (i - .009), .22 + Math.sin(f) * (i - .009), -.815 + m * 1.63);
    });
    o.push(Dr(new kr(new ot(c), 120, .009, 5, !1), "#998653", n));
    const d = jm(.088, .07, 1.64);
    d.translate(a, -.23, 0), r.push(Dr(d, "#b6a17e", n));
    for (const u of [-.48, .16, .82]) {
      const h = new Mr();
      h.absarc(0, 0, .07, 0, Math.PI * 2, !1);
      for (let f = 0; f < 7; f++) {
        const x = f / 6 * Math.PI * 2,
          p = new Ei();
        p.absarc(f === 6 ? 0 : Math.cos(x) * .039, f === 6 ? 0 : Math.sin(x) * .039, .009, 0, Math.PI * 2, !0), h.holes.push(p);
      }
      const m = new i0(h, {
        depth: .008,
        bevelEnabled: !1,
        curveSegments: 8
      });
      m.translate(a, -.23, u), r.push(Dr(m, "#9c8c67", n));
    }
    e.push(Ox(new I(a + .035, -.07, 0), new I(.044, .05, .8), n + 12, "#bdba8f", .035));
  }), {
    sheath: ir(e),
    xylem: ir(s),
    phloem: ir(r),
    walls: ir(o)
  };
}
function kj() {
  const e = [],
    s = [],
    r = [];
  for (const o of [-1, 1]) {
    const a = [],
      n = [],
      i = [];
    for (let h = 0; h <= 48; h++) for (let m = 0; m <= 24; m++) {
      const f = h / 48,
        x = m / 24 * Math.PI * 2,
        p = Math.sin(Math.PI * f),
        g = .04 + .27 * p;
      a.push(o * (g + Math.cos(x) * .16 * p), .07 + Math.sin(x) * .11 * Math.pow(p, .7), -.38 + .76 * f), i.push(m / 24, f);
    }
    for (let h = 0; h < 48; h++) for (let m = 0; m < 24; m++) {
      const f = h * 25 + m,
        x = f + 24 + 1;
      o > 0 ? n.push(f, f + 1, x, x, f + 1, x + 1) : n.push(f, x, f + 1, x, x + 1, f + 1);
    }
    const d = new Xe();
    d.setAttribute("position", new re(a, 3)), d.setAttribute("uv", new re(i, 2)), d.setIndex(n), d.computeVertexNormals(), e.push(Dr(d, "#8da868", 23 + o));
    const u = Array.from({
      length: 30
    }, (h, m) => {
      const f = m / 29;
      return new I(o * (.035 + .11 * Math.sin(Math.PI * f)), .08, -.36 + .72 * f);
    });
    s.push(Dr(new kr(new ot(u), 36, .017, 7, !1), "#657e43", o));
    for (let h = 0; h < 9; h++) {
      const m = -.29 + h * .07,
        f = Math.sin(Math.PI * (m + .38) / .76);
      r.push(Wu(new I(o * (.04 + .27 * f + (os(h + 8) - .5) * .04 * f), .07 + .05 * Math.pow(f, .7), m), h + 700));
    }
  }
  return {
    cells: ir(e),
    walls: ir(s),
    plastids: ir(r)
  };
}
function Aj() {
  const e = Sj(),
    s = Cj(),
    r = Pj(),
    o = kj(),
    a = new Ea(5.38, 1.72, 48, 16);
  a.rotateX(-Math.PI / 2);
  const n = a.getAttribute("position");
  for (let i = 0; i < n.count; i++) n.setY(i, .066 + .006 * Math.sin(n.getX(i) * 2.3 + n.getZ(i) * 4));
  return a.computeVertexNormals(), {
    upper: gm(),
    lower: gm(!0),
    palisade: e.bodies,
    palisadePlastids: e.plastids,
    spongy: s.bodies,
    spongyPlastids: s.plastids,
    sheath: r.sheath,
    xylem: r.xylem,
    phloem: r.phloem,
    vascularWalls: r.walls,
    guardCells: o.cells,
    guardWalls: o.walls,
    guardPlastids: o.plastids,
    cuticle: a
  };
}
function _j() {
  const s = new Uint8Array(262144),
    r = new Uint8Array(256 * 256 * 4);
  for (let a = 0; a < 256; a++) for (let n = 0; n < 256; n++) {
    const i = (a * 256 + n) * 4,
      l = n / 256 * Math.PI * 2,
      c = a / 256 * Math.PI * 2,
      d = Math.sin(l * 19 + Math.sin(c * 11)) * .35 + Math.cos(c * 31 + Math.sin(l * 13)) * .2 + Math.sin(l * 73 + c * 49) * .12,
      u = Math.round(128 + d * 47),
      h = Math.round(218 + d * 29);
    s.set([u, u, u, 255], i), r.set([h, h, h, 255], i);
  }
  const o = a => {
    const n = new Jo(a, 256, 256, yo);
    return n.wrapS = n.wrapT = Yo, n.minFilter = Oi, n.magFilter = $t, n.generateMipmaps = !0, n.needsUpdate = !0, n;
  };
  return {
    bump: o(s),
    rough: o(r)
  };
}
function Oj() {
  const e = j.useMemo(() => {
    const s = _j(),
      r = (n, i) => {
        const l = new ps({
          color: "#ffffff",
          vertexColors: !0,
          metalness: 0,
          roughness: .74,
          roughnessMap: s.rough,
          bumpMap: s.bump,
          bumpScale: .003,
          ior: 1.36,
          specularIntensity: .28,
          clearcoat: .025,
          clearcoatRoughness: .75,
          transmission: n,
          thickness: i,
          attenuationColor: new B("#bed39b"),
          attenuationDistance: .65,
          envMapIntensity: .4
        });
        return l.onBeforeCompile = c => {
          c.fragmentShader = c.fragmentShader.replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
     float leafWrap = pow(1.0 - abs(dot(normal, geometryViewDir)), 2.0);
     outgoingLight += diffuseColor.rgb * (0.014 + 0.065 * leafWrap);`);
        }, l.customProgramCacheKey = () => "leaf-tissue-wrap-v2", l;
      },
      o = r(0, .28);
    o.transparent = !0, o.opacity = .8, o.depthWrite = !1;
    const a = r(0, .15);
    return a.transparent = !0, a.opacity = .78, a.depthWrite = !1, {
      maps: s,
      epidermis: r(.03, .13),
      mesophyll: o,
      guard: a,
      sheath: r(.02, .2),
      plastid: new Kf({
        vertexColors: !0,
        color: "#ffffff",
        roughness: .76,
        bumpMap: s.bump,
        bumpScale: .004,
        envMapIntensity: .28
      }),
      vascular: new ps({
        vertexColors: !0,
        color: "#ffffff",
        roughness: .79,
        bumpMap: s.bump,
        bumpScale: .007,
        specularIntensity: .22,
        ior: 1.38,
        envMapIntensity: .3
      }),
      cuticle: new ps({
        color: "#c6d5a2",
        roughness: .62,
        bumpMap: s.bump,
        bumpScale: .002,
        transparent: !0,
        opacity: .2,
        depthWrite: !1,
        side: ae,
        envMapIntensity: .3,
        specularIntensity: .25
      })
    };
  }, []);
  return j.useEffect(() => () => {
    Object.values(e).forEach(s => {
      "dispose" in s && s.dispose();
    }), e.maps.bump.dispose(), e.maps.rough.dispose();
  }, [e]), e;
}
function Ys({
  geometry: e,
  material: s
}) {
  return t.jsx("mesh", {
    geometry: e,
    material: s,
    castShadow: !0,
    receiveShadow: !0,
    dispose: null
  });
}
function nl({
  y: e,
  children: s,
  onClick: r
}) {
  const o = j.useRef(null),
    a = j.useRef(e);
  return oe((n, i) => {
    o.current && (o.current.position.y = Ce.damp(o.current.position.y, e, 12, Math.min(i, .05)));
  }), t.jsx("group", {
    ref: o,
    position: [0, a.current, 0],
    onClick: r,
    children: s
  });
}
function Rj({
  p: e,
  guides: s,
  change: r
}) {
  const o = j.useMemo(Aj, []),
    a = Oj();
  j.useEffect(() => () => Object.values(o).forEach(x => x.dispose()), [o]);
  const {
    gl: n
  } = rt();
  j.useRef({
    elapsed: 0,
    frames: 0
  }), oe((x, p) => {});
  const i = gd(e),
    l = i.spread * .9,
    {
      upper: c,
      palisade: d,
      spongy: u,
      lower: h
    } = i.layerY,
    m = x => ({
      onClick: p => {
        p.stopPropagation(), r("part", x);
      }
    }),
    f = x => i.selected === 0 || i.selected === x;
  return t.jsxs("group", {
    position: [.45, .15, 0],
    children: [t.jsx(Vu, {
      width: 7.9,
      depth: 3.6
    }), t.jsxs("group", {
      position: [-3.05, 1.8, -.5],
      rotation: [.1, .08, .1],
      scale: .65,
      children: [t.jsx(zc, {
        detail: !0,
        color: "#587c41"
      }), t.jsx(k, {
        from: [0, -1.8, 0],
        to: [0, -2.4, 0],
        radius: .025,
        color: "#6d9061"
      })]
    }), s && t.jsx(y, {
      at: [-3.1, 3, -.25],
      children: "典型背腹型叶 · 放大横切"
    }), t.jsxs("group", {
      position: [.55, 0, 0],
      children: [f(1) && t.jsxs(nl, {
        y: c,
        ...m(1),
        children: [t.jsx(Ys, {
          geometry: o.upper,
          material: a.epidermis
        }), t.jsx("mesh", {
          geometry: o.cuticle,
          material: a.cuticle,
          dispose: null
        }), s && t.jsx(y, {
          at: [1.9, .64, .9],
          children: "① 上表皮 / 角质层"
        })]
      }), f(2) && t.jsxs(nl, {
        y: d,
        ...m(2),
        children: [t.jsx(Ys, {
          geometry: o.palisade,
          material: a.mesophyll
        }), t.jsx(Ys, {
          geometry: o.palisadePlastids,
          material: a.plastid
        }), s && t.jsx(y, {
          at: [-1.4, .22, .99],
          children: "② 栅栏组织 · 紧密柱状细胞"
        })]
      }), f(3) && t.jsxs(nl, {
        y: u,
        ...m(3),
        children: [t.jsx(Ys, {
          geometry: o.spongy,
          material: a.mesophyll
        }), t.jsx(Ys, {
          geometry: o.spongyPlastids,
          material: a.plastid
        }), s && t.jsx(y, {
          at: [-1.8, -.48, .93],
          children: "③ 海绵组织 · 保留细胞间隙"
        })]
      }), f(4) && t.jsxs("group", {
        position: [.2, 1.3, 0],
        ...m(4),
        children: [t.jsx(Ys, {
          geometry: o.sheath,
          material: a.sheath
        }), t.jsx(Ys, {
          geometry: o.xylem,
          material: a.vascular
        }), t.jsx(Ys, {
          geometry: o.phloem,
          material: a.vascular
        }), t.jsx(Ys, {
          geometry: o.vascularWalls,
          material: a.vascular
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [.22, .75, 0],
            children: "④ 叶脉：上木质部"
          }), t.jsx(y, {
            at: [.25, -.67, .35],
            children: "下韧皮部"
          })]
        })]
      }), f(5) && t.jsxs(nl, {
        y: h,
        ...m(5),
        children: [t.jsx(Ys, {
          geometry: o.lower,
          material: a.epidermis
        }), t.jsxs("group", {
          position: [1.3, .02, .33],
          children: [t.jsx(Ys, {
            geometry: o.guardCells,
            material: a.guard
          }), t.jsx(Ys, {
            geometry: o.guardWalls,
            material: a.sheath
          }), t.jsx(Ys, {
            geometry: o.guardPlastids,
            material: a.plastid
          }), s && t.jsx(y, {
            at: [0, -.35, .35],
            children: "⑤ 保卫细胞围成气孔"
          })]
        })]
      }), s && t.jsx(U, {
        at: [-1.5, 4.8 + l, .2],
        label: e.spread > 0 ? "合拢组织" : "逐层展开",
        onClick: () => r("spread", e.spread > 0 ? 0 : 65)
      })]
    })]
  });
}
const Scene = Rj;

export { Scene };
export default Scene;
