// 3D 交互场景组件：测量匀变速直线运动物体的加速度 (high-phys-ticker)
import { $r, Co, Gi, J, Le, Ls, Po, Rs, Ts, hc, kt, mb, oh, t, y } from "../../../_shared/runtime.js";
import { Ll, Rd } from "./model.js";

function fb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Rd(e.angle, e.index),
    n = e.angle * Math.PI / 180,
    i = -2.7 + a.displacement * 4,
    l = .61 - 2.73 * Math.sin(n),
    c = .61 + 2.73 * Math.sin(n);
  return t.jsxs(Co, {
    children: [[[-2.73, c], [2.73, l]].map(([d, u]) => t.jsxs("group", {
      children: [t.jsx(J, {
        at: [d, .055, 0],
        size: [.68, .11, 1.15],
        color: "#344652"
      }), t.jsx(kt, {
        at: [d, u / 2, 0],
        radius: .095,
        length: u,
        color: "#a4b5bc"
      }), t.jsx(J, {
        at: [d, u - .068, 0],
        size: [.35, .1, .66],
        color: "#617683",
        rotation: [0, 0, -n]
      })]
    }, d)), t.jsxs(oh, {
      at: [0, .61, 0],
      angle: n,
      children: [t.jsx(hc, {
        x: i,
        color: "#3c95ae",
        travel: a.displacement * 4,
        flag: !0
      }), t.jsx(mb, {
        points: a.points,
        end: i
      }), t.jsx(J, {
        at: [i - .034, .261, .411],
        size: [.105, .071, .232],
        color: "#9d8966"
      }), t.jsx(J, {
        at: [-2.96, .326, .48],
        size: [.3, .25, .38],
        color: "#314e59"
      }), t.jsx(J, {
        at: [-2.83, .253, .48],
        size: [.15, .04, .25],
        color: "#a68352"
      }), t.jsx(Ls, {
        at: [-2.96, .462, .48]
      }), t.jsx(Le, {
        at: [-.7, .08, .592],
        length: 4,
        max: 100
      })]
    }), t.jsx(Ts, {
      at: [.9, .061, 1.03],
      size: [2.35, .39],
      rotation: Gi,
      lines: ["TICKER TIMER  /  10 Hz", "Δt = 0.100 s"]
    }), t.jsx($r, {
      at: [i * Math.cos(n), .61 - i * Math.sin(n) + .42, 0],
      label: "拖动小车查看点迹",
      value: e.index,
      min: 0,
      max: 10,
      step: 1,
      onChange: d => r("index", d),
      drag: o
    }), s && t.jsx(y, {
      at: [-2.76, c + .59, .61],
      children: "打点计时器 · 10 Hz"
    }), t.jsx(Po, {
      title: "纸带点迹 · 位置随时间",
      axes: ["t / s", "x / cm"],
      range: [0, 1, 0, 80],
      traces: [{
        points: a.points.map((d, u) => [u * Ll, d * 100]),
        color: Rs,
        dots: !0
      }]
    })]
  });
}
const Scene = fb;

export { Scene };
export default Scene;
