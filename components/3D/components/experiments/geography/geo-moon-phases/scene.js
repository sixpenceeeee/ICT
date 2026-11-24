// 3D 交互场景组件：月相观测 (geo-moon-phases)
import { $x, Cs, Gc, Ju, Ss, Vm, __resolvePublicAsset, ct, is, j, mx, oc, q, t, th, vn, y } from "../../../_shared/runtime.js";
import { Fd, ji } from "./model.js";

function I6({
  state: e
}) {
  const s = j.useId(),
    r = 48,
    o = 100,
    a = 55,
    n = e.lightX >= 0 ? 1 : 0,
    i = e.lightX * e.lightZ > 0 ? 1 : 0,
    l = e.fraction > .99999 ? "M100 7a48 48 0 1 1 0 96a48 48 0 1 1 0 -96Z" : `M100 7A48 48 0 0 ${n} 100 103A${Math.abs(e.lightZ) * r} 48 0 0 ${i} 100 7Z`;
  return t.jsxs(Cs, {
    title: "地球上看到的月相",
    children: [t.jsxs("svg", {
      viewBox: "0 0 200 110",
      role: "img",
      "aria-label": ji[e.phase] + "，北向朝上",
      children: [t.jsx("defs", {
        children: t.jsx("clipPath", {
          id: s,
          children: t.jsx("path", {
            d: l
          })
        })
      }), t.jsx("rect", {
        width: "200",
        height: "110",
        fill: "#0b1527"
      }), t.jsx("circle", {
        cx: o,
        cy: a,
        r: r + .5,
        fill: "#243244",
        stroke: "#667c92",
        strokeWidth: ".5"
      }), e.fraction > 1e-5 && t.jsx("image", {
        href: __resolvePublicAsset("/geography/moon-nearside.jpg"),
        x: "52",
        y: "7",
        width: "96",
        height: "96",
        clipPath: `url(#${s})`
      }), t.jsx("text", {
        x: "166",
        y: "17",
        fill: "#a6bdcf",
        fontSize: "8",
        children: "北 ↑"
      })]
    }), t.jsxs("small", {
      children: [ji[e.phase], " · 可见亮面 ", (e.fraction * 100).toFixed(1), "%"]
    })]
  });
}
const v1 = 2.14;
const Ym = 5.1 * oc;
const sh = e => [v1 * Math.cos(e), v1 * Math.sin(e) * Math.sin(Ym), -v1 * Math.sin(e) * Math.cos(Ym)];
const E6 = Array.from({
  length: 121
}, (e, s) => sh(s / 120 * th));
const _6 = Array.from({
  length: 8
}, (e, s) => sh(s * th / 8));
const O6 = [-3.97, .52, 1.72, 3.31, .52, 1.72];
function R6({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Fd(e.angle),
    n = a.angle * oc,
    i = is(e.angle, 0, 360, 510, "x", d => r("angle", d), o, 2),
    l = sh(n),
    c = [a.lightX, 0, a.lightZ];
  return t.jsxs(t.Fragment, {
    children: [t.jsx(Ju, {}), t.jsxs("group", {
      position: [-2.02, 2.25, 0],
      children: [t.jsx(Gc, {
        radius: .85,
        light: [1, 0, 0]
      }), t.jsx(q, {
        points: E6,
        color: "#8fc3db",
        lineWidth: 1.7,
        transparent: !0,
        opacity: .58
      }), _6.map((d, u) => t.jsxs("mesh", {
        position: d,
        raycast: () => null,
        children: [t.jsx("sphereGeometry", {
          args: [.042, 12, 8]
        }), t.jsx("meshBasicMaterial", {
          color: u % 2 === 0 ? "#b1deed" : "#7a9bb1"
        })]
      }, u)), t.jsx(q, {
        points: [[0, 0, 0], l],
        color: "#a4bbd2",
        lineWidth: 1.35,
        dashed: !0,
        dashSize: .075,
        gapSize: .065,
        transparent: !0,
        opacity: .56
      }), t.jsx("group", {
        position: l,
        rotation: [0, n - Math.PI / 2, 0],
        children: t.jsx(Vm, {
          radius: .33,
          light: c
        })
      }), t.jsx($x, {
        at: [3.46, 0, 0],
        size: .49
      }), [-1.08, -.7, .7, 1.08].map(d => t.jsx(vn, {
        from: [3.03, 0, d],
        to: [2.24, 0, d],
        color: "#d7a763"
      }, d)), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-.45, .76, .42],
          children: "地球"
        }), t.jsx(y, {
          at: [3.46, .68, 0],
          children: "太阳方向"
        }), t.jsx(y, {
          at: l.map((d, u) => u === 1 ? d + .57 : d),
          children: "月球"
        })]
      })]
    }), t.jsxs(mx, {
      position: [3.19, 2.26, .65],
      children: [t.jsxs("mesh", {
        position: [0, 0, -.13],
        children: [t.jsx("torusGeometry", {
          args: [1.38, .012, 8, 104]
        }), t.jsx("meshBasicMaterial", {
          color: "#3c5976",
          transparent: !0,
          opacity: .65
        })]
      }), t.jsx(Vm, {
        radius: 1.23,
        light: c,
        observer: !0
      })]
    }), s && t.jsxs(y, {
      at: [3.18, .91, .65],
      children: ["地球视角 · ", ji[a.phase]]
    }), t.jsx(ct, {
      points: O6,
      color: "#799ab4",
      opacity: .65
    }), t.jsx(Ss, {
      at: [-3.97 + e.angle / 360 * 7.28, .55, 1.72],
      label: "拖动月球位置",
      show: s,
      events: i
    }), s && t.jsx(I6, {
      state: a
    })]
  });
}
const Scene = R6;

export { Scene };
export default Scene;
