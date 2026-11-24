// 3D 交互场景组件：观察光的色散 (prism)
import { $e, Me, Mr, R, U, ae, de, j, k, lr, q, t, ui, y } from "../../../_shared/runtime.js";
import { Y0 } from "./model.js";

const Wf = [{
  nm: 700,
  color: "#ff6455"
}, {
  nm: 620,
  color: "#ffad47"
}, {
  nm: 580,
  color: "#ffe56b"
}, {
  nm: 530,
  color: "#88ef84"
}, {
  nm: 480,
  color: "#65dceb"
}, {
  nm: 450,
  color: "#6f99ff"
}, {
  nm: 420,
  color: "#ae7fff"
}];
function Vf(e, s, r) {
  const o = Y0(e, s, r),
    a = [-.5196, 2, 0],
    n = Math.tan(o.insideAngle),
    i = (.9 - .5196 * n) / (Math.sqrt(3) + n),
    l = [i, 2 + (i + .5196) * n, 0],
    c = [2.2, l[1] + (2.2 - i) * Math.tan(o.outsideAngle ?? 0), 0],
    d = [-2.9, a[1] + (-2.9 - a[0]) * Math.tan((e - 30) * Math.PI / 180), 0];
  return {
    ray: o,
    entry: a,
    exit: l,
    screen: c,
    source: d
  };
}
function xS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = j.useMemo(() => {
      const c = new Mr();
      return c.moveTo(0, 1.2), c.lineTo(-1.0392, -.6), c.lineTo(1.0392, -.6), c.closePath(), c;
    }, []),
    n = Vf(e.incidence, 580, e.glass),
    i = e.color === 0 ? "#f8f6dc" : Wf[e.color - 1].color,
    l = lr(c => r("incidence", Math.round($e(30 + Math.atan2(2 - (c.y - .75), 2.3804) * 180 / Math.PI, 42, 60))), o);
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 7,
      depth: 2.7
    }), t.jsx(R, {
      at: [0, .12, 0],
      size: [2.3, .24, 1.3],
      color: "#263b4e"
    }), t.jsx(k, {
      from: [0, .24, 0],
      to: [0, 1.06, 0],
      radius: .055
    }), t.jsx(R, {
      at: [0, 1.07, 0],
      size: [2.18, .06, .9],
      color: "#71828b"
    }), [-.98, .98].map(c => t.jsx(R, {
      at: [c, 1.11, 0],
      size: [.07, .12, .94],
      color: "#b09b6e"
    }, c)), t.jsxs("mesh", {
      position: [0, 1.7, -.4],
      onClick: c => {
        c.stopPropagation(), r("glass", e.glass ? 0 : 1);
      },
      castShadow: !0,
      children: [t.jsx("extrudeGeometry", {
        args: [a, {
          depth: .8,
          bevelEnabled: !0,
          bevelSize: .008,
          bevelThickness: .008,
          bevelSegments: 2,
          steps: 1
        }]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b7e3ef",
        transmission: .8,
        thickness: .8,
        roughness: .07,
        ior: n.ray.n,
        transparent: !0,
        opacity: .65,
        depthWrite: !1
      }), t.jsx(ui, {
        color: "#b0d5dd"
      })]
    }), t.jsx(R, {
      at: [n.source[0], .08, 0],
      size: [.65, .16, .65],
      color: "#687c85"
    }), t.jsx(k, {
      from: [n.source[0], .16, 0],
      to: [n.source[0], n.source[1], 0],
      radius: .035
    }), t.jsxs("group", {
      position: n.source,
      rotation: [0, 0, (e.incidence - 30) * Math.PI / 180],
      ...l,
      children: [t.jsx(R, {
        size: [.48, .38, .48],
        color: "#a8b5ba"
      }), t.jsxs("mesh", {
        position: [.26, 0, 0],
        rotation: [0, 0, Math.PI / 2],
        children: [t.jsx("cylinderGeometry", {
          args: [.12, .12, .08, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#2f414c",
          metalness: .7,
          roughness: .25
        })]
      }), t.jsxs("mesh", {
        position: [.302, 0, 0],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("planeGeometry", {
          args: [.025, .11]
        }), t.jsx("meshBasicMaterial", {
          color: i,
          toneMapped: !1
        })]
      })]
    }), t.jsx(R, {
      at: [2.2, .1, 0],
      size: [.55, .2, 1.6],
      color: "#b6bcb9"
    }), t.jsx(R, {
      at: [2.235, 1.5, 0],
      size: [.06, 2.85, 1.35],
      color: "#9aa9ae"
    }), t.jsxs("mesh", {
      position: [2.2, 1.5, 0],
      rotation: [0, -Math.PI / 2, 0],
      children: [t.jsx("planeGeometry", {
        args: [1.3, 2.8]
      }), t.jsx("meshStandardMaterial", {
        color: "#e6e4d6",
        side: ae
      }), t.jsx(ui, {
        color: "#abb7bb"
      })]
    }), t.jsx(q, {
      points: [[n.source[0] + .303 * Math.cos((e.incidence - 30) * Math.PI / 180), n.source[1] + .303 * Math.sin((e.incidence - 30) * Math.PI / 180), 0], n.entry],
      color: i,
      lineWidth: 2.5
    }), Wf.filter((c, d) => e.color === 0 || d === e.color - 1).map(({
      nm: c,
      color: d
    }) => {
      const u = Vf(e.incidence, c, e.glass);
      return t.jsxs("group", {
        children: [t.jsx(q, {
          points: [u.entry, u.exit, u.screen],
          color: d,
          lineWidth: 1.7
        }), t.jsxs("mesh", {
          position: [2.195, u.screen[1], 0],
          rotation: [0, -Math.PI / 2, 0],
          children: [t.jsx("planeGeometry", {
            args: [.65, .016]
          }), t.jsx("meshBasicMaterial", {
            color: d,
            side: ae
          })]
        }), s && t.jsx(de, {
          from: u.exit,
          to: u.screen,
          color: d
        })]
      }, c);
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-2.8, 1.7, 0],
        children: "白光源 · 拖动调入射角"
      }), t.jsx(y, {
        at: [0, 3.25, 0],
        children: "60° 棱镜 · 点击切换玻璃"
      }), t.jsx(y, {
        at: [2.2, 3.2, 0],
        children: "光屏 · 红光偏折小，紫光大"
      })]
    }), t.jsx(U, {
      at: [-2, .15, 1],
      label: e.color ? "切换白光" : "只看红光",
      onClick: () => r("color", e.color ? 0 : 1)
    })]
  });
}
const Scene = xS;

export { Scene };
export default Scene;
