// 3D 交互场景组件：观察桃花的结构 (bio-flower)
import { Fe, Kl, Lt, Se, U, Ui, Vc, bs, ce, et, k, me, t, vd, vo, ze } from "../../../_shared/runtime.js";

function n2({
  geometry: e
}) {
  return t.jsx(me, {
    geometry: e,
    kind: "petal"
  });
}
function On(e, s = !1) {
  const r = vd(s ? "#819b68" : "#dfadb7", e, s ? 1 : 2.1, s ? .34 : .87),
    o = r.getAttribute("position");
  for (let a = 0; a < o.count; a++) {
    const n = o.getX(a),
      i = o.getY(a),
      l = i / (s ? 1 : 2.1);
    o.setX(a, n * (1 + .035 * Math.sin(l * 7 + e))), o.setZ(a, o.getZ(a) + .025 * Math.sin(l * 10 + e) * Math.pow(Math.abs(n), 1.4));
  }
  return r.computeVertexNormals(), ze(r, s ? "#819b68" : "#dfadb7", e);
}
function F0(e) {
  const s = [];
  for (let r = 0; r < 9; r++) {
    const o = (r - 4) * .18;
    s.push(Ui(Array.from({
      length: 32
    }, (a, n) => {
      const i = .05 + n / 31 * .9,
        l = .87 * Math.pow(Math.sin(Math.PI * i), .6) * (1 + .035 * Math.sin(i * 25 + e)) * o;
      return [l * (1 + .035 * Math.sin(i * 7 + e)), i * 2.1, .2 * o * o * Math.sin(i * Math.PI) - .36 * i * i + .025 * Math.sin(i * 13 + o * 3 + e) + .025 * Math.sin(i * 10 + e) * Math.pow(Math.abs(l), 1.4) + .003];
    }), .0028, "#ca939f", r, 36, 4, !0));
  }
  return ce(s);
}
function pv({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => {
      const i = [];
      for (let c = 0; c < 25; c++) {
        const d = c / 25 * Math.PI * 2 + .025 * Math.sin(c * 3),
          u = .48 + .12 * (c % 2),
          h = 1.1 + .25 * Fe(c),
          m = Math.sin(d) * u,
          f = Math.cos(d) * u;
        i.push(Kl([[m * .5, 0, f * .5], [m * .88, h * .55, f * .88], [m, h, f]], .023, "#d7b29b", {
          segments: 22,
          sides: 7
        }), Se([m - .035, h, f], [.07, .13, .055], "#c5a051", c, {
          detail: 20
        }), Se([m + .035, h, f], [.07, .13, .055], "#d0a457", c + 1, {
          detail: 20
        }));
      }
      for (let c = 0; c < 25; c++) {
        const d = c / 25 * Math.PI * 2 + .025 * Math.sin(c * 3),
          u = .48 + .12 * (c % 2),
          h = 1.1 + .25 * Fe(c),
          m = Math.sin(d) * u,
          f = Math.cos(d) * u;
        for (let x = 0; x < 12; x++) {
          const p = x / 12 * Math.PI * 2;
          i.push(Se([m + Math.cos(p) * .075, h + (Fe(c * 13 + x) - .5) * .21, f + Math.sin(p) * .055], [.008, .009, .008], "#e3bf76", c + x, {
            detail: 8
          }));
        }
      }
      const l = vo([0, .28, 0], [.28, .4, .26], .025, "#a9b18a", 6, 0, 48);
      return {
        petal: On(2),
        petal1: On(3),
        petal2: On(4),
        petal3: On(5),
        petal4: On(6),
        veins: F0(2),
        veins1: F0(3),
        veins2: F0(4),
        veins3: F0(5),
        veins4: F0(6),
        sepal: On(5, !0),
        stamens: ce(i),
        pistil: ce([Kl([[0, .5, 0], [.01, 1.1, 0], [.03, 1.65, 0]], .055, "#a4ad7a"), Se([.03, 1.67, 0], [.12, .06, .095], "#a6a66d", 2)]),
        ovary: l,
        ovules: ce([Se([-.085, .25, .04], [.07, .105, .06], "#d1cba6", 1), Se([.085, .38, .04], [.07, .105, .06], "#d1cba6", 2)]),
        base: Se([0, -.06, 0], [.5, .2, .44], "#83956a", 2)
      };
    }, []),
    a = e.spread / 100,
    n = i => e.part === 0 || e.part === i;
  return t.jsx(Vc, {
    width: 8.5,
    depth: 5,
    children: t.jsxs("group", {
      position: [.25, 1.6, 0],
      rotation: [.22, 0, 0],
      children: [t.jsx(k, {
        from: [0, -1.34, 0],
        to: [0, -.08, 0],
        radius: .07,
        color: "#6d8b58"
      }), t.jsx(me, {
        geometry: o.base
      }), n(1) && Array.from({
        length: 5
      }, (i, l) => {
        const c = l / 5 * Math.PI * 2 + .6;
        return t.jsx("group", {
          rotation: [0, c, 0],
          children: t.jsx(et, {
            at: [0, -.15 - a * .3, a * .4],
            children: t.jsx("group", {
              rotation: [1.35, 0, 0],
              children: t.jsx(n2, {
                geometry: o.sepal
              })
            })
          })
        }, l);
      }), n(2) && Array.from({
        length: 5
      }, (i, l) => {
        const c = l / 5 * Math.PI * 2;
        return t.jsx("group", {
          rotation: [0, c, 0],
          children: t.jsx(et, {
            at: [0, a * .3, a * .9],
            children: t.jsxs("group", {
              rotation: [.95, 0, 0],
              onClick: d => {
                d.stopPropagation(), r("part", 2);
              },
              children: [t.jsx(n2, {
                geometry: o[["petal", "petal1", "petal2", "petal3", "petal4"][l]]
              }), t.jsx(me, {
                geometry: o[["veins", "veins1", "veins2", "veins3", "veins4"][l]]
              })]
            })
          })
        }, l);
      }), n(3) && t.jsxs(et, {
        at: [0, a * .5, 0],
        children: [t.jsx(me, {
          geometry: o.stamens,
          onClick: () => r("part", 3)
        }), t.jsx(bs, {
          show: s,
          at: [1.1, 1.35 + a * .5, .1],
          text: "多数雄蕊 · 花药与花丝"
        })]
      }), n(4) && t.jsxs(et, {
        at: [0, a * .8, 0],
        children: [t.jsx(me, {
          geometry: o.pistil,
          onClick: () => r("part", 4)
        }), t.jsx(bs, {
          show: s,
          at: [.2, 1.95 + a * .8, 0],
          text: "柱头 → 花柱 → 子房"
        })]
      }), n(5) && t.jsxs(et, {
        at: [0, 0, a * .35],
        children: [t.jsx(me, {
          geometry: o.ovary,
          onClick: () => r("part", 5)
        }), t.jsx(me, {
          geometry: o.ovules
        }), t.jsx(bs, {
          show: s,
          at: [-.9, .45, .55],
          text: "上位子房 · 剖开见胚珠"
        })]
      }), s && t.jsx(U, {
        at: [0, -.8, 1],
        label: a ? "合拢花部" : "展开花部",
        onClick: () => r("spread", a ? 0 : 75)
      })]
    })
  });
}
const Scene = pv;

export { Scene };
export default Scene;
