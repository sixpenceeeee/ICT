// 3D 交互场景组件：根尖的结构 (bio-root-tip)
import { Cp, Fe, I, Lt, Se, U, Ui, Vc, Xe, bs, ce, et, kr, me, ot, re, t, ze } from "../../../_shared/runtime.js";

function Lb(e, s, r, o = 64, a = 18, n = .2) {
  const i = new ot(e.map(x => new I(...x)), !1, "centripetal"),
    l = new kr(i, o, s, a, !1),
    c = Cp(new kr(i, o, s * (1 - n), a, !1)),
    d = i.computeFrenetFrames(o, !1),
    u = [],
    h = [],
    m = [];
  for (const x of [0, o]) {
    const p = i.getPointAt(x / o),
      g = u.length / 3;
    for (let b = 0; b <= a; b++) {
      const v = b / a * Math.PI * 2;
      for (const M of [s, s * (1 - n)]) {
        const S = p.clone().addScaledVector(d.normals[x], Math.cos(v) * M).addScaledVector(d.binormals[x], Math.sin(v) * M);
        u.push(S.x, S.y, S.z), h.push(b / a, M / s);
      }
    }
    for (let b = 0; b < a; b++) {
      const v = g + b * 2;
      x === 0 ? m.push(v, v + 2, v + 1, v + 2, v + 3, v + 1) : m.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    }
  }
  const f = new Xe();
  return f.setAttribute("position", new re(u, 3)), f.setAttribute("uv", new re(h, 2)), f.setIndex(m), f.computeVertexNormals(), ce([ze(l, r), ze(c, r), ze(f, r)]);
}
function Gb() {
  const e = {},
    s = [.18, .8, 1.5, 2.75, 4.38],
    r = [4, 5, 4, 5],
    o = ["#d8cead", "#bdc69b", "#becb9d", "#adbf8b"];
  for (let n = 0; n < 4; n++) {
    const i = [];
    for (let l = 0; l < r[n]; l++) for (let c = 0; c < 14; c++) {
      const d = c / 14 * Math.PI * 2 + .05 * Math.sin(l * 2 + c),
        u = s[n] + (l + .5) / r[n] * (s[n + 1] - s[n]),
        h = .455 + .01 * Math.sin(u * 8),
        m = (s[n + 1] - s[n]) / r[n] * .515,
        f = Se([0, 0, 0], [.12, m * (.96 + .07 * Fe(c + l * 19)), .115], o[n], c + l * 17, {
          box: .68,
          detail: 20
        });
      f.rotateY(-d), f.translate(Math.cos(d) * h, u, Math.sin(d) * h), i.push(f), c % 3 === 0 && i.push(Se([Math.cos(d) * .23, u, Math.sin(d) * .23], [.15, m, .15], o[n], c + l * 7, {
        box: .6,
        detail: 16
      }));
    }
    e["zone" + n] = ce(i);
  }
  const a = [];
  for (let n = 0; n < 46; n++) {
    const i = n * 2.39996,
      l = 2.94 + Fe(n + 31) * 1.32,
      c = .56,
      d = .48 + Fe(n + 7) * .6,
      u = Math.cos(i),
      h = Math.sin(i);
    a.push(Ui([[u * c, l, h * c], [u * (c + .2), l + .03, h * (c + .2)], [u * (c + d * .72), l + .08 + .1 * Fe(n), h * (c + d * .72)], [u * (c + d), l + .12 + .17 * Fe(n + 4), h * (c + d)]], .014, "#ccd3ae", n, 28, 6));
  }
  return e.hairs = ce(a), e.cap = ce([Se([0, .35, 0], [.51, .3, .5], "#d7cdad", 5, {
    detail: 40
  }), ...Array.from({
    length: 21
  }, (n, i) => {
    const l = i * 2.4,
      c = .15 + .33 * Fe(i);
    return Se([Math.cos(l) * c, .22 - .1 * Fe(i + 3), Math.sin(l) * c], [.09, .09, .09], "#dbd0af", i, {
      detail: 16
    });
  })]), e.stele = ce(Array.from({
    length: 7
  }, (n, i) => {
    const l = i / 7 * Math.PI * 2;
    return Lb([[Math.cos(l) * .1, 1.35, Math.sin(l) * .1], [Math.cos(l) * .11, 2.8, Math.sin(l) * .11], [Math.cos(l) * .11, 4.35, Math.sin(l) * .11]], .035, i % 2 ? "#b3a578" : "#c4a978", 36, 8);
  })), e;
}
function gv({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(Gb, []),
    a = e.spread / 100 * .42,
    n = i => e.part === 0 || e.part === i;
  return t.jsx(Vc, {
    width: 7,
    children: t.jsxs("group", {
      position: [.45, .3, 0],
      rotation: [0, -.18, 0],
      children: [Array.from({
        length: 4
      }, (i, l) => n(l + 1) && t.jsxs(et, {
        at: [0, l * a, 0],
        children: [t.jsx(me, {
          geometry: o["zone" + l],
          onClick: () => r("part", l + 1)
        }), l === 0 && t.jsx(me, {
          geometry: o.cap
        }), " ", l === 3 && t.jsx(me, {
          geometry: o.hairs
        }), t.jsx(bs, {
          show: s,
          at: [l % 2 ? 1.35 : -1.2, [.45, 1.2, 2.2, 3.65][l], .1],
          text: ["根冠 · 保护根尖", "分生区 · 小而紧密", "伸长区 · 纵向伸长", "成熟区 · 根毛吸收"][l]
        })]
      }, l)), e.part === 0 && t.jsx(me, {
        geometry: o.stele
      }), " ", s && t.jsx(U, {
        at: [0, 4.9 + a * 3, 0],
        label: a ? "连续根尖" : "分区展开",
        onClick: () => r("spread", a ? 0 : 65)
      })]
    })
  });
}
const Scene = gv;

export { Scene };
export default Scene;
