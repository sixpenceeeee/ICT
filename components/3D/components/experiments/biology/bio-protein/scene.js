// 3D 交互场景组件：基因指导蛋白质合成 (bio-protein)
import { Ep, Ie, Kd, Ke, Ko, Lt, Ra, Se, Ye, ce, et, me, nr, on, t, vo, y, ze } from "../../../_shared/runtime.js";

const rv = "ATGGCTTTTTAA";
const ov = "AUGGCUUUUUAA";
function R2(e) {
  const s = e ? .28 : -.24;
  return ze(Ye(64, 40, (r, o) => {
    const a = r * Ke,
      n = o * Math.PI,
      i = Math.cos(a),
      l = Math.sin(a),
      c = Math.sin(n),
      d = 1 + .11 * Math.sin(a * 4 + n * 3) + .056 * Math.cos(a * 7 - n * 5),
      u = i * c * d * (e ? .64 : .53),
      h = l * c * d * (e ? .47 : .41),
      m = Math.cos(n) * (e ? .34 : .2);
    return [u, s + m + .052 * Math.sin(a * 2) * c, h];
  }, !0), e ? "#8daf9f" : "#729f97");
}
function iM({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => {
      const u = [],
        h = ov;
      for (let f = 0; f < h.length; f++) {
        const x = -.45 + f * .295,
          p = .043 * Math.sin(f * .8),
          g = .32 + .035 * Math.cos(f * .8);
        u.push(Se([x, p, g], [.091, .074, .077], on["AUGC".indexOf(h[f])], f, {
          detail: 20
        }));
      }
      u.push(Ie([[-.51, -.02, .3], [.56, .04, .31], [1.64, -.042, .3], [2.85, .01, .31]], f => .035 + .01 * Math.sin(f * Ke * 9), "#c5a687", 65, 11));
      const m = Kd(0, "#9e82ad", "#a18aae", 0, 1, !1, rv);
      return {
        nucleus: vo([-2, 0, -.3], [1.16, 1.44, .78], .066, "#a175a6", 6, 0, 66),
        nuclearInside: Se([-2, 0, -.33], [1.09, 1.35, .71], "#8e648f", 2, {
          cut: !0,
          detail: 52
        }),
        dna: m,
        mrna: ce(u),
        pore: nr([[-1.14, .15, .2], [-1.02, .15, .2], [-.86, .15, .2]], () => [.18, .16], "#c593b5", {
          length: 12,
          sides: 40,
          wall: .24
        }),
        release: Se([.02, .23, .54], [.17, .24, .14], "#b3b28c", 14, {
          detail: 26
        }),
        ribosome: ce([R2(!0), R2(!1)]),
        trna: Ie([[0, .03, .49], [.05, .26, .58], [-.1, .48, .61], [-.27, .57, .55], [-.25, .78, .51], [-.03, .86, .58], [.12, .68, .64], [.07, .45, .6], [.26, .63, .54], [.27, .96, .45]], f => .03 + .013 * Math.sin(f * Ke * 2), "#c8ac7e", 68, 10),
        aa0: Se([0, 0, 0], [.112, .096, .092], "#c591a6", 0, {
          detail: 25
        }),
        aa1: Se([0, 0, 0], [.112, .093, .097], "#b2bb84", 1, {
          detail: 25
        }),
        aa2: Se([0, 0, 0], [.118, .105, .091], "#d9aa7e", 2, {
          detail: 25
        })
      };
    }, []),
    a = e.stage,
    n = e.codon,
    i = -.155 + Math.min(3, n) * .885,
    l = () => a === 2 ? r("codon", (n + 1) % 5) : r("stage", a + 1),
    c = Math.min(n, 3),
    d = Lt(() => {
      if (c < 2) return {
        connections: ce([])
      };
      const u = Array.from({
        length: c
      }, (h, m) => [.19 - m * .112, .75 + m * .21, .54 + .05 * Math.sin(m)]);
      return {
        connections: Ie(u, () => .043, "#c5a693", 21, 8)
      };
    }, [c]);
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.05, 2.49, 0],
      children: [t.jsx(me, {
        geometry: o.nucleus,
        kind: "epidermis"
      }), t.jsx(me, {
        geometry: o.nuclearInside,
        transparent: !0,
        shadows: !1
      }), t.jsx(me, {
        geometry: o.pore,
        kind: "guard",
        shadows: !1
      }), t.jsx("group", {
        position: [-2, -.1, -.015],
        scale: .33,
        rotation: [.2, 0, -.14],
        children: t.jsx(me, {
          geometry: o.dna,
          kind: "guard"
        })
      }), t.jsx(et, {
        at: a === 0 ? [-2, .45, .2] : a === 1 ? [-1.23, .14, -.11] : [0, 0, .03],
        children: t.jsx("group", {
          scale: a === 0 ? .37 : 1,
          children: t.jsx(me, {
            geometry: o.mrna,
            kind: "nerve",
            onClick: l
          })
        })
      }), a === 2 && t.jsxs(et, {
        at: [i, 0, .31],
        children: [t.jsx(me, {
          geometry: o.ribosome,
          kind: "guard",
          onClick: l
        }), n < 3 && t.jsx(me, {
          geometry: o.trna,
          kind: "nerve"
        }), n < 3 && t.jsx("group", {
          position: [.27, .99, .45],
          children: t.jsx(me, {
            geometry: [o.aa0, o.aa1, o.aa2][n],
            kind: "guard"
          })
        }), n === 3 && t.jsx(me, {
          geometry: o.release,
          kind: "nerve"
        }), t.jsxs("group", {
          position: n === 4 ? [-.57, .4, .05] : [0, 0, 0],
          children: [c >= 2 && t.jsx(me, {
            geometry: d.connections,
            kind: "nerve"
          }), Array.from({
            length: c
          }, (u, h) => t.jsx("group", {
            position: [.19 - h * .112, .75 + h * .21, .54 + .05 * Math.sin(h)],
            children: t.jsx(me, {
              geometry: [o.aa0, o.aa1, o.aa2][h],
              kind: "guard"
            })
          }, h))]
        })]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2, 1.64, .04],
          children: "细胞核 · 转录"
        }), t.jsx(y, {
          at: [1.48, 1.64, .04],
          children: "细胞质 · 翻译"
        }), a === 1 && t.jsx(y, {
          at: [-.97, .72, .27],
          children: "mRNA 经核孔输出"
        }), t.jsx(y, {
          at: [1.16, -.7, .28],
          children: "5′-AUG GCU UUU UAA-3′"
        }), a === 2 && t.jsx(y, {
          at: [i + .14, 1.28, .65],
          children: n < 3 ? Ep[n] : n === 3 ? "UAA · 释放因子识别" : "释放 Met–Ala–Phe"
        }), t.jsx(Ko, {
          label: a === 2 ? "读取下一密码子" : "推进转录 / 输出 / 翻译",
          onClick: l
        })]
      })]
    })
  });
}
const Scene = iM;

export { Scene };
export default Scene;
