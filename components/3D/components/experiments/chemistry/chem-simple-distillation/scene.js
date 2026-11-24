// 3D 交互场景组件：用简易装置制取蒸馏水 (chem-simple-distillation)
import { $i, Dt, Ge, Oa, Pe, U, d0, de, dt, g5, j, su, t, tt, v5, wt, x0, y, y5, ye } from "../../../_shared/runtime.js";

function PM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => d0(e, s.current),
    i = () => y5(e, s.current),
    l = n(),
    c = .36,
    d = v5(c);
  return t.jsxs(Dt, {
    width: 9.1,
    children: [t.jsx(x0, {
      at: [-2.6, 0, 0],
      on: e.heat === 1 && l.progress > 0 && l.progress < 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(g5, {
      at: [-2.6, .4, 0],
      fill: () => i().source
    }), t.jsx(dt, {
      at: [-2.6, 2.5, 0],
      radius: .2
    }), t.jsx(ye, {
      points: [[-2.6, 2.45, 0], [-2.6, 2.95, 0], [-1.7, 3.15, 0], [1.7, 3.15, 0], [1.7, 2.05, 0]]
    }), t.jsx(Pe, {
      at: [1.7, .9, 0],
      radius: 1,
      height: 1.8
    }), t.jsx("group", {
      position: [1.7, .04, 0],
      children: t.jsx(tt, {
        radius: .95,
        height: 1.7,
        fill: e.cool === 1 ? .8 : 0,
        color: "#8bafb8"
      })
    }), t.jsx(Pe, {
      at: [1.7, .18 + d / 2, 0],
      radius: c + .025,
      height: d
    }), t.jsx("group", {
      position: [1.7, .2, 0],
      children: t.jsx(tt, {
        radius: c,
        height: d,
        fill: () => i().receiver
      })
    }), t.jsx(Oa, {
      at: [1.7, .2, 0],
      radius: c + .025,
      height: d,
      capacity: 100
    }), t.jsx(su, {
      time: s,
      from: [1.7, 2.05, 0],
      to: [1.7, .2 + d * i().receiver, 0],
      active: () => n().valid && n().active
    }), t.jsx(wt, {
      time: s,
      base: [-2.6, .5, 0],
      height: .3,
      radius: .35,
      active: () => n().active
    }), t.jsx(Ge, {
      x: -3.8,
      height: 3.6,
      clampAt: 2.1,
      arm: 1.2
    }), t.jsx(Ge, {
      x: 3,
      height: 3.6,
      clampAt: 2.3,
      arm: -1.3
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.6, 3.9, 0],
        children: "源瓶：水 / 非挥发NaCl · 沸石"
      }), t.jsx(y, {
        at: [1.8, 4.1, 0],
        children: "冷浴接收 · 试管口与大气相通"
      }), t.jsx(y, {
        at: [1.7, .5, 1.3],
        children: e.cool ? "冷水浴工作" : "未启用冷却 · 不求实际收率"
      }), t.jsx(de, {
        from: [-1.4, 3.15, 0],
        to: [.5, 3.15, 0],
        color: "#c6a16b"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "启用 / 停用冷浴",
      onClick: () => o("cool", 1 - e.cool)
    }), t.jsx($i, {
      release: a,
      label: "先冷却后加热"
    })]
  });
}
const Scene = props => j.createElement(PM, {
  ...props,
  kind: "chem-simple-distillation"
});

export { Scene };
export default Scene;
