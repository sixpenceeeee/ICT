// 3D 交互场景组件：观察种子的结构 (bio-seed)
import { I, Kl, Lt, Se, U, Vc, Xe, bs, ce, et, me, re, t, vo, ze } from "../../../_shared/runtime.js";

function Pp(e, s, r) {
  const o = e.getAttribute("position"),
    a = Math.max(12, Math.round(s * .65)),
    n = s + 1,
    i = [...Array.from({
      length: a + 1
    }, (m, f) => f * n), ...Array.from({
      length: a - 1
    }, (m, f) => (a - f - 1) * n + s)],
    l = new I();
  i.forEach(m => l.add(new I().fromBufferAttribute(o, m))), l.multiplyScalar(1 / i.length);
  const c = [...l.toArray()],
    d = [.5, .5],
    u = [];
  for (const m of i) c.push(o.getX(m), o.getY(m), o.getZ(m)), d.push(o.getX(m) * .25 + .5, o.getY(m) * .25 + .5);
  for (let m = 0; m < i.length; m++) u.push(0, m + 1, (m + 1) % i.length + 1);
  const h = new Xe();
  return h.setAttribute("position", new re(c, 3)), h.setAttribute("uv", new re(d, 2)), h.setIndex(u), h.computeVertexNormals(), ce([e, ze(h, r)]);
}
function mv(e, s, r = !1) {
  const o = r ? vo([0, 0, 0], [1.35, 1.8, .65], .035, e, s, 0, 64) : Se([0, 0, 0], [1.35, 1.8, .65], e, s, {
      detail: 64
    }),
    a = o.getAttribute("position");
  for (let n = 0; n < a.count; n++) {
    const i = a.getX(n),
      l = a.getY(n);
    a.setX(n, i + .36 * Math.exp(-l * l * 1.2) * (i < 0 ? 1 : .1));
  }
  return o.computeVertexNormals(), o;
}
function fv() {
  const e = Se([0, 0, 0], [1.35, 1.8, .65], "#d7c397", 7, {
      cut: !0,
      detail: 64
    }),
    s = e.getAttribute("position");
  for (let r = 0; r < s.count; r++) {
    const o = s.getX(r),
      a = s.getY(r);
    s.setX(r, o + .36 * Math.exp(-a * a * 1.2) * (o < 0 ? 1 : .1));
  }
  return e.computeVertexNormals(), Pp(e, 64, "#d7c397");
}
function xv({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => {
      const l = ce([Kl([[-.45, -.95, .28], [-.6, -.5, .35], [-.5, 0, .3], [-.35, .35, .35]], .105, "#d2c18d"), Se([-.4, .42, .35], [.2, .28, .11], "#b7ba7f", 3), Se([-.64, -1, .3], [.1, .29, .09], "#d1c6a1", 2)]),
        c = Se([-.47, -.12, .25], [.38, .8, .13], "#d3c489", 7, {
          detail: 40
        });
      return {
        coat: mv("#a87958", 7, !0),
        cotyledon: fv(),
        embryo: l,
        maizeCoat: vo([0, 0, -.05], [1.05, 1.55, .62], .035, "#d9b36a", 2, .65, 64),
        endosperm: Pp(Se([.15, .2, -.09], [.83, 1.26, .5], "#e4d4a1", 2, {
          box: .55,
          cut: !0,
          detail: 56
        }), 56, "#e4d4a1"),
        shield: c
      };
    }, []),
    a = e.spread / 100,
    n = l => e.part === 0 || e.part === l,
    i = e.kind === 1;
  return t.jsx(Vc, {
    children: t.jsxs("group", {
      position: [.35, 2.4, 0],
      children: [n(1) && t.jsxs(et, {
        at: [-a * 1.3, 0, -a * .5],
        children: [t.jsx(me, {
          geometry: i ? o.maizeCoat : o.coat,
          kind: "sheath",
          onClick: () => r("part", 1)
        }), t.jsx(bs, {
          show: s,
          at: [-1.9, 1.6, 0],
          text: i ? "果皮与种皮" : "种皮 · 开放切面"
        })]
      }), n(2) && t.jsx(t.Fragment, {
        children: i ? t.jsxs(et, {
          at: [a * .6, .05, -.1],
          children: [t.jsx(me, {
            geometry: o.endosperm,
            onClick: () => r("part", 2)
          }), t.jsx(bs, {
            show: s,
            at: [1.4, 1.4, 0],
            text: "胚乳 · 主要储藏营养"
          })]
        }) : t.jsxs(t.Fragment, {
          children: [t.jsx(et, {
            at: [-a * .8, 0, -.05],
            children: t.jsx("group", {
              scale: [.89, .92, .86],
              children: t.jsx(me, {
                geometry: o.cotyledon,
                onClick: () => r("part", 2)
              })
            })
          }), t.jsxs(et, {
            at: [a * 1.15, 0, a * .8],
            children: [t.jsx("group", {
              scale: [.89, .92, -.86],
              children: t.jsx(me, {
                geometry: o.cotyledon,
                onClick: () => r("part", 2)
              })
            }), t.jsx(bs, {
              show: s,
              at: [1.5, 1.6, .1],
              text: "两片子叶 · 主要储藏营养"
            })]
          })]
        })
      }), n(3) && t.jsxs(et, {
        at: [0, 0, .3 + a * .5],
        children: [t.jsx(me, {
          geometry: o.embryo,
          onClick: () => r("part", 3)
        }), i && t.jsx(me, {
          geometry: o.shield
        }), t.jsx(bs, {
          show: s,
          at: [-.7, -1.5, .5],
          text: i ? "胚根、胚芽与一片盾状子叶" : "胚根向下 · 胚芽向上"
        })]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(U, {
          at: [0, 2.3, 0],
          label: i ? "切换：菜豆种子" : "切换：玉米颖果",
          onClick: () => r("kind", i ? 0 : 1)
        }), t.jsx(U, {
          at: [0, -2, 0],
          label: a ? "合拢观察" : "展开观察",
          onClick: () => r("spread", a ? 0 : 75)
        })]
      })]
    })
  });
}
const Scene = xv;

export { Scene };
export default Scene;
