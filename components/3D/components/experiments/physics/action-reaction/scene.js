// 3D 交互场景组件：力的作用是相互的 (action-reaction)
import { $e, Cn, Me, Os, Si, Sn, U, de, e1, t, y } from "../../../_shared/runtime.js";
import { hu } from "./model.js";

function A9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = hu(e.tension, e.rangeB),
    n = e.position * .04,
    i = 1.05,
    l = [n - .13, i, 0],
    c = [n + .13, i, 0],
    d = l[0] - 1.24 * Os,
    u = c[0] + 1.24 * Os,
    h = Sn(e.position, m => (m.x - .5) / .04, m => r("position", Math.round($e(m, -15, 15))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 2.8
    }), t.jsx(e1, {
      min: -2.4,
      max: 2.4,
      y: i,
      z: -.7
    }), t.jsxs("group", {
      ...h,
      children: [t.jsx(Cn, {
        hook: l,
        value: a.readingA,
        direction: -1
      }), t.jsx(Cn, {
        hook: c,
        value: a.readingB,
        max: e.rangeB
      }), t.jsx(Si, {
        at: [d, i, 0],
        railZ: -.7
      }), t.jsx(Si, {
        at: [u, i, 0],
        railZ: -.7
      }), t.jsxs("mesh", {
        position: [n - .06, i, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("torusGeometry", {
          args: [.07, .01, 12, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#8eb9c6",
          metalness: .8,
          roughness: .22
        })]
      }), t.jsxs("mesh", {
        position: [n + .06, i, 0],
        children: [t.jsx("torusGeometry", {
          args: [.07, .01, 12, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#c5ab77",
          metalness: .8,
          roughness: .22
        })]
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [d, 1.8, 0],
        children: ["A：0–10 N · ", a.readingA.toFixed(2), " N"]
      }), t.jsxs(y, {
        at: [u, 1.8, 0],
        children: ["B：0–", e.rangeB, " N · ", a.readingB.toFixed(2), " N"]
      }), e.tension > 0 && t.jsxs(t.Fragment, {
        children: [t.jsx(de, {
          from: [n - .7, 1.4, .3],
          to: [n - .12, 1.4, .3],
          color: "#8fc8da"
        }), t.jsx(de, {
          from: [n + .7, .7, .3],
          to: [n + .12, .7, .3],
          color: "#d5ab78"
        })]
      }), t.jsx(y, {
        at: [n, 2.35, 0],
        children: "相互拉力作用在不同器材上"
      })]
    }), t.jsx(U, {
      at: [-1.15, .15, 1],
      label: "增加拉力 1 N",
      onClick: () => r("tension", Math.min(10, e.tension + 1))
    }), t.jsx(U, {
      at: [1.2, .15, 1],
      label: e.rangeB === 10 ? "B 换 20 N 量程" : "B 换 10 N 量程",
      onClick: () => r("rangeB", e.rangeB === 10 ? 20 : 10)
    })]
  });
}
const Scene = A9;

export { Scene };
export default Scene;
