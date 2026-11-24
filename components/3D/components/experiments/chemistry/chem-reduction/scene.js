// 3D 交互场景组件：一氧化碳还原氧化铁 (chem-reduction)
import { Ao, B, Ge, Mt, Nc, Nt, Pe, Qo, R, So, dt, f0, k, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { bh } from "./model.js";

function z7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => bh(e, s.current),
    i = n();
  return t.jsxs(Ao, {
    width: 8.5,
    children: [t.jsx(Mt, {
      at: [-3.25, 0, 0],
      text: "CO",
      color: "#526d75",
      onClick: () => o("flow", 1 - e.flow)
    }), t.jsx(ye, {
      points: [[-3.25, .94, 0], [-3.25, 1.3, 0], [-2.5, 1.3, 0]]
    }), t.jsxs("group", {
      position: [-1.05, 1.3, 0],
      rotation: [0, 0, Math.PI / 2],
      onClick: So(a),
      children: [t.jsx(Pe, {
        radius: .25,
        height: 3
      }), t.jsx(dt, {
        at: [0, -1.5, 0],
        radius: .25
      }), t.jsx(dt, {
        at: [0, 1.5, 0],
        radius: .25
      })]
    }), t.jsx(Ge, {
      x: -2,
      height: 2.1,
      clampAt: 1.3,
      z: -.58
    }), t.jsx(Ge, {
      x: .1,
      height: 2.1,
      clampAt: 1.3,
      z: -.58
    }), t.jsx(Nc, {
      at: [-1.05, 1.16, 0],
      size: [1, .07, .3]
    }), t.jsx("group", {
      position: [-1.05, 1.207, 0],
      scale: [2.4, .4, .55],
      children: t.jsx(Nt, {
        radius: .16,
        amount: .3 + .7 * e.mass / 5,
        color: "#" + new B("#a04d35").lerp(new B("#8b918b"), 1 - i.oxideLeft / e.mass).getHexString()
      })
    }), [-1.65, -.55].map(l => t.jsx(f0, {
      at: [l, .15, 0],
      time: s,
      on: e.heat === 1,
      onClick: () => o("heat", 1 - e.heat)
    }, l)), t.jsx(ye, {
      points: [[.5, 1.3, 0], [.75, 1.3, 0], [1.1, 2.45, 0], [1.45, 2.45, 0], [1.45, .4, 0]]
    }), t.jsx(Pe, {
      at: [1.45, 1.1, 0],
      radius: .55,
      height: 2.2
    }), t.jsx(dt, {
      at: [1.45, 2.2, 0],
      radius: .54
    }), t.jsx("group", {
      position: [1.45, .04, 0],
      children: t.jsx(tt, {
        radius: .51,
        height: 1.32,
        fill: 1,
        color: i.carbonate > .001 ? "#e0e1d6" : "#9fc3c9"
      })
    }), t.jsx(wt, {
      time: s,
      base: [1.43, .35, 0],
      height: .9,
      radius: .1,
      active: () => e.flow === 1 && i.progress > 0 && i.progress < 1
    }), t.jsx(ye, {
      points: [[1.7, 2, 0], [1.7, 2.4, 0], [2.5, 2.4, 0], [3.05, 1.3, 0]]
    }), t.jsx(k, {
      from: [3.05, .1, 0],
      to: [3.05, 1.3, 0],
      radius: .045
    }), t.jsx(R, {
      at: [3.05, .05, 0],
      size: [.5, .1, .5],
      color: "#46515a"
    }), t.jsxs("mesh", {
      position: [3.05, 1.49, 0],
      visible: e.flow === 1 && i.coLeft > 0 && i.progress > 0 && i.progress < 1,
      children: [t.jsx("coneGeometry", {
        args: [.12, .4, 24]
      }), t.jsx("meshBasicMaterial", {
        color: "#80b4fa",
        transparent: !0,
        opacity: .75
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.05, 1.97, 0],
        children: ["Fe₂O₃ → Fe · ", e.mass.toFixed(1), " g 原料"]
      }), t.jsx(y, {
        at: [1.45, 2.95, 0],
        children: "澄清石灰水 · CO₂ 检验"
      }), t.jsx(y, {
        at: [3.05, 1.95, .1],
        children: "尾气燃烧处理"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "开始还原过程",
      x: 1.4
    })]
  });
}
const Scene = z7;

export { Scene };
export default Scene;
