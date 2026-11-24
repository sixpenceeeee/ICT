// 3D 交互场景组件：锌与稀硫酸反应形成压差喷泉 (chem-zinc-fountain)
import { Dt, Ge, Mt, Pe, Ps, Qc, U, de, dt, j, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { M5 } from "./model.js";

function TM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => M5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 7.8,
    children: [t.jsx(Pe, {
      at: [-1.15, 1, 0],
      height: 2,
      radius: .72
    }), t.jsx("group", {
      position: [-1.15, .04, 0],
      children: t.jsx(tt, {
        radius: .68,
        height: 1.88,
        fill: () => e.acid === 1 ? .6 - n().fill * .65 : 0,
        color: "#b0a4ba"
      })
    }), t.jsx(dt, {
      at: [-1.15, 2, 0],
      radius: .71,
      onClick: () => o("sealed", 1 - e.sealed)
    }), [0, 1, 2].map(l => t.jsx(Qc, {
      at: [-1.4 + l * .22, .17, .08 * (l % 2)],
      visible: e.zinc === 1,
      scale: 1 - .4 * i.progress
    }, l)), t.jsx(ye, {
      points: [[-1.15, .15, 0], [-1.15, 2, 0], [-.7, 2.3, 0], [1.4, 2.3, 0], [1.4, 3.25, 0]]
    }), t.jsx(Pe, {
      at: [1.4, 2.95, 0],
      radius: .72,
      height: 1.5
    }), t.jsx("group", {
      position: [1.4, 2.24, 0],
      children: t.jsx(tt, {
        radius: .68,
        height: 1.42,
        fill: () => n().fill * (1.88 * .65 / 1.42),
        color: "#b0a4ba"
      })
    }), t.jsx(Ge, {
      x: 2.6,
      height: 4.2,
      clampAt: 2.7,
      arm: -1.2
    }), t.jsx(wt, {
      time: s,
      base: [-1.15, .2, 0],
      height: .7,
      radius: .35,
      active: () => n().gas && n().progress > 0 && n().progress < 1
    }), t.jsx(wt, {
      time: s,
      base: [1.4, 3.25, 0],
      height: .4,
      radius: .15,
      color: "#bdb2c8",
      active: () => n().jet
    }), i.jet && [-1, 1].map(l => t.jsx(ye, {
      points: [[1.4, 3.25, 0], [1.4 + l * .12, 3.7, 0], [1.4 + l * .4, 3.2, 0], [1.4 + l * .45, 2.6, 0]],
      radius: .02
    }, l)), t.jsx(Mt, {
      at: [-2.9, 0, 0],
      text: "Zn",
      onClick: () => o("zinc", 1 - e.zinc)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.2, 3.45, 0],
        children: "产H₂增压 · 下瓶液面下降"
      }), t.jsx(y, {
        at: [1.6, 4.4, 0],
        children: "上瓶敞口 · 向外喷入"
      }), t.jsx(de, {
        from: [-.6, 2.35, .1],
        to: [.65, 2.35, .1]
      })]
    }), t.jsx(U, {
      at: [-1.65, .08, 1.4],
      label: "加入 / 移除稀酸",
      onClick: () => o("acid", 1 - e.acid)
    }), t.jsx(Ps, {
      release: a,
      label: "观察正压喷泉"
    })]
  });
}
const Scene = props => j.createElement(TM, {
  ...props,
  kind: "chem-zinc-fountain"
});

export { Scene };
export default Scene;
