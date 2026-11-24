// 3D 交互场景组件：肾脏结构及肾单位 (bio-kidney)
import { $0, B, Bi, Ce, Ie, Ke, Lt, Se, Ye, bs, ce, et, j, jc, nr, pe, re, rn, t, uh, va, y, ze } from "../../../_shared/runtime.js";

const nh = (e, s, r) => e.map((o, a) => o + (s[a] - o) * r);
function yv(e) {
  const s = Math.sin(e),
    r = Math.cos(e),
    o = 1 + .046 * Math.sin(e * 3 - .65) + .022 * Math.cos(e * 5),
    a = .66 * Math.exp(-((s + .045) ** 2) / .155) * Ce.smoothstep(-r, 0, .8);
  return [.02 + 1.29 * r * o + a + .1 * s, 1.79 * s * o, -.045 + .036 * Math.sin(e * 2)];
}
function No(e, s) {
  const r = nh([-.3, -.04, -.085], yv(e), s);
  return r[2] += .033 * Math.sin(e * 3 + .3) * s * (1 - s), r;
}
const Op = [-.55, -.2, -.024];
const H0 = [-1.65, -1.14, -.63, -.12, .39, .91, 1.47];
const Rp = H0.map((e, s) => [-.193 + .16 * Math.cos(e) + .026 * Math.sin(s * 2.1), Math.sin(e) * (.88 + .021 * s), .022 + .033 * Math.cos(e)]);
const Tp = Rp.map((e, s) => [[e[0] + .06, e[1] * 1.02, e[2] + .012], e, [-.39 - .035 * Math.cos(s), e[1] * .76, -.007]]);
const ih = [[-.39, -.6, -.044], [-.25, -.115, -.085], [-.4, .48, -.046]];
const zp = ih.map((e, s) => [e, [-.47, e[1] * .54 - .04, -.084 + s * .01], Op]);
const Np = [Op, [-.711, -.4, -.023], [-.746, -.73, -.082], [-.767, -1.26, -.104], [-.716, -1.91, -.14]];
const Mv = Tp.map((e, s) => [...e, ih[s < 2 ? 0 : s < 5 ? 1 : 2], ...zp[s < 2 ? 0 : s < 5 ? 1 : 2].slice(1, -1), ...Np]);
function O1(e, s) {
  const r = Bi(e).getSpacedPoints(12),
    o = [];
  for (let a = 0; a < 12; a++) {
    const n = r[a],
      i = r[a + 1],
      l = i.x - n.x,
      c = i.y - n.y,
      d = i.z - n.z;
    o.push({
      x: n.x,
      y: n.y,
      z: n.z,
      dx: l,
      dy: c,
      dz: d,
      rr: 1 / (l * l + c * c + d * d),
      radius: s(a / 12),
      change: s((a + 1) / 12) - s(a / 12)
    });
  }
  return o;
}
const wv = [...Tp.flatMap((e, s) => O1([...e, ih[s < 2 ? 0 : s < 5 ? 1 : 2]], r => .064 + .068 * Math.exp(-((r - .13) ** 2) / .051))), ...zp.flatMap(e => O1(e, s => .084 + .052 * s)), ...O1(Np, e => .076 + .115 * Math.exp(-(e * e) / .045))];
function Lp(e, s, r, o) {
  let a = 1 / 0;
  for (const n of wv) {
    const i = e - n.x,
      l = s - n.y,
      c = r - n.z,
      d = Math.max(0, Math.min(1, (i * n.dx + l * n.dy + c * n.dz) * n.rr)),
      u = i - d * n.dx,
      h = l - d * n.dy,
      m = c - d * n.dz,
      f = n.radius + n.change * d,
      x = Math.sqrt(u * u + h * h + m * m) - f * o;
    x < a && (a = x);
  }
  return a;
}
const Sv = (e, s, r) => Lp(e, s, r, .77);
function Cv() {
  const e = $0((s, r, o) => {
    const a = Lp(s, r, o, 1);
    if (a > .045) return a;
    const n = o - (.063 + .055 * Math.sin(r * 3) - .021 * Math.cos(s * 7));
    return Math.max(a, -Sv(s, r, o), n, -1.905 - r);
  }, [-1.02, -1.98, -.39], [.24, 1.21, .26], .019);
  return ze(e, "#d6ac85");
}
function Pv() {
  const e = ze(Ye(116, 52, (x, p) => {
      const g = x * Ke,
        b = No(g, Math.sin(p * Math.PI / 2));
      return b[2] -= .91 * Math.cos(p * Math.PI / 2) * (1 - .21 * Math.max(0, -Math.cos(g))), b;
    }), "#9e4942"),
    s = ze(Ye(116, 52, (x, p) => {
      const g = x * Ke,
        b = No(g, Math.sin(p * Math.PI / 2));
      return b[2] += .77 * Math.cos(p * Math.PI / 2) * (1 - .27 * Math.max(0, -Math.cos(g))), b;
    }, !0), "#a55046"),
    r = Ye(128, 57, (x, p) => {
      const g = No(x * Ke, p),
        b = .234 * Math.exp(-((g[0] + .49) ** 2) / .118 - (g[1] + .09) ** 2 / 1.04);
      return g[2] -= b, g;
    }, !0),
    o = r.getAttribute("position"),
    a = r.getAttribute("uv"),
    n = [],
    i = new B("#a46d55"),
    l = new B("#ac594e"),
    c = new B("#c47260"),
    d = new B("#803c38"),
    u = new B();
  for (let x = 0; x < o.count; x++) {
    const p = a.getY(x),
      g = a.getX(x) * Ke,
      b = o.getX(x),
      v = o.getY(x);
    u.copy(i).lerp(l, Ce.smoothstep(b, -.47, .33)).lerp(c, Ce.smoothstep(p + .026 * Math.sin(g * 12), .74, .89)).lerp(d, Ce.smoothstep(p, .982, 1) * .66), u.multiplyScalar(.94 + .042 * Math.cos(v * 15 + b * 18) + .021 * Math.sin(g * 29 + p * 27)), n.push(u.r, u.g, u.b);
  }
  r.setAttribute("color", new re(n, 3));
  const h = [],
    m = [];
  for (let x = 0; x < H0.length; x++) {
    const p = H0[x],
      g = Rp[x],
      b = (v, M) => {
        const S = No(p + (v - .5) * (.38 + .032 * Math.cos(x * 2)), .827 + .035 * Math.sin(v * Math.PI)),
          P = .075 + .026 * Math.cos(x),
          A = [g[0] + Math.sin(p) * (v - .5) * P, g[1] - Math.cos(p) * (v - .5) * P, g[2] - .018],
          T = nh(A, S, M),
          F = Math.sin(Math.PI * v) * Math.sin(Math.PI * M * .89);
        return T[2] += .008 + .077 * F + .016 * Math.sin(v * 13 + M * 9) * F, T;
      };
    if (h.push(ze(Ye(39, 44, b), x % 2 ? "#8f463d" : "#9d5044", x)), x < H0.length - 1) {
      const v = (p + H0[x + 1]) / 2,
        M = [No(v, .34), No(v, .53), No(v, .71), No(v, .835)].map(S => [S[0], S[1], .015]);
      m.push(Ie(M, S => .023 - .014 * S, "#98403d", 34, 9));
      for (const S of [-1, 1]) {
        const P = Array.from({
          length: 12
        }, (A, T) => {
          const F = No(v + S * T * .018, .835 + .009 * Math.sin(T * .4));
          return F[2] += .062, F;
        });
        m.push(Ie(P, A => .014 - .009 * A, "#a54b44", 19, 7));
      }
    }
  }
  const f = ce([...m, nr([[-1.36, .33, -.164], [-.92, .36, -.109], [-.58, .24, -.04], [-.31, .29, -.023]], x => [.112 - .054 * x, .092 - .045 * x], "#9d433c"), nr([[-1.36, .08, .122], [-.96, .105, .079], [-.59, .066, .017], [-.36, .09, -.043]], x => [.13 - .051 * x, .09 - .032 * x], "#795268")]);
  return {
    back: e,
    front: s,
    face: r,
    medulla: ce(h),
    pelvis: Cv(),
    hilum: f
  };
}
function u2(e, s, r, o, a) {
  return Array.from({
    length: 73
  }, (n, i) => {
    const l = i / 72,
      c = nh(e, s, l),
      d = l * Ke * r + a,
      u = Math.pow(Math.sin(Math.PI * l), .6) * o;
    return c[0] += .57 * u * Math.sin(d), c[1] += u * Math.cos(d), c[2] += .65 * u * Math.sin(d), c;
  });
}
function kv() {
  const e = [-.67, 1.05, 0],
    s = ze(Ye(74, 34, (h, m) => {
      const f = h * Ke,
        x = m * Math.PI / 2,
        p = .43;
      return [e[0] + p * Math.sin(x) * Math.cos(f), e[1] + p * .88 * Math.sin(x) * Math.sin(f), .01 - p * .94 * Math.cos(x)];
    }), "#d7a78c"),
    r = Ie(Array.from({
      length: 37
    }, (h, m) => {
      const f = m / 36 * Ke;
      return [e[0] + .428 * Math.cos(f), e[1] + .375 * Math.sin(f), .01];
    }), () => .022, "#dcad91", 72, 11),
    o = [],
    a = [-.976, 1.21, .025],
    n = [-.944, 1.32, -.075];
  for (let h = 0; h < 9; h++) {
    const m = h * 2.39996,
      f = Array.from({
        length: 45
      }, (x, p) => {
        const g = p / 44,
          b = g * Ke * (1.3 + h % 3 * .22) + m,
          v = .18 + .069 * Math.sin(g * Ke + h);
        return [e[0] + v * Math.cos(b) + .048 * Math.cos(m), e[1] + v * Math.sin(b) * .88 + .043 * Math.sin(m), -.05 + .16 * Math.sin(b * .54 + m)];
      });
    o.push([a, ...f, n]);
  }
  const i = [[-.26, 1.04, .05], ...u2([-.22, 1.04, .05], [.46, .5, -.09], 2.35, .22, .2), [.53, .2, -.09], [.52, -.67, -.1], [.59, -1.29, -.08], [.77, -1.52, .015], [.97, -1.46, .01], [1.08, -1.2, -.02], [1.08, -.54, -.07], [1.1, .29, -.09], ...u2([1.1, .43, -.09], [1.68, .56, .02], 1.75, .23, 1), [1.78, .4, .018], [1.98, .28, .015]],
    l = [[1.97, 1.1, .02], [1.97, .37, .015], [1.98, -.56, .018], [2.02, -1.55, .035]],
    c = [[-1.5, 1.59, .03], [-1.25, 1.52, .04], [-1.03, 1.37, .05], a],
    d = [n, [-.73, 1.56, -.15], [-.27, 1.62, -.23], [.44, 1.34, -.34], [1.13, .87, -.37], [1.51, .11, -.38], [1.51, -.78, -.38]],
    u = Array.from({
      length: 7
    }, (h, m) => {
      const f = m / 6;
      return Ie([[.05 + f * 1.13, 1.22 - f * .43, -.34], [.46 + f * .89, .83 - f * .26, -.33], [.33 + f * 1.12, .24 - f * .25, -.34], [.38 + f * 1.1, -.35 - f * .44, -.36]], x => .014 - .004 * x, m % 2 ? "#9d5652" : "#987484", 26, 6);
    });
  return {
    meshes: {
      capsule: s,
      capsuleLip: r,
      glomerulus: ce(o.map((h, m) => Ie(h, f => .026 + .005 * Math.sin(f * 21 + m), "#b84f52", 100, 8))),
      blood: ce([...u, Ie(c, h => .071 - .025 * h, "#b15b52", 45), Ie(d, h => .047 - .023 * h, "#896174", 80)]),
      tubule: nr(i, h => {
        const m = .059 + .022 * Math.exp(-((h - .21) ** 2) / .025) - .017 * Math.exp(-((h - .53) ** 2) / .01);
        return [m, m * .92];
      }, "#c89865", {
        length: 286,
        sides: 19,
        wall: .21
      }),
      collecting: ce([nr(l, h => [.087 + .035 * h, .079 + .027 * h], "#c8a176", {
        wall: .23
      }), Ie([[1.62, 1.01, -.14], [1.84, .81, -.07], [1.97, .65, .014]], h => .041 + .017 * h, "#c6a37b", 30)]),
      pole: Se([-.28, 1.03, .05], [.104, .111, .085], "#d2a07d", 3, {
        detail: 22
      })
    },
    paths: {
      afferent: c,
      blood: [...c, ...o[0].slice(1), ...d.slice(1)],
      tubule: i,
      collecting: l
    }
  };
}
function Uy({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(Pv, []),
    a = j.useMemo(kv, []),
    n = Lt(() => a.meshes, [a]),
    i = uh(),
    l = e.spread / 100,
    c = e.part === 0 && l === 0 && e.renalExterior === 1,
    d = s && e.part === 4,
    u = s && e.part === 2,
    h = s && e.part === 3,
    m = f => r("part", f);
  return t.jsxs("group", {
    position: [.04, 2.62, 0],
    children: [t.jsx(et, {
      at: [-1.83 - l * .28, 0, -l * .1],
      children: t.jsxs("group", {
        rotation: [.016, -.105, .052],
        scale: 1.07,
        children: [t.jsx(pe, {
          geometry: o.back,
          material: i.cortex,
          onClick: () => m(1)
        }), c ? t.jsx(pe, {
          geometry: o.front,
          material: i.cortex,
          onClick: () => m(1)
        }) : t.jsxs(t.Fragment, {
          children: [t.jsx(pe, {
            geometry: o.face,
            material: i.cortex,
            onClick: () => m(1)
          }), t.jsx(pe, {
            geometry: o.medulla,
            material: i.medulla,
            onClick: () => m(1)
          }), t.jsx(pe, {
            geometry: o.pelvis,
            material: d ? i.flowing : i.pelvis,
            onClick: () => m(4)
          }), d && [1, 3, 5].map(f => t.jsx(rn, {
            points: Mv[f],
            color: "#f1c781",
            count: 4,
            speed: .16
          }, f))]
        }), t.jsx(pe, {
          geometry: o.hilum,
          material: i.vessel
        }), c && t.jsx(bs, {
          show: s,
          at: [-.03, 1.98, .25],
          text: "纤维被膜 · 肾脏外形"
        }), !c && s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [.12, 1.81, .18],
            children: "肾脏 · 冠状剖面"
          }), t.jsx(y, {
            at: [1.02, .91, .16],
            children: "肾皮质"
          }), t.jsx(y, {
            at: [.86, -.48, .29],
            children: "肾锥体"
          }), t.jsx(y, {
            at: [-.72, -.73, .17],
            children: "肾盏 → 肾盂 → 输尿管"
          })]
        })]
      })
    }), t.jsx(et, {
      at: [1.07 + l * .4, .04, l * .17],
      children: t.jsxs("group", {
        scale: .94,
        children: [t.jsx(pe, {
          geometry: n.capsule,
          material: i.capsule,
          onClick: () => m(2)
        }), t.jsx(pe, {
          geometry: n.capsuleLip,
          material: i.pelvis
        }), t.jsx(pe, {
          geometry: n.glomerulus,
          material: u ? i.flowing : i.vessel,
          onClick: () => m(2)
        }), t.jsx(pe, {
          geometry: n.blood,
          material: u ? i.flowing : i.vessel,
          onClick: () => m(2)
        }), t.jsx(pe, {
          geometry: n.tubule,
          material: h ? i.flowing : i.pelvis,
          onClick: () => m(3)
        }), t.jsx(pe, {
          geometry: n.collecting,
          material: d ? i.flowing : i.pelvis,
          onClick: () => m(4)
        }), t.jsx(pe, {
          geometry: n.pole,
          material: i.medulla
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [.47, 1.86, .07],
            children: "肾单位放大 · 比例独立"
          }), t.jsx(y, {
            at: [-.75, .65, .27],
            children: "肾小球 / 肾小囊"
          }), t.jsx(y, {
            at: [.78, -1.73, .12],
            children: "髓袢"
          }), t.jsx(y, {
            at: [2.01, -.64, .16],
            children: "集合管"
          })]
        }), u && t.jsx(rn, {
          points: a.paths.blood,
          color: "#fb9d8a"
        }), h && t.jsx(rn, {
          points: a.paths.tubule,
          color: "#f6d9a0",
          speed: .14
        }), d && t.jsx(rn, {
          points: a.paths.collecting,
          color: "#f6d9a0"
        })]
      })
    }), s && t.jsxs(jc, {
      note: u ? "血液方向 · 入球至出球" : h ? "管液方向 · 肾小管" : d ? "管液方向 · 集合与排出" : void 0,
      children: [e.part === 0 && l === 0 && t.jsx(va, {
        onClick: () => r("renalExterior", c ? 0 : 1),
        children: c ? "查看冠状剖面" : "查看肾脏外形"
      }), t.jsx(va, {
        onClick: () => m(e.part % 4 + 1),
        children: "追踪下一段管路"
      })]
    })]
  });
}
const Scene = Uy;

export { Scene };
export default Scene;
