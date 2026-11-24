// 3D 交互场景组件：液面下不同深度的出水速度与射程 (liquid-pressure-demo)
import { $e, Be, D9, Kt, Le, Me, R, U, ae, k, o1, q, qo, s1, t, wa, y } from "../../../_shared/runtime.js";
import { K5 } from "./model.js";

function O9(e, s) {
  return [e.speed * s, e.hole - .5 * wa * s * s, 0];
}
function G9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = K5(e.level / 100, e.middle / 100, e.density, e.mode),
    n = .17,
    i = -1.732,
    l = ["#dbbf85", "#8ecbd6", "#b4a0d3"],
    c = s1(e.level, d => (d - qo - n) / Be * 100, d => r("level", Math.round($e(d, 32, 50))), o);
  return t.jsxs("group", {
    position: [.5, qo, 0],
    children: [t.jsx(Me, {
      width: 8.7,
      depth: 3.8
    }), t.jsx(R, {
      at: [-2.5, .075, 0],
      size: [1.6, .15, 1.6],
      color: "#53646c"
    }), t.jsxs("mesh", {
      position: [-2.5, .16, 0],
      children: [t.jsx("boxGeometry", {
        args: [1.5, .02, 1.5]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b7dce1",
        transparent: !0,
        opacity: .4
      })]
    }), t.jsx(D9, {
      holes: a.jets.map(d => d.hole * Be)
    }), [-1, 1].map(d => t.jsxs("mesh", {
      position: [-2.5, n + 2.65, d * .75],
      children: [t.jsx("boxGeometry", {
        args: [1.5, 5.3, .018]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b4e3e6",
        transparent: !0,
        opacity: .13,
        side: ae,
        depthWrite: !1
      })]
    }, d)), t.jsxs("mesh", {
      position: [-3.25, n + 2.65, 0],
      children: [t.jsx("boxGeometry", {
        args: [.018, 5.3, 1.5]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b4e3e6",
        transparent: !0,
        opacity: .13,
        side: ae,
        depthWrite: !1
      })]
    }), t.jsxs("mesh", {
      position: [-2.5, n + a.level * Be / 2, 0],
      children: [t.jsx("boxGeometry", {
        args: [1.48, a.level * Be, 1.48]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#398fb0",
        transparent: !0,
        opacity: .32,
        depthWrite: !1,
        roughness: .18
      })]
    }), t.jsxs("group", {
      ...c,
      children: [t.jsxs("mesh", {
        position: [-2.5, n + a.level * Be, 0],
        rotation: [-Math.PI / 2, 0, 0],
        children: [t.jsx("planeGeometry", {
          args: [1.48, 1.48]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#9cdeea",
          transparent: !0,
          opacity: .72,
          side: ae
        })]
      }), t.jsxs("mesh", {
        position: [-2.5, n + a.level * Be, .78],
        children: [t.jsx("sphereGeometry", {
          args: [.07, 20, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#a4d9de"
        })]
      })]
    }), t.jsx(o1, {
      x: -3.65,
      z: .78,
      bottom: n,
      max: 50
    }), t.jsx(k, {
      from: [-3.45, 0, -.55],
      to: [-3.45, 5.85, -.55],
      radius: .045
    }), t.jsx(k, {
      from: [-3.45, 5.85, -.55],
      to: [-2.8, 5.85, -.55],
      radius: .045
    }), t.jsx(k, {
      from: [-2.8, 5.85, -.55],
      to: [-2.8, 5.45, -.55],
      radius: .045
    }), t.jsx(q, {
      points: [[-2.8, 5.43, -.55], [-2.8, n + a.level * Be, -.55]],
      color: "#8bd0e4",
      lineWidth: 3
    }), t.jsx(R, {
      at: [1, .075, 0],
      size: [5.4, .15, 1.35],
      color: "#53636b"
    }), [-1, 1].map(d => t.jsx(R, {
      at: [1, .16, d * .67],
      size: [5.4, .17, .035],
      color: "#91a5ac"
    }, d)), t.jsxs("mesh", {
      position: [1, n, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("planeGeometry", {
        args: [5.35, 1.29]
      }), t.jsx("meshStandardMaterial", {
        color: "#658e9c",
        metalness: .2,
        roughness: .35
      })]
    }), a.jets.map((d, u) => {
      const h = Array.from({
        length: 61
      }, (m, f) => {
        const x = O9(d, d.fallTime * f / 60);
        return [i + x[0] * Be, n + x[1] * Be, 0];
      });
      return t.jsxs("group", {
        children: [t.jsxs("group", {
          position: [i, n + d.hole * Be, 0],
          rotation: [0, Math.PI / 2, 0],
          onClick: m => {
            m.stopPropagation(), r("mode", e.mode === u + 1 ? 0 : u + 1);
          },
          children: [t.jsxs("mesh", {
            children: [t.jsx("torusGeometry", {
              args: [.047, .013, 12, 32]
            }), t.jsx("meshStandardMaterial", {
              color: "#b79a61",
              metalness: .8,
              roughness: .25
            })]
          }), !d.open && t.jsxs("mesh", {
            position: [0, 0, .005],
            children: [t.jsx("circleGeometry", {
              args: [.034, 24]
            }), t.jsx("meshStandardMaterial", {
              color: "#30383b",
              side: ae
            })]
          })]
        }), d.open && t.jsxs(t.Fragment, {
          children: [t.jsx(q, {
            points: h,
            color: l[u],
            transparent: !0,
            opacity: .85,
            lineWidth: 3
          }), t.jsxs("mesh", {
            position: [i + d.range * Be, n + .008, 0],
            rotation: [-Math.PI / 2, 0, 0],
            children: [t.jsx("ringGeometry", {
              args: [.045, .065, 30]
            }), t.jsx("meshBasicMaterial", {
              color: l[u],
              side: ae
            })]
          })]
        }), s && t.jsxs(y, {
          at: [-1.4, n + d.hole * Be, .75],
          children: ["孔", u + 1, "静水头 ", Kt(d.pressure / 1e3, 2), " kPa"]
        })]
      }, u);
    }), t.jsx(R, {
      at: [i + 2.5, .04, 1.02],
      size: [5.05, .08, .31],
      color: "#53636b"
    }), t.jsx("group", {
      position: [i + 2.5, .1, 1.02],
      rotation: [-Math.PI / 2, 0, 0],
      children: t.jsx(Le, {
        length: 5,
        max: 50,
        unit: "cm"
      })
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [1.3, 5.8, 0],
        children: "理想补水保持液位 · 拖动水面"
      }), t.jsx(y, {
        at: [1.3, 4.8, 0],
        children: "孔高从接水面起算 · 轨迹为稳定条件示意"
      }), t.jsxs(y, {
        at: [1.3, 4.1, 0],
        children: ["射程/cm：", a.jets.map((d, u) => `${["低孔", "中孔", "高孔"][u]} ${d.open ? Kt(d.range * 100, 1) : "关闭"}`).join(" · ")]
      })]
    }), t.jsx(U, {
      at: [1, .05, 1.55],
      label: e.mode ? "打开全部小孔" : "只看中孔",
      onClick: () => r("mode", e.mode ? 0 : 2)
    })]
  });
}
const Scene = G9;

export { Scene };
export default Scene;
