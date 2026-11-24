// 3D 交互场景组件：浓硫酸的稀释 (chem-sulfuric-dilution)
import { Dt, Ge, Mt, Pe, Ps, U, bn, j, k, oe, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { A5 } from "./model.js";

function UM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => A5(e, s.current),
    i = n(),
    l = j.useRef(null);
  return oe(() => {
    l.current && (l.current.rotation.y = e.stir === 1 ? s.current * 3 : 0);
  }), t.jsxs(Dt, {
    width: 7.8,
    children: [t.jsx(bn, {
      x: -.6,
      fill: () => .34 + .26 * n().transfer,
      color: "#a6c1c6"
    }), t.jsx("group", {
      position: [-.6, .08, 0],
      children: t.jsxs("mesh", {
        position: [0, .45, .08],
        scale: [.95, e.stir === 1 ? .7 : .3, .95],
        visible: i.progress > 0,
        children: [t.jsx("sphereGeometry", {
          args: [.55, 32, 24]
        }), t.jsx("meshBasicMaterial", {
          color: i.correct ? "#c9b58b" : "#d67f4e",
          transparent: !0,
          opacity: .16,
          depthWrite: !1
        })]
      })
    }), t.jsx("group", {
      ref: l,
      position: [-.6, 0, 0],
      children: t.jsx(k, {
        from: [.25, .2, 0],
        to: [.25, 2.7, 0],
        radius: .035,
        color: "#b7ced0"
      })
    }), t.jsx(Ge, {
      x: -1.8,
      height: 3.7,
      clampAt: 3.1,
      arm: 1.2
    }), t.jsx(Pe, {
      at: [-.6, 3, 0],
      radius: .25,
      height: 1.4
    }), t.jsx("group", {
      position: [-.6, 2.33, 0],
      children: t.jsx(tt, {
        radius: .21,
        height: 1.3,
        fill: () => .9 * (1 - n().transfer)
      })
    }), t.jsx(ye, {
      points: [[-.6, 2.3, 0], [-.6, 2.05, 0], [-.1, 1.6, 0]],
      radius: .025
    }), t.jsx(wt, {
      time: s,
      base: [-.25, 1.55, 0],
      height: .35,
      radius: .02,
      color: "#bfd7d9",
      active: () => n().progress > 0 && n().progress < .8,
      kind: "crystals"
    }), t.jsx(Mt, {
      at: [1.8, 0, 0],
      text: e.order === 0 ? "H₂SO₄" : "H₂O",
      color: "#637e7f",
      onClick: () => o("order", 1 - e.order)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.6, 4.1, 0],
        children: ["加入：", e.order === 0 ? "浓硫酸" : "水（错误顺序）"]
      }), t.jsxs(y, {
        at: [-.6, 1.1, 1.1],
        children: ["杯中：", e.order === 0 ? "较多水" : "浓硫酸", " · 热区仅为示意"]
      }), t.jsxs(y, {
        at: [1.9, 2.5, 0],
        children: [e.stir ? "持续搅拌" : "未搅拌", " · ", e.slow ? "缓慢加入" : "加入过快"]
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "搅拌 / 停止搅拌",
      onClick: () => o("stir", 1 - e.stir)
    }), t.jsx(Ps, {
      release: a,
      label: "观察加液与放热"
    })]
  });
}
const Scene = props => j.createElement(UM, {
  ...props,
  kind: "chem-sulfuric-dilution"
});

export { Scene };
export default Scene;
