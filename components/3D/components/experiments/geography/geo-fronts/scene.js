// 3D 交互场景组件：冷锋与暖锋 (geo-fronts)
import { Ae, Cs, Ic, Jx, Ss, Xe, Zo, ae, ct, ep, is, j, oe, q, re, rp, sp, t, tp, xi, y } from "../../../_shared/runtime.js";
import { hd } from "./model.js";

const md = (e, s) => e.x + e.slope * s;
const Dm = Array.from({
  length: 185
}, (e, s) => [Ae(s + 31), Ae(s + 271), Ae(s + 518)]);
const t6 = `
varying vec3 volumePoint;
varying vec3 cameraInVolume;
void main(){
  volumePoint=position;
  cameraInVolume=(inverse(modelMatrix)*vec4(cameraPosition,1.0)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
}`;
const s6 = `
uniform float skew;
uniform float sheet;
uniform float clock;
varying vec3 volumePoint;
varying vec3 cameraInVolume;
float cloudNoise(vec3 p){
  vec3 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  float a=dot(i,vec3(1.0,57.0,113.0));
  vec4 xy=fract(sin(a+vec4(0.0,1.0,57.0,58.0))*43758.5);
  vec4 zy=fract(sin(a+vec4(113.0,114.0,170.0,171.0))*43758.5);
  return mix(mix(mix(xy.x,xy.y,f.x),mix(xy.z,xy.w,f.x),f.y),
             mix(mix(zy.x,zy.y,f.x),mix(zy.z,zy.w,f.x),f.y),f.z);
}
void main(){
  vec3 dir=normalize(volumePoint-cameraInVolume);
  vec3 inv=mix(vec3(-1.0),vec3(1.0),step(vec3(0.0),dir))/max(abs(dir),vec3(0.00005));
  vec3 a=(vec3(-.5)-cameraInVolume)*inv,b=(vec3(.5)-cameraInVolume)*inv;
  vec3 lo=min(a,b),hi=max(a,b);
  float start=max(max(lo.x,max(lo.y,lo.z)),0.0),end=min(hi.x,min(hi.y,hi.z));
  float stepSize=(end-start)/25.0;
  if(stepSize<=0.0)discard;
  vec4 acc=vec4(0.0);
  for(int i=0;i<25;i++){
    vec3 p=cameraInVolume+dir*(start+(float(i)+.5)*stepSize);
    float crown=smoothstep(-.12,.24,p.y)*(1.0-sheet);
    vec3 q=vec3((p.x-p.y*skew-crown*.085)*mix(3.4-crown*.98,2.60,sheet),p.y*2.23,p.z*(2.18-crown*.13));
    float envelope=1.0-dot(q,q);
    if(envelope<-.46)continue;
    vec3 shape=p+vec3(clock*.012,clock*.007,-clock*.008);
    float rough=cloudNoise(shape*vec3(7.7,6.4,6.8)+3.0);
    float flecks=cloudNoise(shape*vec3(18.0,16.0,17.0)+9.0);
    float d=smoothstep(.02,.64,envelope+(rough-.55)*1.63+(flecks-.51)*.62);
    float opacity=1.0-exp(-d*stepSize*9.5);
    float top=clamp(.45+p.y*1.12+(rough-.48)*.52-p.x*.40,0.0,1.0);
    vec3 color=mix(vec3(.105,.157,.224),vec3(.95,.91,.84),top);
    acc.rgb+=(1.0-acc.a)*opacity*color;acc.a+=(1.0-acc.a)*opacity;
    if(acc.a>.99)break;
  }
  if(acc.a<.014)discard;
  gl_FragColor=vec4(acc.rgb/acc.a,acc.a*.94);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function r6({
  s: e,
  time: s
}) {
  const {
      warm: r,
      x: o,
      slope: a,
      rainStart: n,
      rainEnd: i
    } = e,
    l = j.useRef(null),
    c = j.useMemo(() => new Float32Array(Dm.length * 6), []),
    d = r ? [3.8, 1.43, 4.2] : [3.08, 2.39, 4.06],
    u = r ? 1.36 : 2.24,
    h = a * d[1] / d[0] * (r ? .66 : .62),
    m = j.useMemo(() => ({
      skew: {
        value: h
      },
      sheet: {
        value: r ? 1 : 0
      },
      clock: {
        value: 0
      }
    }), [r, h]);
  return oe(() => {
    if (l.current) {
      m.clock.value = s.current;
      for (const [f, [x, p, g]] of Dm.entries()) {
        const b = n + (i - n) * x,
          v = (p - .5) * 3.55,
          M = Zo(b, v, !1) + .045,
          S = xi + (r ? .97 + x * .33 : 1.73 + .13 * Math.cos(v)),
          P = (g + s.current * (r ? .55 : 1.02)) % 1,
          A = M + Math.max(0, S - M) * (1 - P);
        l.current.setXYZ(f * 2, b, A, v), l.current.setXYZ(f * 2 + 1, b - .018, Math.min(S, A + .075 + g * .07), v);
      }
      l.current.needsUpdate = !0;
    }
  }), t.jsxs(t.Fragment, {
    children: [t.jsxs("mesh", {
      position: [o + a * u + (r ? -.27 : .28), xi + u, 0],
      scale: d,
      raycast: () => null,
      children: [t.jsx("boxGeometry", {
        args: [1, 1, 1]
      }), t.jsx("shaderMaterial", {
        vertexShader: t6,
        fragmentShader: s6,
        uniforms: m,
        side: Ic,
        transparent: !0,
        depthWrite: !1
      })]
    }), t.jsxs("lineSegments", {
      frustumCulled: !1,
      raycast: () => null,
      children: [t.jsx("bufferGeometry", {
        children: t.jsx("bufferAttribute", {
          ref: l,
          attach: "attributes-position",
          args: [c, 3]
        })
      }), t.jsx("lineBasicMaterial", {
        color: "#add7f5",
        transparent: !0,
        opacity: r ? .43 : .57,
        depthWrite: !1
      })]
    })]
  });
}
function o6({
  start: e,
  end: s
}) {
  const r = j.useMemo(() => {
    const o = [],
      a = [],
      n = [];
    for (let l = 0; l <= 20; l++) for (let c = 0; c <= 20; c++) {
      const d = c / 20,
        u = l / 20,
        h = e + (s - e) * d,
        m = (u - .5) * 3.75;
      if (o.push(h, Zo(h, m, !1) + .023, m), a.push(d, u), c > 0 && l > 0) {
        const f = l * 21 + c;
        n.push(f - 22, f - 1, f - 21, f - 21, f - 1, f);
      }
    }
    const i = new Xe();
    return i.setAttribute("position", new re(o, 3)), i.setAttribute("uv", new re(a, 2)), i.setIndex(n), i;
  }, [e, s]);
  return j.useEffect(() => () => r.dispose(), [r]), t.jsx("mesh", {
    geometry: r,
    raycast: () => null,
    children: t.jsx("shaderMaterial", {
      side: ae,
      transparent: !0,
      depthWrite: !1,
      vertexShader: "varying vec2 rainUv;void main(){rainUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: `
        varying vec2 rainUv;
        void main(){
          vec2 p=(rainUv-.5)*2.0;
          float edge=1.0-smoothstep(.28,1.0,max(abs(p.x),abs(p.y)));
          gl_FragColor=vec4(.035,.09,.128,edge*.46);
          #include <colorspace_fragment>
        }`
    })
  });
}
function a6() {
  const e = Zo(0, 1.38, !1);
  return t.jsxs("group", {
    position: [0, e, 1.38],
    children: [t.jsxs("mesh", {
      position: [0, .025, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.16, .17, .05, 20]
      }), t.jsx("meshStandardMaterial", {
        color: "#394650",
        roughness: .72
      })]
    }), t.jsxs("mesh", {
      position: [0, .17, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [.022, .031, .31, 12]
      }), t.jsx("meshStandardMaterial", {
        color: "#a1a99d",
        metalness: .53,
        roughness: .41
      })]
    }), t.jsxs("mesh", {
      position: [0, .32, 0],
      children: [t.jsx("boxGeometry", {
        args: [.18, .095, .105]
      }), t.jsx("meshStandardMaterial", {
        color: "#ddbc81",
        roughness: .43,
        metalness: .39
      })]
    }), t.jsxs("mesh", {
      position: [0, .389, 0],
      children: [t.jsx("sphereGeometry", {
        args: [.029, 12, 10]
      }), t.jsx("meshBasicMaterial", {
        color: "#ffe5ae"
      })]
    })]
  });
}
function n6({
  warmFront: e
}) {
  const s = e ? "#ef9a80" : "#86ccf6";
  return t.jsxs(t.Fragment, {
    children: [t.jsx("path", {
      d: "M0 -41V41",
      stroke: s,
      strokeWidth: "2.3"
    }), [-34, -17, 0, 17, 34].map(r => e ? t.jsx("path", {
      d: `M0 ${r - 4.5}a4.5 4.5 0 0 1 0 9Z`,
      fill: s
    }, r) : t.jsx("path", {
      d: `M0 ${r - 4.5}l7 4.5-7 4.5Z`,
      fill: s
    }, r))]
  });
}
function i6({
  s: e
}) {
  const s = n => 110 + n * 16.5,
    r = e.warm ? "#ef9a80" : "#86ccf6",
    o = s(md(e, e.height)),
    a = 77 - e.height * 23.5;
  return t.jsx(Cs, {
    title: "天气图与锋面剖面",
    children: t.jsxs("div", {
      className: "geo-profile-pair",
      children: [t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 220 92",
          role: "img",
          "aria-label": "锋面俯视天气图",
          children: [t.jsx("rect", {
            width: "220",
            height: "92",
            fill: "#142a39"
          }), t.jsx("path", {
            d: "M0 23H220M0 46H220M0 69H220M55 0V92M110 0V92M165 0V92",
            stroke: "#79a2b6",
            opacity: ".22"
          }), e.moist && t.jsx("rect", {
            x: s(e.rainStart),
            y: "5",
            width: (e.rainEnd - e.rainStart) * 16.5,
            height: "82",
            rx: "4",
            fill: "#6b96bb",
            opacity: ".46"
          }), t.jsx("g", {
            transform: `translate(${s(e.x)} 46)`,
            children: t.jsx(n6, {
              warmFront: e.warm
            })
          }), t.jsx("circle", {
            cx: "110",
            cy: "55",
            r: "3.2",
            fill: "#ffe6b0",
            stroke: "#0f1720"
          }), t.jsx("text", {
            x: "110",
            y: "69",
            textAnchor: "middle",
            fill: "#ffe6b0",
            fontSize: "8",
            children: "观测站"
          })]
        }), t.jsxs("figcaption", {
          children: ["俯视 · ", e.moist ? "浅蓝为典型降水区" : "干燥条件"]
        })]
      }), t.jsxs("figure", {
        children: [t.jsxs("svg", {
          viewBox: "0 0 220 92",
          role: "img",
          "aria-label": "冷暖气团剖面",
          children: [t.jsx("rect", {
            width: "220",
            height: "92",
            fill: "#352a30"
          }), t.jsx("path", {
            d: e.warm ? `M${s(e.x)} 77L${o} ${a}H220V77Z` : `M${s(e.x)} 77L${o} ${a}H0V77Z`,
            fill: "#23465e"
          }), t.jsx("path", {
            d: `M${s(e.x)} 77L${o} ${a}`,
            stroke: r,
            strokeWidth: "2"
          }), t.jsx("path", {
            d: "M0 77H220",
            stroke: "#a7bba6"
          }), t.jsx("text", {
            x: "10",
            y: "87",
            fill: "#deebf0",
            fontSize: "8",
            children: e.behind
          }), t.jsx("text", {
            x: "182",
            y: "87",
            fill: "#deebf0",
            fontSize: "8",
            children: e.ahead
          })]
        }), t.jsx("figcaption", {
          children: "侧视 · 暖空气沿锋面抬升"
        })]
      })]
    })
  });
}
function l6({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const n = hd(e.mode, e.progress, e.moist),
    i = is(e.progress, 0, 100, 410, "x", h => o("progress", h), a, 2),
    l = n.warm ? "#ffaf93" : sp,
    c = j.useMemo(() => [.52, -.56, -1.44].map((h, m) => [.09, .24, .49, .73, .99].map(f => f * n.height).map((f, x) => [md(n, f) + (n.warm ? -1 : 1) * (.25 + .17 * m + (x === 0 ? .82 : x === 1 ? .24 : 0)), xi + f + .07 * Math.sin(x * .7 + m), h + .14 * Math.sin(x * .77 + m)])), [n.x, n.slope, n.warm, n.height]),
    d = j.useMemo(() => Array.from({
      length: 49
    }, (h, m) => {
      const f = (m / 24 - 1) * Jx;
      return [n.x, Zo(n.x, f, !1) + .028, f];
    }), [n.x]),
    u = j.useMemo(() => [-1.62, -.35, .96, 2.09].map(h => [[n.x, Zo(n.x, h, !1) + .018, h], [md(n, n.height), xi + n.height, h]]), [n.x, n.slope, n.height]);
  return t.jsxs(t.Fragment, {
    children: [t.jsx(ep, {
      time: s,
      daylight: .8
    }), t.jsx(q, {
      points: d,
      color: l,
      lineWidth: 3,
      transparent: !0,
      opacity: .92,
      depthWrite: !1
    }), u.map((h, m) => t.jsx(q, {
      points: h,
      color: l,
      lineWidth: m === 3 ? 1.8 : 1.1,
      dashed: !0,
      dashSize: .105,
      gapSize: .105,
      transparent: !0,
      opacity: m === 3 ? .69 : .32,
      depthWrite: !1
    }, m)), n.moist && t.jsxs(t.Fragment, {
      children: [t.jsx(o6, {
        start: n.rainStart,
        end: n.rainEnd
      }), t.jsx(r6, {
        s: n,
        time: s
      })]
    }), c.map((h, m) => t.jsx(rp, {
      path: h,
      color: tp,
      time: s,
      phase: m * .13,
      accent: m === 0
    }, m)), t.jsx(a6, {}), t.jsx(ct, {
      points: [-2.3, .42, 2.58, 1.4, .42, 2.58],
      color: "#a4bcc3",
      opacity: .7
    }), t.jsx(Ss, {
      at: [n.x, .52, 2.58],
      label: "拖动锋线",
      show: r,
      events: i
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-3.3, 1.21, -1.4],
        children: n.behind
      }), t.jsx(y, {
        at: [3.33, 1.21, -1.4],
        children: n.ahead
      }), t.jsx(i6, {
        s: n
      })]
    })]
  });
}
const Scene = l6;

export { Scene };
export default Scene;
