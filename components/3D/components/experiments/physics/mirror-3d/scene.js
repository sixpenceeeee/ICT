// 3D 交互场景组件：平面镜虚像的可见范围与观察位置 (mirror-3d)
import { $e, Ai, I, Le, Me, Ms, R, U, ae, de, k, q, t, ui, y, ys } from "../../../_shared/runtime.js";
import { Mc, lg, pu, wc } from "./model.js";

const rw = ["#dd7052", "#6ba6cd", "#e6c16a", "#71a897", "#af89bd"];
const Do = e => e.map(s => s * 4);
function gf({
  distance: e,
  z: s,
  virtual: r = !1
}) {
  const o = Mc.map(n => Do(n)),
    a = Do(pu);
  return t.jsxs("group", {
    position: [e, 0, s],
    scale: [r ? -1 : 1, 1, 1],
    children: [!r && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [0, .06, 0],
        size: [.44, .12, .48],
        color: "#425a63"
      }), t.jsx(k, {
        from: [0, .12, 0],
        to: [0, .64, 0],
        radius: .033,
        color: "#b1a279"
      })]
    }), o.map((n, i) => t.jsxs("group", {
      children: [r ? t.jsx(q, {
        points: [a, n],
        color: "#83bbd3",
        lineWidth: 1.5,
        transparent: !0,
        opacity: .25,
        dashed: !0,
        dashSize: .04,
        gapSize: .025
      }) : t.jsx(k, {
        from: a,
        to: n,
        radius: .012,
        color: "#a4aead"
      }), t.jsxs("mesh", {
        position: n,
        castShadow: !r,
        children: [t.jsx("sphereGeometry", {
          args: [wc[i] * 4, 28, 20]
        }), t.jsx("meshStandardMaterial", {
          color: r ? "#89c9e4" : rw[i],
          transparent: r,
          opacity: r ? .32 : 1,
          depthWrite: !r,
          metalness: r ? 0 : .35,
          roughness: .3
        })]
      }), t.jsxs("mesh", {
        position: [n[0] + wc[i] * 4 + .001, n[1], n[2]],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("circleGeometry", {
          args: [.025, 24]
        }), t.jsx("meshBasicMaterial", {
          color: r ? "#9be1ff" : "#fff5cf",
          transparent: !0,
          opacity: r ? .4 : 1,
          side: ae,
          depthWrite: !r
        })]
      })]
    }, i)), t.jsxs("mesh", {
      position: a,
      castShadow: !r,
      children: [t.jsx("boxGeometry", {
        args: [.14, .14, .14]
      }), t.jsx("meshStandardMaterial", {
        color: r ? "#89c9e4" : "#9ea7a6",
        transparent: r,
        opacity: r ? .22 : 1,
        depthWrite: !r,
        metalness: .5,
        roughness: .28
      })]
    })]
  });
}
function ow({
  at: e,
  target: s
}) {
  const r = new I(...e),
    o = new I(...s).sub(r).normalize(),
    a = new ys().setFromUnitVectors(new I(0, 0, 1), o),
    n = r.clone().addScaledVector(o, -.15);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [n.x, .06, n.z],
      size: [.4, .12, .4],
      color: "#475e64"
    }), t.jsx(k, {
      from: [n.x, .12, n.z],
      to: [n.x, n.y - .07, n.z],
      radius: .025
    }), t.jsxs("group", {
      position: e,
      quaternion: a,
      children: [t.jsxs("mesh", {
        position: [0, 0, -.15],
        scale: [.21, .16, .15],
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [1, 40, 28]
        }), t.jsx("meshStandardMaterial", {
          color: "#e3e5dc",
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, .001],
        children: [t.jsx("circleGeometry", {
          args: [.082, 40]
        }), t.jsx("meshStandardMaterial", {
          color: "#3b7c9c",
          roughness: .18
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, .003],
        children: [t.jsx("circleGeometry", {
          args: [.038, 32]
        }), t.jsx("meshBasicMaterial", {
          color: "#101c25"
        })]
      })]
    })]
  });
}
function aw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = lg(e.distance / 100, e.objectZ / 100, e.eyeDistance / 100, e.eyeZ / 100, e.eyeHeight / 100, e.mirrorWidth / 100),
    n = Do(a.eye),
    i = e.mirrorWidth * .04,
    l = Ai(new Ms(new I(0, 1, 0), -.85), [.5 - e.distance * .04, .85, e.objectZ * .04], d => {
      r("distance", Math.round($e((.5 - d.x) / .04, 20, 40))), r("objectZ", Math.round($e(d.z / .04, -20, 20)));
    }, o),
    c = Ai(new Ms(new I(0, 1, 0), -(.75 + n[1])), [.5 + n[0], .75 + n[1], n[2]], d => {
      r("eyeDistance", Math.round($e((.5 - d.x) / .04, 50, 80))), r("eyeZ", Math.round($e(d.z / .04, -80, 80)));
    }, o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7.8,
      depth: 7.4
    }), t.jsx(R, {
      at: [0, .1, 0],
      size: [.45, .2, i + .4],
      color: "#8e9b9e"
    }), [-1, 1].map(d => t.jsx(k, {
      from: [0, .2, d * (i / 2 + .03)],
      to: [0, 2.46, d * (i / 2 + .03)],
      radius: .03,
      color: "#b6c2c2"
    }, d)), [.37, 2.43].map(d => t.jsx(k, {
      from: [0, d, -i / 2 - .03],
      to: [0, d, i / 2 + .03],
      radius: .03,
      color: "#b6c2c2"
    }, d)), t.jsxs("mesh", {
      position: [0, 1.4, 0],
      rotation: [0, -Math.PI / 2, 0],
      children: [t.jsx("planeGeometry", {
        args: [i, 2]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#bad3da",
        transparent: !0,
        opacity: .18,
        metalness: .65,
        roughness: .1,
        side: ae,
        depthWrite: !1
      }), t.jsx(ui, {
        color: "#bdced3"
      })]
    }), t.jsx("group", {
      ...l,
      children: t.jsx(gf, {
        distance: -e.distance * .04,
        z: e.objectZ * .04
      })
    }), t.jsx(gf, {
      distance: e.distance * .04,
      z: e.objectZ * .04,
      virtual: !0
    }), t.jsx("group", {
      ...c,
      children: t.jsx(ow, {
        at: n,
        target: [0, 1.3, 0]
      })
    }), t.jsx(Le, {
      at: [0, .15, 2.1],
      length: 3.2,
      max: 80,
      unit: "cm"
    }), s && t.jsxs(t.Fragment, {
      children: [a.rays.filter(d => d.visible).map((d, u) => t.jsxs("group", {
        children: [t.jsx(de, {
          from: Do(d.object),
          to: Do(d.hit),
          color: "#dec288"
        }), t.jsx(de, {
          from: Do(d.hit),
          to: n,
          color: "#dec288"
        }), t.jsx(q, {
          points: [Do(d.hit), Do(d.image)],
          color: "#7db8d4",
          transparent: !0,
          opacity: .55,
          dashed: !0,
          dashSize: .06,
          gapSize: .04
        }), t.jsxs("mesh", {
          position: Do(d.hit),
          children: [t.jsx("sphereGeometry", {
            args: [.024, 16, 12]
          }), t.jsx("meshBasicMaterial", {
            color: "#f3d290"
          })]
        })]
      }, u)), t.jsx(y, {
        at: [-e.distance * .04, 2.05, e.objectZ * .04],
        children: "三维标志物 · 采样球面亮点"
      }), t.jsx(y, {
        at: [e.distance * .04, 2.05, e.objectZ * .04],
        children: "对称虚像构造"
      }), t.jsxs(y, {
        at: [n[0], n[1] + .45, n[2]],
        children: ["眼位 · 可见 ", a.visible, "/", a.total, " 个亮点"]
      }), t.jsxs(y, {
        at: [0, 2.85, 0],
        children: ["有限镜面宽 ", e.mirrorWidth, " cm"]
      }), a.blocked > 0 && t.jsxs(y, {
        at: [-.1, 1.3, 1.6],
        children: ["另有 ", a.blocked, " 条光路被标志物遮挡"]
      }), a.aperture === 0 && t.jsx(y, {
        at: [-.1, 1.3, 1.6],
        children: "当前五条视线均未击中镜面"
      })]
    }), t.jsx(U, {
      at: [-2.9, .15, 2.45],
      label: "眼位移到镜面正前",
      onClick: () => r("eyeZ", 0)
    })]
  });
}
const Scene = aw;

export { Scene };
export default Scene;
