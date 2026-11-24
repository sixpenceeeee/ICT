// 3D 交互场景组件：观察洋葱表皮细胞的质壁分离与复原 (bio-plasmolysis)
import { Ap, Ce, Fe, I, Ke, Ko, Lt, Ra, Se, Ye, ce, j, me, oe, ot, t, y, ze } from "../../../_shared/runtime.js";

const jr = (e, s) => [(e - 2) * 1.38 + (Fe(e + s * 11) - .5) * .19, (s - 1.5) * 1.02 + (Fe(e + s * 11 + 91) - .5) * .15, -.04 + .05 * Math.sin(e * .8 + s * 2.1)];
function c2(e, s, r) {
  const o = Array.from({
      length: 9
    }, (l, c) => {
      const d = c / 8,
        u = .026 * Math.sin(Math.PI * d) * Math.sin(d * 4 + r);
      return [e[0] + (s[0] - e[0]) * d + u, e[1] + (s[1] - e[1]) * d - u * .57, e[2] + (s[2] - e[2]) * d + .013 * Math.sin(d * Ke)];
    }),
    a = new ot(o.map(l => new I(...l))),
    n = new I(...s).sub(new I(...e)).normalize(),
    i = r % 3 ? "#b6a98d" : "#bba38f";
  return ze(Ye(14, 22, (l, c) => {
    const d = a.getPoint(c),
      u = l * Ke,
      h = .039 + .009 * Math.sin(c * 7 + r);
    return [d.x - n.y * h * Math.cos(u), d.y + n.x * h * Math.cos(u), d.z - .013 + (.126 + .013 * Math.sin(c * 9 + r)) * Math.sin(u)];
  }), i, r);
}
function nv() {
  const e = [],
    s = [];
  for (let r = 0; r <= 3; r++) for (let o = 0; o <= 4; o++) o < 4 && e.push(c2(jr(o, r), jr(o + 1, r), r * 4 + o)), r < 3 && e.push(c2(jr(o, r), jr(o, r + 1), r * 5 + o + 17)), o < 4 && r < 3 && s.push(iv([jr(o, r), jr(o + 1, r), jr(o + 1, r + 1), jr(o, r + 1)], r * 4 + o));
  return {
    wall: ce(e),
    cells: s
  };
}
function iv(e, s) {
  const r = [0, 0, 0];
  for (const d of e) for (let u = 0; u < 3; u++) r[u] += d[u] / 4;
  const o = e.flatMap((d, u) => {
      const h = e[(u + 1) % 4];
      return [.1, .5, .9].map(m => new I(...d).lerp(new I(...h), m).sub(new I(...r)).multiplyScalar(.965));
    }),
    a = new ot(o, !0, "centripetal"),
    n = (d, u, h) => ze(Ye(60, 32, (m, f) => {
      const x = a.getPoint(m),
        p = Math.sin(f * Math.PI),
        g = Math.cos(f * Math.PI);
      return [x.x * p * d, x.y * p * d, .015 + x.z * p + g * u];
    }, !0), h, s),
    i = n(1, .235, s % 3 ? "#c895b3" : "#d39db4"),
    l = n(.955, .199, s % 2 ? "#a55791" : "#92538a"),
    c = Se([.33, -.2, .145], [.07, .06, .048], "#6c3b74", s, {
      detail: 20
    });
  return {
    center: r,
    membrane: i,
    vacuole: l,
    nucleus: c
  };
}
function lv({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => {
      const {
          wall: l,
          cells: c
        } = nv(),
        d = {
          wall: l
        };
      return c.forEach((u, h) => Object.assign(d, {
        ["membrane" + h]: u.membrane,
        ["vacuole" + h]: u.vacuole,
        ["nucleus" + h]: u.nucleus
      })), d;
    }, []),
    a = j.useRef(null),
    n = Ap(e.stage, e.alive);
  oe((l, c) => {
    a.current?.children.forEach((d, u) => {
      const h = n.shrink * (n.shrink < .99 ? .965 + .035 * Fe(u + 41) : 1);
      d.scale.x = Ce.damp(d.scale.x, h, 12, Math.min(c, .05));
      const m = h * (n.shrink < .99 ? .91 + .1 * Fe(u + 79) : 1);
      d.scale.y = Ce.damp(d.scale.y, m, 12, Math.min(c, .05)), d.scale.z = Ce.damp(d.scale.z, Math.sqrt(h), 12, Math.min(c, .05)), d.rotation.z = Ce.damp(d.rotation.z, n.shrink < .99 ? .08 * (Fe(u + 22) - .5) : 0, 12, Math.min(c, .05));
    });
  });
  const i = () => r("stage", (e.stage + 1) % 3);
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.12, 2.52, 0],
      rotation: [-.16, .1, .06],
      children: [t.jsx(me, {
        geometry: o.wall,
        kind: "sheath",
        onClick: i
      }), t.jsx("group", {
        ref: a,
        children: Array.from({
          length: 12
        }, (l, c) => {
          const d = c % 4,
            u = Math.floor(c / 4),
            m = [jr(d, u), jr(d + 1, u), jr(d + 1, u + 1), jr(d, u + 1)].reduce((f, x) => [f[0] + x[0] / 4, f[1] + x[1] / 4, f[2] + x[2] / 4], [0, 0, 0]);
          return t.jsxs("group", {
            position: m,
            children: [t.jsx(me, {
              geometry: o["vacuole" + c],
              kind: "vascular",
              onClick: i
            }), t.jsx(me, {
              geometry: o["membrane" + c],
              kind: "clear",
              shadows: !1
            }), t.jsx(me, {
              geometry: o["nucleus" + c],
              kind: "guard",
              shadows: !1
            })]
          }, c);
        })
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.16, 1.76, .22],
          children: "相邻细胞共用细胞壁"
        }), t.jsx(y, {
          at: [1.38, -1.76, .26],
          children: e.stage === 1 && e.alive ? "分离间隙含外液" : "紫色液泡 · 原生质体"
        }), t.jsx(Ko, {
          label: "更换观察液",
          onClick: i
        })]
      })]
    })
  });
}
const Scene = lv;

export { Scene };
export default Scene;
