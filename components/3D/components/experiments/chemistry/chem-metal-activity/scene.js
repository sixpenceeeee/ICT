// 3D 交互场景组件：金属的活动性顺序 (chem-metal-activity)
import { B, Dt, Ge, Kc, Mt, Ps, R, U, bn, j, k, oe, t, y } from "../../../_shared/runtime.js";
import { z5 } from "./model.js";

function qM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => z5(e, s.current),
    i = n(),
    l = j.useRef(null),
    c = ["#a9b1ad", "#a8afaa", "#858f89", "#bd7856"];
  oe(() => {
    l.current && (l.current.position.y = .9 - .5 * Math.min(1, s.current / 2));
  });
  const d = i.works ? i.extent / (e.saltMmol / 1e3) : 0,
    u = new B(e.salt === 3 ? "#4695bd" : e.salt === 2 ? "#9cb59b" : "#b0c9cf"),
    h = new B(e.metal === 2 ? "#9cb59b" : "#b0c9cf"),
    m = "#" + u.lerp(h, d).getHexString();
  return t.jsxs(Dt, {
    width: 8,
    children: [t.jsx(bn, {
      x: -.8,
      fill: .6,
      color: m
    }), t.jsxs("group", {
      ref: l,
      position: [-.8, .9, 0],
      onClick: Kc(() => o("metal", (e.metal + 1) % 4)),
      children: [t.jsx(R, {
        at: [0, .6, 0],
        size: [.34, 1.3, .08],
        color: c[e.metal]
      }), t.jsx(k, {
        from: [0, 1.25, 0],
        to: [0, 2.2, 0],
        radius: .025
      }), i.deposit > 0 && Array.from({
        length: 28
      }, (f, x) => t.jsxs("mesh", {
        position: [(x % 4 - 1.5) * .075, .1 + Math.floor(x / 4) * .12, .055],
        scale: Math.cbrt(i.extent / .003),
        children: [t.jsx("octahedronGeometry", {
          args: [.055, 0]
        }), t.jsx("meshStandardMaterial", {
          color: c[e.salt],
          metalness: .65,
          roughness: .45
        })]
      }, x))]
    }), t.jsx(Ge, {
      x: -2.1,
      height: 3.7,
      clampAt: 3.1,
      arm: 1.3
    }), t.jsx(Mt, {
      at: [1.7, 0, 0],
      text: i.salt.name + "SO₄",
      color: e.salt === 3 ? "#4a8297" : "#768e86",
      onClick: () => o("salt", (e.salt + 1) % 4)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.8, 4.15, 0],
        children: ["点击金属片：", i.metal.name, " · 初始 ", e.mass, " g"]
      }), t.jsxs(y, {
        at: [1.8, 2.8, 0],
        children: [i.salt.name, "²⁺初始 ", e.saltMmol, " mmol"]
      }), t.jsx(y, {
        at: [-.6, .55, 1.3],
        children: i.works ? "较活泼金属置换较不活泼金属" : "同金属或活动性不足 · 无所示置换"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换金属片",
      onClick: () => o("metal", (e.metal + 1) % 4)
    }), t.jsx(Ps, {
      release: a,
      label: "浸入并观察"
    })]
  });
}
const Scene = props => j.createElement(qM, {
  ...props,
  kind: "chem-metal-activity"
});

export { Scene };
export default Scene;
