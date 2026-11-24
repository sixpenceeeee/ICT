// 3D 交互场景组件：研究定滑轮和动滑轮的特点 (pulley)
import { $e, Me, Mo, R, U, de, k, lr, q, t, ws, y } from "../../../_shared/runtime.js";
import { X0 } from "./model.js";

function oS(e, s) {
  const r = e * .012;
  return {
    displacement: r,
    wheelY: s ? 1.08 + r / 2 : 2.55,
    loadY: s ? .18 + r / 2 : .7 + r,
    freeY: s ? 2.1 + r : 2.4 - r,
    rotation: s ? r / (2 * .31) : -r / .31
  };
}
function lS({
  x: e,
  y: s,
  rotation: r = 0,
  active: o,
  onClick: a
}) {
  return t.jsxs("group", {
    position: [e, s, 0],
    rotation: [0, 0, r],
    onClick: n => {
      n.stopPropagation(), a();
    },
    children: [t.jsxs("mesh", {
      rotation: [Math.PI / 2, 0, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.31, .31, .16, 48]
      }), t.jsx("meshStandardMaterial", {
        color: o ? "#bda46f" : "#8f9c9f",
        metalness: .8,
        roughness: .26
      })]
    }), [-.09, .09].map(n => t.jsxs("mesh", {
      position: [0, 0, n],
      children: [t.jsx("torusGeometry", {
        args: [.3, .027, 10, 48]
      }), t.jsx("meshStandardMaterial", {
        color: "#c7cdd0",
        metalness: .85,
        roughness: .25
      })]
    }, n)), [0, 1, 2].map(n => t.jsx("group", {
      rotation: [0, 0, n * Math.PI / 3],
      children: t.jsx(k, {
        from: [-.22, 0, .1],
        to: [.22, 0, .1],
        radius: .025,
        color: "#4c5e66"
      })
    }, n)), t.jsxs("mesh", {
      position: [0, 0, .12],
      children: [t.jsx("sphereGeometry", {
        args: [.07, 20, 12]
      }), t.jsx("meshStandardMaterial", {
        color: "#36444c",
        metalness: .8,
        roughness: .22
      })]
    })]
  });
}
function cS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = lr(i => r("distance", Math.round($e((3.15 - i.y) / .012, 0, 70))), o),
    n = lr(i => r("distance", Math.round($e((i.y - 2.85) / .012, 0, 70))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 2.3
    }), [-1.3, 1.3].map((i, l) => {
      const c = l === 1,
        d = oS(e.distance, c),
        u = d.wheelY,
        h = d.loadY,
        m = d.freeY,
        f = e.mode === l;
      return t.jsxs("group", {
        children: [t.jsx(Mo, {
          x: i - .65,
          z: -.35,
          height: 3.15,
          arm: 1.3
        }), !c && t.jsxs(t.Fragment, {
          children: [t.jsx(k, {
            from: [i, 3.03, -.35],
            to: [i, 3.03, 0],
            radius: .025
          }), t.jsx(k, {
            from: [i, 3.03, 0],
            to: [i, u + .4, 0],
            radius: .025
          })]
        }), c && t.jsx(k, {
          from: [i - .31, 3.03, -.35],
          to: [i - .31, 3.03, 0],
          radius: .025
        }), [-.14, .14].map(x => t.jsx(k, {
          from: [i, u, x],
          to: [i, u + (c ? -.4 : .4), x],
          radius: .025,
          color: "#92a6aa"
        }, x)), t.jsx(k, {
          from: [i, u + (c ? -.4 : .4), -.14],
          to: [i, u + (c ? -.4 : .4), .14],
          radius: .025
        }), t.jsx(lS, {
          x: i,
          y: u,
          rotation: d.rotation,
          active: f,
          onClick: () => r("mode", l)
        }), t.jsx(q, {
          points: c ? [[i - .31, 3.03, 0], [i - .31, u, 0], ...Array.from({
            length: 25
          }, (x, p) => [i - .31 * Math.cos(p * Math.PI / 24), u - .31 * Math.sin(p * Math.PI / 24), 0]), [i + .31, m, 0]] : [[i - .31, h + .337, 0], [i - .31, u, 0], ...Array.from({
            length: 25
          }, (x, p) => [i - .31 * Math.cos(p * Math.PI / 24), u + .31 * Math.sin(p * Math.PI / 24), 0]), [i + .31, m, 0]],
          color: "#e0cfa2",
          lineWidth: 3
        }), c && t.jsx(k, {
          from: [i, u, 0],
          to: [i, h + .337, 0],
          radius: .025
        }), t.jsx(ws, {
          at: [c ? i : i - .31, h, 0],
          grams: e.mass,
          scale: .95
        }), t.jsx("group", {
          ...(c ? n : a),
          children: t.jsx(R, {
            at: [i + .31, m, 0],
            size: [.15, .24, .15],
            color: f ? "#d18b52" : "#7d8e96"
          })
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [i, 3.4, 0],
            children: c ? "动滑轮 · 向上提绳" : "定滑轮 · 向下拉绳"
          }), t.jsxs(y, {
            at: [i + .7, 1.7, .1],
            children: [X0(e.mass / 1e3, c, e.distance / 100).force.toFixed(2), " N"]
          }), t.jsx(de, {
            from: [i + .31, m, .1],
            to: [i + .31, m + (c ? .35 : -.35), .1]
          })]
        }), t.jsx(U, {
          at: [i, .1, .7],
          label: f ? "正在记录这组" : "选择此组记录",
          onClick: () => r("mode", l)
        })]
      }, i);
    }), t.jsx(U, {
      at: [.5, .4, 1],
      label: "拉绳 +10 cm",
      onClick: () => r("distance", e.distance >= 70 ? 0 : e.distance + 10)
    })]
  });
}
const Scene = cS;

export { Scene };
export default Scene;
