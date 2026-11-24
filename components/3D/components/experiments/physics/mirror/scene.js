// 3D 交互场景组件：探究平面镜成像的特点 (mirror)
import { $e, Le, Me, R, U, ae, de, k, lr, q, t, ui, y } from "../../../_shared/runtime.js";

function Bw(e, s, r) {
  const o = e / (e - r[0]);
  return [0, s + (r[1] - s) * o, r[2] * o];
}
function Hf({
  x: e,
  height: s,
  virtual: r = !1
}) {
  return t.jsxs("group", {
    position: [e, 0, 0],
    children: [!r && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [0, .06, 0],
        size: [.32, .12, .45],
        color: "#b4a078"
      }), t.jsx(k, {
        from: [0, .12, 0],
        to: [0, .65, 0],
        radius: .025
      }), t.jsx(R, {
        at: [0, .47, 0],
        size: [.14, .12, .16],
        color: "#3d5562"
      })]
    }), t.jsxs("group", {
      position: [0, .65 + (s - .14) / 2, 0],
      children: [t.jsxs("mesh", {
        castShadow: !r,
        children: [t.jsx("boxGeometry", {
          args: [.12, s - .14, .08]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#6ac8ea" : "#e56347",
          transparent: r,
          opacity: r ? .3 : 1,
          depthWrite: !r
        })]
      }), t.jsxs("mesh", {
        position: [0, (s - .14) / 2, 0],
        rotation: [0, Math.PI / 4, 0],
        children: [t.jsx("coneGeometry", {
          args: [.2, .28, 4]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#6ac8ea" : "#e56347",
          transparent: r,
          opacity: r ? .35 : 1,
          depthWrite: !r
        })]
      })]
    })]
  });
}
function fS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.distance * .04,
    n = e.height * .04,
    i = .65 + n,
    l = lr(c => r("distance", Math.round($e((.5 - c.x) / .04, 10, 60))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.3,
      depth: 3.2
    }), t.jsx(Le, {
      at: [0, .13, .95],
      length: 4.8,
      max: 120,
      unit: "cm"
    }), t.jsx(R, {
      at: [0, .12, 0],
      size: [.45, .24, 2.2],
      color: "#a58b60"
    }), t.jsx(k, {
      from: [0, .2, -.9],
      to: [0, 2.65, -.9],
      radius: .03
    }), t.jsx(k, {
      from: [0, .2, .9],
      to: [0, 2.65, .9],
      radius: .03
    }), [.45, 2.65].map(c => t.jsx(k, {
      from: [0, c, -.9],
      to: [0, c, .9],
      radius: .022,
      color: "#adbdc2"
    }, c)), [-.9, .9].map(c => t.jsx(R, {
      at: [0, .42, c],
      size: [.11, .14, .14],
      color: "#adbdc2"
    }, c)), t.jsxs("mesh", {
      position: [0, 1.55, 0],
      rotation: [0, -Math.PI / 2, 0],
      children: [t.jsx("planeGeometry", {
        args: [1.8, 2.2]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#afd8e1",
        transparent: !0,
        opacity: .18,
        metalness: .5,
        roughness: .13,
        side: ae,
        depthWrite: !1
      }), t.jsx(ui, {
        color: "#cbd5cf"
      })]
    }), t.jsx("group", {
      ...l,
      children: t.jsx(Hf, {
        x: -a,
        height: n
      })
    }), t.jsx(Hf, {
      x: a,
      height: n,
      virtual: !0
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-a, i + .5, 0],
        children: "物体 · 拖动调物距"
      }), t.jsx(y, {
        at: [a, i + .5, 0],
        children: "虚像 · 等大正立"
      }), t.jsx(y, {
        at: [0, 2.95, 0],
        children: "半透示意镜面"
      }), [-.25, .25].map((c, d) => {
        const u = [-2.7, 1.1, 1.3 + c],
          h = Bw(a, i, u);
        return t.jsxs("group", {
          children: [t.jsx(de, {
            from: [-a, i, 0],
            to: h
          }), t.jsx(de, {
            from: h,
            to: u
          }), t.jsx(q, {
            points: [h, [a, i, 0]],
            color: "#8dcfe8",
            dashed: !0,
            dashSize: .07,
            gapSize: .05
          })]
        }, d);
      }), t.jsx(q, {
        points: [[-a, .32, .8], [a, .32, .8]],
        color: "#8fbdcf",
        dashed: !0,
        dashSize: .08,
        gapSize: .05
      })]
    }), t.jsx(U, {
      at: [-2.4, .15, 1.4],
      label: "物体远离镜面",
      onClick: () => r("distance", Math.min(60, e.distance + 5))
    })]
  });
}
const Scene = fS;

export { Scene };
export default Scene;
