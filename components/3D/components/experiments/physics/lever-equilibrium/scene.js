// 3D 交互场景组件：探究施力角度对杠杆平衡的影响 (lever-equilibrium)
import { $e, Ai, Bs, I, Le, Me, Ms, R, U, de, k, q, t, ws, y, ys } from "../../../_shared/runtime.js";
import { cg } from "./model.js";

function nw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const n = e.loadArm * .08,
    i = e.effortArm * .08,
    l = 2.1,
    c = cg(e.mass / 1e3, e.loadArm / 100, e.effortArm / 100, e.angle, e.force),
    d = new I(c.direction[0], c.direction[1], 0),
    u = new I(i, l, 0),
    h = u.clone().addScaledVector(d, .638),
    m = u.clone().addScaledVector(d, 1),
    f = new ys().setFromUnitVectors(new I(0, 1, 0), d),
    x = Ai(new Ms(new I(0, 0, 1), 0), [.5 + m.x, .75 + m.y, 0], b => r("angle", Math.round($e(Math.atan2(l - (b.y - .75), b.x - .5 - i) * 180 / Math.PI, 20, 90))), o),
    p = [c.foot[0] * 8, l + c.foot[1] * 8, .22],
    g = i * Math.cos(e.angle * Math.PI / 180) + .25;
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.8,
      depth: 3.2
    }), t.jsx(R, {
      at: [0, .1, -.16],
      size: [1.3, .2, 1]
    }), t.jsx(k, {
      from: [0, .2, -.15],
      to: [0, l, -.15],
      radius: .055
    }), t.jsx(R, {
      at: [0, l, -.12],
      size: [.32, .35, .24],
      color: "#5f7480"
    }), t.jsx(R, {
      at: [.4, l, 0],
      size: [4.4, .18, .17],
      color: "#bdc5c4"
    }), t.jsx(Le, {
      at: [-.8, l, .112],
      length: 1.6,
      max: 20,
      unit: "cm",
      reverse: !0
    }), t.jsx(Le, {
      at: [1.2, l, .112],
      length: 2.4,
      max: 30,
      unit: "cm"
    }), t.jsxs("mesh", {
      position: [0, l, .18],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.1, .1, .14, 32]
      }), t.jsx("meshStandardMaterial", {
        color: "#b49e65",
        metalness: .8,
        roughness: .25
      })]
    }), t.jsxs("mesh", {
      position: [0, l, -.24],
      children: [t.jsx("torusGeometry", {
        args: [.15, .045, 12, 36]
      }), t.jsx("meshStandardMaterial", {
        color: "#93473b",
        metalness: .55,
        roughness: .3
      })]
    }), t.jsx(k, {
      from: [-.25, l - .09, -.24],
      to: [.25, l - .09, -.24],
      radius: .028,
      color: "#b5ada0"
    }), t.jsx(R, {
      at: [.22, l - .09, -.24],
      size: [.1, .14, .14],
      color: "#93473b"
    }), t.jsx(k, {
      from: [-n, l - .09, 0],
      to: [-n, l - .6, 0],
      radius: .015
    }), t.jsx(ws, {
      at: [-n, l - .6 - .284, 0],
      grams: e.mass,
      scale: .8
    }), t.jsxs("mesh", {
      position: [i, l, 0],
      children: [t.jsx("torusGeometry", {
        args: [.045, .012, 10, 28]
      }), t.jsx("meshStandardMaterial", {
        color: "#9f8960",
        metalness: .8,
        roughness: .25
      })]
    }), t.jsx("group", {
      position: h,
      quaternion: f,
      scale: .55,
      children: t.jsx(Bs, {
        value: e.force,
        max: 20
      })
    }), t.jsx(k, {
      from: h.clone().addScaledVector(d, .044).toArray(),
      to: m.toArray(),
      radius: .015,
      color: "#c6b682"
    }), t.jsxs("group", {
      ...x,
      children: [t.jsxs("mesh", {
        position: m,
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [.11, 28, 20]
        }), t.jsx("meshStandardMaterial", {
          color: "#8f4939",
          roughness: .35
        })]
      }), t.jsx(R, {
        at: [m.x, .08, -.2],
        size: [.46, .16, .5],
        color: "#465d66"
      }), t.jsx(k, {
        from: [m.x, .16, -.2],
        to: [m.x, m.y, -.2],
        radius: .026
      }), t.jsx(k, {
        from: [m.x, m.y, -.2],
        to: m.toArray(),
        radius: .025
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[i - d.x * g, l - d.y * g, .22], [i + d.x * 1.1, l + d.y * 1.1, .22]],
        color: "#d8ab70",
        dashed: !0,
        dashSize: .06,
        gapSize: .04
      }), t.jsx(q, {
        points: [[0, l, .22], p],
        color: "#89cad9",
        lineWidth: 2
      }), e.force > 0 && t.jsx(de, {
        from: [i, l, .3],
        to: [i + d.x * .8, l + d.y * .8, .3],
        color: "#e5b374"
      }), t.jsx(de, {
        from: [-n, l - .3, .3],
        to: [-n, l - .9, .3],
        color: "#88bad3"
      }), t.jsx(de, {
        from: [0, l, .4],
        to: [c.pivotForce[0] / Math.hypot(...c.pivotForce) * .7, l + c.pivotForce[1] / Math.hypot(...c.pivotForce) * .7, .4],
        color: "#94cda7"
      }), t.jsx(q, {
        points: [new I(...p).addScaledVector(d, .09).toArray(), new I(...p).addScaledVector(d, .09).add(new I(-p[0], l - p[1], 0).normalize().multiplyScalar(.09)).toArray(), new I(...p).add(new I(-p[0], l - p[1], 0).normalize().multiplyScalar(.09)).toArray()],
        color: "#b9e0e5"
      }), t.jsxs(y, {
        at: [p[0] / 2, l + (p[1] - l) / 2 + .25, .25],
        children: ["垂直力臂 ", (c.arm * 100).toFixed(2), " cm"]
      }), t.jsxs(y, {
        at: [i, 3.65, 0],
        children: ["施力角 ", e.angle, "° · 拖动红色握柄"]
      }), t.jsxs(y, {
        at: [-n, 1.02, .2],
        children: ["负载 ", e.mass, " g"]
      }), t.jsxs(y, {
        at: [-.45, 3.2, .2],
        children: ["支点反力：左 ", (-c.pivotForce[0]).toFixed(2), " N · 上 ", c.pivotForce[1].toFixed(2), " N"]
      }), t.jsxs(y, {
        at: [0, .45, .7],
        children: ["定位夹力矩 ", Math.abs(c.holdingTorque).toFixed(4), " N·m", Math.abs(c.holdingTorque) > 1e-8 ? c.holdingTorque > 0 ? " 逆时针" : " 顺时针" : ""]
      })]
    }), t.jsx(U, {
      at: [2, .2, 1.1],
      label: "调整到平衡所需拉力",
      onClick: () => r("force", Math.round(c.required * 1e3) / 1e3)
    })]
  });
}
const Scene = nw;

export { Scene };
export default Scene;
