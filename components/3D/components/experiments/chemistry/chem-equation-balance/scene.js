// 3D 交互场景组件：化学方程式的配平 (chem-equation-balance)
import { $j, R, U, ko, t, y } from "../../../_shared/runtime.js";
import { Ih } from "./model.js";

function n7({
  p: e,
  guides: s,
  change: r
}) {
  const o = Ih(e),
    a = ["a", "b", "c", "d"];
  return t.jsxs(ko, {
    width: 9.1,
    children: [o.equation.units.map((n, i) => {
      const l = -3 + i * 2;
      return t.jsxs("group", {
        position: [l, 0, 0],
        children: [t.jsx(R, {
          at: [0, .1, 0],
          size: [1.6, .2, 1.3],
          color: i < 2 ? "#435f6a" : "#596b5c"
        }), Array.from({
          length: o.coefficients[i]
        }, (c, d) => t.jsx($j, {
          atoms: n.atoms,
          at: [(d % 2 - .5) * .6, 1 + Math.floor(d / 2) * .65, 0],
          scale: 1.2
        }, d)), s && t.jsxs(y, {
          at: [0, 3.35, 0],
          children: [o.coefficients[i], " × ", n.formula]
        }), t.jsx(U, {
          at: [0, .22, 1],
          label: `系数 ${a[i].toUpperCase()} +`,
          onClick: () => r(a[i], e[a[i]] >= 6 ? 1 : e[a[i]] + 1)
        })]
      }, i);
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 4.2, 0],
        children: o.formula
      }), t.jsxs(y, {
        at: [0, .1, -1.15],
        children: [o.stage, " · 只改系数，不改下标"]
      })]
    })]
  });
}
const Scene = n7;

export { Scene };
export default Scene;
