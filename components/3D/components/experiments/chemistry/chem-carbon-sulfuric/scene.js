// 3D 交互场景组件：碳与浓硫酸反应的产物检验 (chem-carbon-sulfuric)
import { Dt, Ge, Mt, Nt, Pe, Ps, U, Xo, dt, f0, j, k, t, wt, y, ye } from "../../../_shared/runtime.js";
import { w5 } from "./model.js";

function zM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => w5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 8.9,
    children: [t.jsx(f0, {
      at: [-2.4, 0, 0],
      time: s,
      on: e.heat === 1 && i.progress > 0 && i.progress < 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsxs("group", {
      position: [-2.4, 1.35, 0],
      children: [t.jsx(Xo, {
        fill: .3,
        color: "#c9c2a3",
        onClick: a
      }), i.carbonLeft > 1e-8 && t.jsx(Nt, {
        at: [0, .08, 0],
        color: "#27292b",
        radius: .35,
        amount: i.carbonLeft / .12
      }), t.jsx(dt, {
        at: [0, 1.88, 0],
        radius: .25
      }), t.jsx(wt, {
        time: s,
        base: [0, .15, 0],
        height: .4,
        radius: .3,
        active: () => n().extent > 0 && n().progress < 1
      })]
    }), t.jsx(Ge, {
      x: -3.5,
      height: 3.8,
      clampAt: 2.8,
      arm: 1.1
    }), t.jsx(k, {
      from: [-3.5, 1.3, -.7],
      to: [-1.3, 1.3, 0],
      radius: .03
    }), t.jsx(ye, {
      points: [[-2.4, 3.2, 0], [-2.4, 3.6, 0], [-.5, 3.6, 0], [-.5, 1.4, 0], [.7, 1.4, 0], [1.7, .15, 0]]
    }), t.jsx(Pe, {
      at: [-.5, 2.2, 0],
      height: 1.7,
      radius: .18
    }), t.jsx(Ge, {
      x: .3,
      height: 3.1,
      clampAt: 2.9,
      arm: -.8
    }), t.jsx(Xo, {
      at: [1.7, 0, 0],
      fill: .65
    }), t.jsx(dt, {
      at: [1.7, 1.88, 0],
      radius: .25
    }), t.jsx(ye, {
      points: [[1.85, 1.8, 0], [2.3, 2.2, 0], [3.3, 2.2, 0]]
    }), t.jsx(wt, {
      time: s,
      base: [1.7, .15, 0],
      height: .7,
      radius: .35,
      active: () => n().extent > 0 && n().progress < 1
    }), t.jsx(Mt, {
      at: [3, 0, -.5],
      text: "NaOH",
      color: "#607775"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-2.4, 4.15, 0],
        children: [e.concentrated ? "浓硫酸足量" : "稀酸对照", " · 黑色碳"]
      }), t.jsx(y, {
        at: [-.35, 3.15, .2],
        children: "冷却段 · 气体无色"
      }), t.jsx(y, {
        at: [2, 2.8, 0],
        children: "足量碱液吸收 CO₂ / SO₂"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "浓酸 / 稀酸",
      onClick: () => o("concentrated", 1 - e.concentrated)
    }), t.jsx(Ps, {
      release: a,
      label: "加热并观察"
    })]
  });
}
const Scene = props => j.createElement(zM, {
  ...props,
  kind: "chem-carbon-sulfuric"
});

export { Scene };
export default Scene;
