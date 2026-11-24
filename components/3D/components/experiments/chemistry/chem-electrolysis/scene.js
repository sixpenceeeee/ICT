// 3D 交互场景组件：水的组成 (chem-electrolysis)
import { Ao, Ge, Oa, Pe, Qo, R, So, k, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { gh } from "./model.js";

const Tj = Object.freeze({
  armRadius: .3,
  armHeight: 3.16,
  capacity: 100,
  reservoirRadius: .6,
  reservoirHeight: 1.76,
  initialFraction: .3
});
function zj(e, s) {
  const r = Tj,
    o = (e + s) / r.capacity * Math.PI * r.armRadius ** 2 * r.armHeight;
  return {
    hydrogenFraction: 1 - e / r.capacity,
    oxygenFraction: 1 - s / r.capacity,
    reservoirFraction: r.initialFraction + o / (Math.PI * r.reservoirRadius ** 2 * r.reservoirHeight),
    transfer: o
  };
}
function R7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => gh(e, s.current);
  return t.jsxs(Ao, {
    width: 7.5,
    children: [[-1, 1].map(l => t.jsxs("group", {
      position: [l, 0, 0],
      children: [t.jsx(Pe, {
        at: [0, 2, 0],
        radius: .33,
        height: 3.2,
        closedTop: !0
      }), t.jsx("group", {
        position: [0, .42, 0],
        children: t.jsx(tt, {
          radius: .3,
          height: 3.16,
          fill: () => 1 - (l < 0 ? n().hydrogen : n().oxygen) / 100
        })
      }), t.jsx(Oa, {
        at: [0, .42, 0],
        radius: .33,
        height: 3.16,
        capacity: 100,
        inverted: !0
      }), t.jsx(k, {
        from: [0, .26, 0],
        to: [0, .78, 0],
        radius: .045,
        color: "#4d5152"
      }), t.jsx(wt, {
        time: s,
        radius: .12,
        base: [0, .79, 0],
        height: () => Math.max(.02, 2.7 - (l < 0 ? n().hydrogen : n().oxygen) / 100 * 3.16),
        count: l < 0 ? 24 : 12,
        active: () => e.connected === 1 && n().progress > 0 && n().progress < 1
      }), t.jsx(Ge, {
        x: l * .32,
        height: 3.7,
        clampAt: 2.4,
        z: -.7,
        arm: -l * .32
      }), r && t.jsx(y, {
        at: [0, 3.97, 0],
        children: l < 0 ? "负极（−） · H₂" : "正极（+） · O₂"
      })]
    }, l)), t.jsx(ye, {
      points: [[-1, .42, 0], [-1, .2, 0], [0, .2, 0], [1, .2, 0], [1, .42, 0]],
      radius: .105
    }), t.jsx(Pe, {
      at: [0, .95, -.35],
      radius: .64,
      height: 1.8
    }), t.jsx("group", {
      position: [0, .07, -.35],
      children: t.jsx(tt, {
        radius: .6,
        height: 1.76,
        fill: () => zj(n().hydrogen, n().oxygen).reservoirFraction
      })
    }), t.jsx(ye, {
      points: [[0, .22, 0], [0, .22, -.35], [0, .11, -.35]],
      radius: .1
    }), t.jsx(R, {
      at: [2.65, .48, 0],
      size: [1.15, .9, .85],
      color: "#d1d5c9"
    }), t.jsx("group", {
      position: [2.65, .96, 0],
      onClick: So(() => o("connected", 1 - e.connected)),
      children: t.jsx(k, {
        from: [-.24, 0, 0],
        to: [.24, e.connected === 1 ? 0 : .25, 0],
        radius: .04,
        color: "#c3a66b"
      })
    }), t.jsx(ye, {
      points: [[2.3, .45, .4], [1.9, .15, .8], [-1, .15, .6], [-1, .3, 0]],
      radius: .025,
      color: "#343d46"
    }), t.jsx(ye, {
      points: [[3, .45, .4], [2.65, .15, 1], [1, .15, .6], [1, .3, 0]],
      radius: .025,
      color: "#d46557"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [2.6, 1.6, 0],
        children: ["恒流源 · ", e.current.toFixed(1), " A"]
      }), t.jsx(y, {
        at: [-.1, .08, 1.25],
        children: "Na₂SO₄ 电解质溶液 · 不是食盐水"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "开始电解",
      x: 2.3
    })]
  });
}
const Scene = R7;

export { Scene };
export default Scene;
