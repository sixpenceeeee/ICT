// 3D 交互场景组件：测量提升物体所做的功 (lifting-work)
import { $e, Bs, Le, Me, Mo, R, U, Vh, de, k, q, t, ws, y } from "../../../_shared/runtime.js";
import { Cg } from "./model.js";

function Ew(e) {
  const s = .17 + e * .025;
  return {
    loadY: s,
    gaugeY: s + .33725 + .754,
    baseMarkerY: s + .019
  };
}
function Rw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Cg(e.mass / 1e3, e.height / 100),
    n = Ew(e.height),
    i = n.loadY,
    l = n.gaugeY,
    c = Vh(e.height, d => (d.y - .75 - .17) / .025, d => r("height", Math.round($e(d, 0, 60))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.2,
      depth: 2.8
    }), t.jsx(Mo, {
      x: -1.4,
      z: -.35,
      height: 4,
      arm: 2
    }), t.jsx(k, {
      from: [0, 3.88, -.35],
      to: [0, 3.88, 0],
      radius: .03
    }), t.jsx(R, {
      at: [0, 3.7, 0],
      size: [.42, .36, .34],
      color: "#526d75"
    }), t.jsx(k, {
      from: [0, 3.52, 0],
      to: [0, l + .052, 0],
      radius: .012,
      color: "#cbd3c9"
    }), t.jsxs("group", {
      ...c,
      children: [t.jsx(ws, {
        at: [0, i, 0],
        grams: e.mass,
        scale: .95
      }), t.jsx("group", {
        position: [0, l, 0],
        scale: .65,
        children: t.jsx(Bs, {
          value: a.force,
          max: 25
        })
      })]
    }), t.jsx(R, {
      at: [-.7, .08, .12],
      size: [.55, .16, .4]
    }), t.jsx(Le, {
      at: [-.7, .189 + .75, .35],
      vertical: !0,
      length: 1.5,
      max: 60,
      unit: "cm"
    }), t.jsx(k, {
      from: [-.7, .16, .1],
      to: [-.7, 1.7, .1],
      radius: .025
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-.9, .189, .5], [.45, .189, .5]],
        color: "#849694",
        dashed: !0,
        dashSize: .06,
        gapSize: .04
      }), t.jsx(q, {
        points: [[-.7, n.baseMarkerY, .5], [.4, n.baseMarkerY, .5]],
        color: "#e2b969",
        dashed: !0,
        dashSize: .06,
        gapSize: .04
      }), t.jsxs(y, {
        at: [.8, i + .2, 0],
        children: ["提升 ", e.height, " cm"]
      }), t.jsx(y, {
        at: [0, 4.2, 0],
        children: "竖直匀速提起 · F = G"
      }), t.jsx(de, {
        from: [.45, i + .1, .1],
        to: [.45, i + .65, .1],
        color: "#8ad2df"
      })]
    }), t.jsx(U, {
      at: [1.1, .4, .8],
      label: "提升 10 cm",
      onClick: () => r("height", Math.min(60, e.height + 10))
    }), t.jsx(U, {
      at: [1.1, .05, .8],
      label: "回到零高度",
      onClick: () => r("height", 0)
    })]
  });
}
const Scene = Rw;

export { Scene };
export default Scene;
