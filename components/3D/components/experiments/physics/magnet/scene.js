// 3D 交互场景组件：用小磁针观察条形磁铁周围的磁场方向 (magnet)
import { I, Me, Ms, R, U, es, j, k, oe, q, t, y, ys, zt } from "../../../_shared/runtime.js";
import { di } from "./model.js";

function pS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = j.useRef(null),
    n = j.useRef(!1),
    i = j.useRef(new I()),
    l = di(e.x, e.z, e.polarity ? -1 : 1),
    c = j.useMemo(() => Array.from({
      length: 16
    }, (h, m) => {
      let f = -.8 + .16 * Math.cos(m / 16 * Math.PI * 2),
        x = .16 * Math.sin(m / 16 * Math.PI * 2);
      const p = [];
      for (let g = 0; g < 650 && !(Math.abs(f) > 3 || Math.abs(x) > 2.1 || Math.hypot(f - .8, x) < .17); g++) {
        p.push([f, .3, x]);
        const b = di(f, x),
          v = Math.hypot(b.x, b.z);
        f += b.x / v * .018, x += b.z / v * .018;
      }
      return p;
    }), []),
    d = j.useMemo(() => {
      const h = document.createElement("canvas");
      h.width = 512, h.height = 512;
      const m = h.getContext("2d");
      m.fillStyle = "#ece9d9", m.fillRect(0, 0, 512, 512), m.fillStyle = "#4b5a60", m.textAlign = "center", m.textBaseline = "middle", m.font = "24px Arial", [["0°", 440, 256], ["90°", 256, 440], ["180°", 72, 256], ["270°", 256, 72]].forEach(([x, p, g]) => m.fillText(String(x), Number(p), Number(g)));
      const f = new es(h);
      return f.colorSpace = zt, f;
    }, []);
  j.useEffect(() => () => d.dispose(), [d]), oe((h, m) => {
    if (a.current) {
      const f = Math.atan2(Math.sin(-l.angle - a.current.rotation.y), Math.cos(-l.angle - a.current.rotation.y));
      a.current.rotation.y += f * (1 - Math.exp(-m * 7));
    }
  });
  const u = h => {
    n.current && (h.stopPropagation(), n.current = !1, o(!1), h.target.releasePointerCapture?.(h.pointerId));
  };
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.6,
      depth: 4.7
    }), [-.75, .75].map(h => t.jsx(R, {
      at: [h, .075, 0],
      size: [.25, .15, .5],
      color: "#333d41"
    }, h)), t.jsxs("group", {
      onClick: h => {
        h.stopPropagation(), r("polarity", e.polarity ? 0 : 1);
      },
      children: [t.jsx(R, {
        at: [-.5, .3, 0],
        size: [1, .3, .45],
        color: e.polarity ? "#447cb1" : "#ba4e46"
      }), t.jsx(R, {
        at: [.5, .3, 0],
        size: [1, .3, .45],
        color: e.polarity ? "#ba4e46" : "#447cb1"
      }), t.jsx(y, {
        at: [-.7, .56, 0],
        children: e.polarity ? "S" : "N"
      }), t.jsx(y, {
        at: [.7, .56, 0],
        children: e.polarity ? "N" : "S"
      })]
    }), s && c.filter(h => h.length > 1).map((h, m) => {
      const f = h[Math.floor(h.length * .58)],
        x = di(f[0], f[2], e.polarity ? -1 : 1),
        p = new ys().setFromUnitVectors(new I(0, 1, 0), new I(x.x, 0, x.z).normalize());
      return t.jsxs("group", {
        children: [t.jsx(q, {
          points: h,
          color: "#b2a572",
          lineWidth: 1,
          transparent: !0,
          opacity: .6
        }), t.jsxs("mesh", {
          position: f,
          quaternion: p,
          children: [t.jsx("coneGeometry", {
            args: [.028, .12, 10]
          }), t.jsx("meshBasicMaterial", {
            color: "#d3be78"
          })]
        })]
      }, m);
    }), t.jsxs("group", {
      position: [e.x, .2, e.z],
      onPointerDown: h => {
        h.stopPropagation(), n.current = !0, o(!0), h.target.setPointerCapture?.(h.pointerId);
      },
      onPointerMove: h => {
        n.current && (h.stopPropagation(), h.ray.intersectPlane(new Ms(new I(0, 1, 0), -.95), i.current) && (r("x", Math.max(-2.5, Math.min(2.5, Math.round((i.current.x - .5) * 10) / 10))), r("z", Math.max(.65, Math.min(1.8, Math.round(i.current.z * 20) / 20)))));
      },
      onPointerUp: u,
      onPointerCancel: u,
      children: [t.jsxs("mesh", {
        position: [0, -.13, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.32, .35, .14, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#303b40",
          roughness: .8
        })]
      }), t.jsxs("mesh", {
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.4, .4, .13, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#c9af74",
          metalness: .8,
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [0, .076, 0],
        rotation: [-Math.PI / 2, 0, 0],
        children: [t.jsx("circleGeometry", {
          args: [.35, 64]
        }), t.jsx("meshBasicMaterial", {
          map: d,
          toneMapped: !1
        })]
      }), Array.from({
        length: 36
      }, (h, m) => t.jsx("group", {
        rotation: [0, m / 36 * Math.PI * 2, 0],
        children: t.jsx(k, {
          from: [.29, .08, 0],
          to: [.34, .08, 0],
          radius: m % 9 ? .004 : .01,
          color: "#465960"
        })
      }, m)), t.jsx("group", {
        ref: a,
        position: [0, .1, 0],
        children: [-1, 1].map(h => t.jsxs("mesh", {
          position: [h * .13, 0, 0],
          rotation: [0, 0, -h * Math.PI / 2],
          children: [t.jsx("coneGeometry", {
            args: [.055, .32, 4]
          }), t.jsx("meshStandardMaterial", {
            color: h > 0 ? "#c64d42" : "#567b9e",
            metalness: .3,
            roughness: .3
          })]
        }, h))
      }), t.jsxs("mesh", {
        position: [0, .13, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.035, 16, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#b2a37b"
        })]
      }), t.jsxs("mesh", {
        position: [0, .18, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.36, .36, .012, 64]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#d4e6e8",
          transmission: .65,
          transparent: !0,
          opacity: .18,
          roughness: .05,
          depthWrite: !1
        })]
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, .75, -.5],
        children: "点击磁铁交换 N / S"
      }), t.jsx(y, {
        at: [e.x, .8, e.z],
        children: "拖动指南针 · 红端为 N 极"
      })]
    }), t.jsx(U, {
      at: [-2, .15, 1.9],
      label: "指南针移至另一侧",
      onClick: () => r("x", e.x > 0 ? -1.8 : 1.8)
    })]
  });
}
const Scene = pS;

export { Scene };
export default Scene;
