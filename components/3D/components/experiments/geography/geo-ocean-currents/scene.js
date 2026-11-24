// 3D 交互场景组件：洋流成因 (geo-ocean-currents)
import { Cs, Ic, Ss, ae, bi, ct, is, j, kn, oe, t, vn, y } from "../../../_shared/runtime.js";
import { Ed } from "./model.js";

const Qs = 3.84;
const er = 1.49;
const uo = .57;
const xo = 2.34;
const ul = 2.58;
const ac = "#76d3f7";
const nc = "#f4bd86";
const T6 = [-3.35, .36, 1.99, 3.35, .36, 1.99];
const Xm = (e, s) => Array.from({
  length: e + 1
}, (r, o) => s(o / e));
const z6 = `
varying vec2 waterUv;
varying vec3 worldPos;
void main(){
  waterUv=uv;worldPos=(modelMatrix*vec4(position,1.0)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.0);
}`;
const N6 = `
uniform float clock;
uniform float flow;
uniform float side;
uniform float contrast;
uniform float bottom;
varying vec2 waterUv;
varying vec3 worldPos;
void main(){
  vec2 p=worldPos.xz;
  float drift=clock*flow;
  float warp=sin(p.y*3.7+p.x*.92)*1.5+sin(p.x*3.2-p.y*2.7)*.62;
  float a=sin((p.x-drift)*16.0+p.y*7.2+warp);
  float b=sin((p.x-drift*.37)*24.3-p.y*11.6+warp*1.7);
  vec3 n=normalize(vec3(a*.048+b*.032,1.0,a*.026-b*.046));
  vec3 view=normalize(cameraPosition-worldPos);
  float rim=pow(1.0-max(dot(n,view),0.0),2.45);
  float glint=pow(max(dot(n,normalize(view+vec3(-.27,.83,.38))),0.0),35.0);
  float mass=smoothstep(-1.45,1.45,worldPos.x*side)*contrast;
  vec3 color=mix(vec3(.029,.153,.205),vec3(.135,.155,.125),mass*.72);
  vec2 bent=p+vec2(.41*sin(p.y*2.1+p.x*.71),.26*sin(p.x*3.2-p.y*2.2));
  float beam=sin(bent.x*15.4+bent.y*7.9-drift*9.0)+sin(bent.x*8.1-bent.y*12.2+warp*2.0);
  float veils=pow(clamp(1.0-abs(beam)*.84,0.0,1.0),8.0);
  vec3 surface=color+vec3(.04,.10,.13)*rim+vec3(.20,.24,.25)*glint;
  vec3 bed=color*.49+vec3(.049,.115,.145)*veils*(.23+.19*sin(p.x*1.8-p.y*2.4));
  gl_FragColor=vec4(mix(surface,bed,bottom),mix(.44+.22*rim,1.0,bottom));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function Zm({
  time: e,
  flow: s,
  denseSide: r,
  bottom: o = !1
}) {
  const a = j.useMemo(() => ({
    clock: {
      value: 0
    },
    flow: {
      value: 0
    },
    side: {
      value: 1
    },
    contrast: {
      value: 0
    },
    bottom: {
      value: o ? 1 : 0
    }
  }), [o]);
  return a.flow.value = s, a.side.value = Math.sign(r), a.contrast.value = Math.abs(r), oe(() => {
    a.clock.value = e.current;
  }), t.jsxs("mesh", {
    position: [0, o ? uo + .005 : xo, 0],
    rotation: [-Math.PI / 2, 0, 0],
    raycast: () => null,
    children: [t.jsx("planeGeometry", {
      args: [Qs * 2, er * 2]
    }), t.jsx("shaderMaterial", {
      uniforms: a,
      vertexShader: z6,
      fragmentShader: N6,
      side: ae,
      transparent: !o,
      depthWrite: o
    })]
  });
}
function L6({
  time: e,
  flow: s,
  denseSide: r
}) {
  const o = ul - uo,
    a = (ul + uo) / 2,
    n = (xo + uo) / 2,
    i = [[[0, n, -er], [Qs * 2, xo - uo, .022]], [[-Qs, n, 0], [.022, xo - uo, er * 2]], [[Qs, n, 0], [.022, xo - uo, er * 2]]];
  return t.jsxs(t.Fragment, {
    children: [t.jsx(kn, {
      width: 8.46,
      depth: 3.92,
      top: .28,
      thickness: .43,
      color: "#263948"
    }), t.jsxs("mesh", {
      position: [0, .43, 0],
      castShadow: !0,
      receiveShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: [7.84, .28, 3.12]
      }), t.jsx("meshStandardMaterial", {
        color: "#263d4e",
        metalness: .6,
        roughness: .36
      })]
    }), t.jsx(Zm, {
      time: e,
      flow: s,
      denseSide: r,
      bottom: !0
    }), t.jsx(Zm, {
      time: e,
      flow: s,
      denseSide: r
    }), i.map(([l, c], d) => t.jsxs("mesh", {
      position: l,
      raycast: () => null,
      children: [t.jsx("boxGeometry", {
        args: c
      }), t.jsx("meshPhysicalMaterial", {
        color: "#438ba8",
        transparent: !0,
        opacity: .14,
        depthWrite: !1,
        roughness: .26
      })]
    }, d)), t.jsxs("mesh", {
      position: [0, a, er + .02],
      raycast: () => null,
      children: [t.jsx("boxGeometry", {
        args: [Qs * 2 + .04, o, .035]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#a1d9ed",
        transparent: !0,
        opacity: .085,
        depthWrite: !1,
        roughness: .18,
        clearcoat: .74
      })]
    }), [-Qs, Qs].flatMap(l => [-er, er].map(c => t.jsxs("mesh", {
      position: [l, a, c],
      castShadow: !0,
      children: [t.jsx("boxGeometry", {
        args: [.072, o + .08, .07]
      }), t.jsx("meshStandardMaterial", {
        color: "#6f909f",
        metalness: .72,
        roughness: .32
      })]
    }, l + ":" + c))), [-er, er].flatMap(l => [uo, ul].map(c => t.jsxs("mesh", {
      position: [0, c, l],
      children: [t.jsx("boxGeometry", {
        args: [Qs * 2, .046, .059]
      }), t.jsx("meshStandardMaterial", {
        color: "#6e8792",
        metalness: .67,
        roughness: .35
      })]
    }, l + ":" + c))), [-Qs, Qs].map(l => t.jsxs("mesh", {
      position: [l, ul, 0],
      children: [t.jsx("boxGeometry", {
        args: [.053, .046, er * 2]
      }), t.jsx("meshStandardMaterial", {
        color: "#6e8792",
        metalness: .67,
        roughness: .35
      })]
    }, l)), t.jsx(ct, {
      points: [-Qs, xo, er + .028, Qs, xo, er + .028],
      color: "#a9e4f1",
      opacity: .45
    })]
  });
}
function D6({
  drive: e,
  time: s
}) {
  const r = j.useMemo(() => ({
    clock: {
      value: 0
    },
    direction: {
      value: 1
    },
    strength: {
      value: 0
    }
  }), []);
  return r.direction.value = Math.sign(e), r.strength.value = Math.abs(e) / 100, oe(() => {
    r.clock.value = s.current;
  }), t.jsxs("mesh", {
    position: [0, (xo + uo) / 2, 0],
    scale: [Qs * 2, xo - uo, er * 2],
    raycast: () => null,
    children: [t.jsx("boxGeometry", {
      args: [1, 1, 1]
    }), t.jsx("shaderMaterial", {
      uniforms: r,
      side: Ic,
      transparent: !0,
      depthWrite: !1,
      vertexShader: `
        varying vec3 localPoint;
        varying vec3 localCamera;
        void main(){
          localPoint=position;localCamera=(inverse(modelMatrix)*vec4(cameraPosition,1.0)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
        }`,
      fragmentShader: `
        uniform float clock;
        uniform float direction;
        uniform float strength;
        varying vec3 localPoint;
        varying vec3 localCamera;
        void main(){
          vec3 dir=normalize(localPoint-localCamera);
          vec3 inv=mix(vec3(-1.0),vec3(1.0),step(vec3(0.0),dir))/max(abs(dir),vec3(.00005));
          vec3 a=(-.5-localCamera)*inv,b=(.5-localCamera)*inv;
          vec3 lo=min(a,b),hi=max(a,b);
          float near=max(max(lo.x,max(lo.y,lo.z)),0.0),far=min(hi.x,min(hi.y,hi.z));
          float stepSize=max(0.0,far-near)/18.0;
          float depth=0.0;
          for(int i=0;i<18;i++){
            vec3 p=localCamera+dir*(near+(float(i)+.5)*stepSize);
            float x=p.x*direction,y=p.y+.5;
            float drift=.013*sin(y*11.0+p.z*18.0+clock*1.9);
            float x0=-.389+.13*pow(1.0-y,2.0)+drift;
            float fall=(x-x0)/(.035+.026*(1.0-y));
            float column=exp(-fall*fall)*smoothstep(.06,.26,y)*(1.0-smoothstep(.76,.94,y));
            float h=(y-.146-.027*sin(x*14.0-clock*1.8))/.095;
            float bottom=exp(-h*h)*smoothstep(-.39,-.25,x)*(1.0-smoothstep(.15,.45,x));
            float z=p.z*2.52;
            depth+=(column+bottom*.76)*exp(-z*z)*stepSize;
          }
          float alpha=1.0-exp(-depth*strength*1.85);
          gl_FragColor=vec4(.08,.42,.60,alpha*.61);
          #include <colorspace_fragment>
        }`
    })]
  });
}
function G6({
  mode: e,
  state: s
}) {
  const r = s.direction < 0 ? "translate(220 0) scale(-1 1)" : void 0;
  return t.jsxs(Cs, {
    title: "侧视 · 表层与深层流动",
    children: [t.jsxs("svg", {
      viewBox: "0 0 220 100",
      role: "img",
      "aria-label": "水槽表层与深层流向",
      children: [t.jsx("rect", {
        width: "220",
        height: "100",
        fill: "#142633"
      }), t.jsx("rect", {
        x: "12",
        y: "26",
        width: "196",
        height: "61",
        fill: "#204a60",
        stroke: "#6a94aa"
      }), t.jsx("path", {
        d: "M12 48H208M12 67H208",
        stroke: "#74a8b9",
        opacity: ".22"
      }), s.direction !== 0 && t.jsx("g", {
        transform: r,
        children: e === 0 ? t.jsxs(t.Fragment, {
          children: [t.jsx("path", {
            d: "M28 16H190l-7 -4m7 4-7 4",
            stroke: nc,
            fill: "none",
            strokeWidth: "1.8"
          }), t.jsx("path", {
            d: "M30 34H186l-7 -4m7 4-7 4",
            stroke: ac,
            fill: "none",
            strokeWidth: "1.9"
          })]
        }) : t.jsxs(t.Fragment, {
          children: [t.jsx("path", {
            d: "M186 37H63Q30 37 30 57V70l-4 -6m4 6 4 -6",
            stroke: nc,
            fill: "none",
            strokeWidth: "1.6"
          }), t.jsx("path", {
            d: "M30 72Q30 80 50 80H185l-7 -4m7 4-7 4",
            stroke: ac,
            fill: "none",
            strokeWidth: "2"
          }), t.jsx("path", {
            d: "M185 80Q195 76 195 58V42l-4 6m4 -6 4 6",
            stroke: "#9dc9d7",
            fill: "none",
            strokeWidth: "1.5"
          })]
        })
      })]
    }), t.jsxs("small", {
      children: [s.value, " · ", e === 0 ? "风应力模型" : "闭槽补偿环流示意"]
    })]
  });
}
function U6({
  p: e,
  time: s,
  guides: r,
  change: o,
  drag: a
}) {
  const {
      mode: n,
      drive: i
    } = e,
    l = Ed(n, i),
    {
      direction: c,
      strength: d
    } = l,
    u = is(i, -100, 100, 445, "x", f => o("drive", f), a, 5),
    h = j.useMemo(() => c ? n === 0 ? [-1.02, -.53, 0, .52, 1.02].map((f, x) => ({
      points: Xm(24, p => [c * (-3.3 + 6.56 * p), xo - .16 - .1 * Math.cos(x * .9 + p * 5), f + .12 * Math.sin(p * 7 + x)]),
      color: x === 2 ? "#e0f4ff" : ac,
      opacity: (x === 2 ? .96 : .58) * (.52 + .48 * d),
      arrows: x % 2 === 0,
      speed: .12 + .23 * d
    })) : [-.88, 0, .88].flatMap((f, x) => {
      const p = Xm(48, g => {
        const b = (-.29 + 2 * g) * Math.PI;
        return [c * 3.26 * Math.sin(b), 1.47 - .7 * Math.cos(b), f + .1 * Math.sin(b * 2 + x)];
      });
      return [0, 1, 2, 3].map(g => ({
        points: p.slice(g * 12, g * 12 + 13),
        color: g < 2 ? ac : nc,
        opacity: (x === 1 ? .89 : .41) * (.61 + .39 * d),
        arrows: x === 1,
        speed: .092 + .135 * d
      }));
    }) : [], [c, n, d]),
    m = n === 0 && c !== 0;
  return t.jsxs(t.Fragment, {
    children: [t.jsx(L6, {
      time: s,
      flow: m ? c * d * .34 : 0,
      denseSide: n === 1 ? i / 100 : 0
    }), n === 1 && c !== 0 && t.jsx(D6, {
      drive: i,
      time: s
    }), t.jsx(bi, {
      routes: h,
      time: s
    }), m && [-.87, 0, .87].map(f => t.jsx(vn, {
      from: [-2.65 * c, 2.94, f],
      to: [1.9 * c, 2.94, f],
      color: nc
    }, f)), t.jsx(ct, {
      points: T6,
      color: "#a5c6d0",
      opacity: .65
    }), t.jsx(Ss, {
      at: [i / 100 * 3.35, .46, 1.99],
      label: "拖动驱动方向与强度",
      show: r,
      events: u
    }), r && t.jsxs(t.Fragment, {
      children: [n === 0 && t.jsx(y, {
        at: [0, 3.28, -.4],
        children: c === 0 ? "静水对照" : "气流作用在水面"
      }), n === 1 && c !== 0 && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-2.92 * c, 2.71, -.2],
          children: "较密水下沉"
        }), t.jsx(y, {
          at: [2.95 * c, 2.71, -.2],
          children: "较轻水补偿回流"
        })]
      }), t.jsx(G6, {
        mode: n,
        state: l
      })]
    })]
  });
}
const Scene = U6;

export { Scene };
export default Scene;
