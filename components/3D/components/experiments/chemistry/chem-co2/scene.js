// 3D 交互场景组件：二氧化碳的实验室制取与性质 (chem-co2)
import { Li, Pe, Pn, Ta, U, Xo, dt, ko, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { Ph } from "./model.js";

function s7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Ph(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 9.2,
    children: [t.jsx(Xo, {
      at: [-2.5, 0, 0],
      fill: .35,
      onClick: a
    }), t.jsx(dt, {
      at: [-2.5, 1.88, 0],
      radius: .25
    }), t.jsx("group", {
      position: [-2.5, .1, 0],
      scale: Math.max(.001, i.solidLeft / e.mass),
      children: Array.from({
        length: 7
      }, (l, c) => t.jsxs("mesh", {
        position: [Math.sin(c * 2.4) * .31, .08, Math.cos(c * 2.4) * .3],
        rotation: [c, .4 * c, 0],
        children: [t.jsx("dodecahedronGeometry", {
          args: [.13, 0]
        }), t.jsx("meshStandardMaterial", {
          color: "#dddaca",
          roughness: .8
        })]
      }, c))
    }), t.jsx(Pn, {
      at: [-2.66, 2.35, 0],
      onClick: a
    }), t.jsx(ye, {
      points: [[-2.66, 2.09, 0], [-2.66, 1.84, 0], [-2.66, .27, 0]],
      radius: .025
    }), t.jsx(wt, {
      time: s,
      base: [-2.5, .2, 0],
      radius: .3,
      height: .45,
      active: () => n().progress > 0 && n().progress < 1
    }), e.route === 0 ? t.jsxs(t.Fragment, {
      children: [t.jsx(ye, {
        points: [[-2.36, 1.8, 0], [-2.36, 2.15, 0], [-.3, 2.15, 0], [.34, 1.02, 0]]
      }), t.jsx(Li, {
        at: [.5, 1.02, 0],
        volume: () => n().volume,
        capacity: 300
      })]
    }) : t.jsxs(t.Fragment, {
      children: [t.jsx(ye, {
        points: [[-2.36, 1.8, 0], [-2.36, 2.15, 0], [1.3, 2.15, 0], [1.3, .25, 0]]
      }), t.jsx(Pe, {
        at: [1.45, 1, 0],
        radius: .62,
        height: 2
      }), t.jsx("group", {
        position: [1.45, .04, 0],
        children: t.jsx(tt, {
          radius: .58,
          height: 1.25,
          fill: 1,
          color: i.carbonate > 1e-8 ? "#d4ded6" : "#a9c9cf"
        })
      }), t.jsx(wt, {
        time: s,
        base: [1.3, .25, 0],
        height: 1,
        radius: .08,
        active: () => n().progress > 0 && n().progress < 1
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.5, 3.6, 0],
        children: "CaCO₃ + 稀盐酸"
      }), t.jsx(y, {
        at: [1.65, 2.8, 0],
        children: e.route === 0 ? "可自由移动活塞 · 300 mL 气体注射器" : "200 mL 石灰水 · 含 Ca(OH)₂ 3 mmol"
      })]
    }), t.jsx(U, {
      at: [-1.6, .08, 1.35],
      label: "切换收集 / 检验",
      onClick: () => o("route", 1 - e.route)
    }), t.jsx(Ta, {
      release: a,
      label: "加入酸并观察",
      x: 1.4
    })]
  });
}
const Scene = s7;

export { Scene };
export default Scene;
