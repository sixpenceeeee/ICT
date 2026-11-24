// 3D 交互场景组件：探究加速度与物体受力、物体质量的关系 (high-phys-newton)
import { $r, Br, Co, Gi, J, Le, Po, Rs, Ts, de, hc, oh, t, un, y } from "../../../_shared/runtime.js";
import { zd } from "./model.js";

function gb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = zd(e.force, e.mass, e.progress),
    n = -2.58 + a.displacement * 3.3;
  return t.jsxs(Co, {
    children: [[-2.62, 2.62].map(i => t.jsx(J, {
      at: [i, .062, 0],
      size: [.55, .12, 1.18],
      color: "#364a56"
    }, i)), t.jsxs(oh, {
      children: [t.jsx(hc, {
        x: n,
        color: "#428faf",
        fan: !0,
        angle: a.time * un * 3 * e.force,
        travel: a.displacement * 3.3,
        weights: Math.round((e.mass - .5) * 4)
      }), t.jsx(Le, {
        at: [.06, .105, .55],
        length: 5.28,
        max: 160
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(de, {
          from: [n + .38, .76, 0],
          to: [n + .6 + e.force, .76, 0],
          color: Rs
        }), t.jsxs(y, {
          at: [n + .57, 1.02, .17],
          children: ["合力 ", e.force.toFixed(2), " N"]
        })]
      })]
    }), t.jsx(Ts, {
      at: [.75, .015, 1.04],
      size: [2.52, .56],
      rotation: Gi,
      lines: ["DYNAMICS   /   FAN CART", `a = ${a.acceleration.toFixed(2)} m/s²`]
    }), t.jsx($r, {
      at: [n, .59, 0],
      label: "拖动小车查看运动时刻",
      value: e.progress,
      min: 0,
      max: 100,
      step: 2,
      onChange: i => r("progress", i),
      drag: o
    }), t.jsx(Po, {
      title: "小车速度与时间",
      axes: ["t / s", "v / (m/s)"],
      range: [0, 1, 0, 3.2],
      traces: [{
        points: [[0, 0], [1, a.acceleration]],
        color: "#4a7889"
      }, {
        points: [[0, 0], [a.time, a.velocity]],
        color: Br
      }, {
        points: [[a.time, a.velocity]],
        color: Rs
      }]
    })]
  });
}
const Scene = gb;

export { Scene };
export default Scene;
