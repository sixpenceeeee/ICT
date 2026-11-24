// 3D 交互场景组件：生物膜的流动镶嵌模型 (bio-membrane)
import { B, Ce, Fe, Hr, Ie, Ke, Ko, Lt, Ra, Se, ce, j, me, nr, oe, t, y } from "../../../_shared/runtime.js";

function Zy() {
  return ce([Se([0, 0, 0], [.133, .108, .131], "#a5c1a3", 5, {
    detail: 14
  }), Ie([[-.046, -.04, 0], [-.071, -.19, .012], [-.078, -.33, .032], [-.043, -.52, .023]], e => .032 - .013 * e, "#c59c70", 12, 6), Ie([[.039, -.05, 0], [.057, -.21, -.007], [.119, -.28, .03], [.086, -.48, .074]], e => .032 - .015 * e, "#b88c63", 12, 6)]);
}
function qy() {
  const s = [nr([[0, -.78, 0], [.026, -.55, .025], [-.02, -.12, .035], [.02, .4, -.04], [.03, .74, 0], [0, .91, -.03]], n => {
    const i = .09 * Math.sin(Math.PI * n) ** 2 + .08 * Math.cos(n * Math.PI * 2) ** 2;
    return [.48 + i, .47 + i * .84];
  }, "#6c9eb4", {
    length: 64,
    sides: 56,
    wall: .53
  })];
  for (let n = 0; n < 7; n++) {
    const i = n * Ke / 7,
      l = .49,
      c = Math.cos(i),
      d = Math.sin(i);
    s.push(Ie([[l * c, -.71, l * d], [(l + .07) * c, -.29, (l + .09) * d], [(l + .025) * c, .32, (l + .08) * d], [l * c, .83, l * d]], u => .072 + .026 * Math.sin(Math.PI * u), "#789aaa", 29, 9));
  }
  const r = [[.32, .77, .31], [.41, .98, .35], [.53, 1.12, .3], [.47, 1.29, .33], [.62, 1.46, .34], [.61, 1.66, .39]],
    o = [r[3], [.27, 1.42, .41], [.22, 1.61, .46]],
    a = ce([...r, ...o.slice(1)].map((n, i) => Se(n, [.098, .085, .093], i % 2 ? "#bd9f74" : "#ddbc86", i, {
      detail: 18
    })).concat([Ie(r, () => .027, "#bb955f", 28, 8), Ie(o, () => .023, "#c49a68", 19, 8)]));
  return {
    protein: ce(s),
    glycan: a
  };
}
function Jy({
  p: e,
  guides: s,
  change: r
}) {
  const o = e.position / 100 * 2.2,
    a = Lt(() => ({
      lipid: Zy(),
      ...qy()
    }), []),
    n = j.useRef(null),
    i = j.useRef(null),
    l = j.useRef(o),
    c = j.useRef(1 / 0),
    d = j.useMemo(() => new Hr(), []),
    u = j.useMemo(() => {
      const m = new B("#ffffff"),
        f = new B("#cfdfb9");
      return Array.from({
        length: 400
      }, (x, p) => m.clone().lerp(f, .08 + .44 * Fe(p + 41)));
    }, []);
  oe((m, f) => {
    const x = n.current;
    if (!x || !i.current) return;
    const p = Ce.damp(l.current, o, 13, Math.min(f, .05));
    if (l.current = p, Math.abs(c.current - p) < 2e-4) return;
    const g = !Number.isFinite(c.current) || !x.instanceColor;
    c.current = p, i.current.position.x = p;
    let b = 0;
    for (let v = 0; v < 10; v++) for (let M = 0; M < 20; M++) {
      const S = v * 20 + M,
        P = (M - 9.5) * .304 + v % 2 * .103 + (Fe(S) - .5) * .075,
        A = (v - 4.5) * .29 + (Fe(S + 91) - .5) * .073,
        T = P - p,
        F = Math.max(1e-6, Math.hypot(T, A)),
        _ = Math.sqrt(F * F + .655 ** 2 * Math.exp(-((F / .98) ** 4))),
        z = p + T * _ / F,
        L = A * _ / F,
        $ = .054 * Math.sin(z * 1.35) + .029 * Math.cos(L * 2.4 + z);
      for (const H of [-1, 1]) d.position.set(z, $ + H * (.55 + .035 * (Fe(S + 22 * H) - .5)), L), d.rotation.set(H === 1 ? .12 : Math.PI + .12, Fe(S + 94) * Ke, (Fe(S + 25) - .5) * .24, "XYZ"), d.scale.setScalar(.89 + .19 * Fe(S + 77 + H)), d.updateMatrix(), x.setMatrixAt(b, d.matrix), g && x.setColorAt(b, u[b]), b++;
    }
    x.instanceMatrix.needsUpdate = !0, g && x.instanceColor && (x.instanceColor.needsUpdate = !0);
  });
  const h = () => r("position", e.position >= 60 ? -60 : e.position + 20);
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.06, 2.48, 0],
      rotation: [.12, -.07, 0],
      children: [t.jsx("instancedMesh", {
        ref: n,
        args: [a.lipid, void 0, 400],
        frustumCulled: !1,
        dispose: null,
        onClick: m => {
          m.stopPropagation(), r("part", 1);
        },
        children: t.jsx("meshPhysicalMaterial", {
          vertexColors: !0,
          roughness: .55,
          clearcoat: .09,
          specularIntensity: .33
        })
      }), t.jsxs("group", {
        ref: i,
        position: [l.current, 0, 0],
        children: [t.jsx(me, {
          geometry: a.protein,
          kind: "guard",
          onClick: h
        }), t.jsx(me, {
          geometry: a.glycan,
          kind: "nerve",
          onClick: () => r("part", 3)
        }), s && t.jsx(y, {
          at: [1.04, 1.02, .34],
          children: "跨膜蛋白 · 中央通道"
        })]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.08, 1.11, .18],
          children: "细胞外水相"
        }), t.jsx(y, {
          at: [-2.13, -1.02, .48],
          children: "细胞质侧水相"
        }), t.jsx(y, {
          at: [2.4, -.27, 1.64],
          children: "疏水尾部朝膜内"
        }), e.part === 3 && t.jsx(y, {
          at: [o + .66, 1.78, .38],
          children: "糖链位于细胞外侧"
        }), t.jsx(Ko, {
          label: "蛋白沿膜侧向移动",
          onClick: h
        })]
      })]
    })
  });
}
const Scene = Jy;

export { Scene };
export default Scene;
