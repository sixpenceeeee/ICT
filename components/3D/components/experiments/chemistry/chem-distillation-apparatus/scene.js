// 3D 交互场景组件：蒸馏装置中的冷凝与测温 (chem-distillation-apparatus)
import { $i, Dt, Ge, I, Oa, Pe, R, U, bM, d0, de, dt, g5, j, su, t, tt, v5, vM, wt, x0, y, y5, ye } from "../../../_shared/runtime.js";

function kM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => d0(e, s.current),
    i = () => y5(e, s.current),
    l = n(),
    c = [-.9, 2.8, 0],
    d = [1.6, 1.8, 0],
    u = new I(...d).sub(new I(...c)).normalize(),
    h = new I(...c).distanceTo(new I(...d)),
    m = (v, M) => [c[0] + u.x * v, c[1] + u.y * v, M],
    f = m(.25, -.55),
    x = m(h - .25, .55),
    p = .58,
    g = v5(p),
    b = [.52, 2.8, 3.25][e.thermometer];
  return t.jsxs(Dt, {
    width: 10.2,
    depth: 3.9,
    children: [t.jsx(x0, {
      at: [-2.7, 0, 0],
      on: e.heat === 1 && l.progress > 0 && l.progress < 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(g5, {
      at: [-2.7, .4, 0],
      fill: () => i().source
    }), t.jsx(Pe, {
      at: [-2.7, 2.95, 0],
      radius: .16,
      height: .9
    }), t.jsx(dt, {
      at: [-2.7, 3.4, 0],
      radius: .16
    }), t.jsx(vM, {
      x: -2.7,
      sensor: b
    }), t.jsx(ye, {
      points: [[-2.7, 2.8, 0], [-1.8, 2.8, 0], c]
    }), t.jsx(bM, {
      from: c,
      to: d,
      cooling: e.cool === 1
    }), t.jsx(ye, {
      points: [d, [2, 1.64, 0], [2.6, 1.4, 0], [2.6, 1.05, 0]]
    }), t.jsx(Pe, {
      at: [2.6, .5, 0],
      radius: p + .035,
      height: 1
    }), t.jsx("group", {
      position: [2.6, .04, 0],
      children: t.jsx(tt, {
        radius: p,
        height: g,
        fill: () => i().receiver
      })
    }), t.jsx(Oa, {
      at: [2.6, .04, 0],
      radius: p + .035,
      height: g,
      capacity: 100
    }), t.jsx(ye, {
      points: [x, [x[0], x[1], .85], [3.7, .55, .85]],
      color: "#6d97ae",
      radius: .055
    }), t.jsx(R, {
      at: [3.7, .3, .85],
      size: [.55, .6, .65],
      color: "#4a686f"
    }), t.jsx(ye, {
      points: [f, [f[0], f[1], -.85], [.2, .8, -1.1]],
      color: "#8fa4a9",
      radius: .055
    }), t.jsx(ye, {
      points: [[.2, .8, -1.1], [.2, .2, -1.1]],
      radius: .055
    }), t.jsx(R, {
      at: [.2, .07, -1.1],
      size: [.65, .14, .55],
      color: "#485b61"
    }), t.jsxs("mesh", {
      position: [.2, .15, -1.1],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("circleGeometry", {
        args: [.14, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#1b252a"
      })]
    }), t.jsx(su, {
      time: s,
      from: c,
      to: d,
      active: () => n().valid && n().active
    }), t.jsx(su, {
      time: s,
      from: [2.6, 1.05, 0],
      to: [2.6, .04 + g * i().receiver, 0],
      active: () => n().valid && n().active,
      count: 3
    }), t.jsx(wt, {
      time: s,
      base: [-2.7, .5, 0],
      height: .3,
      radius: .35,
      active: () => n().active
    }), t.jsx(Ge, {
      x: -3.9,
      height: 3.8,
      clampAt: 2.15,
      arm: 1.2
    }), t.jsx(Ge, {
      x: .5,
      height: 3.5,
      clampAt: 2.3,
      arm: 0
    }), t.jsx(Ge, {
      x: 3.6,
      height: 2,
      clampAt: .7,
      arm: -1
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-2.7, 4.65, 0],
        children: ["感温端：", ["源液中", "蒸气出口", "过高"][e.thermometer]]
      }), t.jsx(y, {
        at: [-.3, 3.9, 0],
        children: "Liebig冷凝器 · 内管走蒸气与馏液"
      }), t.jsx(y, {
        at: [3.65, 1.2, 1.1],
        children: "低口进冷水"
      }), t.jsx(y, {
        at: [.2, 1.3, -1.1],
        children: "高口出水 → 排水"
      }), t.jsx(y, {
        at: [2.6, .65, 1.1],
        children: "敞口接收瓶 · 馏液"
      }), t.jsx(de, {
        from: [1.25, 1.95, .25],
        to: [-.55, 2.67, .25],
        color: "#7aadc6"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.5],
      label: "移动温度计感温端",
      onClick: () => o("thermometer", (e.thermometer + 1) % 3)
    }), t.jsx($i, {
      release: a,
      label: "通冷却水再加热"
    })]
  });
}
const Scene = props => j.createElement(kM, {
  ...props,
  kind: "chem-distillation-apparatus"
});

export { Scene };
export default Scene;
