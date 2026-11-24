// 3D 交互场景组件：家庭电路中电流过大的原因 (household-current)
import { I, Me, R, Tn, U, V0, V9, Ve, j, ng, ot, t, y } from "../../../_shared/runtime.js";
import { rg } from "./model.js";

function Rn({
  points: e,
  color: s = "#b95c40",
  radius: r = .023
}) {
  const o = j.useMemo(() => new ot(e.map(a => new I(...a))), [JSON.stringify(e)]);
  return t.jsxs("mesh", {
    castShadow: !0,
    children: [t.jsx("tubeGeometry", {
      args: [o, Math.max(20, e.length * 10), r, 10, !1]
    }), t.jsx("meshStandardMaterial", {
      color: s,
      roughness: .55
    })]
  });
}
function Y9({
  p: e,
  guides: s,
  change: r
}) {
  const o = ["heater", "kettle", "light", "fan"],
    a = o.map(m => e[m]),
    n = rg(a, !!e.short, e.breaker);
  j.useEffect(() => {
    e.breaker === 1 && n.needsTrip && r("breaker", 2);
  }, [e.breaker, n.needsTrip, r]);
  const i = () => r("breaker", n.needsTrip ? 2 : 1),
    l = m => r(m, e[m] ? 0 : 1),
    c = [-1.55, -.12, 1.31, 2.74],
    d = 2.9,
    u = .45,
    h = -.14;
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 8.4,
      depth: 2.8
    }), t.jsx(R, {
      at: [0, 1.7, -.55],
      size: [8, 3.4, .15],
      color: "#3d4a55"
    }), [-3.65, 3.65].map(m => t.jsx(R, {
      at: [m, .08, -.4],
      size: [.45, .16, 1.1],
      color: "#23333b"
    }, m)), t.jsx(R, {
      at: [-3.1, 1.55, -.325],
      size: [1.2, 2.35, .3],
      color: "#c3c7c0"
    }), t.jsx(V0, {
      at: [-3.1, 2.46, -.16],
      text: "220 V ~",
      color: "#263b44",
      width: 1,
      height: .24
    }), t.jsx(Ve, {
      position: [-3.1, 2.12, -.15],
      size: [.9, .35, .04],
      color: "#142a2b"
    }), t.jsx(V0, {
      at: [-3.1, 2.12, -.12],
      text: `${n.current.toFixed(2)} A`,
      color: "#a8e6bd",
      width: .85,
      height: .2
    }), t.jsxs("group", {
      onClick: m => {
        m.stopPropagation(), e.breaker === 1 ? r("breaker", 0) : i();
      },
      children: [t.jsx(R, {
        at: [-3.1, 1.5, -.08],
        size: [.7, .65, .22],
        color: "#e1e0d2"
      }), t.jsxs("mesh", {
        position: [-3.1, e.breaker === 1 ? 1.62 : e.breaker === 2 ? 1.48 : 1.35, .06],
        rotation: [e.breaker === 1 ? -.25 : .25, 0, 0],
        children: [t.jsx("boxGeometry", {
          args: [.42, .18, .15]
        }), t.jsx("meshStandardMaterial", {
          color: e.breaker === 2 ? "#ae4d36" : "#344750"
        })]
      })]
    }), t.jsx(V0, {
      at: [-3.1, 1.05, -.12],
      text: "16 A 教学保护",
      color: "#31424b",
      width: 1.05,
      height: .17
    }), t.jsx(V0, {
      at: [-3.1, .77, -.12],
      text: e.breaker === 2 ? "保护断开" : e.breaker === 1 ? "合闸" : "手动断开",
      color: e.breaker === 2 ? "#993c2a" : "#34454d",
      width: 1,
      height: .17
    }), t.jsx(Rn, {
      points: [[-3.48, 2.72, h], [-3.48, d, h], [3.48, d, h]]
    }), t.jsx(Rn, {
      points: [[-3.48, .57, h], [-3.48, u, h], [3.48, u, h]],
      color: "#477792"
    }), t.jsx(Tn, {
      at: [-3.48, 2.72, h]
    }), t.jsx(Tn, {
      at: [-3.48, .57, h]
    }), c.map((m, f) => t.jsxs("group", {
      children: [t.jsx(Rn, {
        points: [[m, d, h], [m, 2.52, h]]
      }), t.jsx(Tn, {
        at: [m, d, h]
      }), t.jsxs("group", {
        onClick: x => {
          x.stopPropagation(), l(o[f]);
        },
        children: [t.jsx(R, {
          at: [m, 2.38, -.22],
          size: [.48, .38, .12],
          color: "#b7c4c1"
        }), t.jsxs("mesh", {
          position: [m, 2.38, -.12],
          rotation: [a[f] ? -.3 : .3, 0, 0],
          children: [t.jsx("boxGeometry", {
            args: [.23, .21, .13]
          }), t.jsx("meshStandardMaterial", {
            color: a[f] ? "#57877a" : "#374a51"
          })]
        })]
      }), t.jsx(Rn, {
        points: [[m, 2.22, h], [m, 2.13, h], [m - .32, 1.94, h]]
      }), t.jsx(Rn, {
        points: [[m + .32, 1.05, h], [m + .55, .7, h], [m + .55, u, h]],
        color: "#477792"
      }), t.jsx(Tn, {
        at: [m - .32, 1.94, h]
      }), t.jsx(Tn, {
        at: [m + .32, 1.05, h]
      }), t.jsx(Tn, {
        at: [m + .55, u, h]
      }), t.jsx(V9, {
        kind: f,
        x: m,
        powered: n.energized && !!a[f],
        toggle: () => l(o[f])
      }), s && t.jsxs(y, {
        at: [m, 3.17, 0],
        children: [ng[f], " · ", n.branches[f].toFixed(2), " A"]
      })]
    }, o[f])), e.short && t.jsxs(t.Fragment, {
      children: [t.jsx(Rn, {
        points: [[3.48, d, h], [3.75, 2.55, h], [3.75, .8, h], [3.48, u, h]],
        color: "#cb8e57",
        radius: .035
      }), s && t.jsx(y, {
        at: [3.65, 1.6, .16],
        children: "短接支路 0.05 Ω"
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-3.1, 3.25, 0],
        children: "有限回路阻抗 0.8 Ω"
      }), t.jsx(y, {
        at: [.4, 3.6, 0],
        children: "并联用电器 · 额定等效电阻模型"
      })]
    }), t.jsx(U, {
      at: [-2.9, .1, 1],
      label: e.breaker === 1 ? "断开总开关" : "复位并试合闸",
      onClick: () => e.breaker === 1 ? r("breaker", 0) : i()
    }), t.jsx(U, {
      at: [-.8, .1, 1],
      label: e.short ? "移除短接故障" : "模拟短接故障",
      onClick: () => l("short")
    }), t.jsx(U, {
      at: [1.6, .1, 1],
      label: "点击家电开关切换负载",
      onClick: () => l("heater")
    })]
  });
}
const Scene = Y9;

export { Scene };
export default Scene;
