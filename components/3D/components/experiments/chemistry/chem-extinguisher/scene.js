// 3D 交互场景组件：简易灭火器的设计与制作 (chem-extinguisher)
import { Ar, Mt, Nt, R, Ta, U, Xo, dt, ko, t, wt, y, ye } from "../../../_shared/runtime.js";
import { Ah } from "./model.js";

function o7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Ah(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 8.3,
    children: [t.jsx(Xo, {
      at: [-2.4, 0, 0],
      fill: e.acid === 1 ? .35 : 0,
      onClick: a
    }), t.jsx(dt, {
      at: [-2.4, 1.88, 0],
      radius: .25
    }), e.bicarbonate === 1 && t.jsx("group", {
      visible: e.acid !== 1 || i.progress < 1,
      position: [-2.4, .06, 0],
      scale: [1, .15 * (e.acid === 1 ? Math.max(.001, 1 - i.progress) : 1), 1],
      children: t.jsx(Nt, {
        radius: .38,
        color: "#e3decf"
      })
    }), t.jsx(wt, {
      time: s,
      base: [-2.4, .16, 0],
      height: .5,
      radius: .4,
      count: 45,
      active: () => n().flow
    }), t.jsx(ye, {
      points: [[-2.4, 1.84, 0], [-2.4, 2.2, 0], [-.3, 2.2, 0], [.8, e.aim === 1 ? 1.2 : 2.6, 0]],
      radius: .065,
      color: "#849c9c"
    }), [0, 1].map(l => t.jsxs("group", {
      position: [1.45 + l, .1 + l * .5, 0],
      children: [t.jsx(R, {
        at: [0, -(.1 + l * .5) / 2, 0],
        size: [.8, .1 + l * .5, .85],
        color: "#485962"
      }), t.jsxs("mesh", {
        position: [0, .3, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.11, .11, .6, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#d9ceb1",
          roughness: .65
        })]
      }), t.jsx(Ar, {
        at: [0, .61, 0],
        time: s,
        size: .7,
        on: () => !n().extinguished
      })]
    }, l)), i.flow && r && t.jsx(y, {
      at: [.1, 2.6, .2],
      children: "无色 CO₂ · 导向路径为辅助示意"
    }), t.jsx(Mt, {
      at: [-3.4, 0, -.4],
      text: "NaHCO₃",
      color: "#c5c6b7",
      onClick: () => o("bicarbonate", 1 - e.bicarbonate)
    }), r && t.jsx(y, {
      at: [-2.4, 3, 0],
      children: "小苏打 / 醋酸 · 产气灭烛演示"
    }), t.jsx(U, {
      at: [-1.4, .08, 1.35],
      label: "导向 / 偏离烛焰",
      onClick: () => o("aim", 1 - e.aim)
    }), t.jsx(Ta, {
      release: a,
      label: "混合后观察灭烛"
    })]
  });
}
const Scene = o7;

export { Scene };
export default Scene;
