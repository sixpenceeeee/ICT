// 3D 交互场景组件：制取氢气并用排水法收集 (chem-hydrogen-water)
import { Dt, Kc, Mt, Ps, Qc, U, Wj, Xo, dt, j, t, wt, y, ye } from "../../../_shared/runtime.js";
import { _5 } from "./model.js";

function VM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => _5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 9.1,
    children: [t.jsx(Xo, {
      at: [-2.4, 0, 0],
      fill: .45
    }), t.jsx(dt, {
      at: [-2.4, 1.88, 0],
      radius: .25
    }), Array.from({
      length: 5
    }, (l, c) => t.jsx(Qc, {
      at: [-2.7 + c % 3 * .26, .15, Math.floor(c / 3) * .25 - .12],
      visible: i.zincLeft > 1e-9,
      scale: Math.cbrt(Math.max(0, i.zincLeft / e.zinc)) * .8
    }, c)), t.jsx(wt, {
      time: s,
      base: [-2.4, .17, 0],
      height: .5,
      radius: .3,
      active: () => n().progress > 0 && n().progress < 1
    }), t.jsx(ye, {
      points: [[-2.4, 1.8, 0], [-2.4, 2.2, 0], [-.25, 2.2, 0]]
    }), e.purge === 1 ? t.jsx(ye, {
      points: [[-.25, 2.2, 0], [-.25, .2, 0], [1.5, .2, 0], [1.5, .65, 0]]
    }) : t.jsx(ye, {
      points: [[-.25, 2.2, 0], [0, 2.45, 0], [.35, 2.45, 0]]
    }), t.jsxs("mesh", {
      position: [-.25, 2.2, 0],
      onClick: Kc(() => o("purge", 1 - e.purge)),
      children: [t.jsx("sphereGeometry", {
        args: [.09, 20, 16]
      }), t.jsx("meshStandardMaterial", {
        color: e.purge ? "#709f8d" : "#bc8768",
        metalness: .6,
        roughness: .3
      })]
    }), t.jsx(Wj, {
      x: 1.5,
      volume: () => n().collected,
      time: s,
      active: () => e.purge === 1 && n().progress > 0 && n().progress < 1
    }), t.jsx(Mt, {
      at: [-3.6, 0, -.2],
      text: "Zn",
      color: "#6c8185"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.4, 3.25, 0],
        children: "Zn + 稀H₂SO₄"
      }), t.jsx(y, {
        at: [1.7, 3.7, 0],
        children: "200 mL · 倒置排水集气"
      }), t.jsx(y, {
        at: [.4, .35, 1.4],
        children: e.purge ? "已排空气 · 理论干气等效液位" : "未排空气 · 导管暂不接入集气瓶"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "排空气 / 未排空气",
      onClick: () => o("purge", 1 - e.purge)
    }), t.jsx(Ps, {
      release: a,
      label: "开始制氢收集"
    })]
  });
}
const Scene = props => j.createElement(VM, {
  ...props,
  kind: "chem-hydrogen-water"
});

export { Scene };
export default Scene;
