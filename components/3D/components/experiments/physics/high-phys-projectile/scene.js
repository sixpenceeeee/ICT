// 3D 交互场景组件：探究平抛运动的特点 (high-phys-projectile)
import { $d, $r, Bd, Br, Co, Dl, Le, Po, Rs, jp, q, si, sr, t, vb, vi, y } from "../../../_shared/runtime.js";
import { ti } from "./model.js";

const P1 = 1.78;
const bb = .12;
function yb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = ti(e.height, e.speed, e.progress),
    n = h => bb + si + h * P1,
    i = n(e.height),
    l = n(a.y),
    c = [sr + a.x * P1, l, Dl.shot],
    d = [sr, l, Dl.drop],
    u = vi(9).map(h => {
      const m = ti(e.height, e.speed, e.progress * h / 8);
      return [sr + m.x * P1, n(m.y), Dl.shot];
    });
  return t.jsxs(Co, {
    children: [t.jsx(jp, {
      at: [.26, 0, .16],
      size: [6.12, .13, 1.76]
    }), t.jsx(vb, {
      height: i,
      ready: e.progress === 0
    }), t.jsx(Le, {
      at: [.2, .08, 1.075],
      length: 5.34,
      max: 300
    }), t.jsx($d, {
      at: c,
      r: si,
      color: "#e8b276",
      metalness: .54
    }), t.jsx($d, {
      at: d,
      r: si,
      color: "#83d1f5",
      metalness: .57
    }), s && t.jsxs(t.Fragment, {
      children: [e.progress > 0 && t.jsx(q, {
        points: u,
        color: Rs,
        lineWidth: 1.6
      }), e.progress > 0 && u.slice(0, -1).map((h, m) => t.jsxs("mesh", {
        position: h,
        children: [t.jsx("sphereGeometry", {
          args: [.033, 12, 10]
        }), t.jsx("meshBasicMaterial", {
          color: Rs
        })]
      }, m)), t.jsx(q, {
        points: e.progress === 0 ? [d, c] : [d, [c[0], l, d[2]], c],
        color: Br,
        lineWidth: 1.5,
        dashed: !0,
        dashSize: .09,
        gapSize: .05
      }), e.progress <= 12 && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [c[0] + .23, c[1] + .2, c[2] - .17],
          children: "金球 · 平抛"
        }), t.jsx(y, {
          at: [d[0] - .13, d[1] - .24, d[2] + .12],
          children: "蓝球 · 自由落体"
        })]
      })]
    }), t.jsx($r, {
      at: c,
      label: "拖动平抛小球查看时刻",
      value: e.progress,
      min: 0,
      max: 100,
      step: 2,
      onChange: h => r("progress", h),
      drag: o
    }), t.jsx(Po, {
      title: "同一时刻 · 两球高度",
      axes: ["水平位移 / m", "高度 / m"],
      range: [0, 3.1, 0, 1.4],
      traces: [{
        points: Bd(31, h => {
          const m = ti(e.height, e.speed, e.progress * h / 30);
          return [m.x, m.y];
        }),
        color: Rs
      }, {
        points: [[0, a.y], [a.x, a.y]],
        color: Br,
        dots: !0
      }],
      children: t.jsxs("small", {
        children: ["共用时刻 ", a.time.toFixed(3), " s · 蓝线连接等高球心"]
      })
    })]
  });
}
const Scene = yb;

export { Scene };
export default Scene;
