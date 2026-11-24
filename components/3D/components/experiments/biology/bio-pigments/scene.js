// 3D 交互场景组件：绿叶中色素的提取和分离 (bio-pigments)
import { B, Bt, Fe, Ko, Lt, Mt, Pe, Pn, Ra, Re, Se, Ye, ce, k, me, nd, re, t, tt, y, zc, ze } from "../../../_shared/runtime.js";

const eu = [{
  name: "胡萝卜素",
  color: "#d68525",
  height: 3.1,
  width: .096
}, {
  name: "叶黄素",
  color: "#dbba4c",
  height: 2.72,
  width: .079
}, {
  name: "叶绿素 a",
  color: "#528477",
  height: 2.24,
  width: .143
}, {
  name: "叶绿素 b",
  color: "#82993f",
  height: 1.69,
  width: .118
}];
const Hl = 1.05;
const Wl = 3.57;
function cM(e, s) {
  const r = Ye(35, 164, (h, m) => {
      const f = h * 2 - 1;
      return [f * (.43 + .008 * Math.sin(m * 38)), .32 + m * 3.48, .11 + .039 * f * f + .021 * Math.sin(m * 7 + f)];
    }),
    o = new B("#e5dbc2"),
    a = new B("#b9a880"),
    n = new B("#5c7741"),
    i = [],
    l = new B(),
    c = r.getAttribute("uv"),
    d = r.getAttribute("position"),
    u = eu.map(h => new B(h.color));
  for (let h = 0; h < d.count; h++) {
    const m = c.getX(h),
      f = m * 2 - 1,
      x = d.getY(h),
      p = .022 * Math.sin(f * 8) + .012 * Math.cos(f * 18 + x * 3),
      g = 1 - Math.min(1, Math.abs(f) ** 8),
      b = e === 2 && !s && x < Wl + p;
    l.copy(o).lerp(a, (b ? .23 : 0) + Math.exp(-(((x - .35) / .4) ** 2)) * .37), e === 1 && l.lerp(n, .86 * g * Math.exp(-(((x - Hl - p * .35) / .026) ** 2))), e === 2 && s && l.lerp(n, .31 * g * Math.exp(-(((x - .78 - p) / .31) ** 2))), e === 2 && !s && eu.forEach((v, M) => {
      const S = v.height + p * (.8 + .12 * M),
        P = (x - S) / v.width;
      l.lerp(u[M], .95 * g * Math.exp(-P * P) * (.89 + .11 * Math.cos(f * 17 + M)));
    }), l.multiplyScalar(.97 + .03 * Fe(h * 17) + .016 * Math.sin(f * 53 + x * 72)), i.push(l.r, l.g, l.b);
  }
  return r.setAttribute("color", new re(i, 3)), r;
}
function dM({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => {
      const c = [[0, .018], [.48, .018], [.53, .035], [.53, .13], [.62, .14], [.76, .28], [.86, .52], [.895, .67], [.888, .724], [.847, .746], [.805, .722], [.786, .65], [.745, .47], [.663, .32], [.554, .239], [.389, .208], [.2, .196], [0, .192]].map(([h, m]) => new Re(h, m)),
        d = [[0, 0], [.125, .028], [.178, .105], [.182, .185], [.155, .265], [.123, .324], [.111, .58], [.119, .79], [.156, .88], [.172, .96], [.154, 1.025], [.096, 1.06], [0, 1.07]].map(([h, m]) => new Re(h, m)),
        u = Array.from({
          length: 44
        }, (h, m) => {
          const f = m * 2.39996,
            x = .17 + .38 * Fe(m),
            p = .036 + .085 * Fe(m + 16);
          return Se([Math.sin(f) * x, .21 + .13 * x + .034 * Fe(m + 12), Math.cos(f) * x], [p, .018 + .02 * Fe(m + 48), p * .68], m % 3 ? "#557c45" : "#7f9c56", m, {
            detail: 12
          });
        });
      return {
        mortar: ze(new nd(c, 100), "#d8cbb4"),
        fragments: ce(u),
        pestle: ze(new nd(d, 76), "#ded4bc")
      };
    }, []),
    a = e.stage,
    n = e.submerged === 1,
    i = Lt(() => ({
      sheet: cM(a, n)
    }), [a, n]),
    l = () => r("stage", (a + 1) % 3);
  return t.jsx(Ra, {
    bench: !0,
    children: t.jsxs("group", {
      position: [.13, .15, 0],
      children: [t.jsxs("group", {
        position: [-2.5, 0, .55],
        children: [t.jsx(me, {
          geometry: o.mortar,
          kind: "guard",
          onClick: () => r("stage", 1)
        }), t.jsx(me, {
          geometry: o.fragments,
          kind: "sheath"
        }), t.jsx("group", {
          position: [.05, .25, .03],
          rotation: [.23, .05, -.45],
          children: t.jsx(me, {
            geometry: o.pestle,
            kind: "guard"
          })
        })]
      }), t.jsx("group", {
        position: [-3.35, .62, -.83],
        rotation: [-.74, .16, -.59],
        scale: .56,
        children: t.jsx(zc, {
          detail: !0
        })
      }), t.jsx(Mt, {
        at: [-.97, 0, -.61],
        text: "色素提取液",
        color: "#62764e",
        onClick: () => r("stage", 1)
      }), t.jsxs("group", {
        position: [1.24, 0, .08],
        children: [t.jsx(Pe, {
          at: [0, 2.04, 0],
          radius: .94,
          height: 4.08,
          onClick: l
        }), t.jsx(tt, {
          radius: .901,
          height: 4.02,
          fill: n ? .34 : .132,
          color: n && a === 2 ? "#a9a76a" : "#bfc2a6"
        }), t.jsx(me, {
          geometry: i.sheet,
          kind: "petal",
          onClick: l
        }), t.jsx(k, {
          from: [-.411, Hl, .168],
          to: [.411, Hl, .168],
          radius: .006,
          color: "#72736a"
        }), s && t.jsx(y, {
          at: [.92, Hl, .26],
          children: "起始线"
        }), a === 2 && !n && t.jsxs(t.Fragment, {
          children: [t.jsx(k, {
            from: [-.43, Wl, .168],
            to: [.43, Wl, .168],
            radius: .006,
            color: "#818077"
          }), s && t.jsx(y, {
            at: [.94, Wl, .3],
            children: "溶剂前沿"
          }), s && eu.map(c => t.jsx(y, {
            at: [.94, c.height, .3],
            children: c.name
          }, c.name))]
        }), t.jsxs("mesh", {
          position: [0, 4.117, 0],
          castShadow: !0,
          children: [t.jsx("cylinderGeometry", {
            args: [.99, .991, .115, 80]
          }), t.jsx("meshPhysicalMaterial", {
            color: "#7c9397",
            metalness: .32,
            roughness: .33
          })]
        }), t.jsxs("mesh", {
          position: [0, 4.184, 0],
          children: [t.jsx("cylinderGeometry", {
            args: [.91, .91, .035, 80]
          }), t.jsx("meshPhysicalMaterial", {
            color: "#c5d0cc",
            roughness: .55
          })]
        }), t.jsx(k, {
          from: [-.47, 3.93, .114],
          to: [.47, 3.93, .114],
          radius: .036,
          color: "#a7b1ab"
        }), t.jsx(Bt, {
          position: [0, 3.81, .15],
          args: [.28, .27, .12],
          radius: .034,
          smoothness: 3,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#adb5af",
            metalness: .53,
            roughness: .32
          })
        })]
      }), a === 1 && t.jsx(Pn, {
        at: [1.35, 1.35, .38],
        onClick: () => r("stage", 2)
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.52, 1.64, .44],
          children: "研钵 · 叶片 / SiO₂ / CaCO₃"
        }), t.jsx(y, {
          at: [.95, 4.32, .16],
          children: "密闭层析缸 · 滤纸夹固定"
        }), t.jsx(y, {
          at: [1.09, .61, 1.02],
          children: n ? "错误对照 · 液面淹没起始线" : "层析液低于起始线"
        }), t.jsx(Ko, {
          label: "推进提取 / 点样 / 分离",
          onClick: l
        })]
      })]
    })
  });
}
const Scene = dM;

export { Scene };
export default Scene;
