// 3D 交互场景组件：观察通电螺线管的磁场与磁极 (solenoid)
import { Hh, Me, R, Sa, U, Wh, ae, an, de, j, or, q, t, y } from "../../../_shared/runtime.js";
import { bg, ju } from "./model.js";

function _f(e, s, r, o, a = .24, n = .04) {
  let i = 0,
    l = 0;
  const c = 48,
    d = 2 * Math.PI / c;
  for (let h = 0; h < r; h++) {
    const m = -a / 2 + (h + .5) * a / r;
    for (let f = 0; f < c; f++) {
      const x = (f + .5) * d,
        p = n * Math.cos(x),
        g = n * Math.sin(x),
        b = e - m,
        v = s - p,
        M = -g,
        S = -g * d,
        P = p * d,
        A = Math.max((b * b + v * v + M * M) ** 1.5, 1e-13);
      i += (S * M - P * v) / A, l += P * b / A;
    }
  }
  const u = bg * o / (4 * Math.PI);
  return {
    x: i * u,
    y: l * u
  };
}
function Mw(e) {
  return [.03, .033, .036].flatMap(s => [-1, 1].map(r => {
    let o = 0,
      a = s * r;
    const n = [[o, a]];
    for (let i = 0; i < 720; i++) {
      const l = _f(o, a, e, 1),
        c = Math.hypot(l.x, l.y);
      if (c < 1e-14) break;
      const d = .002,
        u = _f(o + l.x / c * d / 2, a + l.y / c * d / 2, e, 1),
        h = Math.hypot(u.x, u.y);
      if (h < 1e-14 || (o += u.x / h * d, a += u.y / h * d, Math.abs(o) > .42 || Math.abs(a) > .24) || (n.push([o, a]), i > 100 && Math.hypot(o, a - s * r) < .003)) break;
    }
    return n;
  }));
}
function ww({
  p: e,
  guides: s,
  change: r
}) {
  const o = e.closed ? e.current * (e.reversed ? -1 : 1) : 0,
    a = j.useMemo(() => Array.from({
      length: e.turns * 24 + 1
    }, (d, u) => {
      const h = u / (e.turns * 24);
      return [-1.2 + h * 2.4, 1.2 + Math.cos(h * Math.PI * 2 * e.turns) * .4, Math.sin(h * Math.PI * 2 * e.turns) * .4];
    }), [e.turns]),
    n = j.useMemo(() => Mw(e.turns), [e.turns]),
    i = ju(0, e.turns, o),
    l = e.reversed ? [1.2, 1.6, 0] : [-1.2, 1.6, 0],
    c = e.reversed ? [-1.2, 1.6, 0] : [1.2, 1.6, 0];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7,
      depth: 3.6
    }), t.jsx(R, {
      at: [0, .1, 0],
      size: [3, .2, 1.2],
      color: "#536369"
    }), [-1, 1].map(d => t.jsxs("group", {
      children: [t.jsx(R, {
        at: [d, .48, 0],
        size: [.16, .8, .6],
        color: "#9ba7a4"
      }), t.jsxs("mesh", {
        position: [d, 1.2, 0],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("torusGeometry", {
          args: [.435, .055, 12, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#849d9d",
          metalness: .5,
          roughness: .3
        })]
      })]
    }, d)), t.jsxs("mesh", {
      position: [0, 1.2, 0],
      rotation: [0, 0, Math.PI / 2],
      children: [t.jsx("cylinderGeometry", {
        args: [.38, .38, 2.5, 48, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b6d8db",
        transparent: !0,
        opacity: .1,
        roughness: .12,
        depthWrite: !1,
        side: ae
      })]
    }), t.jsx(or, {
      points: a,
      color: "#bb793d",
      radius: .021
    }), t.jsx(Hh, {
      at: [-2.4, 0, .55],
      voltage: e.current,
      currentMode: !0
    }), t.jsx(Sa, {
      at: [-2.9, .07, .99],
      depth: .3
    }), t.jsx(Sa, {
      at: [-2, .07, .99],
      depth: .3
    }), t.jsx(Wh, {
      at: [1.85, 0, 1.05],
      closed: !!e.closed,
      onClick: () => r("closed", e.closed ? 0 : 1)
    }), t.jsx(or, {
      points: [[-2.9, .23, 1.05], [-3.05, .2, 1.4], [-1.5, .1, 1.5], [1.4, .24, 1.05]]
    }), t.jsx(or, {
      points: [[2.3, .24, 1.05], [2.65, .16, .5], [l[0], .3, .55], l]
    }), t.jsx(or, {
      points: [c, [c[0], .3, -.75], [-2.1, .15, -1], [-2, .23, 1.05]],
      color: "#253444"
    }), t.jsx(an, {
      at: [-2.9, .12, 1.05],
      positive: !0
    }), t.jsx(an, {
      at: [-2, .12, 1.05]
    }), s && o !== 0 && t.jsxs(t.Fragment, {
      children: [n.map((d, u) => t.jsx(q, {
        points: d.map(([h, m]) => [h * 10, 1.2, m * 10]),
        color: "#74b9c6",
        transparent: !0,
        opacity: .65,
        lineWidth: 1.3
      }, u)), t.jsx(de, {
        from: [o > 0 ? -.8 : .8, 1.2, 0],
        to: [o > 0 ? .8 : -.8, 1.2, 0],
        color: "#e4c77f"
      }), t.jsx(de, {
        from: [.025, o > 0 ? 1.45 : .95, .4],
        to: [.025, o > 0 ? .95 : 1.45, .4],
        color: "#ffb566"
      }), t.jsx(y, {
        at: [-1.45, 1.85, 0],
        children: o > 0 ? "S" : "N"
      }), t.jsx(y, {
        at: [1.45, 1.85, 0],
        children: o > 0 ? "N" : "S"
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 2.45, 0],
        children: ["空芯 ", e.turns, " 匝 · 中心 ", Math.abs(i * 1e3).toFixed(3), " mT"]
      }), t.jsx(y, {
        at: [0, .35, -.75],
        children: "长 24 cm · 半径 4 cm"
      })]
    }), t.jsx(U, {
      at: [.05, .1, 1.45],
      label: "交换电源正负极",
      onClick: () => r("reversed", e.reversed ? 0 : 1)
    }), t.jsx(U, {
      at: [1.9, .88, 1.05],
      label: e.closed ? "断开开关" : "闭合开关",
      onClick: () => r("closed", e.closed ? 0 : 1)
    })]
  });
}
const Scene = ww;

export { Scene };
export default Scene;
