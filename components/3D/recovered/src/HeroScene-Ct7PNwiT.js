import {
  j as n
}
from"./index-DbRby0u2.js";
import {
  b as o
}
from"./react-core-Dpr9Zc_A.js";
import {
  S as V,C as W,u as q,a as D
}
from"./SceneBoundary-6Tko3Ds7.js";
import {
  C as k,aL as G,V as B,t as j
}
from"./three-core-Bg346pBp.js";
const H=[[-2.6,-.18],[-2.48,.72],[-1.95,1.47],[-1.13,1.85],[-.12,1.96],[.91,1.76],[1.86,1.33],[2.39,.65],[2.46,-.08],[2.06,-.67],[1.36,-1.04],[.5,-1.16],[-.26,-.86],[-1.05,-.77],[-1.84,-.72],[-2.42,-.53]],N=[[[-2.45,.05],[-1.93,.23],[-1.85,.68],[-1.36,.82],[-1.41,1.25],[-.95,1.49],[-.83,1.83]],[[-2.17,1.1],[-1.92,.93],[-1.92,.52],[-2.25,.48]],[[-2.11,-.48],[-1.63,-.18],[-1.72,.2],[-1.28,.38],[-.95,.18],[-.75,.6],[-1.07,.98],[-.79,1.27],[-.3,1.23],[-.19,1.7]],[[-.1,1.94],[.2,1.56],[.02,1.14],[.24,.86],[.05,.43],[.46,.16],[.31,-.2]],[[.74,1.72],[.58,1.3],[.91,1.08],[.7,.71],[1.05,.46],[.83,.12],[1.18,-.17],[.97,-.61],[1.22,-.97]],[[1.61,1.46],[1.29,1.1],[1.55,.78],[1.32,.36],[1.72,.12],[1.56,-.25],[1.98,-.39]],[[2.27,.84],[1.99,.61],[2.07,.23],[2.4,.02]],[[-1.85,-.56],[-1.38,-.4],[-.91,-.46],[-.43,-.24],[.02,-.42],[.43,-.56],[.94,-.4],[1.39,-.63]],[[-.8,-.83],[-.51,-.61],[-.13,-.73],[.28,-.89],[.64,-.75]],[[-.57,.25],[-.31,.55],[-.47,.87]]];
function I(u,e=!1) {
  return new G(u.map(([f,a])=>new B(f,a,0)),e,"catmullrom",.48)
}
function O(u,e,f) {
  let a=!1;
  for(let m=0,g=f.length-1;
  m<f.length;
  g=m++) {
    const i=f[m],v=f[g];
    i.y>e!=v.y>e&&u<(v.x-i.x)*(e-i.y)/(v.y-i.y)+i.x&&(a=!a)
  }
  return a
}
function U() {
  let u=71;
  const e=()=>(u=u*16807%2147483647,(u-1)/2147483646),f=I(H,!0).getPoints(220),a=N.flatMap(s=>I(s).getPoints(52)),m=[],g=[],i=[],v=[],M=[],p=[],b=[],y=["#9b65ff","#ffb829","#36cdb3","#ee5dbd","#5098ff"].map(s=>new k(s)),l=14500;
  for(let s=0;
  s<l;
  s++) {
    let t=0,c=0,x=0,P=1;
    const z=e();
    if(z<.83) {
      let r=!1;
      for(let d=0;
      d<180&&!r;
      d++) {
        if(t=e()*5.25-2.65,c=e()*3.25-1.22,!O(t,c,f))continue;
        let h=20;
        for(const E of a) {
          const T=(E.x-t)**2+(E.y-c)**2;
          T<h&&(h=T)
        }
        if(h=Math.sqrt(h),h<.043||h<.09&&e()>.16)continue;
        x=.9*Math.sqrt(Math.max(.04,1-(t/2.8)**2-((c-.38)/1.94)**2))+.14*Math.sin(Math.min(h/.25,1)*Math.PI/2),e()<.17&&(x=-x*.75,c+=.15,t+=.12,P=.48),r=!0
      }
    }
    else if(z<.965) {
      const r=e()*Math.PI*2,d=Math.acos(2*e()-1);
      t=1.35+.83*Math.sin(d)*Math.cos(r),c=-1.18+.66*Math.cos(d),x=.15+.65*Math.sin(d)*Math.sin(r);
      const h=Math.sin(c*46+t*4);
      if(h<-.25) {
        s--;
        continue
      }
      x+=h*.035
    }
    else {
      const r=e(),d=e()*Math.PI*2;
      t=.37+r*.2+Math.cos(d)*(.18-.09*r),c=-.83-r*1.22,x=-.2+Math.sin(d)*.17
    }
    m.push(t,c,x);
    const w=e(),A=e(),L=e();
    g.push((w-.5)*5.8,(A-.5)*3.2,Math.sin(w*10+A*4)*.18);
    const C=(s/l-.5)*5.1,R=C*2.9+s%2*Math.PI;
    if(s%7<2) {
      const r=Math.round(C/.31)*.31,d=r*2.9,h=(e()*2-1)*1.04;
      i.push(Math.cos(d)*h,r,Math.sin(d)*h)
    }
    else {
      const r=1.04+(w-.5)*.19;
      i.push(Math.cos(R)*r+(A-.5)*.055,C,Math.sin(R)*r+(L-.5)*.055)
    }
    const S=Math.sin(t*3+c*4+x*2),F=e(),_=y[F<.55?0:F<.7?3:S>.35?2:S<-.4?1:4];
    v.push(..._.toArray()),M.push(2.1+e()**3*3.6),p.push(e()*Math.PI*2),b.push((.6+e()*.4)*P)
  }
  return {
    positions:new Float32Array(m),wave:new Float32Array(g),dna:new Float32Array(i),colors:new Float32Array(v),sizes:new Float32Array(M),phase:new Float32Array(p),alpha:new Float32Array(b)
  }
}
const J=`
attribute vec3 aWave; attribute vec3 aDna;
attribute float aSize; attribute float aPhase; attribute float aAlpha;
uniform float uTime; uniform float uProgress; uniform float uPixelRatio;
varying vec3 vColor; varying float vPhase; varying float vAlpha;
void main(){
 float m1=smoothstep(.08,.42,uProgress),m2=smoothstep(.57,.9,uProgress);
 vec3 wave=aWave;
 wave.y+=sin(wave.x*1.5+uTime*.65+wave.y*1.4)*.52;
 wave.z+=cos(wave.x*1.3-uTime*.5+wave.y)*.42;
 vec3 helix=aDna;
 float spin=uTime*.08;
 helix.xz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*helix.xz;
 // Coherent surface motion keeps the sulci and silhouette readable.
 vec3 brain=position;
 brain.z+=sin(position.x*1.8+position.y*1.2-uTime*1.15)*.07;
 brain.y+=sin(position.x*1.5+uTime*.85)*.025;
 vec3 p=mix(mix(brain,wave,m1),helix,m2);
 float scatter=sin(m1*3.14159265)*.28+sin(m2*3.14159265)*.3;
 p+=vec3(sin(aPhase*3.),cos(aPhase*2.),sin(aPhase*7.))*scatter;
 p.y+=sin(uTime*.25+aPhase)*.012;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float glow=pow(.5+.5*sin(position.x*1.35+position.y*.85-uTime*.95),4.)*(1.-m1);
 vColor=color*(.92+glow*.38);
 vAlpha=aAlpha; vPhase=aPhase;
 gl_Position=projectionMatrix*mv;
 gl_PointSize=aSize*uPixelRatio*(1.+glow*.1);
}`,K=`
varying vec3 vColor; varying float vPhase; varying float vAlpha;
void main(){
 vec2 p=(gl_PointCoord-.5)*2.;float c=cos(vPhase),s=sin(vPhase);p=mat2(c,-s,s,c)*p;
 float edge=max(dot(p,vec2(0.,-1.)),max(dot(p,vec2(.8660254,.5)),dot(p,vec2(-.8660254,.5))));
 float aa=fwidth(edge),alpha=(1.-smoothstep(.055,.055+aa,abs(edge-.39)))*vAlpha;
 if(alpha<.015)discard;gl_FragColor=vec4(vColor,alpha);
 #include <colorspace_fragment>
}`;
function Q( {
  progress:u,reduced:e,onReady:f
}) {
  const a=o.useRef(null),m=o.useRef(null),g=o.useRef(!1), {
    camera:i,size:v,invalidate:M
  }
  =q(),p=o.useMemo(U,[]),b=o.useRef( {
    p:0,time:0
  }),y=o.useMemo(()=>( {
    uTime: {
      value:0
    },uProgress: {
      value:0
    },uPixelRatio: {
      value:1
    }
  }),[]);
  return o.useEffect(()=> {
    const l=i;
    l.zoom=v.width/13.6,l.updateProjectionMatrix(),M()
  },[i,v.width,M]),o.useEffect(()=> {
    let l=0;
    const s=()=> {
      cancelAnimationFrame(l),l=requestAnimationFrame(()=>M())
    };
    return window.addEventListener("scroll",s, {
      passive:!0
    }),()=> {
      cancelAnimationFrame(l),window.removeEventListener("scroll",s)
    }
  },[M]),D(( {
    gl:l
  },s)=> {
    if(!a.current||!m.current)return;
    const t=b.current,c=m.current.uniforms,x=e?u.current<.3?0:u.current<.75?.5:1:u.current;
    t.p=e?x:j.damp(t.p,x,7,Math.min(s,.05));
    const P=j.smoothstep(t.p,.08,.42),z=j.smoothstep(t.p,.57,.9);
    e||(t.time+=Math.min(s,.05));
    const w=e?0:t.time,A=1-P;
    a.current.position.x=j.lerp(j.lerp(3.35,-3.35,P),3.35,z),a.current.position.y=Math.sin(w*.55)*.035*A,a.current.rotation.y=j.lerp(-.13,0,P)+z*.16+Math.sin(w*.38)*.1*A,a.current.rotation.z=j.lerp(-.06,0,P)+z*.16+Math.sin(w*.44)*.018*A,a.current.scale.setScalar(j.lerp(1.16,1,P)*(1+Math.sin(w*.9)*.018*A)),c.uProgress.value=t.p,c.uPixelRatio.value=l.getPixelRatio(),c.uTime.value=w
  }),n.jsx("group", {
    ref:a,children:n.jsxs("points", {
      frustumCulled:!1,onAfterRender:()=> {
        g.current||(g.current=!0,f())
      },children:[n.jsxs("bufferGeometry", {
        children:[n.jsx("bufferAttribute", {
          attach:"attributes-position",args:[p.positions,3]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-aWave",args:[p.wave,3]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-aDna",args:[p.dna,3]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-color",args:[p.colors,3]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-aSize",args:[p.sizes,1]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-aPhase",args:[p.phase,1]
        }),n.jsx("bufferAttribute", {
          attach:"attributes-aAlpha",args:[p.alpha,1]
        })]
      }),n.jsx("shaderMaterial", {
        ref:m,vertexShader:J,fragmentShader:K,uniforms:y,vertexColors:!0,transparent:!0,depthWrite:!1
      })]
    })
  })
}
function te( {
  progress:u
}) {
  const e=o.useRef(null),[f,a]=o.useState(!0),[m,g]=o.useState(!document.hidden),[i,v]=o.useState(!1),[M,p]=o.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);
  return o.useEffect(()=> {
    const b=matchMedia("(prefers-reduced-motion: reduce)"),y=()=>p(b.matches);
    return b.addEventListener("change",y),()=>b.removeEventListener("change",y)
  },[]),o.useEffect(()=> {
    const b=new IntersectionObserver(([l])=>a(l.isIntersecting));
    e.current&&b.observe(e.current);
    const y=()=>g(!document.hidden);
    return document.addEventListener("visibilitychange",y),()=> {
      b.disconnect(),document.removeEventListener("visibilitychange",y)
    }
  },[]),n.jsx("div", {
    ref:e,className:"particle-canvas","data-scene-ready":i,children:n.jsx(V, {
      decorative:!0,children:n.jsx(W, {
        orthographic:!0,dpr:[1,1.75],frameloop:!f||!m?"never":M?"demand":"always",camera: {
          position:[0,0,12],zoom:100,near:.1,far:30
        },gl: {
          alpha:!0,antialias:!0
        },children:n.jsx(Q, {
          progress:u,reduced:M,onReady:()=>v(!0)
        })
      })
    })
  })
}
export {
  te as default
};


