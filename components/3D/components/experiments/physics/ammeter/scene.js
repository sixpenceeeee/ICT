// 3D 交互场景组件：练习使用电流表 (ammeter)
import { Hu, I, Me, R, U, es, j, k, ot, t, y, zt } from "../../../_shared/runtime.js";
import { kg } from "./model.js";

function gS({
  at: e,
  text: s,
  width: r = .7,
  height: o = .22
}) {
  const a = j.useMemo(() => {
    const n = document.createElement("canvas");
    n.width = 512, n.height = 160;
    const i = n.getContext("2d");
    i.fillStyle = "#142d30", i.fillRect(0, 0, 512, 160), i.strokeStyle = "#667a78", i.lineWidth = 7, i.strokeRect(4, 4, 504, 152), i.fillStyle = "#bde3c7", i.font = "bold 80px Arial", i.textAlign = "center", i.textBaseline = "middle", i.fillText(s, 256, 85, 480);
    const l = new es(n);
    return l.colorSpace = zt, l;
  }, [s]);
  return j.useEffect(() => () => a.dispose(), [a]), t.jsxs("mesh", {
    position: e,
    children: [t.jsx("planeGeometry", {
      args: [r, o]
    }), t.jsx("meshBasicMaterial", {
      map: a,
      toneMapped: !1
    })]
  });
}
function z0({
  at: e,
  color: s
}) {
  return t.jsxs("group", {
    position: e,
    children: [t.jsxs("mesh", {
      rotation: [Math.PI / 2, 0, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.065, .065, .12, 24]
      }), t.jsx("meshStandardMaterial", {
        color: s,
        roughness: .5
      })]
    }), t.jsxs("mesh", {
      position: [0, 0, .065],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.03, .03, .015, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#bca877",
        metalness: .85,
        roughness: .25
      })]
    })]
  });
}
function Rl({
  points: e,
  color: s
}) {
  const r = j.useMemo(() => new ot(e.map(o => new I(...o))), [e]);
  return t.jsxs("mesh", {
    castShadow: !0,
    children: [t.jsx("tubeGeometry", {
      args: [r, 48, .022, 8, !1]
    }), t.jsx("meshStandardMaterial", {
      color: s,
      roughness: .72
    })]
  });
}
function jS({
  p: e,
  guides: s,
  change: r
}) {
  const o = kg(e.voltage, e.resistance, e.closed, e.range === 0 ? .6 : 3, e.reversed ? -1 : 1),
    a = [e.reversed ? -.55 : .55, .78, -.281],
    n = [e.reversed ? .55 : -.55, .78, -.281];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.3,
      depth: 3.5
    }), t.jsx(R, {
      at: [-1.75, .43, 0],
      size: [1.3, .76, 1.1],
      color: "#70858a"
    }), [-2.2, -1.3].flatMap(i => [-.35, .35].map(l => t.jsx(R, {
      at: [i, .025, l],
      size: [.13, .05, .13],
      color: "#263037"
    }, `${i}-${l}`))), t.jsx(gS, {
      at: [-1.75, .59, .557],
      text: `${e.voltage.toFixed(1)} V`,
      width: .91,
      height: .28
    }), t.jsx(z0, {
      at: [-1.43, .25, .59],
      color: "#b64134"
    }), t.jsx(z0, {
      at: [-2.07, .25, .59],
      color: "#202c34"
    }), [-1, 1].map(i => t.jsxs("group", {
      children: [t.jsx(k, {
        from: [-1.75 + i * .32 - .04, .37, .56],
        to: [-1.75 + i * .32 + .04, .37, .56],
        radius: .008,
        color: i > 0 ? "#9d3028" : "#25333d"
      }), i > 0 && t.jsx(k, {
        from: [-1.43, .33, .56],
        to: [-1.43, .41, .56],
        radius: .008,
        color: "#9d3028"
      })]
    }, i)), Array.from({
      length: 6
    }, (i, l) => t.jsx(R, {
      at: [-2.405, .3 + l * .06, -.12],
      size: [.006, .015, .5],
      color: "#2f424b"
    }, l)), t.jsx(R, {
      at: [.7, .12, .5],
      size: [1.4, .22, .6],
      color: "#8c7857"
    }), [.25, 1.25].map(i => t.jsxs("group", {
      children: [t.jsx(k, {
        from: [i, .23, .5],
        to: [i, .4, .5],
        radius: .055,
        color: "#c2a66a"
      }), t.jsx(z0, {
        at: [i, .3, .71],
        color: "#9b7c46"
      }), t.jsx(k, {
        from: [i, .3, .5],
        to: [i, .3, .71],
        radius: .027,
        color: "#c2a66a"
      })]
    }, i)), t.jsxs("group", {
      onClick: i => {
        i.stopPropagation(), r("closed", e.closed ? 0 : 1);
      },
      children: [t.jsx(k, {
        from: [.25, .4, .5],
        to: [e.closed ? 1.25 : .9, e.closed ? .4 : 1.16, .5],
        radius: .04,
        color: "#c9b07a"
      }), t.jsxs("mesh", {
        position: [e.closed ? 1.1 : .8, e.closed ? .4 : 1.04, .5],
        rotation: [0, 0, e.closed ? Math.PI / 2 : -.7],
        children: [t.jsx("cylinderGeometry", {
          args: [.065, .065, .26, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#9b4034",
          roughness: .45
        })]
      })]
    }), t.jsx(R, {
      at: [2.3, .13, -.3],
      size: [.7, .25, 1.5],
      color: "#3b4f59"
    }), t.jsx(k, {
      from: [2.3, .4, .15],
      to: [2.3, .4, -.75],
      radius: .13,
      color: "#c5c4ad"
    }), [.15, -.75].map(i => t.jsx(k, {
      from: [2.3, .25, i],
      to: [2.3, .4, i],
      radius: .065,
      color: "#a5b1b3"
    }, i)), Array.from({
      length: 25
    }, (i, l) => t.jsxs("mesh", {
      position: [2.3, .4, -.7 + l * .032],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [.14, .009, 6, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#9f7851",
        metalness: .6,
        roughness: .4
      })]
    }, l)), t.jsx(z0, {
      at: [2.3, .3, .4],
      color: "#a88f59"
    }), t.jsx(k, {
      from: [2.3, .4, .15],
      to: [2.3, .3, .4],
      radius: .025,
      color: "#c6af78"
    }), t.jsx(z0, {
      at: [2.3, .3, -.94],
      color: "#a88f59"
    }), t.jsx(k, {
      from: [2.3, .4, -.75],
      to: [2.3, .3, -.94],
      radius: .025,
      color: "#c6af78"
    }), t.jsx(R, {
      at: [0, .09, -.8],
      size: [1.6, .18, 1]
    }), t.jsx(k, {
      from: [0, .18, -.8],
      to: [0, 1.2, -.8],
      radius: .065
    }), t.jsx(Hu, {
      at: [0, 1.22, -.6],
      value: o.current,
      max: e.range === 0 ? .6 : 3
    }), t.jsxs("mesh", {
      position: [0, .62, -.4],
      rotation: [Math.PI / 2, 0, 0],
      onClick: i => {
        i.stopPropagation(), r("range", e.range ? 0 : 1);
      },
      children: [t.jsx("cylinderGeometry", {
        args: [.07, .07, .06, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#a0a7a0",
        metalness: .7,
        roughness: .28
      })]
    }), t.jsx(k, {
      from: [0, .62, -.363],
      to: [e.range ? .045 : -.045, .66, -.363],
      radius: .006,
      color: "#2d383c"
    }), t.jsx(Rl, {
      points: [[-1.43, .25, .663], [-1.1, .1, 1.05], [-.35, .06, 1.08], [.25, .3, .783]],
      color: "#b94b3f"
    }), t.jsx(Rl, {
      points: [[1.25, .3, .783], [1.6, .08, 1.05], [2.3, .3, .473]],
      color: "#b94b3f"
    }), t.jsx(Rl, {
      points: [[2.3, .3, -.867], [1.8, .08, -1.2], [.85, .1, -1.2], a],
      color: "#b94b3f"
    }), t.jsx(Rl, {
      points: [n, [-.9, .12, -1.2], [-2.6, .08, -1.1], [-2.65, .08, .85], [-2.07, .25, .663]],
      color: "#24323b"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.7, 1.05, 0],
        children: ["可调直流电源 ", e.voltage, " V"]
      }), t.jsxs(y, {
        at: [2.3, 1.1, -.3],
        children: ["电阻 ", e.resistance, " Ω"]
      }), t.jsxs(y, {
        at: [.7, 1.38, .5],
        children: ["点击开关 · ", e.closed ? "闭合" : "断开"]
      }), t.jsx(y, {
        at: [0, 2.12, -.6],
        children: o.overloaded ? "超量程，请切换大量程" : o.reversed ? "反接偏转，交换接线" : "串联测量 · 理想电流表"
      })]
    }), t.jsx(U, {
      at: [-.4, .15, 1.25],
      label: e.range ? "换 0.6 A 量程" : "换 3 A 量程",
      onClick: () => r("range", e.range ? 0 : 1)
    }), t.jsx(U, {
      at: [1.25, .15, 1.25],
      label: "交换表笔极性",
      onClick: () => r("reversed", e.reversed ? 0 : 1)
    })]
  });
}
const Scene = jS;

export { Scene };
export default Scene;
