// 3D 交互场景组件：探究二力平衡的条件 (two-forces)
import { Bs, Le, Me, R, U, Ve, de, k, t, y } from "../../../_shared/runtime.js";
import { wu } from "./model.js";

function qw({
  p: e,
  guides: s,
  change: r
}) {
  const o = e.separation * .04,
    a = wu(e.left, e.right, e.separation / 100);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.5,
      depth: 3.1
    }), t.jsx(R, {
      at: [0, .16, 0],
      size: [5.9, .24, 2.4],
      color: "#43525b"
    }), t.jsx(Ve, {
      position: [0, .3, 0],
      size: [5.7, .04, 2.2],
      color: "#ccd5d2"
    }), [-1, 1].map(n => t.jsxs("group", {
      position: [n * 2.7, .32, n * o / 2],
      children: [t.jsx(R, {
        at: [0, .15, 0],
        size: [.24, .3, .34]
      }), t.jsx(k, {
        from: [0, .3, 0],
        to: [0, .65, 0],
        radius: .035
      }), t.jsxs("mesh", {
        position: [0, .63, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.05, 16, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#bda56c",
          metalness: .8,
          roughness: .3
        })]
      })]
    }, n)), t.jsx(R, {
      at: [0, .54, 0],
      size: [1.45, .2, 1.05],
      color: "#8a7560"
    }), [[-.58, -.38], [-.58, .38], [.58, -.38], [.58, .38]].map(([n, i], l) => t.jsxs("mesh", {
      position: [n, .38, i],
      children: [t.jsx("sphereGeometry", {
        args: [.06, 20, 14]
      }), t.jsx("meshStandardMaterial", {
        color: "#8e9caa",
        metalness: .85,
        roughness: .24
      })]
    }, l)), [-1, 1].map(n => t.jsxs("group", {
      children: [t.jsx("group", {
        position: [n * 2.62, .54, n * o / 2],
        rotation: [0, 0, n < 0 ? Math.PI / 2 : -Math.PI / 2],
        children: t.jsx(Bs, {
          value: n < 0 ? e.left : e.right,
          max: 5
        })
      }), t.jsx(k, {
        from: [n * 1.46, .54, n * o / 2],
        to: [n * .73, .54, n * o / 2],
        radius: .015,
        color: "#d8c8a0"
      }), t.jsx(k, {
        from: [n * 2.7, .54, n * o / 2],
        to: [n * 2.7, .54, n * o / 2 + .15],
        radius: .025
      }), t.jsx(R, {
        at: [n * 2.7, .43, n * o / 2],
        size: [.13, .22, .13]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(de, {
          from: [n * .35, .8, n * o / 2],
          to: [n * (.35 + (n < 0 ? e.left : e.right) * .2), .8, n * o / 2],
          color: n < 0 ? "#88cbd6" : "#e0b269"
        }), t.jsxs(y, {
          at: [n * 1.6, 1.4, n * o / 2],
          children: ["F", n < 0 ? "₁" : "₂", " = ", n < 0 ? e.left : e.right, " N"]
        })]
      })]
    }, n)), t.jsx(Le, {
      at: [0, .4, 1.3],
      length: 2,
      max: 50,
      unit: "cm"
    }), s && t.jsxs(y, {
      at: [0, 1.65, 0],
      children: [a.balanced ? "二力平衡" : "二力不平衡", " · 释放前受力分析"]
    }), t.jsx(U, {
      at: [0, .25, 1.5],
      label: "切换共线 / 不共线",
      onClick: () => r("separation", e.separation ? 0 : 15)
    })]
  });
}
const Scene = qw;

export { Scene };
export default Scene;
