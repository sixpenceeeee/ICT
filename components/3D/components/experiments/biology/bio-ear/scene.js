// 3D 交互场景组件：耳的结构及听觉的形成 (bio-ear)
import { B, Bi, C3, Ce, Ei, Fe, I, Ie, Ke, Lt, Mr, Se, Ye, ce, et, i0, j, jc, nr, oe, pe, re, rn, t, uh, va, y, ze } from "../../../_shared/runtime.js";

function x2(e, s) {
  const r = e * Ke,
    o = Math.cos(r),
    a = Math.sin(r),
    n = s,
    i = -2.92 + n * (.56 * o - .22 * a + .073 * Math.sin(r * 2)),
    l = .3 + n * (1.19 * a + .1 * Math.cos(r * 2)),
    c = -.11 * Math.exp(-((n - .25) ** 2) / .05),
    d = .173 * Math.exp(-((n - .9) ** 2) / .011) * (1 - .3 * Math.max(0, -a)),
    u = .13 * Math.exp(-((n - .62 - .078 * Math.cos(r * 2)) ** 2) / .008) * (.55 + .45 * Math.sin(r + .4)),
    h = .1 * Math.exp(-((r - 4.68) ** 2) / .35) * n,
    m = .124 * Math.exp(-((i + 2.55) ** 2) / .015 - (l - .22) ** 2 / .05),
    f = .116 * Math.exp(-((i + 2.79) ** 2) / .022 - (l + .14) ** 2 / .023);
  return [i, l, .11 + c + d + u + h + m + f + .054 * n * Math.sin(r * 2)];
}
function Lv() {
  const e = Ye(100, 45, x2),
    s = new B(),
    r = new B("#dba18a"),
    o = new B("#915249"),
    a = new B("#bc7e6d"),
    n = e.getAttribute("uv"),
    i = [];
  for (let d = 0; d < n.count; d++) {
    const u = n.getY(d),
      h = n.getX(d) * Ke;
    s.copy(o).lerp(a, Math.min(1, u * 1.6)).lerp(r, .45 * Math.exp(-((u - .88) ** 2) / .018)), s.multiplyScalar(.95 + .05 * Math.sin(h * 8 + u * 12)), i.push(s.r, s.g, s.b);
  }
  e.setAttribute("color", new re(i, 3));
  const l = ze(Ye(100, 25, (d, u) => {
      const h = x2(d, u);
      return h[2] -= .16 * Math.sqrt(1 - u * u), h;
    }, !0), "#bd8270"),
    c = (d, u, h) => Ie(d, m => u * (.45 + .55 * Math.sin(Math.PI * m)), h, 45);
  return ce([e, l, c([[-3.2, -.16, .21], [-3.28, .21, .29], [-3.26, .55, .34], [-3.19, .83, .34], [-3.34, 1.06, .29]], .095, "#d29580"), c([[-3.24, .55, .32], [-3, .83, .28], [-2.84, 1.06, .28]], .073, "#ce917c")]);
}
const Up = [[-2.78, .15, .012], [-2.37, .18, -.1], [-1.89, .31, -.23], [-1.5, .24, -.24], [-1.16, .17, -.22]];
const bl = [.22, .31, -.03];
const p2 = [.381, .085, .043];
const wn = [-1.087, .17, -.22];
const ha = [-.765, .63, -.184];
const ri = [-.268, .3, -.02];
const yi = Array.from({
  length: 176
}, (e, s) => {
  const r = s / 175,
    o = -.45 - r * Ke * 2.5,
    a = .89 * (1 - .88 * r) ** 1.03;
  return [1.66 - a * Math.cos(o), -.55 + a * Math.sin(o) * .84, -.16 + .61 * r + .035 * Math.sin(o)];
});
const Yd = [[1.58, -.53, -.23], [2.1, -.39, -.47], [2.6, -.17, -.6], [3.09, -.02, -.7]];
function Dv() {
  const e = Bi(yi),
    s = 200,
    r = Array.from({
      length: s + 1
    }, (n, i) => {
      const l = i / s,
        c = e.getPointAt(l),
        d = e.getTangentAt(l),
        u = new I(d.y, -d.x, 0).normalize(),
        h = .123 * (1 - .57 * l);
      return {
        center: c,
        radial: u,
        width: h
      };
    }),
    o = (n, i, l, c) => ze(Ye(10, s, (d, u) => {
      const {
          center: h,
          radial: m,
          width: f
        } = r[Math.round(u * s)],
        x = h.clone().addScaledVector(m, (n + (i - n) * d) * f);
      return x.z += l * f + .01 * Math.sin(Math.PI * d), x.toArray();
    }), c),
    a = (n, i, l) => Ie(r.filter((c, d) => d % 3 === 0 || d === s).map(({
      center: c,
      radial: d,
      width: u
    }) => {
      const h = c.clone().addScaledVector(d, n * u);
      return h.z += i * u, h.toArray();
    }), c => .014 * (1 - .58 * c), l, 190, 8);
  return {
    vestibularScala: o(-.91, -.26, .24, "#7f9e98"),
    cochlearDuct: o(-.26, .2, .43, "#bc8b62"),
    tympanicScala: o(.2, .88, .13, "#7b9a95"),
    partitions: ce([a(-.26, .44, "#d5ae8a"), a(.2, .44, "#c98c73")])
  };
}
function Gv() {
  const e = (g, b) => {
      const v = g * Ke;
      return [-1.18 + .093 * (1 - b * b) - .084 * b * Math.cos(v), .17 + .326 * b * Math.cos(v), -.22 + .275 * b * Math.sin(v)];
    },
    s = ze(Ye(89, 25, e), "#ccb8aa"),
    r = Ie(Array.from({
      length: 62
    }, (g, b) => e(b / 61, 1)), () => .036, "#b0826b", 86, 13),
    o = ce(Array.from({
      length: 43
    }, (g, b) => {
      const v = Array.from({
        length: 11
      }, (M, S) => e(b / 43, .12 + .84 * S / 10));
      return Ie(v, M => .002 + .002 * (1 - M), "#e4c4ae", 11, 5);
    })),
    a = ce([Ie([wn, [-.98, .42, -.18], [-.87, .62, -.16], ha], g => .036 + .046 * g, "#d6b08a", 48, 14), Se([-.8, .601, -.171], [.105, .1, .093], "#d1aa83", 4, {
      detail: 38
    })]),
    n = ce([Ie([ha, [-.6, .59, -.14], [-.46, .51, -.08], [-.39, .35, -.03], ri], g => .04 + .047 * Math.exp(-g * g / .15), "#cfa781", 44, 14), Ie([[-.676, .596, -.165], [-.655, .677, -.234], [-.59, .659, -.323]], g => .075 - .045 * g, "#ca9f78", 30, 12)]),
    i = ce([Ie([ri, [-.12, .46, -.03], [.04, .45, -.05], bl], g => .025 + .012 * (1 - g), "#e1c49e", 34), Ie([ri, [-.13, .22, -.02], [.04, .22, -.03], bl], g => .024 + .012 * (1 - g), "#d3af82", 34), Se(bl, [.048, .124, .097], "#d4ad83", 5, {
      detail: 32
    })]),
    l = nr(yi, g => [.172 * (1 - .55 * g), .16 * (1 - .53 * g)], "#c29874", {
      length: 243,
      sides: 34,
      wall: .22,
      opening: 2.44,
      openingToward: [0, 0, 1]
    }),
    c = Dv(),
    d = ce([Se(p2, [.084, .083, .044], "#bd8776", 2, {
      detail: 26
    }), Ie([[.31, .23, .02], p2, [.52, -.04, -.014], [.74, -.15, -.08]], g => .043 + .03 * g, "#b27e66", 43, 12)]),
    u = [.72, .31, -.2],
    h = [[u, [.34, .88, -.34], [.38, 1.43, -.39], [.81, 1.8, -.41], [1.23, 1.56, -.44], [1.31, 1.04, -.4], [1.04, .65, -.36], u], [u, [.6, .82, -.47], [.74, 1.28, -.94], [1.11, 1.29, -1.37], [1.47, .91, -1.52], [1.43, .46, -1.16], [1.08, .34, -.62], u], [u, [.87, .62, -.53], [1.42, .74, -.76], [1.82, .69, -.57], [1.76, .59, -.12], [1.35, .49, .12], [.97, .39, .07], u]],
    m = Yd[0],
    f = ce(Array.from({
      length: 13
    }, (g, b) => {
      const v = b * 2.39996,
        M = .11 * Math.sqrt((b + .5) / 13);
      return Ie([[m[0], m[1] + M * Math.sin(v), m[2] + M * Math.cos(v)], ...Yd.slice(1).map(([S, P, A]) => [S, P + M * Math.sin(v), A + M * Math.cos(v)])], S => .021 + .015 * S, "#d4b280", 36, 8);
    })),
    x = nr([[-1.42, .16, -.38], [-.84, .26, -.43], [-.21, .24, -.45], [.43, .21, -.46]], g => {
      const b = .53 + .15 * Math.sin(Math.PI * g) + .018 * Math.sin(g * 16);
      return [b, b * .76];
    }, "#a87363", {
      wall: .28,
      opening: 3.68,
      openingToward: [0, .43, 1],
      length: 48
    }),
    p = [[-.62, .005, -.28], [-.5, -.34, -.39], [-.22, -.78, -.5], [.08, -1.22, -.58], [.4, -1.52, -.66]];
  return {
    pinna: Lv(),
    canal: nr(Up, g => {
      const b = .23 + .084 * Math.exp(-g * g / .075) + .06 * g;
      return [b, b * .88];
    }, "#b68373", {
      length: 83,
      wall: .26,
      opening: 2.17,
      openingToward: [0, .06, 1]
    }),
    drum: s,
    drumRim: r,
    fibres: o,
    malleus: a,
    incus: n,
    stapes: i,
    temporal: x,
    cochlea: l,
    ...c,
    windows: d,
    vestibule: ce([Se(u, [.28, .32, .27], "#c5997a", 2, {
      detail: 38
    }), nr([bl, [.45, .3, -.1], u, [.64, -.16, -.16], yi[0]], g => [.122 + .044 * Math.sin(Math.PI * g), .111], "#c39777", {
      wall: .23
    })]),
    canals: ce(h.map((g, b) => Ie(g, v => .068 + .047 * Math.exp(-((v - .17) ** 2) / .013) + .009 * Fe(b), b === 1 ? "#c69c81" : "#caa281", 93, 14))),
    nerve: f,
    pharynx: nr(p, g => [.094 + .075 * g, .071 + .045 * g], "#aa7768", {
      wall: .19,
      length: 54
    })
  };
}
function I0(e, s, r = s[0]) {
  e.moveTo(...r);
  for (const o of s.slice(1)) e.lineTo(...o);
  return e.closePath(), e;
}
const Uv = [[-1.53, .23], [-1.44, .72], [-1.12, 1.08], [-.5, 1.27], [.26, 1.25], [.88, 1.03], [1.32, .65], [1.48, .14], [1.38, -.47], [1.07, -.94], [.61, -1.19], [-.03, -1.23], [-.7, -1.16], [-1.24, -.84], [-1.49, -.37]];
const Bv = [[-1.29, .19], [-1.19, .62], [-.96, .84], [-.41, 1.02], [.21, 1.01], [.72, .82], [1.08, .51], [1.23, .13], [1.14, -.39], [.9, -.75], [.5, -.95], [-.04, -1], [-.6, -.93], [-1.04, -.65], [-1.26, -.3]];
function vl(e) {
  const s = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[(r + e.length - 1) % e.length],
      a = e[r],
      n = e[(r + 1) % e.length],
      i = e[(r + 2) % e.length];
    for (let l = 0; l < 5; l++) {
      const c = l / 5;
      s.push(a.map((d, u) => .5 * (2 * d + (-o[u] + n[u]) * c + (2 * o[u] - 5 * d + 4 * n[u] - i[u]) * c * c + (-o[u] + 3 * d - 3 * n[u] + i[u]) * c * c * c)));
    }
  }
  return s;
}
function L1(e, s, r = .36, o = .045) {
  const a = new i0(e, {
    depth: r,
    bevelEnabled: !0,
    bevelSize: o,
    bevelThickness: o,
    bevelSegments: 4,
    curveSegments: 14
  });
  return a.translate(0, 0, -r), ze(a, s);
}
function g2(e, s, r, o) {
  return ze(Ye(14, 29, (a, n) => {
    const i = new I(...e).lerp(new I(...s), n);
    return i.y += r * Math.sin(Math.PI * n), i.z -= a * .35, i.toArray();
  }), o);
}
function $v() {
  const e = I0(new Mr(), vl(Uv));
  e.holes.push(I0(new Ei(), vl(Bv).reverse()));
  const s = I0(new Mr(), vl([[-1.27, -.26], [-.77, -.18], [-.39, -.13], [-.28, -.2], [-.47, -.33], [-1.23, -.4]])),
    r = [-.39, -.18, .018],
    o = [1.14, -.24, .018],
    a = [1.03, .49, .018],
    n = [];
  for (let d = 0; d < 4; d++) {
    const u = .02 + d * .113,
      h = -.158 - d * .006,
      m = -.047 - d * .028;
    n.push(Se([u, h + .096, m], [.037, .108, .033], "#d2a167", d, {
      detail: 25
    }));
    for (let f = 0; f < 4; f++) {
      const x = (f - 1.5) * .016;
      n.push(Ie([[u + x, h + .181, m], [u + x * 1.23, h + .23 + f * .007, m - .015]], p => .008 - .004 * p, "#e1bd8d", 9, 6));
    }
  }
  const i = ce(Array.from({
      length: 10
    }, (d, u) => {
      const h = -.44 + .018 * u,
        m = -.045 - .022 * u;
      return Ie([[-1.34, h - .11, m], [-.87, h, m], [-.49, -.34, m], [.08 + u % 4 * .11, -.185, m]], f => .015 - .009 * f, "#ceaa72", 38, 7);
    })),
    l = L1(I0(new Mr(), vl([[1, .51], [1.15, .41], [1.23, .15], [1.16, -.25], [1.03, -.24], [1.08, .09]])), "#aa5e52", .33, .025),
    c = (d, u) => {
      const h = new C3(I0(new Mr(), d));
      return h.translate(0, 0, -.4), ze(h, u);
    };
  return {
    wall: L1(e, "#c5a183", .46),
    shelf: L1(s, "#c0a289", .34),
    basilar: g2(r, o, -.052, "#c48d75"),
    reissner: g2(r, a, .072, "#d7c5a6"),
    stria: l,
    hairCells: ce(n),
    nerve: i,
    upper: c([[-1.27, -.25], [-1.28, .16], [-1.17, .61], [-.93, .82], [-.39, 1.01], [.21, .99], [.7, .81], [1.04, .5], [.38, .23], [-.39, -.18]], "#6c9b9d"),
    middle: c([[-.39, -.18], [.38, .23], [1.03, .49], [1.17, .1], [1.13, -.24], [.39, -.24]], "#ab815c"),
    lower: c([[-1.27, -.27], [-.39, -.18], [.39, -.24], [1.13, -.24], [1.09, -.49], [.89, -.74], [.5, -.93], [-.05, -.98], [-.59, -.92], [-1.02, -.64]], "#729798"),
    tectorial: Se([.14, .102, -.113], [.29, .049, .21], "#d1b392", 1, {
      detail: 36
    })
  };
}
const _2 = (e, s, r) => {
  if (!e) return;
  const [o, a] = s,
    n = Math.cos(r),
    i = Math.sin(r);
  e.rotation.z = r, e.position.set(o - n * o + i * a, a - i * o - n * a, 0);
};
const Hy = [...Up.slice(0, -1), [-1.31, wn[1], wn[2]]];
const Wy = yi.filter((e, s) => s % 4 === 0 || s === yi.length - 1).map(([e, s, r], o, a) => [e, s, r + .068 - .034 * o / a.length]);
function Vy(e, s, r) {
  const o = e.getAttribute("position");
  for (let a = 0; a < o.count; a++) {
    const n = s[a * 3 + 1] - wn[1],
      i = s[a * 3 + 2] - wn[2],
      l = Math.max(0, 1 - (n / .326) ** 2 - (i / .275) ** 2);
    o.setX(a, s[a * 3] + r * l);
  }
  o.needsUpdate = !0, e.computeVertexNormals();
}
function Yy({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(Gv, []),
    a = uh(),
    n = e.spread / 100,
    i = e.part === 3 && e.earSection === 1,
    l = e.earMotion === 1 && n === 0 && !i,
    c = j.useRef(null),
    d = j.useRef(null),
    u = j.useRef(null),
    h = j.useMemo(() => [o.drum, o.fibres].map(g => ({
      geometry: g,
      rest: g.getAttribute("position").array.slice()
    })), [o]),
    m = j.useRef(0),
    f = j.useRef(0),
    x = j.useRef(1 / 0);
  oe((g, b) => {
    const v = Math.min(.05, b);
    l && (m.current += v), f.current = Ce.damp(f.current, l ? 1 : 0, 15, v);
    const M = Math.sin(m.current * 12) * f.current;
    if (Math.abs(M - x.current) < 1e-4) return;
    x.current = M;
    const S = .063 * M,
      P = -.049 * M;
    _2(c.current, ha, S), _2(d.current, ha, P);
    const A = wn[0] - ha[0],
      T = wn[1] - ha[1],
      F = (Math.cos(S) - 1) * A - Math.sin(S) * T;
    for (const {
      geometry: _,
      rest: z
    } of h) Vy(_, z, F);
    if (u.current) {
      const _ = ri[0] - ha[0],
        z = ri[1] - ha[1];
      u.current.position.set((Math.cos(P) - 1) * _ - Math.sin(P) * z, Math.sin(P) * _ + (Math.cos(P) - 1) * z, 0);
    }
  });
  const p = g => r("part", g);
  return i ? t.jsxs("group", {
    position: [0, 2.62, 0],
    children: [t.jsx(Xy, {
      guides: s,
      materials: a
    }), t.jsx(jc, {
      note: s ? "耳蜗基底回横断 · 单独放大" : void 0,
      children: t.jsx(va, {
        onClick: () => r("earSection", 0),
        children: "返回完整耳部"
      })
    })]
  }) : t.jsxs("group", {
    position: [.01, 2.55, 0],
    children: [t.jsxs(et, {
      at: [-n * .51, 0, 0],
      children: [t.jsx(pe, {
        geometry: o.pinna,
        material: a.skin,
        onClick: () => p(1)
      }), t.jsx(pe, {
        geometry: o.canal,
        material: a.skin,
        onClick: () => p(1)
      }), t.jsx(pe, {
        geometry: o.drumRim,
        material: a.pelvis
      }), t.jsx(pe, {
        geometry: o.drum,
        material: a.membrane,
        onClick: () => p(1)
      }), t.jsx(pe, {
        geometry: o.fibres,
        material: a.nerve,
        detail: !0
      }), l && e.part < 2 && t.jsx(rn, {
        points: Hy,
        color: "#a0d4dd",
        count: 3,
        speed: .42,
        mode: "wave"
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.89, 1.68, .3],
          children: "耳廓 / 外耳道"
        }), t.jsx(y, {
          at: [-1.2, -.39, .12],
          children: "鼓膜"
        })]
      })]
    }), t.jsxs(et, {
      at: [0, n * .34, n * .26],
      children: [t.jsx(pe, {
        geometry: o.temporal,
        material: a.bone
      }), t.jsx("group", {
        ref: c,
        children: t.jsx(pe, {
          geometry: o.malleus,
          material: a.bone,
          onClick: () => p(2)
        })
      }), t.jsx("group", {
        ref: d,
        children: t.jsx(pe, {
          geometry: o.incus,
          material: a.bone,
          onClick: () => p(2)
        })
      }), t.jsx("group", {
        ref: u,
        children: t.jsx(pe, {
          geometry: o.stapes,
          material: a.bone,
          onClick: () => p(2)
        })
      }), t.jsx(pe, {
        geometry: o.pharynx,
        material: a.skin
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-.57, .97, .13],
          children: "锤骨 → 砧骨 → 镫骨"
        }), t.jsx(y, {
          at: [-.07, -1.57, -.22],
          children: "咽鼓管通向咽部"
        })]
      })]
    }), t.jsxs(et, {
      at: [n * .55, -n * .08, -n * .16],
      children: [t.jsx(pe, {
        geometry: o.vestibule,
        material: a.bone
      }), t.jsx(pe, {
        geometry: o.canals,
        material: a.bone
      }), t.jsx(pe, {
        geometry: o.cochlea,
        material: a.bone,
        onClick: () => p(3)
      }), t.jsx(pe, {
        geometry: o.windows,
        material: a.skin,
        onClick: () => p(3)
      }), t.jsx(pe, {
        geometry: o.vestibularScala,
        material: a.labyrinth,
        onClick: () => p(3)
      }), t.jsx(pe, {
        geometry: o.cochlearDuct,
        material: a.pelvis,
        onClick: () => p(3)
      }), t.jsx(pe, {
        geometry: o.tympanicScala,
        material: a.labyrinth,
        onClick: () => p(3)
      }), t.jsx(pe, {
        geometry: o.partitions,
        material: a.nerve
      }), t.jsx(pe, {
        geometry: o.nerve,
        material: l && e.part === 4 ? a.flowing : a.nerve,
        onClick: () => p(4)
      }), l && e.part === 3 && t.jsx(rn, {
        points: Wy,
        color: "#efc78f",
        count: 2,
        speed: .22
      }), l && e.part === 4 && t.jsx(rn, {
        points: Yd,
        color: "#f6c985",
        count: 5,
        speed: .31
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [.84, 1.98, -.31],
          children: "半规管 · 平衡"
        }), t.jsx(y, {
          at: [1.6, -1.47, .18],
          children: e.part === 3 ? "前庭阶 / 蜗管 / 鼓阶" : "耳蜗 · 感觉转导"
        }), t.jsx(y, {
          at: [2.87, .34, -.48],
          children: "耳蜗神经"
        }), e.part === 2 && t.jsx(y, {
          at: [.37, -.27, .13],
          children: "卵圆窗 / 圆窗"
        })]
      })]
    }), s && t.jsxs(jc, {
      note: l ? e.part === 4 ? "神经信号示意" : e.part === 3 ? "耳蜗振动传播示意" : "空气声波与机械传振示意" : void 0,
      children: [e.part === 3 && t.jsx(va, {
        onClick: () => r("earSection", 1),
        children: "放大耳蜗横断"
      }), n === 0 && t.jsx(va, {
        onClick: () => r("earMotion", l ? 0 : 1),
        children: l ? "停止传音示意" : "播放传音示意"
      }), t.jsx(va, {
        onClick: () => p(e.part % 4 + 1),
        children: "追踪下一传音环节"
      })]
    })]
  });
}
function Xy({
  guides: e,
  materials: s
}) {
  const r = Lt($v, []);
  return t.jsxs("group", {
    scale: 1.65,
    rotation: [.08, -.18, 0],
    children: [t.jsx(pe, {
      geometry: r.wall,
      material: s.bone
    }), t.jsx(pe, {
      geometry: r.shelf,
      material: s.bone
    }), t.jsx(pe, {
      geometry: r.upper,
      material: s.chamber
    }), t.jsx(pe, {
      geometry: r.middle,
      material: s.chamber
    }), t.jsx(pe, {
      geometry: r.lower,
      material: s.chamber
    }), t.jsx(pe, {
      geometry: r.basilar,
      material: s.labyrinth
    }), t.jsx(pe, {
      geometry: r.reissner,
      material: s.membrane
    }), t.jsx(pe, {
      geometry: r.stria,
      material: s.skin
    }), t.jsx(pe, {
      geometry: r.nerve,
      material: s.nerve
    }), t.jsx(pe, {
      geometry: r.hairCells,
      material: s.pelvis
    }), t.jsx(pe, {
      geometry: r.tectorial,
      material: s.membrane
    }), e && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-.46, .52, .14],
        children: "前庭阶"
      }), t.jsx(y, {
        at: [.77, .07, .2],
        children: "蜗管 · 中阶"
      }), t.jsx(y, {
        at: [.32, -.64, .21],
        children: "鼓阶"
      }), t.jsx(y, {
        at: [1.53, -.13, .18],
        children: "血管纹"
      }), t.jsx(y, {
        at: [-1.48, -.58, .14],
        children: "耳蜗神经纤维"
      }), t.jsx(y, {
        at: [.27, -.32, .38],
        children: "基底膜 / 柯蒂器"
      })]
    })]
  });
}
const Scene = Yy;

export { Scene };
export default Scene;
