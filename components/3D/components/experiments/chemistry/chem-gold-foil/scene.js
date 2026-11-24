// 3D 交互场景组件：α 粒子散射与原子核 (chem-gold-foil)
import { Dt, I, Ps, R, U, j, k, oe, q, t, y } from "../../../_shared/runtime.js";
import { F5 } from "./model.js";

function OM(e, s, r = 79) {
  const o = 2.87992896 * r / (2 * e),
    a = Math.sqrt(1 + s * s / (o * o)),
    n = Math.PI - Math.acos(1 / a),
    i = s * s / o,
    l = 4 / .00165,
    c = Math.acos(Math.min(1, (1 + i / l) / a));
  return Array.from({
    length: 181
  }, (d, u) => {
    const h = c * (1 - 2 * u / 180),
      m = i / (a * Math.cos(h) - 1),
      f = n + h;
    return [m * Math.cos(f), m * Math.sin(f)];
  });
}
function $M({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = F5(e, s.current),
    i = j.useMemo(() => OM(e.energy, e.impact, e.model === 0 ? 79 : 1).map(([c, d]) => new I(c * .00165, 1.7, d * .00165)), [e.energy, e.impact, e.model]),
    l = j.useRef(null);
  return oe(() => {
    if (l.current) {
      const c = Math.min(179, Math.floor(s.current / 10 * 180)),
        d = s.current / 10 * 180 - c;
      l.current.position.copy(i[c]).lerp(i[c + 1], Math.min(1, d));
    }
  }), t.jsxs(Dt, {
    width: 10.2,
    depth: 8.8,
    children: [t.jsxs("mesh", {
      position: [0, 1.7, 0],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [4, .05, 12, 128]
      }), t.jsx("meshStandardMaterial", {
        color: "#6f857e",
        metalness: .5,
        roughness: .3
      })]
    }), Array.from({
      length: 24
    }, (c, d) => {
      const u = d * Math.PI / 12;
      return t.jsxs("mesh", {
        position: [4 * Math.cos(u), 1.7, 4 * Math.sin(u)],
        children: [t.jsx("boxGeometry", {
          args: [.07, .12, .07]
        }), t.jsx("meshStandardMaterial", {
          color: "#b5c7a9"
        })]
      }, d);
    }), t.jsx(R, {
      at: [0, 1.7, 0],
      size: [.035, 1.3, 1],
      color: "#cfaf5b"
    }), t.jsx(k, {
      from: [0, 0, -.6],
      to: [0, 2.5, -.6],
      radius: .04
    }), t.jsxs("mesh", {
      position: [0, 1.7, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.075, 24, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#d2b269",
        emissive: "#9b6e29",
        emissiveIntensity: .5
      })]
    }), t.jsxs("mesh", {
      ref: l,
      position: i[0],
      children: [t.jsx("sphereGeometry", {
        args: [.065, 20, 16]
      }), t.jsx("meshBasicMaterial", {
        color: "#e7ba6e"
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: i,
        color: "#e0bf77",
        lineWidth: 2
      }), t.jsxs(y, {
        at: [-2, 4.1, 0],
        children: ["准直 α 粒子 · ", e.energy, " MeV"]
      }), t.jsxs(y, {
        at: [1.7, 3.8, 0],
        children: ["θ = ", n.angle.toFixed(2), "° · 单轨迹"]
      }), t.jsx(y, {
        at: [0, .4, 1.6],
        children: "金箔与原子核教学放大 · 不按比例"
      })]
    }), t.jsx(R, {
      at: [i[0].x - .2, 1.7, i[0].z],
      size: [.5, .6, .7],
      color: "#4d5e64"
    }), t.jsx(U, {
      at: [-1.8, .08, 1.5],
      label: "近核 / 远核入射",
      onClick: () => o("impact", e.impact > 100 ? 10 : 300)
    }), t.jsx(Ps, {
      release: a,
      label: "发射单粒子"
    })]
  });
}
const Scene = props => j.createElement($M, {
  ...props,
  kind: "chem-gold-foil"
});

export { Scene };
export default Scene;
