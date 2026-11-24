// 3D 交互场景组件：加热氯酸钾制取氧气 (chem-chlorate-oxygen)
import { Dt, Ge, Li, Mt, Nt, Pe, Ps, U, dt, f0, j, t, y, ye } from "../../../_shared/runtime.js";
import { O5 } from "./model.js";

function YM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => O5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 9.2,
    children: [t.jsxs("group", {
      position: [-2.8, 1.4, 0],
      rotation: [0, 0, -Math.PI / 2 - .06],
      children: [t.jsx(Pe, {
        at: [0, .65, 0],
        radius: .29,
        height: 2
      }), t.jsx(dt, {
        at: [0, 1.65, 0],
        radius: .29
      }), t.jsx("group", {
        position: [.15, .1, 0],
        rotation: [0, 0, Math.PI / 2 + .06],
        children: t.jsx(Nt, {
          color: e.catalyst ? "#66685d" : "#deded1",
          radius: .24,
          amount: .4
        })
      })]
    }), t.jsx(Ge, {
      x: -3.8,
      height: 2.7,
      clampAt: 1.4,
      arm: 1
    }), t.jsx(f0, {
      at: [-2.7, 0, 0],
      time: s,
      on: e.heat === 1 && i.progress > 0 && i.progress < 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(ye, {
      points: [[-1.15, 1.3, 0], [-.7, 1.3, 0], [-.7, 2, 0], [.4, 2, 0], [.84, 1.02, 0]]
    }), t.jsx(Li, {
      at: [1, 1.02, 0],
      volume: () => n().volume,
      capacity: 250
    }), t.jsx(Mt, {
      at: [-.2, 0, -.9],
      text: "MnO₂",
      color: "#4a514b",
      onClick: () => o("catalyst", 1 - e.catalyst)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-2.5, 3.3, 0],
        children: ["KClO₃ → KCl + O₂ · ", e.catalyst ? "MnO₂催化" : "无催化，充分加热"]
      }), t.jsx(y, {
        at: [1.9, 2.65, 0],
        children: "250 mL自由活塞 · 理论干气"
      }), t.jsx(y, {
        at: [.1, 1.6, -.8],
        children: "催化剂不计入消耗"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "有 / 无催化剂",
      onClick: () => o("catalyst", 1 - e.catalyst)
    }), t.jsx(Ps, {
      release: a,
      label: "加热并收集O₂"
    })]
  });
}
const Scene = props => j.createElement(YM, {
  ...props,
  kind: "chem-chlorate-oxygen"
});

export { Scene };
export default Scene;
