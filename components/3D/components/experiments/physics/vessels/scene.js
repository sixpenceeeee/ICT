// 3D 交互场景组件：连通器原理 (vessels)
import { Ac, Le, Me, R, U, jn, k, q, t, y } from "../../../_shared/runtime.js";
import { Fg } from "./model.js";

function nS(e, s, r) {
  return {
    worldPerCm: .07,
    leftWidth: Math.sqrt(s) * .07,
    rightWidth: Math.sqrt(r) * .07,
    level: e / (s + r) * .07
  };
}
function mS({
  p: e,
  guides: s,
  change: r
}) {
  const o = Fg(e.volume / 1e6, e.leftArea / 1e4, e.rightArea / 1e4, e.density),
    a = nS(e.volume, e.leftArea, e.rightArea),
    n = a.leftWidth,
    i = a.rightWidth,
    l = a.level;
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.4,
      depth: 2.8
    }), t.jsx(jn, {
      at: [-1.4, .3, 0],
      width: n + .055,
      depth: n + .055,
      height: 2.6,
      level: l
    }), t.jsx(jn, {
      at: [1.4, .3, 0],
      width: i + .055,
      depth: i + .055,
      height: 2.6,
      level: l
    }), t.jsx(Ac, {
      points: [[-1.4, .31, 0], [-1.4, .17, 0], [-1.2, .15, 0], [1.2, .15, 0], [1.4, .17, 0], [1.4, .31, 0]],
      radius: .095,
      glass: !0
    }), t.jsx(Ac, {
      points: [[-1.4, .31, 0], [-1.4, .17, 0], [-1.2, .15, 0], [1.2, .15, 0], [1.4, .17, 0], [1.4, .31, 0]],
      radius: .065,
      water: !0
    }), [-1.4, 1.4].map(c => t.jsx(R, {
      at: [c, .11, 0],
      size: [.35, .18, .35],
      color: "#40535b"
    }, c)), t.jsx(R, {
      at: [0, .1, .1],
      size: [.55, .2, .45]
    }), t.jsx(k, {
      from: [0, .2, .05],
      to: [0, .4, .05],
      radius: .025
    }), t.jsx(Le, {
      at: [0, 1.525, .1],
      length: 2.45,
      max: 35,
      unit: "cm",
      vertical: !0
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-2.1, l + .3, .8], [2.1, l + .3, .8]],
        color: "#d6c284",
        dashed: !0,
        dashSize: .08,
        gapSize: .06
      }), t.jsxs(y, {
        at: [0, l + .6, 0],
        children: ["共同液面 ", (o.height * 100).toFixed(1), " cm"]
      }), t.jsxs(y, {
        at: [-1.4, 3.15, 0],
        children: ["左管 ", e.leftArea, " cm²"]
      }), t.jsxs(y, {
        at: [1.4, 3.15, 0],
        children: ["右管 ", e.rightArea, " cm²"]
      })]
    }), t.jsx(U, {
      at: [-1.4, .1, 1],
      label: "注入 +100 mL",
      onClick: () => r("volume", Math.min(2e3, e.volume + 100))
    }), t.jsx(U, {
      at: [1.4, .1, 1],
      label: "放出 −100 mL",
      onClick: () => r("volume", Math.max(100, e.volume - 100))
    }), t.jsx(y, {
      at: [0, .08, 1],
      children: "两端开口 · 同种静止液体"
    })]
  });
}
const Scene = mS;

export { Scene };
export default Scene;
