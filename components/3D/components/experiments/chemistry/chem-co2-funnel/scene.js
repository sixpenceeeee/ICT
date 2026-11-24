// 3D 交互场景组件：长颈漏斗制取二氧化碳的液封条件 (chem-co2-funnel)
import { Dt, Ge, Kc, Nt, Pe, Ps, U, Xo, ae, de, dt, j, t, wt, y, ye } from "../../../_shared/runtime.js";
import { E5 } from "./model.js";

function WM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => E5(e, s.current),
    i = n(),
    l = e.depth === 1 ? .25 : 1.1;
  return t.jsxs(Dt, {
    width: 8.8,
    children: [t.jsx(Xo, {
      at: [-2, 0, 0],
      fill: e.acid === 1 ? .5 : 0
    }), t.jsx(dt, {
      at: [-2, 1.88, 0],
      radius: .25
    }), t.jsx(Nt, {
      at: [-2, .07, 0],
      radius: .4,
      amount: .3,
      color: "#cbc9ba"
    }), t.jsxs("group", {
      onClick: Kc(() => o("depth", 1 - e.depth)),
      children: [t.jsx(ye, {
        points: [[-2.12, l, 0], [-2.12, 2.6, 0], [-2.12, 3.05, 0]],
        radius: .045
      }), t.jsxs("mesh", {
        position: [-2.12, 3.28, 0],
        renderOrder: 5,
        children: [t.jsx("cylinderGeometry", {
          args: [.35, .06, .45, 48, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#bbd5d6",
          transparent: !0,
          opacity: .35,
          side: ae
        })]
      }), t.jsxs("mesh", {
        position: [-2.12, 3.51, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("torusGeometry", {
          args: [.35, .02, 8, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#bbd5d6"
        })]
      })]
    }), t.jsx(ye, {
      points: [[-1.9, 1.55, 0], [-1.9, 2.15, 0], [1.6, 2.15, 0], [1.6, .15, 0]]
    }), t.jsx(Pe, {
      at: [1.6, 1.3, 0],
      radius: .6,
      height: 2.6
    }), t.jsx(ye, {
      points: [[1.85, 2.5, 0], [2.1, 2.9, 0], [3, 2.9, 0]]
    }), t.jsx(Ge, {
      x: -.6,
      height: 3.1,
      clampAt: 2.2,
      arm: -1.4
    }), t.jsx(Ge, {
      x: 2.7,
      height: 3.6,
      clampAt: 2.2,
      arm: -1.1
    }), t.jsx(wt, {
      time: s,
      base: [-2, .18, 0],
      height: .45,
      radius: .3,
      active: () => n().gas && n().progress > 0 && n().progress < 1
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2, 4.1, 0],
        children: "点击漏斗切换管口位置"
      }), t.jsx(y, {
        at: [-2, .95, 1],
        children: e.depth ? "下端浸液 · 液封" : "下端露液 · 漏气通路"
      }), t.jsx(y, {
        at: [1.7, 3.6, 0],
        children: "CO₂向上排空气 · 气体无色"
      }), i.progress > 0 && i.gas && (i.works ? t.jsx(de, {
        from: [-.5, 2.15, .05],
        to: [.8, 2.15, .05]
      }) : e.depth ? t.jsx(y, {
        at: [-.7, 2.9, 0],
        children: "塞口漏气"
      }) : t.jsx(de, {
        from: [-2.1, 2.1, .05],
        to: [-2.1, 3.2, .05]
      }))]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "密封 / 漏气",
      onClick: () => o("sealed", 1 - e.sealed)
    }), t.jsx(Ps, {
      release: a,
      label: "加入稀盐酸"
    })]
  });
}
const Scene = props => j.createElement(WM, {
  ...props,
  kind: "chem-co2-funnel"
});

export { Scene };
export default Scene;
