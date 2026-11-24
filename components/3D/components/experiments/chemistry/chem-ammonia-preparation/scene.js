// 3D 交互场景组件：制备氨气并检验其性质 (chem-ammonia-preparation)
import { Dt, Ge, Nt, Pe, Ps, Qc, R, U, dt, f0, j, t, y, ye } from "../../../_shared/runtime.js";
import { P5 } from "./model.js";

function DM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => P5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 9.3,
    children: [t.jsxs("group", {
      position: [-2.7, 1.4, 0],
      rotation: [0, 0, -Math.PI / 2 - .08],
      children: [t.jsx(Pe, {
        at: [0, .6, 0],
        radius: .3,
        height: 2
      }), t.jsx(dt, {
        at: [0, 1.6, 0],
        radius: .3
      }), e.reagents === 1 && t.jsx("group", {
        rotation: [0, 0, Math.PI / 2 + .08],
        position: [0, -.1, 0],
        children: t.jsx(Nt, {
          radius: .23,
          amount: .4,
          color: "#dfded0"
        })
      })]
    }), t.jsx(Ge, {
      x: -3.8,
      height: 3.1,
      clampAt: 1.5,
      arm: 1.1
    }), t.jsx(f0, {
      at: [-2.6, 0, 0],
      time: s,
      on: e.heat === 1 && i.progress > 0 && i.progress < 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(ye, {
      points: [[-1.1, 1.27, 0], [-.7, 1.27, 0], [-.5, .3, 0], [.25, .3, 0], [.25, 2.15, 0], [1.3, 2.15, 0], [1.3, 2.75, 0], [2.5, 2.75, 0]]
    }), t.jsx(Pe, {
      at: [0, 1.2, 0],
      radius: .4,
      height: 2
    }), t.jsx(dt, {
      at: [0, .2, 0],
      radius: .4
    }), t.jsx(dt, {
      at: [0, 2.2, 0],
      radius: .4
    }), e.dryer === 1 && Array.from({
      length: 12
    }, (l, c) => t.jsx(Qc, {
      at: [(c % 2 - .5) * .32, .5 + Math.floor(c / 2) * .22, (c % 3 - 1) * .12],
      scale: .6
    }, c)), t.jsx(Pe, {
      at: [2.5, 1.6, 0],
      height: 2.8,
      radius: .6,
      closedTop: !0
    }), t.jsx(Ge, {
      x: 3.6,
      height: 3.5,
      clampAt: 2.6,
      arm: -1.1
    }), t.jsx(R, {
      at: [2.5, .15, .68],
      size: [.65, .08, .3],
      color: i.blue ? "#6e9ed2" : "#b97677"
    }), t.jsx(ye, {
      points: [[3, .5, 0], [3.3, .2, 0], [3.5, .3, 0]]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.5, 3.45, 0],
        children: "NH₄Cl + Ca(OH)₂ · 口略向下"
      }), t.jsx(y, {
        at: [0, 2.8, 0],
        children: e.dryer ? "CaO 干燥" : "空管 · 不干燥"
      }), t.jsx(y, {
        at: [2.5, 3.7, 0],
        children: "NH₃ 无色 · 倒置排空气"
      }), t.jsxs(y, {
        at: [2.5, .75, 1.3],
        children: [e.wet ? "湿润" : "干燥", "红石蕊"]
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "湿润 / 干燥石蕊",
      onClick: () => o("wet", 1 - e.wet)
    }), t.jsx(Ps, {
      release: a,
      label: "加热制氨"
    })]
  });
}
const Scene = props => j.createElement(DM, {
  ...props,
  kind: "chem-ammonia-preparation"
});

export { Scene };
export default Scene;
