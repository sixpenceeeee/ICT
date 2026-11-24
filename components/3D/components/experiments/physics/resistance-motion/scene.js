// 3D 交互场景组件：阻力对物体运动的影响 (resistance-motion)
import { Bo, G5, Hi, Le, Me, U, W5, de, j, k, oe, t, ws, y } from "../../../_shared/runtime.js";

function m9({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const i = j.useRef(null),
    l = j.useRef([]),
    c = j.useRef(null),
    d = -.45,
    u = .045,
    h = ["#719398", "#918879", "#726050", "#4f4843"],
    m = [0, .05, .1, .2].indexOf(e.coefficient);
  return oe(() => {
    const f = G5(e.speed / 100, e.coefficient, e.mass / 1e3, s.current);
    i.current && (i.current.position.x = (d + f.distance) * 6);
    for (const x of l.current) x.rotation.z = -f.distance / .022;
    c.current && (c.current.visible = r && f.force > 0);
  }), t.jsxs("group", {
    position: [.3, .75, 0],
    children: [t.jsx(Me, {
      width: 7.5,
      depth: 2.9
    }), t.jsx(Bo, {
      at: [0, u * 6 / 2, 0],
      size: [7.1, u * 6, 1.3],
      color: h[m] ?? h[1]
    }), [-.68, .68].map(f => t.jsx(k, {
      from: [-3.55, u * 6, f],
      to: [3.55, u * 6, f],
      radius: .025,
      color: "#a4aaa4"
    }, f)), e.coefficient > 0 && Array.from({
      length: 23
    }, (f, x) => t.jsx(k, {
      from: [-3.35 + x * .3, u * 6 + .001, -.5],
      to: [-3.35 + x * .3, u * 6 + .001, .5],
      radius: .0025,
      color: "#b2a38b"
    }, x)), t.jsx(Le, {
      at: [-.15, .135, .75],
      length: 5.1,
      max: 85
    }), t.jsxs("group", {
      ref: i,
      position: [d * 6, u * 6, 0],
      scale: 6,
      onClick: Hi(o),
      children: [t.jsx(W5, {
        wheels: l,
        children: e.mass > 200 && t.jsx("group", {
          position: [0, .065 - .02 * .065, 0],
          scale: .065,
          children: t.jsx(ws, {
            grams: e.mass - 200
          })
        })
      }), t.jsx("group", {
        ref: c,
        scale: 1 / 6,
        children: t.jsx(de, {
          from: [-.6, .6, .5],
          to: [-1.2, .6, .5],
          color: "#e2ac68"
        })
      }), r && t.jsxs("group", {
        scale: 1 / 6,
        children: [t.jsxs(y, {
          at: [0, .9, 0],
          children: ["小车总质量 ", e.mass, " g · 点击释放"]
        }), t.jsx(k, {
          from: [0, 0, .64],
          to: [0, -.12, .75],
          radius: .012,
          color: "#c64f3e"
        })]
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.65, .15, 1.1],
        children: "中心零点"
      }), t.jsxs(y, {
        at: [2.3, .6, -.65],
        children: [e.coefficient === 0 ? "理想无阻力" : "恒定等效阻力", " · c = ", e.coefficient]
      })]
    }), t.jsx(U, {
      at: [-1.5, .02, 1.75],
      label: "释放小车",
      onClick: o
    }), t.jsx(U, {
      at: [1.2, .02, 1.75],
      label: "更换阻力表面",
      onClick: () => a("coefficient", [.05, .1, .2, 0][Math.max(0, m)])
    })]
  });
}
const Scene = m9;

export { Scene };
export default Scene;
