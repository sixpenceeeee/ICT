// 3D 交互场景组件：大气压的测量 (atmosphere)
import { $e, Le, Me, Mo, R, U, ae, de, k, kw, lr, q, t, y } from "../../../_shared/runtime.js";
import { yg } from "./model.js";

function Aw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = yg(e.pressure * 1e3, e.angle),
    n = e.angle * Math.PI / 180,
    i = 3,
    l = .22,
    c = .4,
    d = l + 3.3 * Math.cos(n),
    u = c + a.height * i,
    h = (u - l) / Math.cos(n),
    m = lr(f => r("angle", Math.round($e(Math.atan2(f.x - .5, f.y - .75 - l) * 180 / Math.PI, 0, 25))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.4,
      depth: 2.7
    }), t.jsx(Mo, {
      x: -.95,
      z: -.3,
      height: 3.6,
      arm: .95
    }), t.jsx(R, {
      at: [.1, .06, 0],
      size: [1.8, .12, 1.3],
      color: "#33454c"
    }), t.jsxs("mesh", {
      position: [0, .26, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.65, .65, .32, 64, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#c5dde0",
        transparent: !0,
        opacity: .18,
        roughness: .12,
        side: ae,
        depthWrite: !1
      })]
    }), t.jsxs("mesh", {
      position: [0, .26, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.62, .62, .28, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#9aafb6",
        metalness: .96,
        roughness: .12
      })]
    }), t.jsxs("mesh", {
      position: [0, c + .003, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("circleGeometry", {
        args: [.62, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#c1d3d8",
        metalness: 1,
        roughness: .1
      })]
    }), t.jsxs("group", {
      position: [0, l, 0],
      rotation: [0, 0, -n],
      ...m,
      children: [t.jsxs("mesh", {
        position: [0, 1.65, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.115, .115, 3.3, 48, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#c6e6e9",
          transparent: !0,
          opacity: .17,
          roughness: .08,
          side: ae,
          depthWrite: !1
        })]
      }), t.jsxs("mesh", {
        position: [0, 3.3, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.115, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#c6e6e9",
          transparent: !0,
          opacity: .3,
          roughness: .08,
          depthWrite: !1
        })]
      }), t.jsx(kw, {
        length: h,
        angle: n
      }), [.75, 2.65].map(f => t.jsx("group", {
        children: t.jsxs("mesh", {
          position: [0, f, 0],
          rotation: [Math.PI / 2, 0, 0],
          children: [t.jsx("torusGeometry", {
            args: [.13, .025, 10, 32]
          }), t.jsx("meshStandardMaterial", {
            color: "#c9b378",
            metalness: .8,
            roughness: .3
          })]
        })
      }, f))]
    }), [.75, 2.65].map(f => t.jsx(k, {
      from: [-.95, l + f * Math.cos(n), -.3],
      to: [f * Math.sin(n), l + f * Math.cos(n), -.155],
      radius: .025,
      color: "#b0a77b"
    }, f)), t.jsx(Le, {
      at: [1.75, c + 1.35, .02],
      length: 2.7,
      max: 90,
      unit: "cm",
      vertical: !0
    }), t.jsx(R, {
      at: [1.75, .08, 0],
      size: [.7, .16, .65],
      color: "#40545e"
    }), t.jsx(k, {
      from: [1.75, .16, -.06],
      to: [1.75, 3.2, -.06],
      radius: .035
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-.55, c, .16], [1.92, c, .16]],
        color: "#a2c6cb",
        dashed: !0,
        dashSize: .08,
        gapSize: .05
      }), t.jsx(q, {
        points: [[h * Math.sin(n), u, .16], [1.92, u, .16]],
        color: "#d9c18a",
        dashed: !0,
        dashSize: .08,
        gapSize: .05
      }), t.jsx(de, {
        from: [1.42, c + .02, .18],
        to: [1.42, u, .18],
        color: "#dec287"
      }), t.jsxs(y, {
        at: [1.48, (c + u) / 2, .35],
        children: ["h = ", (a.height * 100).toFixed(2), " cm"]
      }), t.jsx(y, {
        at: [3.3 * Math.sin(n), d - .3, 0],
        children: "封闭端 · 托里拆利真空"
      }), t.jsx(y, {
        at: [-.45, .75, .6],
        children: "水银槽 · 自由液面"
      })]
    }), t.jsx(U, {
      at: [-1.55, .2, .85],
      label: "恢复竖直",
      onClick: () => r("angle", 0)
    }), t.jsx(U, {
      at: [.35, .08, 1.02],
      label: "倾斜 20°",
      onClick: () => r("angle", 20)
    })]
  });
}
const Scene = Aw;

export { Scene };
export default Scene;
