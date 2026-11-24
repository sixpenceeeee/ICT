// 3D 交互场景组件：氢氧化钙变质的探究 (chem-lime-aging)
import { Li, Nt, Ta, U, Xo, dt, ko, t, wt, y, ye } from "../../../_shared/runtime.js";
import { _h } from "./model.js";

function l7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => _h(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 9.4,
    children: [[-2.8, -.8].map((l, c) => t.jsxs("group", {
      children: [t.jsx(Xo, {
        at: [l, 0, 0],
        fill: e.acid === 1 ? .35 : 0,
        onClick: a
      }), t.jsx("group", {
        visible: e.acid !== 1 || i.progress < 1,
        position: [l, .06, 0],
        scale: [1, Math.max(.001, e.acid === 1 ? 1 - i.progress : 1), 1],
        children: t.jsx(Nt, {
          radius: .4,
          color: "#d7d8c7",
          amount: .3
        })
      }), t.jsx(wt, {
        time: s,
        base: [l, .12, 0],
        radius: .28,
        height: .5,
        count: 38,
        active: () => c === 1 && e.acid === 1 && e.carbonation > 0 && n().progress > 0 && n().progress < 1
      }), r && t.jsx(y, {
        at: [l, c === 0 ? 3 : 2.45, 0],
        children: c === 0 ? "同当量新鲜对照 · 不出 CO₂" : `待检试样 · 碳酸化 ${e.carbonation}%`
      })]
    }, l)), t.jsx(dt, {
      at: [-.8, 1.88, 0],
      radius: .25
    }), t.jsx(ye, {
      points: [[-.8, 1.8, 0], [-.8, 2.15, 0], [.5, 2.15, 0], [1.04, 1.02, 0]]
    }), t.jsx(Li, {
      at: [1.2, 1.02, 0],
      volume: () => n().volume,
      capacity: 100
    }), r && t.jsx(y, {
      at: [2.5, 2.5, 0],
      children: "足量稀盐酸 · CO₂ 理论干气量"
    }), t.jsx(U, {
      at: [-1.3, .08, 1.35],
      label: "加入 / 不加稀盐酸",
      onClick: () => o("acid", 1 - e.acid)
    }), t.jsx(Ta, {
      release: a,
      label: "比较两份试样",
      x: 2
    })]
  });
}
const Scene = l7;

export { Scene };
export default Scene;
