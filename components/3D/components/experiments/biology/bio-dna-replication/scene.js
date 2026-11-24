// 3D 交互场景组件：DNA分子的复制 (bio-dna-replication)
import { Ce, Jd, Kd, Kn, Ko, Lt, Ra, ce, de, me, nr, on, t, y, ya } from "../../../_shared/runtime.js";

const Cl = "#a08abb";
const X1 = "#dfb16f";
const rM = "#78c3ae";
const oM = 20 / 27;
const Qd = [[2, 6], [8, 12], [14, 18]];
const Z1 = e => (e * 7 + Math.floor(e / 6)) % 4;
function aM(e) {
  if (e === 2) return ce([Kd(.83, Cl, X1), Kd(-.83, X1, Cl)]);
  const s = i => l => {
      const [c, d, u] = Jd(0, i)(l),
        h = 1 - Ce.smoothstep(l, .51, oM);
      return [c, Ce.lerp(d, (i ? -.87 : .87) + .08 * Math.sin(l * 11 + i), h), u * (1 - .85 * h)];
    },
    r = s(0),
    o = s(1),
    a = [Kn(r, Cl), Kn(o, Cl)];
  for (let i = 20; i <= 27; i++) {
    const l = r(i / 27),
      c = o(i / 27),
      d = l.map((u, h) => (u + c[h]) / 2);
    a.push(ya(l, d, on[Z1(i)]), ya(c, d, on[Z1(i) ^ 1]));
  }
  const n = (i, l, c, d, u) => {
    const h = l ? 1 : -1,
      m = p => {
        const g = i(p);
        return [g[0], g[1] + h * .3, g[2] + .025];
      },
      f = u ? d : c,
      x = f + (u ? -1 : 1);
    a.push(Kn(m, rM, Math.min(f, x) / 27, Math.max(f, x) / 27), Kn(m, X1, (u ? c : x) / 27, (u ? x : d) / 27));
  };
  e === 1 && (n(o, 1, 2, 18, !1), Qd.forEach(([i, l]) => n(r, 0, i, l, !0)));
  for (let i = 0; i < 2; i++) for (let l = 0; l < 20; l++) {
    const c = (i ? o : r)(l / 27),
      d = i ? 1 : -1,
      u = Z1(l) ^ i,
      h = e === 1 && (i ? l >= 2 && l <= 18 : Qd.some(([f, x]) => l >= f && l <= x)),
      m = [c[0], c[1] + d * .15, c[2] + .0125];
    a.push(ya(c, m, on[u])), h && a.push(ya([c[0], c[1] + d * .3, c[2] + .025], m, on[u ^ 1]));
  }
  return ce(a);
}
function nM({
  p: e,
  guides: s,
  change: r
}) {
  const o = e.stage,
    a = Lt(() => ({
      dna: aM(o)
    }), [o]),
    n = Lt(() => ({
      ring: nr([[1.18, 0, 0], [1.38, 0, 0], [1.6, 0, 0]], l => [.47 + .06 * Math.sin(l * Math.PI), .43 + .06 * Math.sin(l * Math.PI)], "#7faeb0", {
        length: 18,
        sides: 48,
        wall: .17,
        opening: .72,
        openingToward: [0, 0, 1]
      })
    }), []),
    i = () => r("stage", (o + 1) % 3);
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.12, 2.54, 0],
      rotation: [0, -.03, .07],
      children: [t.jsx(me, {
        geometry: a.dna,
        kind: "guard",
        onClick: i
      }), o !== 2 && t.jsx(me, {
        geometry: n.ring,
        kind: "sheath",
        onClick: i
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [.43, 1.63, 0],
          children: "亲代链：紫色 / 新合成链：金色"
        }), o !== 2 && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [-3.03, .87, 0],
            children: "5′"
          }), t.jsx(y, {
            at: [3.03, .4, 0],
            children: "3′"
          }), t.jsx(y, {
            at: [-3.03, -.87, 0],
            children: "3′"
          }), t.jsx(y, {
            at: [3.03, -.4, 0],
            children: "5′"
          }), t.jsx(y, {
            at: [1.58, .94, .18],
            children: "解旋位置"
          })]
        }), o === 1 && t.jsxs(t.Fragment, {
          children: [Qd.map(([l, c]) => t.jsx(de, {
            from: [-2.79 + c * 5.58 / 27, 1.15, .05],
            to: [-2.79 + l * 5.58 / 27, 1.15, .05],
            color: "#dfbd87"
          }, l)), t.jsx(de, {
            from: [-2.35, -1.15, .05],
            to: [.69, -1.15, .05],
            color: "#dfbd87"
          }), t.jsx(y, {
            at: [-1.15, 1.45, .05],
            children: "滞后链分段 · 青色为 RNA 引物"
          }), t.jsx(y, {
            at: [-.77, -1.49, .05],
            children: "前导链连续延伸 · 新链 5′→3′"
          })]
        }), o === 2 && t.jsx(y, {
          at: [.1, -1.47, 0],
          children: "两条子代 DNA · 各保留一条亲代链"
        }), t.jsx(Ko, {
          label: "推进复制阶段",
          onClick: i
        })]
      })]
    })
  });
}
const Scene = nM;

export { Scene };
export default Scene;
