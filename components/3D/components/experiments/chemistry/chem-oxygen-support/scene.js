// 3D 交互场景组件：氧气的助燃性 (chem-oxygen-support)
import { $i, Ar, Dt, Ge, Mt, Pe, R, U, j, k, oe, t, y } from "../../../_shared/runtime.js";
import { au } from "./model.js";

function wM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => au(e, s.current),
    i = n(),
    l = j.useRef(null);
  return oe(() => {
    l.current && (l.current.position.y = 3.25 - (e.insert === 1 ? 1.1 * Math.min(1, s.current / 3.5) : 0));
  }), t.jsxs(Dt, {
    width: 7.2,
    children: [t.jsx(Pe, {
      at: [0, 1.4, 0],
      radius: .82,
      height: 2.8
    }), t.jsx(R, {
      at: [0, .06, 0],
      size: [1.75, .12, 1.75],
      color: "#596769"
    }), t.jsxs("group", {
      ref: l,
      position: [0, 3.25, 0],
      onClick: c => {
        c.stopPropagation(), o("splint", (e.splint + 1) % 3);
      },
      children: [t.jsx(k, {
        from: [0, 0, 0],
        to: [0, 1.1, 0],
        radius: .045,
        color: "#b49b6f"
      }), t.jsx(k, {
        from: [0, 0, 0],
        to: [0, .16, 0],
        radius: .047,
        color: e.splint === 0 ? "#b49b6f" : "#2f322f"
      }), t.jsxs("mesh", {
        position: [0, .025, 0],
        visible: i.glowing,
        children: [t.jsx("sphereGeometry", {
          args: [.05, 24, 16]
        }), t.jsx("meshStandardMaterial", {
          color: "#c97541",
          emissive: "#b44724",
          emissiveIntensity: 1.5
        })]
      }), t.jsx(Ar, {
        at: [0, -.13, 0],
        time: s,
        on: () => n().burning,
        size: e.gas === 1 ? 1.1 : .7
      }), t.jsx(k, {
        from: [0, 1.05, 0],
        to: [-1.45, 1.05, 0],
        radius: .035
      }), t.jsx(R, {
        at: [-1.45, 1.05, 0],
        size: [.18, .16, .18],
        color: "#9d9478"
      })]
    }), t.jsx(Ge, {
      x: -1.45,
      height: 4.5,
      clampAt: 4.3,
      arm: 0
    }), t.jsx(Mt, {
      at: [2, 0, 0],
      text: ["AIR", "O₂", "CO₂"][e.gas],
      color: "#5c7a84",
      onClick: () => o("gas", (e.gas + 1) % 3)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 4.85, 0],
        children: ["木条初态：", ["冷木条", "带火星", "已点燃"][e.splint]]
      }), t.jsxs(y, {
        at: [0, .45, 1.1],
        children: [["空气", "氧气", "CO₂"][e.gas], " · 气体无色"]
      }), t.jsx(y, {
        at: [2, 2.55, 0],
        children: "助燃 ≠ 氧气自身可燃"
      })]
    }), t.jsx(U, {
      at: [-1.6, .08, 1.4],
      label: "切换木条初态",
      onClick: () => o("splint", (e.splint + 1) % 3)
    }), t.jsx($i, {
      release: a,
      label: "木条入瓶观察"
    })]
  });
}
const Scene = props => j.createElement(wM, {
  ...props,
  kind: "chem-oxygen-support"
});

export { Scene };
export default Scene;
