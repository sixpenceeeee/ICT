// 3D 交互场景组件：糖与碳酸氢钠受热后的炭化与膨松 (chem-snake)
import { Ao, Ar, I, Mt, Nt, Qo, So, j, kr, oe, ot, t, y } from "../../../_shared/runtime.js";
import { Mh } from "./model.js";

function D7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Mh(e, s.current),
    i = j.useRef(null),
    l = j.useRef(null),
    c = j.useMemo(() => new ot(Array.from({
      length: 19
    }, (h, m) => new I(Math.sin(m * .65) * (.12 + m * .022), .2 + m * .15, Math.cos(m * .56) * (.1 + m * .015)))), []),
    d = j.useMemo(() => new kr(c, 180, .17, 12, !1), [c]);
  j.useEffect(() => () => d.dispose(), [d]);
  const u = j.useMemo(() => new I(), []);
  return oe(() => {
    const h = n().growth;
    i.current && (i.current.visible = h > .001, d.setDrawRange(0, Math.floor(h * 180) * 12 * 6)), l.current && (l.current.visible = h > .001, c.getPoint(h, u), l.current.position.copy(u));
  }), t.jsxs(Ao, {
    width: 6.4,
    children: [t.jsxs("mesh", {
      position: [0, .1, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [1.15, 1.1, .2, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#c9ceca",
        metalness: .4,
        roughness: .4
      })]
    }), t.jsxs("mesh", {
      position: [0, .23, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [1.05, 1.05, .07, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#c7b18d",
        roughness: 1
      })]
    }), t.jsxs("group", {
      position: [0, .27, 0],
      onClick: So(a),
      children: [t.jsx(Nt, {
        radius: .34,
        color: "#bba98c"
      }), t.jsx("mesh", {
        ref: i,
        geometry: d,
        castShadow: !0,
        children: t.jsx("meshStandardMaterial", {
          color: "#38342b",
          roughness: 1
        })
      }), t.jsxs("mesh", {
        ref: l,
        castShadow: !0,
        children: [t.jsx("sphereGeometry", {
          args: [.17, 20, 16]
        }), t.jsx("meshStandardMaterial", {
          color: "#38342b",
          roughness: 1
        })]
      })]
    }), t.jsx(Ar, {
      at: [.4, .3, 0],
      time: s,
      on: () => e.heat === 1 && n().progress < .85,
      size: .8
    }), t.jsx(Ar, {
      at: [-.42, .3, -.2],
      time: s,
      on: () => e.heat === 1 && n().progress < .85,
      size: .65
    }), t.jsx(Mt, {
      at: [-2, 0, 0],
      text: "糖",
      color: "#ccc8b6",
      onClick: () => o("sugar", 1 - e.sugar)
    }), t.jsx(Mt, {
      at: [2, 0, 0],
      text: "NaHCO₃",
      color: "#ccc8b6",
      onClick: () => o("bicarbonate", 1 - e.bicarbonate)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 3.95, 0],
        children: "糖 / 碳酸氢钠版 · 不使用含汞试剂"
      }), t.jsx(y, {
        at: [0, .57, 1.2],
        children: "炭质多孔固体 · 膨胀形态为示意"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "观察炭化与膨松",
      x: 1.2
    })]
  });
}
const Scene = D7;

export { Scene };
export default Scene;
