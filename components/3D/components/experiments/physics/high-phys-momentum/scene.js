// 3D 交互场景组件：验证动量守恒定律 (high-phys-momentum)
import { $r, Br, Co, Gi, J, Ls, Po, Rs, Ts, U, de, hc, oh, t } from "../../../_shared/runtime.js";
import { Dd, Ld } from "./model.js";

function Mb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Dd(e.m1, e.m2, e.u1, e.u2, e.restitution, e.progress),
    n = -.3975 + a.dx1 * 2.15,
    i = .3975 + a.dx2 * 2.15,
    l = a.hit ? a.v1 : e.u1,
    c = a.hit ? a.v2 : e.u2,
    d = (u, h) => `${h < 0 ? "−" : "+"}${Math.abs(u * h).toFixed(3)}`;
  return t.jsxs(Co, {
    children: [[-2.62, 2.62].map(u => t.jsx(J, {
      at: [u, .061, 0],
      size: [.54, .12, 1.14],
      color: "#364a56"
    }, u)), t.jsxs(oh, {
      children: [t.jsx(hc, {
        x: n,
        color: "#398eaf",
        travel: a.dx1 * 2.15,
        weights: Math.round((e.m1 - .25) * 5),
        flag: !0
      }), t.jsx(hc, {
        x: i,
        color: "#d79852",
        travel: a.dx2 * 2.15,
        weights: Math.round((e.m2 - .25) * 5),
        flag: !0
      }), [-1, 1].map(u => t.jsxs("group", {
        position: [u * 1.63, 0, 0],
        children: [t.jsx(J, {
          at: [0, .35, -.61],
          size: [.31, .55, .17],
          color: "#35535c"
        }), t.jsx(J, {
          at: [0, .59, -.38],
          size: [.23, .16, .4],
          color: "#35535c"
        }), t.jsx(Ls, {
          at: [0, .686, -.57]
        })]
      }, u)), s && [[n, l, Br], [i, c, Rs]].map(([u, h, m], f) => Math.abs(Number(h)) > .02 && t.jsx(de, {
        from: [Number(u), .97, 0],
        to: [Number(u) + Number(h) * .68, .97, 0],
        color: String(m)
      }, f))]
    }), t.jsx(Ts, {
      at: [0, .015, 1.03],
      size: [2.5, .6],
      rotation: Gi,
      lines: [a.hit ? "AFTER IMPACT" : "BEFORE IMPACT", `${d(e.m1, l)}    /    ${d(e.m2, c)}`]
    }), t.jsx($r, {
      at: [n, .58, 0],
      label: "拖动小车查看碰撞进度",
      value: e.progress,
      min: 0,
      max: 100,
      step: 2,
      onChange: u => r("progress", u),
      drag: o
    }), s && t.jsx(U, {
      at: [0, 1.07, -.68],
      label: a.hit ? "回到碰撞前" : "查看碰撞后",
      onClick: () => r("progress", a.hit ? 30 : 68)
    }), t.jsx(Po, {
      title: "碰撞前后动量",
      axes: ["距碰撞时刻 / s", "p / (kg·m/s)"],
      range: [-Ld, Ld, -1.3, 1.3],
      traces: [{
        points: [[-.6, e.m1 * e.u1], [0, e.m1 * e.u1], [0, e.m1 * a.v1], [.6, e.m1 * a.v1]],
        color: Br
      }, {
        points: [[-.6, e.m2 * e.u2], [0, e.m2 * e.u2], [0, e.m2 * a.v2], [.6, e.m2 * a.v2]],
        color: Rs
      }, {
        points: [[-.6, a.before], [.6, a.after]],
        color: "#d7e3e1"
      }, {
        points: [[a.time, a.before]],
        color: "#ffffff"
      }],
      children: t.jsx("small", {
        children: "蓝 · 左车　橙 · 右车　浅色 · 总动量"
      })
    })]
  });
}
const Scene = Mb;

export { Scene };
export default Scene;
