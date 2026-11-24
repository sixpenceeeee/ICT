// 3D 交互场景组件：硫酸与氢氧化钡反应中的中和与沉淀 (chem-barium-neutralization)
import { Dt, Ge, Nt, Oa, Pe, Ps, R, U, bn, j, k, t, tt, y, ye, zx } from "../../../_shared/runtime.js";
import { iu } from "./model.js";

function NM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = iu(e, s.current),
    i = n.ba + n.so4 + n.h + n.oh > 1e-7;
  return t.jsxs(Dt, {
    children: [t.jsx(bn, {
      x: -.8,
      fill: .36 + .24 * n.progress * e.acid / 4,
      children: t.jsx("group", {
        visible: n.extent > 0,
        children: t.jsx(Nt, {
          at: [0, .07, 0],
          radius: .5,
          amount: n.extent * .24,
          color: "#e2e1d2"
        })
      })
    }), t.jsx(Pe, {
      at: [-.8, 3.3, 0],
      radius: .12,
      height: 1.8
    }), t.jsx("group", {
      position: [-.8, 2.45, 0],
      children: t.jsx(tt, {
        radius: .09,
        height: 1.7,
        fill: () => 1 - iu(e, s.current).progress * .85
      })
    }), t.jsx(Oa, {
      at: [-.8, 2.4, 0],
      height: 1.8,
      radius: .12,
      capacity: 4
    }), t.jsx(ye, {
      points: [[-.8, 2.4, 0], [-.8, 2.15, 0], [-.8, 1.5, 0]],
      radius: .025
    }), t.jsx(Ge, {
      x: -2.1,
      height: 4.4,
      clampAt: 3.4,
      arm: 1.3
    }), [-1.1, -.5].map(l => t.jsx(k, {
      from: [l, .5, .1],
      to: [l, 1.9, .1],
      radius: .045,
      color: "#353c40"
    }, l)), t.jsx(R, {
      at: [2, .35, 0],
      size: [1.4, .7, .8],
      color: "#465e69"
    }), t.jsx(zx, {
      at: [2, .45, .41],
      text: i ? "IONS" : "MIN",
      width: 1.1
    }), t.jsx(ye, {
      points: [[-1.1, 1.9, .1], [-1.1, 2.2, .1], [1.5, 2.2, .1], [1.7, .7, 0]],
      radius: .025,
      color: "#8d4d48"
    }), t.jsx(ye, {
      points: [[-.5, 1.9, .1], [-.5, 2.1, .2], [2.3, 2.1, .2], [2.3, .7, 0]],
      radius: .025,
      color: "#56646c"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.7, 4.65, 0],
        children: ["稀H₂SO₄ · 滴加量 ", e.acid, " mmol"]
      }), t.jsx(y, {
        at: [-.8, .45, 1.1],
        children: "白色 BaSO₄ 沉淀"
      }), t.jsx(y, {
        at: [2, 1.25, 0],
        children: i ? "仍有过量可移动离子" : "等当点附近 · 导电性最低"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换酸不足 / 过量",
      onClick: () => o("acid", e.acid <= e.base ? Math.min(4, e.base + .5) : Math.max(0, e.base - .5))
    }), t.jsx(Ps, {
      release: a,
      label: "滴加并观察"
    })]
  });
}
const Scene = props => j.createElement(NM, {
  ...props,
  kind: "chem-barium-neutralization"
});

export { Scene };
export default Scene;
