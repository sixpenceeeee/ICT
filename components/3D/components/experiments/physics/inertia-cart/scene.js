// 3D 交互场景组件：小车制动时载荷的惯性 (inertia-cart)
import { Bo, H5, Hi, Le, Me, R, U, W5, j, k, oe, q, t, y } from "../../../_shared/runtime.js";

const kl = -.35;
function b9({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const c = j.useRef(null),
    d = j.useRef(null),
    u = j.useRef([]),
    h = j.useRef(null);
  return oe(() => {
    const m = H5(e.speed / 100, e.brake / 1e3, e.coefficient, e.mass / 1e3, e.strapped === 1, s.current);
    c.current && (c.current.position.x = (kl + m.cartDistance) * 6), d.current && (d.current.position.x = (kl + m.loadDistance) * 6);
    for (const f of u.current) f.rotation.z = -m.cartDistance / .035;
    h.current && (h.current.visible = s.current >= m.brakeStart);
  }), t.jsxs("group", {
    position: [.3, .75, 0],
    children: [t.jsx(Me, {
      width: 8.8,
      depth: 3.3
    }), t.jsx(Bo, {
      at: [-.15, .035 * 6 / 2, 0],
      size: [8.1, .035 * 6, 1.75],
      color: "#897959"
    }), [-.9, .9].map(m => t.jsx(k, {
      from: [-4.2, .035 * 6, m],
      to: [3.9, .035 * 6, m],
      radius: .025
    }, m)), t.jsx(Le, {
      at: [-.3, .135, 1.03],
      length: 6,
      max: 100
    }), t.jsxs("group", {
      ref: c,
      position: [kl * 6, .035 * 6, 0],
      scale: 6,
      onClick: Hi(o),
      children: [t.jsx(W5, {
        wheels: u,
        length: .6,
        width: .18,
        wheelRadius: .035,
        deck: .085
      }), [-1, 1].map(m => t.jsx(R, {
        at: [.21, .076, m * .1],
        size: [.035, .008, .04],
        color: "#708080"
      }, m)), t.jsx("group", {
        ref: h,
        children: [-1, 1].map(m => t.jsx(R, {
          at: [.21, .071, m * .18 * .59],
          size: [.026, .002, .014],
          color: "#a65545"
        }, m))
      }), e.strapped === 1 && t.jsxs(t.Fragment, {
        children: [t.jsx(Bo, {
          at: [-.043, .085 + .0415, 0],
          size: [.006, .083, .105],
          color: "#b89254"
        }), t.jsx(Bo, {
          at: [.043, .085 + .0415, 0],
          size: [.006, .083, .105],
          color: "#b89254"
        }), t.jsx(Bo, {
          at: [0, .085 + .0815, 0],
          size: [.092, .003, .105],
          color: "#b89254"
        })]
      })]
    }), t.jsxs("group", {
      ref: d,
      position: [kl * 6, (.035 + .085) * 6, 0],
      scale: 6,
      children: [t.jsx(Bo, {
        at: [0, .04, 0],
        size: [.08, .08, .09],
        color: "#c08b4f"
      }), r && t.jsx("group", {
        scale: 1 / 6,
        children: t.jsxs(y, {
          at: [0, .95, 0],
          children: ["载荷 ", e.mass, " g · ", e.strapped === 1 ? "已固定" : "自由放置"]
        })
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[(-.35 + .15) * 6, .035 * 6 + .005, -.86], [(-.35 + .15) * 6, .035 * 6 + .005, .86]],
        color: "#d8785b",
        lineWidth: 2
      }), t.jsx(y, {
        at: [(-.35 + .15) * 6, .6, -.95],
        children: "车身中心触发制动"
      })]
    }), t.jsx(U, {
      at: [-1.7, .02, 2],
      label: "启动并制动",
      onClick: o
    }), t.jsx(U, {
      at: [1.4, .02, 2],
      label: e.strapped === 1 ? "解除固定带" : "固定载荷",
      onClick: () => a("strapped", e.strapped === 1 ? 0 : 1)
    })]
  });
}
const Scene = b9;

export { Scene };
export default Scene;
