// 3D 交互场景组件：探究弹簧弹力与形变量的关系 (high-phys-hooke)
import { $r, Br, Co, Gi, Hc, J, Le, Po, Rs, Ts, k, qt, t, un, vi, ws, y } from "../../../_shared/runtime.js";
import { Td } from "./model.js";

const hl = 2.83;
const ml = 8.3;
const xb = .59;
function pb({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Td(e.mass, e.stiffness),
    n = hl - xb,
    i = n - a.extension * ml,
    l = -.32,
    c = vi(121).map(d => {
      const u = d / 120,
        h = Math.min(1, d / 4, (120 - d) / 4);
      return [l + .125 * h * Math.cos(u * un * 13), hl - u * (hl - i), .125 * h * Math.sin(u * un * 13)];
    });
  return t.jsxs(Co, {
    width: 6,
    depth: 3.12,
    children: [t.jsx(J, {
      at: [-.54, .075, 0],
      size: [3.05, .15, 1.7],
      color: "#334952"
    }), t.jsx(k, {
      from: [-1.68, .15, 0],
      to: [-1.68, 3.14, 0],
      radius: .065
    }), t.jsx(k, {
      from: [-1.68, 3.02, 0],
      to: [.88, 3.02, 0],
      radius: .046
    }), t.jsx(J, {
      at: [-1.68, 3.01, 0],
      size: [.29, .2, .23],
      color: "#ba9b69"
    }), t.jsx(J, {
      at: [l, 3.016, 0],
      size: [.29, .14, .2],
      color: "#a68b62"
    }), t.jsx(k, {
      from: [l, 2.95, 0],
      to: [l, hl, 0],
      radius: .025
    }), t.jsx(qt, {
      points: c,
      radius: .019,
      color: "#bbc8c9",
      metal: .83,
      segments: 180
    }), t.jsx(k, {
      from: [l, i, 0],
      to: [l, i - .16, 0],
      radius: .023
    }), t.jsxs("mesh", {
      position: [l, i - .19, 0],
      children: [t.jsx("torusGeometry", {
        args: [.055, .012, 10, 24]
      }), t.jsx("meshStandardMaterial", {
        color: Hc,
        metalness: .83,
        roughness: .25
      })]
    }), t.jsx(k, {
      from: [l, i, 0],
      to: [l, i, .18],
      radius: .023
    }), t.jsx(J, {
      at: [-.235, i, .18],
      size: [.18, .034, .074],
      color: "#c95a43",
      metal: .42
    }), t.jsx(J, {
      at: [.3, i, .18],
      size: [1.02, .033, .075],
      color: "#c95a43",
      metal: .42
    }), t.jsx(k, {
      from: [.79, 3.02, 0],
      to: [.79, n - 20 * ml / 100 - .02, 0],
      radius: .034
    }), t.jsx(Le, {
      at: [.79, n - 10 * ml / 100, .142],
      length: 20 * ml / 100,
      max: 20,
      vertical: !0,
      reverse: !0
    }), e.mass > 0 && t.jsx(ws, {
      at: [l, i - .254 - e.mass / 350 * .21, 0],
      grams: e.mass,
      scale: e.mass / 350 * .55 + .22
    }), t.jsx(J, {
      at: [1.82, .085, .28],
      size: [.95, .17, 1.03],
      color: "#314952"
    }), t.jsx(Ts, {
      at: [1.82, .172, .28],
      size: [.83, .71],
      rotation: Gi,
      lines: ["SPRING TEST", "50–350 g"]
    }), t.jsx($r, {
      at: [l, i - .28, 0],
      label: "拖动挂件增减质量",
      value: e.mass,
      min: 0,
      max: 350,
      step: 25,
      axis: "y",
      pixels: -230,
      onChange: d => r("mass", d),
      drag: o
    }), s && t.jsx(y, {
      at: [.91, n + .19, .22],
      children: "无负载零点"
    }), t.jsx(Po, {
      title: "弹力与伸长量",
      axes: ["x / cm", "F / N"],
      range: [0, 20, 0, 3.6],
      traces: [{
        points: [[0, 0], [a.extension * 100, a.force]],
        color: Br
      }, {
        points: [[a.extension * 100, a.force]],
        color: Rs
      }],
      children: t.jsx("small", {
        children: "橙点为当前读数"
      })
    })]
  });
}
const Scene = pb;

export { Scene };
export default Scene;
