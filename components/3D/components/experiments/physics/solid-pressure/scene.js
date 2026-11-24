// 3D 交互场景组件：压力和受力面积对海绵形变的影响 (solid-pressure)
import { Fr, Jw, Me, R, U, Ve, de, q, t, y } from "../../../_shared/runtime.js";
import { Su } from "./model.js";

function Kw({
  p: e,
  guides: s,
  change: r
}) {
  const o = [[.5, 2, 1], [2, 1, .5], [2, .5, 1]],
    a = o[e.face],
    n = Su(e.mass, e.face),
    i = .22 * (n.pressure / 11772),
    l = .64 - i,
    c = 1 / (7800 * .001 * a[0] * a[2]);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.8,
      depth: 3.8
    }), t.jsx(R, {
      at: [0, .04, 0],
      size: [4, .08, 3],
      color: "#273039"
    }), t.jsxs("group", {
      position: [0, .08, 0],
      children: [t.jsx(Jw, {
        depth: i,
        footprint: [a[0], a[2]]
      }), t.jsxs("group", {
        onClick: d => {
          d.stopPropagation(), r("face", (e.face + 1) % 3);
        },
        children: [t.jsx(Ve, {
          position: [0, l + a[1] / 2, 0],
          size: a,
          color: "#9a6950"
        }), Array.from({
          length: Math.max(0, e.mass - 2)
        }, (d, u) => t.jsxs("group", {
          position: [0, l + a[1] + (u + .5) * c, 0],
          children: [t.jsx(R, {
            size: [a[0], c, a[2]],
            color: u % 2 ? "#7c898c" : "#a1a9a7"
          }), s && t.jsx(Fr, {
            position: [0, 0, a[2] / 2 + .012],
            center: !0,
            zIndexRange: [5, 0],
            style: {
              pointerEvents: "none"
            },
            children: t.jsx("span", {
              className: "mass-engraving",
              children: "1 kg"
            })
          })]
        }, u))]
      }), t.jsx(q, {
        points: [[-a[0] / 2, l + .005, -a[2] / 2], [a[0] / 2, l + .005, -a[2] / 2], [a[0] / 2, l + .005, a[2] / 2], [-a[0] / 2, l + .005, a[2] / 2], [-a[0] / 2, l + .005, -a[2] / 2]],
        color: "#efd484",
        lineWidth: 2
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsxs(y, {
          at: [0, l + a[1] + .5, 0],
          children: ["总质量 ", e.mass, " kg · 点击物块换接触面"]
        }), t.jsxs(y, {
          at: [1.65, .95, .8],
          children: ["接触面积 ", (n.area * 1e4).toFixed(0), " cm²"]
        }), t.jsx(de, {
          from: [0, l + a[1] + .3, .7],
          to: [0, l + .15, .7],
          color: "#e9b070"
        })]
      })]
    }), t.jsx(U, {
      at: [-1.8, .15, 1.6],
      label: "增加 1 kg 配重",
      onClick: () => r("mass", e.mass >= 6 ? 2 : e.mass + 1)
    })]
  });
}
const Scene = Kw;

export { Scene };
export default Scene;
