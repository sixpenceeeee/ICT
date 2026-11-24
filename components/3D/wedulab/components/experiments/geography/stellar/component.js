// WeduLab 实验组件源码 · Page-zNo8pJwY
// 由 _work/decrypt_all.py 从加密构建产物还原，原样保留；@@WLB@@ 已替换为本地 site 相对路径。
/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{t as a,r as ct,j as S,a as ut}from"../../../../site/assets/index-Ch3WoReZ.js";import{L as dt}from"../../../../site/assets/LanguageSwitcher-C48tRXL7.js";import{W as mt,v as Ze,A as pt,S as $e,C as V,d as ft,e as N,f as J,z as K,h as ht,o as et,p as tt,V as at,a as z,a3 as he,G as X,a4 as Oe,L as H,x as ie,y as de,E as je,K as me,g as pe,Z as nt,a5 as vt,a6 as st,i as Ne,M as gt,a7 as ve,a8 as Se,u as ot,a1 as ze,a2 as Fe,a9 as bt,aa as xt,ab as qe,t as wt}from"../../../../site/assets/three.module-LqKx5YLA.js";import{i as yt}from"../../../../site/assets/classroom-DZbhOgYV.js";import{O as Mt}from"../../../../site/assets/OrbitControls-CDIEoLUA.js";import{E as St,O as Tt,S as Ct}from"../../../../site/assets/OutputPass-CasYoYJR.js";import{R as kt}from"../../../../site/assets/RenderPass-_hnd26dU.js";import{U as Pt}from"../../../../site/assets/UnrealBloomPass-Bixzwy7N.js";const Lt=[122,81,95,55,5,49,53],Rt=[90,81,95,55,37,49,53,112,6,3,30],Ve=t=>String.fromCharCode(...t.map((s,i)=>s^i*7+45&127)),Ue=3.2,Ke={dark:{top:"#3a3f47",bottom:"#1a1d22",rim:"#9aa1ab",text:"#f4f6f8",sub:"#c3c9d1",rule:"#e2a336",screw:"#7d848e"},light:{top:"#f4f5f7",bottom:"#d5d9de",rim:"#8d949d",text:"#16191d",sub:"#3d434b",rule:"#c27a12",screw:"#9aa1aa"}};function zt(t,s,i,n,u="dark"){const m=Ke[u]||Ke.dark,o=n,c=n/Ue,g=c*.12;t.save(),t.translate(s,i);const h=t.createLinearGradient(0,0,0,c);h.addColorStop(0,m.top),h.addColorStop(1,m.bottom),t.beginPath(),t.roundRect(0,0,o,c,g),t.fillStyle=h,t.fill(),t.lineWidth=c*.035,t.strokeStyle=m.rim,t.beginPath(),t.roundRect(c*.05,c*.05,o-c*.1,c-c*.1,g*.7),t.stroke(),t.fillStyle=m.screw;for(const[v,f]of[[.11,.2],[.11,.8]])for(const p of[v*c,o-v*c])t.beginPath(),t.arc(p,f*c,c*.045,0,Math.PI*2),t.fill();t.textAlign="center",t.textBaseline="alphabetic",t.fillStyle=m.text,t.font=`800 ${c*.46}px "Arial Black", "Helvetica Neue", Arial, sans-serif`,t.fillText(Ve(Lt),o/2,c*.58),t.fillStyle=m.rule,t.fillRect(o*.3,c*.66,o*.4,c*.025),t.fillStyle=m.sub,t.font=`600 ${c*.2}px "Helvetica Neue", Arial, sans-serif`,t.fillText(Ve(Rt),o/2,c*.88),t.restore()}function Ft(t="dark",s=1024){const i=document.createElement("canvas");return i.width=s,i.height=Math.round(s/Ue),zt(i.getContext("2d"),0,0,s,t),i}function At(t,{tone:s="dark",width:i=170,right:n=18,bottom:u=18,left:m=null}={}){const o=new t.CanvasTexture(Ft(s,512));"colorSpace"in o?o.colorSpace=t.SRGBColorSpace:o.encoding=t.sRGBEncoding;const c=new t.Mesh(new t.PlaneGeometry(1,1),new t.MeshBasicMaterial({map:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));c.name="maker-plate";const g=new t.Scene;g.add(c);const h=new t.OrthographicCamera(0,1,1,0,-1,1),v=new t.Vector2,f=new t.Vector4;return{mesh:c,render(p){if(p.getSize(v),!v.x||!v.y)return;const d=Math.min(i,v.x*.2),e=d/Ue;h.right=v.x,h.top=v.y,h.updateProjectionMatrix(),c.scale.set(d,e,1),c.position.set(m===null?v.x-n-d/2:m+d/2,u+e/2,0);const M=p.getRenderTarget(),C=p.autoClear;p.getViewport(f),p.setRenderTarget(null),p.setViewport(0,0,v.x,v.y),p.autoClear=!1,p.render(g,h),p.autoClear=C,p.setViewport(f),p.setRenderTarget(M)}}}const te=`
float hash1(vec3 p){ p = fract(p*0.3183099 + vec3(0.1,0.2,0.3)); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash1(i),hash1(i+vec3(1,0,0)),f.x),mix(hash1(i+vec3(0,1,0)),hash1(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash1(i+vec3(0,0,1)),hash1(i+vec3(1,0,1)),f.x),mix(hash1(i+vec3(0,1,1)),hash1(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p){ float a = 0.5, s = 0.0; for(int i=0;i<5;i++){ s += a*vnoise(p); p = p*2.03 + vec3(1.7); a *= 0.5; } return s; }
`,rt=`
uniform float uSkyTime;
vec3 starLayer(vec3 dir, float scale, float thresh, float bright){
  vec3 ad = abs(dir);
  vec2 uv; float face;
  if(ad.x >= ad.y && ad.x >= ad.z){ uv = dir.yz/dir.x; face = dir.x > 0.0 ? 0.0 : 1.0; }
  else if(ad.y >= ad.z){ uv = dir.xz/dir.y; face = dir.y > 0.0 ? 2.0 : 3.0; }
  else { uv = dir.xy/dir.z; face = dir.z > 0.0 ? 4.0 : 5.0; }
  vec2 g = uv*scale;
  vec2 cell = floor(g), f = fract(g);
  float h = hash12(cell + face*137.0);
  if(h < thresh) return vec3(0.0);
  vec2 sp = vec2(hash12(cell+7.1+face), hash12(cell+3.7+face*2.0))*0.6+0.2;
  float d = length(f - sp);
  float mag = pow(hash12(cell+11.3+face), 3.0);
  float star = smoothstep(0.09, 0.0, d) * (0.25 + mag*bright);
  // 闪烁：每颗星独立相位与节奏，慢呼吸为主，亮星叠一层快抖
  float ph = hash12(cell+23.7+face*3.0)*6.2831;
  float spd = 0.35 + hash12(cell+31.1+face)*0.9;
  float tw = 0.82 + 0.18*sin(uSkyTime*spd + ph);
  tw += 0.06*sin(uSkyTime*spd*2.7 + ph*1.7);
  if(mag > 0.6) tw += 0.08*sin(uSkyTime*(1.5+spd) + ph*3.3);
  star *= tw;
  // 亮星加十字光芒
  if(mag > 0.82){
    vec2 q = abs(f - sp);
    star += smoothstep(0.012,0.0,min(q.x,q.y)) * smoothstep(0.3,0.0,max(q.x,q.y)) * 0.35 * tw;
  }
  float tint = hash12(cell+5.9+face);
  vec3 col = tint < 0.25 ? vec3(1.0,0.75,0.55) : tint < 0.6 ? vec3(1.0,0.97,0.9) : vec3(0.7,0.82,1.0);
  return col * star;
}
vec3 skyColor(vec3 dir){
  vec3 c = starLayer(dir, 24.0, 0.80, 1.6) + starLayer(dir, 55.0, 0.86, 0.8);
  // 银河：沿一个大圆的浓淡噪声带
  float band = exp(-pow(dot(dir, normalize(vec3(0.2,1.0,0.15))),2.0)*14.0);
  float n = fbm(dir*5.0) * fbm(dir*11.0+3.1);
  c += vec3(0.35,0.4,0.55) * band * n * 0.16;
  c += vec3(0.5,0.42,0.38) * band * pow(n,2.0) * 0.12;
  return c;
}
`,Wt=`
vec3 blackbody(float T){
  float t = clamp(T, 1000.0, 40000.0)/100.0;
  vec3 c;
  if(t <= 66.0){
    c.r = 255.0;
    c.g = 99.47*log(t) - 161.12;
    c.b = t <= 19.0 ? 0.0 : 138.52*log(t-10.0) - 305.04;
  } else {
    c.r = 329.7*pow(t-60.0, -0.1332);
    c.g = 288.12*pow(t-60.0, -0.0755);
    c.b = 255.0;
  }
  return clamp(c/255.0, 0.0, 1.0);
}
`,$t={uniforms:{tDiffuse:{value:null},uVignette:{value:.34},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uVignette, uFade; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      c = mix(c, c*c*(3.0-2.0*c), 0.08);
      vec2 d = vUv - 0.5;
      c *= 1.0 - uVignette * smoothstep(0.18, 0.85, dot(d,d)*2.2);
      gl_FragColor = vec4(clamp(c*(1.0-uFade), 0.0, 1.0), 1.0);
    }`},jt=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;function Nt(t,{maker:s=null}={}){const i=new mt({canvas:t,antialias:!0,powerPreference:"high-performance"});let n=Math.min(window.devicePixelRatio,2);i.setPixelRatio(n),i.outputColorSpace=Ze,i.toneMapping=pt,i.toneMappingExposure=1.05;const u=new $e;u.background=new V("#020308");const m=new ft(42,1,.05,1200);m.position.set(0,2,14);const o=new Mt(m,t);o.enableDamping=!0,o.dampingFactor=.07,o.minDistance=1.2,o.maxDistance=220,o.enablePan=!1,o.target.set(0,0,0);const c=new N(new J(600,48,32),new K({side:ht,depthWrite:!1,fog:!1,uniforms:{uDim:{value:1},uSkyTime:{value:0}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; }",fragmentShader:te+rt+`uniform float uDim; varying vec3 vDir;
        void main(){ vec3 c = skyColor(normalize(vDir)) * uDim; gl_FragColor = vec4(c, 1.0); }`}));c.renderOrder=-10,u.add(c);const g=new et(1,1,{type:tt,samples:4}),h=new St(i,g);h.addPass(new kt(u,m));const v=new Pt(new at(256,256),.55,.45,1.1);h.addPass(v),h.addPass(new Tt);const f=new Ct($t);h.addPass(f);let p=1,d=1,e=0;function M(){const F=t.getBoundingClientRect();p=Math.max(1,F.width),d=Math.max(1,F.height),i.setSize(p,d,!1),h.setPixelRatio(n),h.setSize(p,d);const R=Math.min(e,p*.2);m.aspect=(p+2*R)/d,R>0?m.setViewOffset(p+2*R,d,2*R,0,p,d):m.clearViewOffset(),m.updateProjectionMatrix()}function C(F){e=F,M()}new ResizeObserver(M).observe(t),M();let x=null;const W=F=>{const R=Math.max(1e-4,F.length());return{r:R,phi:Math.acos(he.clamp(F.y/R,-1,1)),theta:Math.atan2(F.x,F.z)}};function k(F,R,U=1.6,_=1){const G=new z(...F),le=W(m.position),ue=W(G);let ce=ue.theta-le.theta;ce=(ce+Math.PI*3)%(Math.PI*2)-Math.PI,x={p0:m.position.clone(),t0:o.target.clone(),p1:G,t1:new z(...R),a:le,b:ue,dTheta:ce,arc:_,k:0,dur:U}}function T(F,R){x=null,m.position.set(...F),o.target.set(...R),o.update()}let P=0,L=0,D=0,O=0;function ae(F){if(D+=F,O++,D<2)return;const R=O/D;D=0,O=0,R<34?L++:L=0,L>=2&&P<2&&(P++,L=0,P===1&&(v.enabled=!1),P===2&&(n=1,i.setPixelRatio(1),M()))}let I=0;function ne(F,{plate:R=!0}={}){if(I+=F,x){x.k=Math.min(1,x.k+F/x.dur);const U=jt(x.k),_=he.lerp(x.a.r,x.b.r,U),G=he.lerp(x.a.phi,x.b.phi,U),le=x.a.theta+x.dTheta*U*x.arc;m.position.set(_*Math.sin(G)*Math.sin(le),_*Math.cos(G),_*Math.sin(G)*Math.cos(le)),o.target.lerpVectors(x.t0,x.t1,U),x.k>=1&&(x=null)}o.update(),c.position.copy(m.position),c.material.uniforms.uSkyTime.value=I,h.render(F),R&&s?.render(i),ae(F)}const B=new z;function Ce(F){return B.copy(F).project(m),{x:(B.x*.5+.5)*p,y:(-B.y*.5+.5)*d,behind:B.z>1}}return{renderer:i,scene:u,camera:m,controls:o,bloom:v,grade:f,sky:c,fly:k,jump:T,render:ne,project:Ce,setShift:C,size:()=>[p,d],interrupt:()=>x=null,flying:()=>!!x,time:()=>I}}const Ut=`
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec3 vC;
void main(){
  vN = normalize(normalMatrix * normal);
  vP = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vC = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Et=`
uniform float uTime, uTemp, uGranule, uActivity, uEmiss;
varying vec3 vN; varying vec3 vP; varying vec3 vW; varying vec3 vC;
${te}
${Wt}
void main(){
  vec3 p = normalize(vP);
  // 米粒组织：随时间缓慢沸腾的对流元胞
  float g1 = fbm(p * uGranule + vec3(0.0, uTime*0.02, 0.0));
  float g2 = fbm(p * uGranule * 2.7 - vec3(uTime*0.03, 0.0, uTime*0.01));
  float cells = g1*0.65 + g2*0.35;
  // 黑子：低频噪声阈值，活动强时更多
  float spotN = fbm(p*3.1 + vec3(7.7));
  float spots = smoothstep(0.62, 0.72, spotN) * uActivity;
  vec3 base = blackbody(uTemp);
  // 拉饱和：黑体拟合在 4000–8000 K 几乎纯白，夸张色相才能看出红矮星/蓝巨星之别
  float lum = dot(base, vec3(0.299, 0.587, 0.114));
  base = clamp(mix(vec3(lum), base, 1.85), 0.0, 1.0);
  vec3 col = base * (0.62 + 0.62*cells);
  col *= 1.0 - spots*0.75;
  // 临边昏暗
  vec3 vdir = normalize(cameraPosition - vW);
  float mu = max(0.0, dot(normalize(vN), vdir));
  // 球心由顶点着色器传入（片元里没有 modelMatrix），球面法线 = 世界点 - 球心
  vec3 nw = normalize(vW - vC);
  mu = max(0.0, dot(nw, vdir));
  col *= 0.34 + 0.66*pow(mu, 0.7);
  // 边缘偏红（色球）：只在最外圈轻轻染一点，别形成硬红环
  col = mix(col, base*vec3(1.05,0.45,0.25), pow(1.0-mu, 3.2)*0.5);
  gl_FragColor = vec4(col * uEmiss, 1.0);
}`,Ye=`
varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position,1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Qe=`
uniform vec3 uColor; uniform float uStrength, uWidth, uTime;
uniform vec3 uCenter;
varying vec3 vW;
void main(){
  vec3 toCenter = uCenter - cameraPosition;
  vec3 vdir = normalize(vW - cameraPosition);
  float d = length(cross(toCenter, vdir));      // 视线到星心的垂直距离（世界单位）
  float f = exp(-d * d * uWidth);
  // 光晕缓慢呼吸
  f *= 0.92 + 0.08 * sin(uTime * 0.7);
  gl_FragColor = vec4(uColor * f * uStrength, 1.0);
}`;function Dt(t){const s=new X;t.add(s);const i={uTime:{value:0},uTemp:{value:5772},uGranule:{value:22},uActivity:{value:.5},uEmiss:{value:1.6}},n=new N(new J(1,96,64),new K({uniforms:i,vertexShader:Ut,fragmentShader:Et}));s.add(n);const u={uColor:{value:new V(1,.8,.5)},uStrength:{value:.55},uWidth:{value:2.6},uTime:{value:0},uCenter:{value:new z}},m=new N(new J(1.5,64,48),new K({uniforms:u,vertexShader:Ye,fragmentShader:Qe,transparent:!0,blending:H,depthWrite:!1,side:Oe}));s.add(m);const o={uColor:{value:new V(1,.85,.6)},uStrength:{value:.3},uWidth:{value:.9},uTime:{value:0},uCenter:{value:new z}},c=new N(new J(2.4,48,32),new K({uniforms:o,vertexShader:Ye,fragmentShader:Qe,transparent:!0,blending:H,depthWrite:!1,side:Oe}));s.add(c);const g=500,h=new ie,v=new Float32Array(g*4);for(let P=0;P<g;P++)v.set([Math.random(),Math.random(),Math.random(),Math.random()],P*4);h.setAttribute("position",new de(new Float32Array(g*3),3)),h.setAttribute("aSeed",new de(v,4));const f={uTime:{value:0},uActivity:{value:.5},uColor:{value:new V(1,.5,.25)},uScale:{value:1}},p=new je(h,new K({uniforms:f,transparent:!0,depthWrite:!1,blending:H,vertexShader:`
      attribute vec4 aSeed; uniform float uTime, uActivity, uScale; varying float vA;
      void main(){
        float life = fract(uTime*(0.05+aSeed.w*0.08) + aSeed.x);
        float theta = aSeed.x*6.2831, phi = (aSeed.y-0.5)*2.4;
        vec3 base = vec3(cos(theta)*cos(phi), sin(phi), sin(theta)*cos(phi));
        vec3 side = normalize(cross(base, vec3(0.0,1.0,0.01)));
        float h = sin(life*3.14159);
        vec3 p = base*(1.0 + h*0.35*aSeed.z*uActivity) + side*sin(life*6.28)*0.12*h;
        p *= uScale;
        vA = h * uActivity * step(aSeed.z, uActivity+0.15);
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_PointSize = (2.0 + aSeed.w*3.0) * (140.0 / -mv.z) * 0.01 * uScale * 60.0;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor; varying float vA;
      void main(){ float d = length(gl_PointCoord-0.5); float a = smoothstep(0.5,0.05,d)*vA; gl_FragColor = vec4(uColor*a, a); }`}));s.add(p);const d={uTime:{value:0},uR:{value:0},uAlpha:{value:0},uColor:{value:new V(.3,.9,.8)},uColor2:{value:new V(.9,.3,.4)},uSpeed:{value:1}},e=new N(new J(1,64,48),new K({uniforms:d,transparent:!0,depthWrite:!1,side:me,blending:H,vertexShader:`
        uniform float uR, uTime, uSpeed; varying vec3 vP; varying vec3 vN; varying vec3 vW;
        ${te}
        void main(){
          vec3 p = normalize(position);
          float n = fbm(p*3.0 + uTime*0.05*uSpeed);
          vec3 pos = p * uR * (0.85 + 0.3*n);
          vP = p; vN = normalize(normalMatrix * normal);
          vec4 w = modelMatrix * vec4(pos,1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform float uAlpha, uTime; uniform vec3 uColor, uColor2;
        varying vec3 vP; varying vec3 vN; varying vec3 vW;
        ${te}
        void main(){
          float n = fbm(vP*5.0 + uTime*0.03);
          float fil = pow(fbm(vP*14.0 - uTime*0.02), 2.0)*2.2;
          vec3 vdir = normalize(cameraPosition - vW);
          float rim = pow(1.0 - abs(dot(normalize(vN), vdir)), 1.5);
          vec3 col = mix(uColor, uColor2, fbm(vP*2.5+4.0));
          float a = (0.25 + fil + rim*0.8) * (0.4+0.6*n) * uAlpha;
          gl_FragColor = vec4(col*a, a);
        }`}));e.visible=!1,t.add(e);const M=new pe({color:8961023,transparent:!0,opacity:.35,blending:H,depthWrite:!1,side:me}),C=new nt(.25,3.2,24,1,!0),x=new N(C,M),W=new N(C,M);x.position.y=1.7,W.position.y=-1.7,W.rotation.z=Math.PI;const k=new X;k.add(x,W),k.visible=!1,s.add(k);const T=new V;return{group:s,surface:n,shell:e,pulsar:k,U:i,shellU:d,set(P,L,{activity:D=.5,emiss:O=1.6,flash:ae=0}={}){i.uTemp.value=Math.max(900,P.T),i.uEmiss.value=O,i.uActivity.value=D,f.uActivity.value=D,i.uGranule.value=he.clamp(26-Math.log10(Math.max(P.R,1e-5))*6,8,60),s.scale.setScalar(L),f.uScale.value=1,T.setRGB(...P.color,Ze);const I=T.r*.299+T.g*.587+T.b*.114;T.setRGB(I+(T.r-I)*1.85,I+(T.g-I)*1.85,I+(T.b-I)*1.85),T.r=Math.min(1,Math.max(0,T.r)),T.g=Math.min(1,Math.max(0,T.g)),T.b=Math.min(1,Math.max(0,T.b)),u.uColor.value.copy(T).lerp(new V(1,1,1),.1),o.uColor.value.copy(T),f.uColor.value.copy(T).lerp(new V(1,.4,.2),.4);const ne=P.T<4200;u.uStrength.value=(ne?1:.55)*(1+ae*3.2),o.uStrength.value=(ne?.2:.4)*(1+ae*4.5);const B=1+ae*.85;m.scale.setScalar(B),c.scale.setScalar(B),u.uWidth.value=2.6/(B*B),o.uWidth.value=.9/(B*B),k.visible=P.phase.stage==="ns",m.visible=c.visible=O>.01,e.visible=d.uAlpha.value>.003&&d.uR.value>.01},planetary(P){d.uR.value=1.5+P*14,d.uAlpha.value=Math.sin(Math.min(1,P)*Math.PI)*.5,d.uColor.value.setRGB(.25,.95,.75),d.uColor2.value.setRGB(.85,.3,.55),d.uSpeed.value=1,e.visible=d.uAlpha.value>.003},supernova(P,L){d.uR.value=P,d.uAlpha.value=L,d.uColor.value.setRGB(1,.75,.4),d.uColor2.value.setRGB(.5,.65,1),d.uSpeed.value=6,e.visible=L>.003},clearShell(){d.uAlpha.value=0,d.uR.value=0,e.visible=!1},update(P,L){i.uTime.value=L,f.uTime.value=L,d.uTime.value=L,u.uTime.value=L,o.uTime.value=L,s.getWorldPosition(u.uCenter.value),s.getWorldPosition(o.uCenter.value),k.visible&&(k.rotation.y=L*5.5,k.rotation.z=.5)}}}function It(t){const s=new X;t.add(s);const i={uTime:{value:0},uCollapse:{value:0},uAlpha:{value:1},uIgnite:{value:0}},n=[new V(.16,.24,.55),new V(.5,.2,.42),new V(.14,.4,.42)];for(let f=0;f<3;f++){const p={uTime:i.uTime,uCollapse:i.uCollapse,uAlpha:i.uAlpha,uIgnite:i.uIgnite,uTint:{value:n[f]},uSeed:{value:f*7.3},uScale:{value:2.2+f*1.3}},d=new N(new J(1,48,32),new K({uniforms:p,transparent:!0,depthWrite:!1,side:me,blending:H,vertexShader:`
          uniform float uTime, uCollapse, uScale, uSeed;
          varying vec3 vP; varying vec3 vN; varying vec3 vW;
          ${te}
          void main(){
            vec3 p = normalize(position);
            float n = fbm(p*uScale + uSeed + uTime*0.012);
            float r = (9.0 - uCollapse*5.5) * (0.75 + 0.55*n) * (1.0 + float(${f})*0.22);
            vec3 pos = p * r;
            vP = p; vN = normalize(normalMatrix*normal);
            vec4 w = modelMatrix*vec4(pos,1.0); vW = w.xyz;
            gl_Position = projectionMatrix*viewMatrix*w;
          }`,fragmentShader:`
          uniform vec3 uTint; uniform float uTime, uAlpha, uSeed, uScale, uIgnite, uCollapse;
          varying vec3 vP; varying vec3 vN; varying vec3 vW;
          ${te}
          void main(){
            float n = fbm(vP*uScale*1.4 + uSeed + uTime*0.015);
            float wisp = pow(fbm(vP*uScale*3.6 - uSeed), 1.8) * 1.8;
            vec3 vdir = normalize(cameraPosition - vW);
            float rim = pow(1.0 - abs(dot(normalize(vN), vdir)), 2.0);
            float a = (n*0.5 + wisp*0.4 + rim*0.35) * uAlpha * (1.0 - uCollapse*0.45);
            // 点火后中心透出暖光
            vec3 col = uTint + vec3(1.0,0.55,0.25) * uIgnite * pow(n,2.0) * 1.6;
            gl_FragColor = vec4(col*a*0.55, a*0.4);
          }`}));s.add(d)}const u=2600,m=new ie,o=new Float32Array(u*4);for(let f=0;f<u;f++)o.set([Math.random(),Math.random(),Math.random(),Math.random()],f*4);m.setAttribute("position",new de(new Float32Array(u*3),3)),m.setAttribute("aSeed",new de(o,4));const c={uTime:{value:0},uCollapse:{value:0},uAlpha:{value:1},uHeat:{value:0}},g=new je(m,new K({uniforms:c,transparent:!0,depthWrite:!1,blending:H,vertexShader:`
      attribute vec4 aSeed; uniform float uTime, uCollapse, uHeat; varying float vA; varying float vH;
      void main(){
        float cycle = fract(uTime*(0.014 + aSeed.w*0.02) + aSeed.x);
        float r0 = 5.0 + aSeed.y*7.0;
        float r = mix(r0, 0.25, cycle*cycle*(0.35+uCollapse*0.65));
        float ang = aSeed.z*6.2831 + cycle*(4.0 + 14.0*uCollapse)/(0.3+r*0.25);
        float y = (aSeed.y-0.5)*(2.5+r0*0.3)*(1.0-cycle*uCollapse*0.85);
        vec3 p = vec3(cos(ang)*r, y, sin(ang)*r);
        vH = cycle;
        vA = (0.15 + 0.85*aSeed.w) * smoothstep(0.0,0.08,cycle) * (1.0-smoothstep(0.92,1.0,cycle));
        vec4 mv = modelViewMatrix*vec4(p,1.0);
        gl_PointSize = (1.5 + aSeed.w*2.5) * (160.0/-mv.z);
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float uAlpha, uHeat; varying float vA; varying float vH;
      void main(){
        float d = length(gl_PointCoord-0.5);
        float a = smoothstep(0.5,0.08,d)*vA*uAlpha;
        vec3 col = mix(vec3(0.45,0.6,1.0), vec3(1.0,0.62,0.3), clamp(vH*1.4+uHeat*0.6,0.0,1.0));
        gl_FragColor = vec4(col*a, a);
      }`}));s.add(g);const h={uTime:{value:0},uAlpha:{value:0},uInner:{value:.3},uOuter:{value:2.6}},v=new N(new vt(.3,2.6,96,4),new K({uniforms:h,transparent:!0,depthWrite:!1,side:me,blending:H,vertexShader:`
        varying vec2 vP;
        void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`
        uniform float uTime, uAlpha, uInner, uOuter; varying vec2 vP;
        ${te}
        void main(){
          float r = length(vP);
          float ang = atan(vP.y, vP.x);
          float swirl = fbm(vec3(cos(ang+r*2.0-uTime*0.5), sin(ang+r*2.0-uTime*0.5), r*1.5)*2.0);
          float band = smoothstep(uInner, uInner+0.25, r) * (1.0 - smoothstep(uOuter*0.55, uOuter, r));
          float heat = 1.0 - smoothstep(uInner, uOuter, r);
          vec3 col = mix(vec3(0.7,0.25,0.08), vec3(1.0,0.8,0.45), heat) * (0.5+swirl);
          float a = band * (0.3+0.7*swirl) * uAlpha;
          gl_FragColor = vec4(col*a*1.6, a);
        }`}));return v.rotation.x=-Math.PI/2+.18,s.add(v),{group:s,U:i,diskU:h,inU:c,set(f,p,d=0){i.uCollapse.value=f,i.uAlpha.value=p,i.uIgnite.value=d,c.uCollapse.value=f,c.uAlpha.value=p,c.uHeat.value=d,h.uAlpha.value=Math.max(0,f-.35)*1.4*p,s.visible=p>.004},update(f,p){i.uTime.value=p,c.uTime.value=p,h.uTime.value=p}}}const _t=`
vec3 diskSample(vec3 p, vec3 rd){
  float r = length(p.xz);
  float rIn = 2.7, rOut = 13.0;
  if(r < rIn || r > rOut) return vec3(0.0);
  float ang = atan(p.z, p.x);
  // 开普勒差速旋转的湍流条纹：内侧转得快，拉出细密的旋臂
  float omega = 1.1 / pow(r, 1.5);
  float a = ang - uTime*omega*3.0;
  float n = fbm(vec3(cos(a), sin(a), 0.35)*r*1.1 + vec3(0.0,0.0,r*0.5));
  float streak = fbm(vec3(cos(a*4.0), sin(a*4.0), r)*3.0);
  // 参考 M87*/Gargantua 的橙金白：内缘炽白、中段橙金、外缘暗红
  vec3 cWhite = vec3(1.0, 0.97, 0.90);
  vec3 cGold  = vec3(1.0, 0.62, 0.22);
  vec3 cEmber = vec3(0.72, 0.22, 0.06);
  float heat = 1.0 - smoothstep(rIn, rOut, r);
  vec3 col = mix(cEmber, cGold, smoothstep(0.0, 0.55, heat));
  col = mix(col, cWhite, smoothstep(0.62, 1.0, heat));
  // 内侧相对论性增亮：靠近光子球的一圈格外亮
  float inner = exp(-max(0.0, r - rIn)*0.9);
  float radial = smoothstep(rIn, rIn+0.35, r) * (1.0 - smoothstep(rOut*0.5, rOut, r));
  // 多普勒：朝我们转来的一侧更亮、微微偏蓝白
  vec3 tangent = normalize(vec3(-p.z, 0.0, p.x));
  float v = min(0.55, sqrt(0.5/r));
  float dop = pow(1.0 + v*dot(tangent, -normalize(rd)), 3.0);
  col = mix(col, col*vec3(0.85,0.92,1.2), clamp((dop-1.0)*0.5, 0.0, 0.4));
  float tex = 0.5 + 0.85*n + 0.55*streak;
  return col * radial * tex * (0.7 + 1.5*inner) * dop * 1.25;
}`,Ht=`
uniform vec3 uOrigin;
uniform float uScale, uTime, uDisk, uSteps, uExposure, uDim;
varying vec3 vW;
varying vec2 vUv;
${te}
${_t}

void main(){
  // 真实视线：相机到片元，换算到黑洞局部坐标系
  vec3 pos = (cameraPosition - uOrigin)/uScale;
  vec3 rd  = normalize(vW - cameraPosition);
  // 早退：这条视线到黑洞的垂直距离超过盘外缘就没有物质、也几乎没有偏折，
  // 画布四角占了大半面积，跳过积分能省一半以上算力
  float impact = length(cross(pos, rd));
  if(impact > 14.5){ gl_FragColor = vec4(0.0); return; }
  vec3 h = cross(pos, rd);
  float h2 = dot(h, h);
  vec3 col = vec3(0.0);
  float trans = 1.0;
  float minR = 1e9;
  bool captured = false;
  for(int i = 0; i < 200; i++){
    if(float(i) >= uSteps) break;
    float r2 = dot(pos, pos);
    float r = sqrt(r2);
    minR = min(minR, r);
    if(r < 1.0){ captured = true; break; }
    if(r > 60.0) break;
    float dl = clamp(r*0.16, 0.03, 2.4); // 步长比全屏版大：小画面看不出积分误差，但省一半算力
    vec3 acc = -1.5*h2*pos/(r2*r2*r);
    vec3 nrd = normalize(rd + acc*dl);
    vec3 npos = pos + nrd*dl;
    if(uDisk > 0.001 && pos.y*npos.y < 0.0){
      float tt = pos.y/(pos.y - npos.y);
      vec3 hit = mix(pos, npos, tt);
      vec3 d = diskSample(hit, rd) * uDisk;
      col += d * trans;
      trans *= 1.0 - clamp(dot(d, vec3(0.333)), 0.0, 1.0)*0.85;
      if(trans < 0.02) break;
    }
    pos = npos; rd = nrd;
  }
  float alpha;
  if(captured){
    alpha = 1.0;               // 视界内：纯黑，压住背景星场
  } else {
    float ring = exp(-abs(minR - 1.5)*11.0);
    col += vec3(1.0, 0.86, 0.62) * ring * 0.5 * (0.35+uDisk);
    // 逃出去的视线不画自己的星空（背景是真实天球），只留盘和光子环；
    // 用亮度当 alpha，让透镜偏折后的背景星点由真实天球提供
    alpha = clamp(dot(col, vec3(0.333))*1.6, 0.0, 1.0);
  }
  // 四边形边缘淡出，避免看到画框
  vec2 fq = abs(vUv*2.0-1.0);
  alpha *= 1.0 - smoothstep(0.86, 1.0, max(fq.x, fq.y));
  gl_FragColor = vec4(col*uExposure*uDim, alpha*uDim);
}`,Bt=`
varying vec3 vW;
varying vec2 vUv;
void main(){
  vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Gt=`
uniform vec2 uRes;
uniform vec3 uCamPos, uCamRight, uCamUp, uCamFwd;
uniform float uTanFov, uTime, uDisk, uSteps, uExposure, uSkyDim, uFade;
varying vec2 vUv;
${te}
${rt}

vec3 diskSample(vec3 p, vec3 rd){
  float r = length(p.xz);
  float rIn = 2.7, rOut = 13.0;
  if(r < rIn || r > rOut) return vec3(0.0);
  float ang = atan(p.z, p.x);
  // 开普勒差速旋转的湍流条纹：内侧转得快，拉出细密的旋臂
  float omega = 1.1 / pow(r, 1.5);
  float a = ang - uTime*omega*3.0;
  float n = fbm(vec3(cos(a), sin(a), 0.35)*r*1.1 + vec3(0.0,0.0,r*0.5));
  float streak = fbm(vec3(cos(a*4.0), sin(a*4.0), r)*3.0);
  // 参考 M87*/Gargantua 的橙金白：内缘炽白、中段橙金、外缘暗红
  vec3 cWhite = vec3(1.0, 0.97, 0.90);
  vec3 cGold  = vec3(1.0, 0.62, 0.22);
  vec3 cEmber = vec3(0.72, 0.22, 0.06);
  float heat = 1.0 - smoothstep(rIn, rOut, r);
  vec3 col = mix(cEmber, cGold, smoothstep(0.0, 0.55, heat));
  col = mix(col, cWhite, smoothstep(0.62, 1.0, heat));
  // 内侧相对论性增亮：靠近光子球的一圈格外亮
  float inner = exp(-max(0.0, r - rIn)*0.9);
  float radial = smoothstep(rIn, rIn+0.35, r) * (1.0 - smoothstep(rOut*0.5, rOut, r));
  // 多普勒：朝我们转来的一侧更亮、微微偏蓝白
  vec3 tangent = normalize(vec3(-p.z, 0.0, p.x));
  float v = min(0.55, sqrt(0.5/r));
  float dop = pow(1.0 + v*dot(tangent, -normalize(rd)), 3.0);
  col = mix(col, col*vec3(0.85,0.92,1.2), clamp((dop-1.0)*0.5, 0.0, 0.4));
  float tex = 0.5 + 0.85*n + 0.55*streak;
  return col * radial * tex * (0.7 + 1.5*inner) * dop * 1.25;
}

void main(){
  vec2 ndc = vUv*2.0 - 1.0;
  float aspect = uRes.x/uRes.y;
  vec3 rd = normalize(uCamFwd + uCamRight*ndc.x*uTanFov*aspect + uCamUp*ndc.y*uTanFov);
  vec3 pos = uCamPos;
  vec3 h = cross(pos, rd);
  float h2 = dot(h, h);
  vec3 col = vec3(0.0);
  float trans = 1.0;
  float minR = 1e9;
  bool captured = false;
  for(int i = 0; i < 220; i++){
    if(float(i) >= uSteps) break;
    float r2 = dot(pos, pos);
    float r = sqrt(r2);
    minR = min(minR, r);
    if(r < 1.0){ captured = true; break; }
    if(r > 90.0) break;
    float dl = clamp(r*0.09, 0.02, 1.4);
    vec3 acc = -1.5*h2*pos/(r2*r2*r);
    vec3 nrd = normalize(rd + acc*dl);
    vec3 npos = pos + nrd*dl;
    // 穿过赤道面：采样吸积盘（半透明，可多次穿越 → 上翻像）
    if(uDisk > 0.001 && pos.y*npos.y < 0.0){
      float t = pos.y/(pos.y - npos.y);
      vec3 hit = mix(pos, npos, t);
      vec3 d = diskSample(hit, rd) * uDisk;
      float dlum = clamp(dot(d, vec3(0.333)), 0.0, 1.0);
      col += d * trans;
      trans *= 1.0 - dlum*0.85;
      if(trans < 0.02) break;
    }
    pos = npos; rd = nrd;
  }
  if(!captured && trans > 0.02){
    col += skyColor(normalize(rd)) * trans * uSkyDim * 2.4;
    // 光子环：擦着光子球逃出的视线被强放大，暖白细环
    float ring = exp(-abs(minR - 1.5)*11.0);
    col += vec3(1.0, 0.86, 0.62) * ring * 0.5 * (0.35+uDisk);
  }
  // uFade：遗迹陈列馆里贴在四边形上时只淡出最外一圈边框，别吃掉吸积盘；全屏时 uFade=2 永不淡出
  vec2 fq = abs(vUv*2.0-1.0);
  float fade = 1.0 - smoothstep(uFade-0.08, uFade, max(fq.x, fq.y));
  gl_FragColor = vec4(col*uExposure, fade);
}`;function Ot(t){const s=new $e,i=new st(-1,1,1,-1,0,1),n={uRes:{value:new at(1,1)},uCamPos:{value:new z(0,4,18)},uCamRight:{value:new z(1,0,0)},uCamUp:{value:new z(0,1,0)},uCamFwd:{value:new z(0,0,-1)},uTanFov:{value:Math.tan(42*Math.PI/360)},uTime:{value:0},uDisk:{value:1},uSteps:{value:160},uExposure:{value:1},uSkyDim:{value:1},uSkyTime:{value:0},uFade:{value:2}},u=new N(new Ne(2,2),new K({uniforms:n,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Gt,depthTest:!1,depthWrite:!1}));s.add(u);const m=new et(1,1,{type:tt});let o=.75;function c(h,v,f){const p=Math.max(2,Math.round(h*f*o)),d=Math.max(2,Math.round(v*f*o));m.setSize(p,d),n.uRes.value.set(h,v)}const g=new gt;return{U:n,texture:m.texture,resize:c,setQuality(h,v){o=h,n.uSteps.value=v},sync(h,v){h.updateMatrixWorld(),g.copy(h.matrixWorld),n.uCamPos.value.copy(h.position),n.uCamRight.value.setFromMatrixColumn(g,0),n.uCamUp.value.setFromMatrixColumn(g,1),n.uCamFwd.value.setFromMatrixColumn(g,2).negate(),n.uTanFov.value=Math.tan(h.fov*Math.PI/360),n.uTime.value=v,n.uSkyTime.value=v},render(h,v){this.sync(h,v),t.setRenderTarget(m),t.render(s,i),t.setRenderTarget(null)}}}const Y={wd:-9,ns:0,bh:9};function qt(t){const s=document.createElement("canvas");s.width=s.height=128;const i=s.getContext("2d"),n=i.createRadialGradient(64,64,0,64,64,64);for(const[u,m]of t)n.addColorStop(u,m);return i.fillStyle=n,i.fillRect(0,0,128,128),new ot(s)}function Vt(t){const s=new X;s.visible=!1,t.add(s);const i=qt([[0,"rgba(255,255,255,1)"],[.25,"rgba(255,255,255,0.5)"],[.6,"rgba(255,255,255,0.12)"],[1,"rgba(255,255,255,0)"]]),n={},u=(c,g,h,v=.8)=>{const f=new ze(new Fe({map:i,color:g,transparent:!0,opacity:v,blending:H,depthWrite:!1}));return f.scale.setScalar(h),c.add(f),f};{const c=new X;c.position.x=Y.wd;const g=new N(new J(.85,64,48),new K({uniforms:{uTime:{value:0},uDim:{value:1}},vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
          uniform float uTime, uDim; varying vec3 vP; varying vec3 vN;
          ${te}
          void main(){
            float n = fbm(normalize(vP)*6.0 + uTime*0.05);
            vec3 col = mix(vec3(0.72,0.82,1.0), vec3(1.0,0.98,0.95), n*0.7);
            float mu = max(0.0, dot(normalize(vN), vec3(0.0,0.0,1.0)));
            col *= (0.75 + 0.45*mu) * uDim;
            gl_FragColor = vec4(col*1.6, 1.0);
          }`}));c.add(g);const h=u(c,12375295,5.2,.75);s.add(c),n.wd={g:c,core:g,glow:h}}{const c=new X;c.position.x=Y.ns;const g=new N(new J(.42,48,32),new pe({color:14478591}));c.add(g);const h=u(c,10274047,3.4,.9),v=new X;v.rotation.z=.45,c.add(v);const f=new X;v.add(f);const p=new ve({color:10469608,transparent:!0,opacity:.35,blending:H});c.add(new Se(new ie().setFromPoints([new z(0,-3.4,0),new z(0,3.4,0)]),p));const d=new K({transparent:!0,depthWrite:!1,blending:H,side:me,uniforms:{uTime:{value:0},uDim:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        uniform float uTime, uDim; varying vec2 vUv;
        void main(){
          float along = 1.0 - vUv.y;           // 锥体 uv：尖端 y=1，根部 y=0；根部最亮
          float edge = sin(vUv.x*3.14159);
          float a = pow(along, 1.6) * edge * (0.75 + 0.25*sin(uTime*9.0)) * uDim;
          vec3 col = mix(vec3(0.75,0.88,1.0), vec3(0.45,0.65,1.0), 1.0-along);
          gl_FragColor = vec4(col*a*1.15, 1.0);
        }`}),e=new nt(.72,4.4,32,1,!0),M=new N(e,d),C=new N(e,d);M.position.y=2.45,C.position.y=-2.45,C.rotation.z=Math.PI,f.add(M,C);for(const W of[1,-1]){const k=new N(new J(.14,16,12),new pe({color:16777215}));k.position.y=W*.4,f.add(k)}const x=new ve({color:7315432,transparent:!0,opacity:.4,blending:H});for(const W of[1.5,2.2,3])for(let k=0;k<Math.PI;k+=Math.PI/3){const T=[];for(let P=0;P<=48;P++){const L=.16+(Math.PI-.32)*(P/48),D=W*Math.sin(L)*Math.sin(L);T.push(new z(D*Math.sin(L)*Math.cos(k),D*Math.cos(L),D*Math.sin(L)*Math.sin(k)))}f.add(new Se(new ie().setFromPoints(T),x))}s.add(c),n.ns={g:c,core:g,glow:h,spinner:f,beamMat:d,fieldMat:x,axisMat:p}}{const c=new X;c.position.x=Y.bh;const g=.16,h={uOrigin:{value:new z(Y.bh,0,0)},uScale:{value:g},uTime:{value:0},uDisk:{value:1},uSteps:{value:72},uExposure:{value:.8},uDim:{value:1}},v=new N(new Ne(13*g*2.25,13*g*2.25),new K({uniforms:h,vertexShader:Bt,fragmentShader:Ht,transparent:!0,depthWrite:!1,side:me}));v.renderOrder=2,c.add(v),s.add(c),n.bh={g:c,quad:v,BU:h,glow:v}}let m="wd";const o={wd:1,ns:.35,bh:.35};return{group:s,stations:n,setFocus(c){m=c},update(c,g,h){for(const f of["wd","ns","bh"]){const p=f===m?1:.3;o[f]+=(p-o[f])*(1-Math.exp(-c*3));const d=n[f];f!=="bh"&&(d.glow.material.opacity=(f==="wd"?.75:.9)*o[f])}n.wd.core.material.uniforms.uTime.value=g,n.wd.core.material.uniforms.uDim.value=o.wd,n.wd.glow.scale.setScalar(5.2+Math.sin(g*.8)*.25),n.ns.spinner.rotation.y=g*2.6,n.ns.beamMat.uniforms.uTime.value=g,n.ns.beamMat.uniforms.uDim.value=o.ns,n.ns.fieldMat.opacity=.4*o.ns,n.ns.axisMat.opacity=.35*o.ns,n.ns.glow.scale.setScalar(3.4+Math.sin(g*5.2)*.3);const v=n.bh;v.quad.quaternion.copy(h.quaternion),v.BU.uTime.value=g,v.BU.uDim.value=.35+.65*o.bh,v.BU.uSteps.value=o.bh>.5?72:40}}}const Kt=1e10;function ge(t){return t<.5?.23*Math.pow(t,2.3):t<=20?Math.pow(t,3.5):32e3*Math.pow(t/20,1.5)}function Ae(t){const s=it(t);return 5772*Math.pow(ge(t)/(s*s),.25)}function it(t){return t<1?Math.pow(t,.9):Math.pow(t,.7)}function Ee(t){return Kt*t/ge(t)}function we(t){const s=Math.max(1e3,Math.min(4e4,t))/100;let i,n,u;s<=66?(i=255,n=99.47*Math.log(s)-161.12,u=s<=19?0:138.52*Math.log(s-10)-305.04):(i=329.7*Math.pow(s-60,-.1332),n=288.12*Math.pow(s-60,-.0755),u=255);const m=o=>Math.max(0,Math.min(255,o))/255;return[m(i),m(n),m(u)]}function ye(t){return Math.max(.045,Math.pow(Math.max(t,1e-5),.25))}function Yt(t){return t<.08?"dwarf":t<8?"wd":t<25?"ns":"bh"}const E=(t,s,i,n,u,m,o,c)=>({stage:t,f:s,R:i,T:n,L:u,core:m,name:o,note:c});function Te(t){const s=ge(t),i=it(t),n=Ae(t),u=Yt(t);if(u==="dwarf")return[E("proto",.18,i*4,2600,s*6,a("引力收缩"),a("原恒星"),a("还没点着：靠收缩发热，暗红色")),E("dwarf",1,i,Math.max(900,n),s,a("没有聚变"),a("褐矮星"),a("质量不够，核心永远到不了点火温度，慢慢冷却变暗"))];if(u==="wd"){const g=Math.min(220,25+60*t),h=Math.min(400,g*1.6);return[E("proto",.002,i*5,3200,s*8,a("引力收缩"),a("原恒星"),a("云核坍缩，中心越来越热")),E("ms",.86,i,n,s,a("氢 → 氦"),a("主序星"),a("核心的氢聚变成氦，向外的压力顶住引力，一待就是一生的九成")),E("rgb",.955,g,3400,s*400,a("氢壳层燃烧"),a("红巨星"),a("核心的氢烧完了，外壳膨胀变冷变红；核心继续收缩升温")),E("hb",.982,g*.28,4800,s*60,a("氦 → 碳、氧"),a("氦燃烧"),a("核心热到一亿度，氦闪点火，开始把氦聚变成碳和氧")),E("agb",.9975,h,3e3,s*900,a("氦壳 + 氢壳"),a("渐近巨星支"),a("双壳层燃烧，星体脉动，一阵阵风把外壳吹走")),E("pn",.999,.35,9e4,s*300,a("不再聚变"),a("行星状星云"),a("外壳被抛进太空，裸露的炽热核心把气体照亮，只亮几万年")),E("wd",1,.012,25e3,.005,a("碳氧晶体"),a("白矮星"),a("地球大小的余烬靠电子简并压撑住，不再聚变，用亿万年慢慢冷却"))]}const m=700+12*t,o=Math.min(1600,m*1.35),c=[E("proto",.001,i*4,4e3,s*6,a("引力收缩"),a("原恒星"),a("大质量云核坍缩得又快又猛")),E("ms",.85,i,n,s,a("氢 → 氦"),a("蓝巨星"),a("又蓝又亮，烧得凶，寿命只有几百万到几千万年")),E("rsg",.96,m,3500,s*1.6,a("氦 → 碳"),a("红超巨星"),a("膨胀到能吞下木星轨道；核心一层层点火，像洋葱")),E("burn",.9995,o,3600,s*1.8,a("碳→氖→氧→硅"),a("洋葱核心"),a("越烧越快：碳几百年、硅只烧一天，直到铁——聚变到铁不再放能")),E("sn",.99952,o,9e3,s*2e6,a("铁核坍缩"),a("超新星爆发"),a("铁核撑不住，一秒内坍缩反弹，把整颗星炸开，比整个星系还亮")),E("ns",1,14e-6,6e5,.1,a("中子简并"),a("中子星"),a("城市大小的原子核，一茶匙几十亿吨；有的成了旋转的脉冲星"))];return u==="ns"?c:[...c.slice(0,5),E("bh",1,3e-6*t,0,0,a("事件视界"),a("黑洞"),a("连中子简并压也撑不住，坍缩没有终点——时空在这里闭合"))]}function ee(t,s){const i=Te(t),n=Math.max(0,Math.min(1,s));let u=i.findIndex(f=>n<=f.f);u<0&&(u=i.length-1);const m=i[u],o=u>0?i[u-1].f:0,c=u>0?i[u-1]:{...m,R:m.R*1.6,T:Math.min(m.T,3e3),L:m.L*.4},g=Math.min(1,(n-o)/Math.max(1e-9,m.f-o)),h=g*g*(3-2*g),v=(f,p)=>f<=0||p<=0?f+(p-f)*h:Math.exp(Math.log(f)+(Math.log(p)-Math.log(f))*h);return{phase:m,index:u,k:h,age:n*Ee(t),R:v(c.R,m.R),T:c.T+(m.T-c.T)*h,L:v(c.L,m.L),color:m.T>0?we(m.T):[0,0,0]}}function De(t){return Te(t).map(s=>{const i={proto:4.5,ms:9,dwarf:5,rgb:4,hb:2.6,agb:3,pn:4.5,wd:5.5,rsg:4.5,burn:4.5,sn:5,ns:5.5,bh:6}[s.stage]??4;return{...s,dur:i}})}function Pe(t){return De(t).reduce((s,i)=>s+i.dur,0)}function Le(t,s){const i=De(t),n=i.reduce((o,c)=>o+c.dur,0);let u=Math.max(0,Math.min(n,s)),m=0;for(const o of i){if(u<=o.dur)return m+(o.f-m)*(u/o.dur);u-=o.dur,m=o.f}return 1}function Qt(t,s){const i=De(t);let n=0,u=0;for(const m of i){if(s<=m.f)return n+m.dur*((s-u)/Math.max(1e-9,m.f-u));n+=m.dur,u=m.f}return n}const Re=t=>{const s=t>=1e3?String(Math.round(t)):t>=100?t.toFixed(0):t>=10?t.toFixed(1):t.toFixed(2);return s.includes(".")?s.replace(/\.?0+$/,""):s};function Me(t){return t<1e4?a("{0} 年",[Math.round(t)]):t<1e8?a("{0} 万年",[Re(t/1e4)]):t<1e12?a("{0} 亿年",[Re(t/1e8)]):a("{0} 万亿年",[Re(t/1e12)])}const We=[{name:a("太阳"),T:5772,L:1},{name:a("天狼星 A"),T:9940,L:25},{name:a("织女星"),T:9600,L:40},{name:a("比邻星"),T:3040,L:.0017},{name:a("巴纳德星"),T:3130,L:.0035},{name:a("参宿四"),T:3600,L:12e4},{name:a("参宿七"),T:12100,L:12e4},{name:a("心宿二"),T:3660,L:75e3},{name:a("大角星"),T:4290,L:170},{name:a("毕宿五"),T:3900,L:440},{name:a("天狼星 B"),T:25e3,L:.026},{name:a("南河三 B"),T:7740,L:49e-5}];function lt(t,s=60){const i=Te(t),n=Math.max(8,Math.round(s/i.length)),u=[];let m=0;for(const o of i){for(let c=0;c<=n;c++){const g=ee(t,m+(o.f-m)*(c/n));g.T>0&&g.L>0&&u.push([g.T,g.L])}m=o.f}return u}const Xt=Math.log10(2500),Xe=Math.log10(5e4),Je=-4,Jt=6.5,Zt=26,ea=16;function q(t,s){const i=((Xe-Math.log10(Math.max(2500,Math.min(5e4,t))))/(Xe-Xt)-.5)*Zt,n=((Math.log10(Math.max(1e-4,Math.min(3e6,s)))-Je)/(Jt-Je)-.5)*ea;return new z(i,n,0)}const ta=[8370431,16757871,13082623];function aa(){const t=document.createElement("canvas");t.width=t.height=64;const s=t.getContext("2d"),i=s.createRadialGradient(32,32,0,32,32,32);return i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.4,"rgba(255,255,255,0.25)"),i.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=i,s.fillRect(0,0,64,64),new ot(t)}function na(t){const s=new X;s.visible=!1,t.add(s);const i=aa(),n=[];for(const p of[3e3,5e3,1e4,3e4])n.push(q(p,1e-4),q(p,3e6));for(const p of[1e-4,.01,1,100,1e4,1e6])n.push(q(2500,p),q(5e4,p));s.add(new bt(new ie().setFromPoints(n),new ve({color:15131352,transparent:!0,opacity:.12})));{const p=[];for(let d=0;d<=40;d++){const e=.1*Math.pow(400,d/40);p.push(q(Ae(e),ge(e)))}s.add(new Se(new ie().setFromPoints(p),new ve({color:15246680,transparent:!0,opacity:.3})))}const u=[];We.forEach((p,d)=>{const e=q(p.T,p.L),M=we(p.T),C=new V(M[0],M[1],M[2]),x=Math.sqrt(p.L)*Math.pow(5772/p.T,2),W=.09+ye(x)*.14,k=new N(new J(W,20,14),new pe({color:d===0?15246680:C}));k.position.copy(e),s.add(k);const T=new ze(new Fe({map:i,color:d===0?15246680:C,transparent:!0,opacity:d===0?.85:.5,blending:H,depthWrite:!1}));T.scale.setScalar(W*7),T.position.copy(e),s.add(T),u.push({mesh:k,glow:T,data:p,pos:e,r:W})});{const d=new Float32Array(780),e=new Float32Array(260*3);for(let C=0;C<260;C++){const x=.12*Math.pow(300,Math.random()),W=()=>(Math.random()-.5)*.18,k=Ae(x)*(1+W()),T=ge(x)*Math.pow(10,W()*2),P=q(k,T);d.set([P.x,P.y,(Math.random()-.5)*1.6],C*3);const L=we(k);e.set([L[0]*.5,L[1]*.5,L[2]*.5],C*3)}const M=new ie;M.setAttribute("position",new de(d,3)),M.setAttribute("color",new de(e,3)),s.add(new je(M,new xt({size:.09,vertexColors:!0,transparent:!0,opacity:.8,blending:H,depthWrite:!1,sizeAttenuation:!0})))}const m=[];let o=null,c=1,g=0;function h(){if(o)return;o=new X;const p=new N(new J(.2,24,16),new pe({color:16777215})),d=new ze(new Fe({map:i,color:16777215,transparent:!0,opacity:.9,blending:H,depthWrite:!1}));d.scale.setScalar(2.2),o.add(p,d),o.userData={core:p,glow:d},s.add(o)}function v(p){for(const d of m)s.remove(d.line),d.line.geometry.dispose(),d.line.material.dispose();m.length=0,p.forEach((d,e)=>{const M=lt(d,90).map(([W,k])=>q(W,k)),C=ta[e%3],x=new Se(new ie().setFromPoints(M),new ve({color:C,transparent:!0,opacity:.9}));s.add(x),m.push({mass:d,line:x,pts:M,color:C})}),h(),p.length&&(c=p[p.length-1])}function f(p,d){c=p,g=Math.max(0,Math.min(1,d)),h()}return{group:s,starMeshes:u,tracks:m,setTracks:v,setCursor:f,cursorPos:()=>o?o.position.clone():new z,update(p,d){if(o&&(m.find(M=>M.mass===c)||m[m.length-1])){const M=ee(c,g),C=q(M.T,M.L);o.position.lerp(C,1-Math.exp(-p*8));const x=we(Math.max(2e3,M.T));o.userData.core.material.color.setRGB(x[0],x[1],x[2]),o.userData.glow.material.color.setRGB(x[0],x[1],x[2]),o.userData.glow.scale.setScalar(2.2+Math.sin(d*2.2)*.25)}u.forEach((e,M)=>{e.glow.material.opacity=(M===0?.85:.5)*(.85+.15*Math.sin(d*.9+M*1.7))})}}}const Q=[{id:"nebula",title:a("星云摇篮"),sub:"Stellar nursery",cite:a("Jeans, 1902"),tag:{label:a("云核温度"),value:a("约 10 K")},line:a("每一颗恒星，都从一团冷暗的分子云开始"),body:a("<p>星际空间里飘着巨大的<b>分子云</b>——氢气、氦气和一点点尘埃，温度只有约 10 K，比地球上任何人造冷柜都冷。哪里的气体够密、够冷，引力就会战胜气体的压力，让云团<b>坍缩</b>。</p><p>坍缩不是直线下落：云原本微弱的旋转在收缩中越转越快（想想收紧手臂的花样滑冰运动员），物质先落成一个<b>旋转的盘</b>，再沿盘落向中心。中心的密度和温度一路攀升——那里正在孕育一颗<b>原恒星</b>。</p>"),tasks:[{t:a("拖动“坍缩”，看云团收缩、旋转变快"),ev:"collapse"},{t:a("把坍缩推到底，看原恒星盘形成"),ev:"collapse:full"}],setup(t){t.scene("nebula"),t.collapse(.15)},acts:[{label:a("开始坍缩"),run:t=>t.playCollapse()},{label:a("直接看点火"),run:t=>t.lesson(1)}]},{id:"ignite",title:a("点火"),sub:"First light",cite:a("Eddington, 1920"),tag:{label:a("点火温度"),value:a("核心约 1000 万 K")},line:a("核心热到一千万度，氢开始聚变成氦——一颗恒星诞生了"),body:a("<p>坍缩把引力势能变成热。当核心温度达到约 <b>1000 万 K</b>，氢原子核终于撞得够猛，<b>聚变</b>点火：四个氢核聚成一个氦核，损失的一点点质量按 E = mc² 变成巨大的能量。</p><p>聚变向外的压力顶住了向内的引力，恒星停止收缩，进入流体静力平衡——它<b>点亮</b>了。质量不到太阳 8% 的天体永远到不了这个温度，只能当一颗慢慢变暗的<b>褐矮星</b>：失败的恒星。</p>"),tasks:[{t:a("看点火闪光与原恒星吹散残余云气"),ev:"ignite"},{t:a("把质量调到 0.05 M☉，看它点不着"),ev:"mass:fizzle"}],setup(t){t.scene("nebula"),t.mass(1),t.playIgnite()},acts:[{label:a("再点一次火"),run:t=>t.playIgnite()},{label:a("试一颗褐矮星"),run:t=>t.mass(.05)}]},{id:"mainseq",title:a("主序岁月"),sub:"The main sequence",cite:a("Hertzsprung & Russell, 1910s"),tag:{label:a("太阳"),value:a("5772 K · L☉ = 1")},line:a("恒星一生九成的时间都在主序上：安静地烧氢"),body:a("<p>把恒星按<b>温度</b>和<b>光度</b>画在图上（赫罗图），九成落在一条从左上到右下的带子上——<b>主序</b>。又热又亮的在左上，又冷又暗的在右下。</p><p>位置由出生质量决定：大质量星又蓝又亮，但烧得挥霍，寿命只有几百万年；太阳这样的黄矮星能烧 <b>100 亿年</b>；红矮星最节俭，能烧上万亿年——比宇宙现在的年龄还长得多。拖动质量滑块，看恒星在赫罗图上滑动、寿命随之伸缩。</p>"),tasks:[{t:a("把质量调到 10 M☉ 以上，看它变蓝变亮"),ev:"mass:hot"},{t:a("把质量调到 0.3 M☉ 以下，看它变红变暗"),ev:"mass:cool"},{t:a("拖动演化时钟，在主序上前进"),ev:"scrub"}],setup(t){t.scene("life"),t.mass(1),t.time(.3)},acts:[{label:a("太阳"),run:t=>t.mass(1)},{label:a("蓝巨星 15 M☉"),run:t=>t.mass(15)},{label:a("红矮星 0.2 M☉"),run:t=>t.mass(.2)}]},{id:"swell",title:a("膨胀与告别"),sub:"Swell and farewell",cite:a("Schwarzschild, 1958"),tag:{label:a("红巨星"),value:a("表面约 3400 K")},line:a("氢烧完了，外壳膨胀成红巨星；然后温柔地散落，或壮烈地炸开"),body:a("<p>核心的氢烧成氦之后，聚变熄火，核心收缩、外壳却<b>膨胀</b>：表面积大了，单位面积反而变冷变红——<b>红巨星</b>。太阳变成红巨星时会吞掉水星、金星，也许还有地球。</p><p>接下来的路岔成两条：像太阳这样的中小质量星，外壳被一阵阵风温柔吹散，变成绚丽的<b>行星状星云</b>；8 倍太阳质量以上的巨星，核心一路聚变到铁，然后在一秒内坍缩反弹——<b>超新星爆发</b>，一瞬间比整个星系还亮，把锻造好的重元素撒向太空。你身体里的碳、氧、铁，都来自这样的死亡。</p>"),tasks:[{t:a("播放太阳的一生，穿过红巨星与行星状星云"),ev:"phase:pn"},{t:a("换 20 M☉ 再播，看超新星爆发"),ev:"phase:sn"}],setup(t){t.scene("life"),t.mass(1),t.time(.87)},acts:[{label:a("播放太阳的告别"),run:t=>t.playFrom(.84)},{label:a("看超新星"),run:t=>{t.mass(20),t.playFrom(.95)}}]},{id:"remnant",title:a("恒星遗迹"),sub:"Stellar remnants",cite:a("Chandrasekhar, 1931"),tag:{label:a("钱德拉塞卡极限"),value:a("{0} M☉",[1.4])},line:a("白矮星、中子星、黑洞：三种余烬悬浮在深空，飞近哪座，哪座点亮"),body:a("<p>散去外壳后留下的核心，靠什么撑住不再坍缩？小于 <b>1.4 倍太阳质量</b>（钱德拉塞卡极限）的核心靠<b>电子简并压</b>撑成地球大小的<b>白矮星</b>——左边那颗蓝白色的余烬，表面是正在结晶的碳和氧。</p><p>更重的核心把电子压进质子，变成城市大小、一茶匙几十亿吨的<b>中子星</b>：中间那座灯塔，磁极的光束随星体旋转扫过深空，扫过你时就是一次脉冲。再重，连中子也撑不住——右边那圈光环之内是<b>事件视界</b>，物质正螺旋着落进去，连光都逃不出来。</p>"),tasks:[{t:a("飞近白矮星、中子星、黑洞，点亮三座余烬"),ev:"remnant:all"},{t:a("看脉冲星的灯塔光束扫过深空"),ev:"remnant:ns"}],setup(t){t.scene("remnants")},acts:[{label:a("飞向白矮星"),run:t=>t.remnant("wd")},{label:a("飞向脉冲星"),run:t=>t.remnant("ns")},{label:a("飞向黑洞"),run:t=>t.remnant("bh")}]},{id:"hr",title:a("赫罗图上的旅程"),sub:"A journey on the H-R diagram",cite:a("Hertzsprung–Russell diagram"),tag:{label:a("主序"),value:a("九成的恒星在这里")},line:a("赫罗图立起来了：恒星是发光的球，一生的轨迹是空间里的曲线"),body:a("<p><b>赫罗图</b>横轴是表面温度（注意：向左升高），纵轴是光度（对数）。现在它立在你面前：真实恒星是发光的球——太阳在中间，参宿四在右上（冷但巨大所以亮），天狼星 B 在左下（热但极小所以暗），那条琥珀色的斜带是九成恒星所在的<b>主序带</b>。</p><p>点亮一条演化轨迹，看游标星从主序出发、拐进红巨星支、绕过氦燃烧、最后落到白矮星角落。换不同质量再画几条——质量不同，走的路线和到达的终点都不同。这张图是天文学家的地图：测出一颗星的温度和光度，就能读出它处在生命的哪一站。</p>"),tasks:[{t:a("点亮 1 M☉ 的轨迹，跟游标星走一生"),ev:"hr:trace"},{t:a("对比 0.5 / 1 / 15 M☉ 三条路线"),ev:"hr:compare"}],setup(t){t.scene("hr"),t.mass(1)},acts:[{label:a("播放轨迹"),run:t=>t.traceHR()},{label:a("对比三种质量"),run:t=>t.compareHR()}]},{id:"blackhole",title:a("黑洞旁的透镜"),sub:"Lensing by a black hole",cite:a("Einstein, 1915 · Schwarzschild, 1916"),tag:{label:a("光子球"),value:a("{0} r_s",[1.5])},line:a("飞到大质量恒星留下的黑洞旁：光在这里弯成环"),body:a("<p>25 倍太阳质量以上的恒星死后留下<b>恒星级黑洞</b>。黑洞本身不发光，但它弯曲周围的时空，也弯折经过的光：背后的星空被拉成弧、扭成双像，正对时围成一圈<b>爱因斯坦环</b>——这就是<b>引力透镜</b>，广义相对论最直观的验证之一。</p><p>视界外 1.5 倍史瓦西半径处是<b>光子球</b>：光可以绕着黑洞转圈。你在画面中央看到的黑色<b>阴影</b>比视界本身大得多（约 2.6 倍半径），边缘那圈细亮环就是绕了黑洞一圈才逃出来的光。周围若有气体，会落成一个炽热的<b>吸积盘</b>——盘背后的部分被透镜翻折到上方，形成那道著名的光拱。2019 年事件视界望远镜拍到的 M87*，正是这个样子。</p>"),tasks:[{t:a("拖动视角，看背景星空被透镜扭曲"),ev:"bh:orbit"},{t:a("开关吸积盘，对比纯透镜与带盘的样子"),ev:"bh:disk"},{t:a("把相机拉近光子球"),ev:"bh:close"}],setup(t){t.scene("blackhole")},acts:[{label:a("正面看爱因斯坦环"),run:t=>t.bhView("front")},{label:a("侧掠吸积盘"),run:t=>t.bhView("edge")},{label:a("俯冲近观"),run:t=>t.bhView("close")}]}],sa=1.5,oa=3*Math.sqrt(3)/2;function ra(t){const s=Math.max(1e-6,Math.abs(t)),i=Math.sqrt(s*s+4),n=(s+i)/2,u=(s-i)/2,m=o=>Math.pow(Math.abs(o),4)/Math.abs(Math.pow(Math.abs(o),4)-1);return[{theta:n,mu:m(n),primary:!0},{theta:u,mu:m(u),primary:!1}]}function ia(t,s=.02){const i=Math.max(s,Math.abs(t));return(i*i+2)/(i*Math.sqrt(i*i+4))}function la(t){if(t<=sa)return 0;const s=oa*Math.sqrt(1-1/t)/t;return s>=1?1:Math.cos(Math.asin(s))}const ca="http://www.w3.org/2000/svg",j=(t,s={},i)=>{const n=document.createElementNS(ca,t);for(const u in s)n.setAttribute(u,s[u]);return i&&i.appendChild(n),n};function ua({mass:t=1,u:s=null,traces:i=[],showStars:n=!0}={}){const o={l:40,r:8,t:10,b:26},c=Math.log10(2500),g=Math.log10(5e4),h=d=>o.l+(g-Math.log10(Math.max(2500,Math.min(5e4,d))))/(g-c)*(300-o.l-o.r),v=d=>250-o.b-(Math.log10(Math.max(1e-4,Math.min(3e6,d)))+4)/10.5*(250-o.t-o.b),f=j("svg",{viewBox:"0 0 300 250",class:"hr"});for(const d of[3e3,5e3,1e4,3e4])j("line",{x1:h(d),x2:h(d),y1:o.t,y2:250-o.b,class:"gl"},f),j("text",{x:h(d),y:250-o.b+14,"text-anchor":"middle",class:"tk"},f).textContent=d>=1e4?`${d/1e3}k`:String(d);for(const d of[1e-4,.01,1,100,1e4,1e6]){j("line",{x1:o.l,x2:300-o.r,y1:v(d),y2:v(d),class:"gl"},f);const e=Math.log10(d);j("text",{x:o.l-5,y:v(d)+3,"text-anchor":"end",class:"tk"},f).textContent=e===0?"1":`10${da(e)}`}if(j("text",{x:300-o.r,y:246,"text-anchor":"end",class:"lab"},f).textContent=a("表面温度 K（向左升高）"),j("text",{x:8,y:o.t+4,class:"lab",transform:`rotate(-90 8 ${o.t+4})`,"text-anchor":"end"},f).textContent=a("光度 L☉"),n){We.forEach((e,M)=>{j("circle",{cx:h(e.T),cy:v(e.L),r:M===0?3.2:2,class:M===0?"sun":"st"},f)});const d=We[0];j("text",{x:h(d.T)+6,y:v(d.L)-5,class:"sl"},f).textContent=a("太阳")}const p=["#7fb8ff","#ffb46f","#c79fff"];if(i.forEach((d,e)=>{const M=lt(d).map(([C,x])=>`${h(C).toFixed(1)},${v(x).toFixed(1)}`).join(" ");j("polyline",{points:M,fill:"none",stroke:p[e%3],"stroke-width":1.4,opacity:.85},f)}),s!=null){const d=ee(t,s);d.T>0&&d.L>0&&(j("circle",{cx:h(d.T),cy:v(d.L),r:5,class:"cur"},f),j("circle",{cx:h(d.T),cy:v(d.L),r:9,class:"cur-ring"},f))}return f.outerHTML}const da=t=>String(t).split("").map(s=>({"-":"⁻",0:"⁰",1:"¹",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶"})[s]??s).join("");function ma(t,s){const i=Te(t),n=Ee(t);let u=0;const m=i.map(f=>{const p=(f.f-u)*100;return u=f.f,{...f,w:p}}),o=5,c=m.map(f=>Math.max(o,f.w)),g=c.reduce((f,p)=>f+p,0);let h=0;return`<div class="tl">${m.map((f,p)=>{const d=c[p]/g*100,e=s!=null&&s>=h/100-1e-9&&s<=(h+d)/100+1e-9,M=`<i class="seg s-${f.stage}${e?" on":""}" style="width:${d.toFixed(2)}%" title="${f.name}"><em>${f.name}</em></i>`;return h+=d,M}).join("")}</div><div class="tl-age">${s==null?a("一生约 {0}",[Me(n)]):a("年龄 {0} / 一生约 {1}",[Me(s*n),Me(n)])}</div>`}function pa(t){const o=j("svg",{viewBox:"0 0 300 132",class:"lens"});j("circle",{cx:150,cy:70,r:12,class:"bh"},o),j("circle",{cx:150,cy:70,r:34,class:"ering","stroke-dasharray":Math.abs(t)<.08?"none":"3 5"},o);const c=150+t*34;j("circle",{cx:c,cy:36,r:3,class:"src"},o),j("line",{x1:c,y1:36,x2:c,y2:70,class:"srcline"},o);for(const g of ra(t)){const h=150+g.theta*34,v=2+Math.min(4,Math.sqrt(g.mu)*1.5);j("circle",{cx:h,cy:70,r:v,class:g.primary?"img1":"img2"},o)}return j("text",{x:8,y:14,class:"lab"},o).textContent=a("爱因斯坦环"),j("text",{x:292,y:14,"text-anchor":"end",class:"lab"},o).textContent=a("放大率 ×{0}",[ia(t).toFixed(2)]),o.outerHTML}function fa(t){const s=la(t);return`<div class="esc"><span>${a("此处向外发射的光，能逃到无穷远的比例")}</span><i><b style="width:${(s*100).toFixed(1)}%"></b></i><em>${(s*100).toFixed(0)}%</em></div>`}function fe(t,{label:s,min:i,max:n,step:u,value:m,log:o=!1,format:c,onInput:g}){const h=document.createElement("div");h.className="ctl",h.innerHTML='<div class="ch"><span></span><b></b></div><input type="range">',h.querySelector("span").textContent=s;const v=h.querySelector("input"),f=h.querySelector("b"),p=1e3,d=o?Math.log(n/i):0,e=x=>o?Math.round(p*Math.log(x/i)/d):x,M=x=>o?+(i*Math.exp(x/p*d)).toPrecision(3):x;Object.assign(v,o?{min:0,max:p,step:1}:{min:i,max:n,step:u});const C=x=>{v.value=e(x),f.textContent=c(x),v.style.setProperty("--k",(v.value-v.min)/(v.max-v.min))};return v.addEventListener("input",()=>{const x=M(+v.value);f.textContent=c(x),v.style.setProperty("--k",(v.value-v.min)/(v.max-v.min)),g(x)}),C(m),t.appendChild(h),C}function ha(t,s,i,n){const u=document.createElement("div");u.className="ctl ctl-tgl",u.innerHTML='<button class="tgl"><i></i><span></span></button>';const m=u.querySelector("button");m.querySelector("span").textContent=s;const o=c=>m.classList.toggle("on",!!c);return m.addEventListener("click",()=>{const c=!m.classList.contains("on");o(c),n(c)}),o(i),t.appendChild(u),o}const va=[[.2,a("红矮星")],[1,a("太阳")],[8,a("巨星")],[15,a("蓝巨星")],[30,a("特超巨星")]];function ga(){const t=r=>document.getElementById(r),s=t("c3"),i=At(wt,{tone:"dark",right:24,bottom:14,width:130}),n=Nt(s,{maker:i}),u=Dt(n.scene),m=It(n.scene),o=Ot(n.renderer),c=Vt(n.scene),g=na(n.scene),h=new N(new Ne(2,2),new pe({map:o.texture,depthTest:!1,depthWrite:!1,toneMapped:!1}));h.frustumCulled=!1,h.renderOrder=999,h.visible=!1,h.onBeforeRender=()=>{};const v=new $e,f=new st(-1,1,1,-1,0,1);v.add(h),yt(t);const p=()=>window.innerWidth>1100?150:0;n.setShift(p()),window.addEventListener("resize",()=>{n.setShift(p()),d()});function d(){const[r,l]=n.size();o.resize(r,l,n.renderer.getPixelRatio())}d();const e={scene:"nebula",lesson:0,mass:1,u:0,sec:0,playing:!1,collapse:.15,igniteT:-1,collapsePlaying:!1,bhDisk:!0,beta:.6,hrTraces:[],hrTraceU:-1,hrPlaying:!1,remnantFocus:"wd",remnantTour:-1,hrWait:0,hrSec:0,done:new Set,remnantsSeen:new Set,lastPhase:"",flash:0,lastUser:-1e9,camShotT:0,bhDrift:0,ignitePulled:!1};function M(r){e.scene=r,e.camShotT=0,e.remnantTour=-1,u.group.visible=r==="life"||r==="nebula",c.group.visible=r==="remnants",g.group.visible=r==="hr",r!=="nebula"&&m.set(0,0,0),r!=="life"&&u.clearShell(),h.visible=r==="blackhole",n.sky.visible=r!=="blackhole",n.controls.enabled=!0,n.controls.target.set(0,0,0),r==="nebula"?(n.jump([0,4,20],[0,0,0]),u.group.visible=!1):r==="life"?(n.jump([15,8,27],[0,0,0]),n.fly([0,1.4,9.5],[0,0,0],3.6)):r==="remnants"?(u.group.visible=!1,n.jump([Y.wd+2,2.5,12],[Y.wd,0,0]),O("wd",{silent:!0})):r==="hr"?(u.group.visible=!1,n.jump([-16,-4,26],[0,0,0]),n.fly([0,0,24],[0,0,0],2.8),g.setTracks([]),g.setCursor(e.mass,e.hrTraceU>=0?e.hrTraceU:e.u)):r==="blackhole"&&(u.group.visible=!1,n.jump([14,11,26],[0,0,0]),n.fly([0,1.2,22],[0,0,0],4.2),n.controls.minDistance=4,n.controls.maxDistance=60,d()),r!=="blackhole"&&(n.controls.minDistance=1.2,n.controls.maxDistance=220),e.lastUser=r==="blackhole"?n.time():-1e9,B()}function C(r,{silent:l=!1}={}){e.collapse=Math.max(0,Math.min(1,r)),l||($("collapse"),e.collapse>=.98&&$("collapse:full")),U(),G()}function x(){e.collapsePlaying=!0,e.igniteT=-1,e.collapse>.9&&C(0,{silent:!0}),n.fly([0,3,14],[0,0,0],4.5)}function W(){e.igniteT=0,e.collapsePlaying=!1,e.collapse=1,e.ignitePulled=!1,u.group.visible=!0,n.fly([0,1.8,8.5],[0,0,0],1.1),$("ignite"),U(),G()}function k(r,{silent:l=!1}={}){e.mass=Math.max(.03,Math.min(40,r)),e.sec=Math.min(e.sec,Pe(e.mass)),e.u=Le(e.mass,e.sec),l||(e.mass>=10&&$("mass:hot"),e.mass<=.3&&$("mass:cool"),e.mass<.08&&e.scene==="nebula"&&$("mass:fizzle")),U(),_(),G()}function T(r,{silent:l=!1}={}){e.u=Math.max(0,Math.min(1,r)),e.sec=Qt(e.mass,e.u),l||$("scrub");const y=ee(e.mass,e.u);y.phase.stage!==e.lastPhase&&(e.lastPhase=y.phase.stage,be(y.phase.note),$(`phase:${y.phase.stage}`),y.phase.stage==="sn"&&(e.flash=1)),U(),_(),G()}function P(r){T(r,{silent:!0}),e.playing=!0,document.body.classList.add("playing")}function L(){e.playing?(e.playing=!1,document.body.classList.remove("playing")):(e.u>=.999&&T(0,{silent:!0}),e.playing=!0,document.body.classList.add("playing")),G()}const D={wd:{name:a("白矮星"),fact:a("地球大小 · 电子简并压撑住")},ns:{name:a("中子星"),fact:a("城市大小 · 一茶匙几十亿吨")},bh:{name:a("黑洞"),fact:a("事件视界 · 连光也逃不出")}};function O(r,{silent:l=!1,keepTour:y=!1}={}){e.remnantFocus=r,y||(e.remnantTour=-1),c.setFocus(r);const b=Y[r];n.fly([b+1.6,1.1,6.8],[b,0,0],2.4),l||$(`remnant:${r}`),U(),B()}function ae(){O("wd",{silent:!0,keepTour:!0}),e.remnantTour=0,$("remnant:tour")}const I=document.createElement("div");I.id="labels3d",document.getElementById("app").appendChild(I);let ne=[];function B(){I.replaceChildren(),ne=[];const r=(l,y,b="")=>{const w=document.createElement("span");w.className=`lab3 ${b}`,w.textContent=l,I.appendChild(w),ne.push({el:w,getPos:y})};if(e.scene==="remnants"){for(const l of["wd","ns","bh"]){const y=D[l];r(y.name,()=>new z(Y[l],l==="bh"?2:l==="ns"?2.2:2.6,0),"big"),r(y.fact,()=>new z(Y[l],l==="bh"?-2:l==="ns"?-2.2:-2.4,0),"small")}r(a("辐射束：只从两个磁极喷出"),()=>new z(Y.ns+1.9,1.7,0),"axis"),r(a("磁轴歪着，随星旋转——扫过你时就是一次脉冲"),()=>new z(Y.ns,-2.6,0),"axis"),r(a("自转轴"),()=>new z(Y.ns-.9,2.2,0),"axis")}else if(e.scene==="hr"){for(const l of g.starMeshes)r(l.data.name,()=>l.pos.clone().add(new z(0,l.r+.45,0)),l.data===g.starMeshes[0].data?"sun":"");r(a("表面温度 K（向左升高）"),()=>new z(0,-9.2,0),"axis"),r(a("光度 L☉"),()=>new z(-14.6,0,0),"axis"),r(a("主序带"),()=>q(3600,.02).add(new z(1.6,-.9,0)),"axis"),r(a("红巨星"),()=>q(3600,6e4).add(new z(0,1.2,0)),"axis"),r(a("白矮星"),()=>q(2e4,.003).add(new z(0,-1.1,0)),"axis")}}function Ce(){if(ne.length)for(const r of ne){const l=n.project(r.getPos());if(l.behind){r.el.style.display="none";continue}r.el.style.display="",r.el.style.transform=`translate(-50%,-50%) translate(${l.x.toFixed(1)}px,${l.y.toFixed(1)}px)`}}function F(r){r==="front"?n.fly([0,1.2,22],[0,0,0],2.6):r==="edge"?n.fly([16,1.6,10],[0,0,0],2.6):n.fly([8.5,3.6,10.5],[0,0,0],3),e.lastUser=n.time()}n.controls.addEventListener("start",()=>{e.lastUser=n.time(),e.remnantTour=-1,e.scene==="blackhole"&&$("bh:orbit")}),n.controls.addEventListener("change",()=>{e.scene==="blackhole"&&n.camera.position.length()<8&&$("bh:close")});const R=(r,l,y)=>{t(`s${r}k`).textContent=l,t(`s${r}v`).textContent=y};function U(){const r=Q[e.lesson];if(e.scene==="nebula")R(1,a("云团收缩"),`${Math.round(e.collapse*100)}%`),R(2,a("中心温度"),e.igniteT>=0||e.collapse>=.98?a("超过 {0} K",[1e7.toLocaleString()]):a("约 {0} K",[Math.round(10+e.collapse*e.collapse*9e6)]));else if(e.scene==="remnants"){const l=D[e.remnantFocus];R(1,a("正在看"),l.name),R(2,a("撑住引力的"),e.remnantFocus==="wd"?a("电子简并压"):e.remnantFocus==="ns"?a("中子简并压"):a("无——坍缩没有终点"))}else if(e.scene==="hr"){const l=e.hrTraceU>=0?e.hrTraceU:e.u,y=ee(e.mass,l);R(1,a("轨迹质量"),`${e.mass.toPrecision(3).replace(/\.?0+$/,"")} M☉`),R(2,a("现在"),y.phase.name)}else if(e.scene==="blackhole"){const l=n.camera.position.length();R(1,a("距黑洞"),`${(l/1).toFixed(1)} r_s`),R(2,a("阴影半径"),"2.6 r_s")}else{const l=ee(e.mass,e.u);R(1,a("初始质量"),`${e.mass.toPrecision(3).replace(/\.?0+$/,"")} M☉`),R(2,a("现在"),l.phase.name)}R(3,r.tag.label,r.tag.value)}function _(){const r=t("legend");if(e.scene==="life"||e.scene==="hr"){const l=e.scene==="hr"?e.hrTraces:[];r.innerHTML=ua({mass:e.mass,u:e.scene==="hr"&&e.hrTraceU>=0?e.hrTraceU:e.u,traces:l})+(e.scene==="life"?ma(e.mass,e.u):"")}else e.scene==="remnants"?r.innerHTML="":e.scene==="blackhole"?r.innerHTML=pa(e.beta)+fa(n.camera.position.length()):r.innerHTML=""}let G=()=>{};function le(){const r=t("ctrl");r.replaceChildren();const l={};if(e.scene==="nebula"){l.collapse=fe(r,{label:a("坍缩"),min:0,max:1,step:.005,value:e.collapse,format:b=>`${Math.round(b*100)}%`,onInput:b=>{e.collapsePlaying=!1,C(b)}});const y=document.createElement("button");y.className="act wide",y.textContent=a("坍缩并点火"),y.onclick=()=>x(),r.appendChild(y),l.mass=fe(r,{label:a("云核质量"),min:.03,max:40,step:.01,value:e.mass,log:!0,format:b=>`${b.toPrecision(3).replace(/\.?0+$/,"")} M☉`,onInput:b=>k(b)})}else if(e.scene==="remnants"){const y=document.createElement("div");y.className="presets";for(const w of["wd","ns","bh"]){const A=document.createElement("button");A.textContent=D[w].name,A.onclick=()=>O(w),y.appendChild(A)}r.appendChild(y);const b=document.createElement("button");b.className="act wide",b.textContent=a("巡礼三种余烬"),b.onclick=ae,r.appendChild(b)}else if(e.scene==="life"||e.scene==="hr"){l.mass=fe(r,{label:a("初始质量"),min:.03,max:40,step:.01,value:e.mass,log:!0,format:b=>`${b.toPrecision(3).replace(/\.?0+$/,"")} M☉`,onInput:b=>k(b)});const y=document.createElement("div");y.className="presets";for(const[b,w]of va){const A=document.createElement("button");A.textContent=w,A.onclick=()=>k(b),y.appendChild(A)}if(r.appendChild(y),e.scene==="life"){l.time=fe(r,{label:a("演化时钟"),min:0,max:1e3,step:1,value:Math.round(e.u*1e3),format:w=>Me(w/1e3*Ee(e.mass)),onInput:w=>{e.playing=!1,document.body.classList.remove("playing"),T(w/1e3)}});const b=document.createElement("button");b.className="play",b.innerHTML=`<svg viewBox="0 0 16 16" class="i-play"><path d="M5 3.5v9l7.5-4.5z"/></svg><svg viewBox="0 0 16 16" class="i-pause"><path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z"/></svg><span>${a("播放一生")}</span>`,b.onclick=L,r.appendChild(b)}else{const b=document.createElement("button");b.className="act wide",b.textContent=a("画出这颗星的轨迹"),b.onclick=ue,r.appendChild(b);const w=document.createElement("button");w.className="act wide",w.textContent=a("对比 0.5 / 1 / 15 M☉"),w.onclick=ce,r.appendChild(w)}}else if(e.scene==="blackhole"){l.disk=ha(r,a("吸积盘"),e.bhDisk,b=>{e.bhDisk=b,$("bh:disk")}),l.beta=fe(r,{label:a("背景星偏移（透镜示意）"),min:0,max:2,step:.01,value:e.beta,format:b=>`${b.toFixed(2)} θ_E`,onInput:b=>{e.beta=b,_()}});const y=document.createElement("div");y.className="presets";for(const[b,w]of[["front",a("正面")],["edge",a("侧掠")],["close",a("近观")]]){const A=document.createElement("button");A.textContent=w,A.onclick=()=>F(b),y.appendChild(A)}r.appendChild(y)}G=()=>{l.collapse?.(e.collapse),l.mass?.(e.mass),l.time?.(Math.round(e.u*1e3)),l.beta?.(e.beta)}}function ue(){e.hrTraces.includes(e.mass)||e.hrTraces.push(e.mass),e.hrTraces=e.hrTraces.slice(-3),e.hrTraceU=0,e.hrPlaying=!0,g.setTracks(e.hrTraces),g.setCursor(e.mass,0),e.hrPlaying=!1,e.hrWait=2.2,e.hrSec=0;const r=ee(e.mass,0),l=q(r.T,r.L);n.fly([l.x,l.y,12],[l.x,l.y,0],2.2),$("hr:trace"),_()}function ce(){e.hrTraces=[.5,1,15],e.hrTraceU=1,e.hrPlaying=!1,g.setTracks(e.hrTraces),g.setCursor(15,1),n.fly([0,1,26],[0,0,0],2.4),$("hr:trace"),$("hr:compare"),_()}let Ie=0;function be(r){const l=t("subtitle");l.classList.remove("on"),clearTimeout(Ie),Ie=setTimeout(()=>{l.textContent=r,l.classList.add("on")},180)}const _e={scene:He,mass:r=>k(r),time:r=>T(r,{silent:!0}),collapse:r=>C(r,{silent:!0}),playCollapse:x,playIgnite:W,playFrom:P,lesson:se,traceHR:ue,compareHR:ce,bhView:F,remnant:O,tourRemnants:ae};function He(r){M(r),le(),U(),_()}function $(r){const l=Q[e.lesson];let y=!1;if(l.tasks.forEach((b,w)=>{const A=`${e.lesson}:${w}`;b.ev===r&&!e.done.has(A)&&(e.done.add(A),y=!0)}),r.startsWith("remnant:")&&e.remnantsSeen.add(r.slice(8)),e.remnantsSeen.size>=3){const b=`${e.lesson}:0`;Q[e.lesson].id==="remnant"&&!e.done.has(b)&&(e.done.add(b),y=!0)}y&&Be()}function Be(){const r=Q[e.lesson];t("tasks").innerHTML=r.tasks.map((l,y)=>`<li class="${e.done.has(`${e.lesson}:${y}`)?"ok":""}">${l.t}</li>`).join("")}function se(r){e.lesson=(r+Q.length)%Q.length;const l=Q[e.lesson],y=String(e.lesson+1).padStart(2,"0");t("cNum").textContent=y,t("cEn").textContent=l.sub,t("cTitle").textContent=l.title,t("cTitle").classList.toggle("long",l.title.length>6),t("cCite").textContent=l.cite,t("lIdx").textContent=`${y} / ${String(Q.length).padStart(2,"0")}`,t("chapters").innerHTML=Q.map((b,w)=>`<button data-l="${w}" class="${w===e.lesson?"on":""}"><em>${String(w+1).padStart(2,"0")}</em>${b.title}</button>`).join(""),t("chapters").querySelector("button.on")?.scrollIntoView({block:"nearest",inline:"center"}),t("lesson").innerHTML=l.body,t("acts").innerHTML=l.acts.map((b,w)=>`<button class="act" data-act="${w}">${b.label}</button>`).join(""),t("lMenu").hidden=!0,e.playing=!1,e.hrPlaying=!1,e.hrWait=0,e.collapsePlaying=!1,e.igniteT=-1,e.lastPhase="",e.remnantsSeen.clear(),document.body.classList.remove("playing"),l.setup(_e),Be(),be(l.line)}t("acts").onclick=r=>{const l=r.target.closest("[data-act]");l&&Q[e.lesson].acts[Number(l.dataset.act)].run(_e)},t("bPrev").onclick=()=>se(e.lesson-1),t("bNext").onclick=()=>se(e.lesson+1),t("bFold").onclick=()=>t("chapter").classList.toggle("fold"),t("lPick").onclick=()=>{const r=t("lMenu");r.hidden=!r.hidden,r.hidden||(r.innerHTML=Q.map((l,y)=>`<button data-l="${y}" class="${y===e.lesson?"on":""}"><em>${String(y+1).padStart(2,"0")}</em><b>${l.title}</b><small>${l.cite}</small></button>`).join(""))},t("chapters").onclick=r=>{const l=r.target.closest("[data-l]");l&&se(Number(l.dataset.l))},t("lMenu").onclick=r=>{const l=r.target.closest("[data-l]");l&&se(Number(l.dataset.l))},window.addEventListener("keydown",r=>{if(!r.target.closest?.("input, select, textarea"))if(r.key===",")se(e.lesson-1);else if(r.key===".")se(e.lesson+1);else if(r.key===" "&&(e.scene==="life"||e.scene==="hr"))r.preventDefault(),L();else if(r.key==="Escape")t("lMenu").hidden=!0;else return});let ke=performance.now(),oe=0;function Ge(r){const l=Math.min(.05,(r-ke)/1e3);ke=r;const y=n.time()+l;if(e.scene==="nebula"){if(e.collapsePlaying&&(C(e.collapse+l*.14,{silent:!0}),e.collapse>=1&&(e.collapsePlaying=!1,e.mass>=.08?W():($("mass:fizzle"),be(a("质量不够，核心永远点不着火——这是一颗褐矮星"))))),e.igniteT>=0){e.igniteT+=l;const b=Math.min(1,e.igniteT/2.4),w=Math.exp(-Math.pow((b-.25)*6,2));u.group.visible=!0;const A=ee(e.mass,0);u.set(A,ye(A.R)*(.6+b*.4),{activity:.9,emiss:1.3+w*2.2,flash:w}),m.set(1,Math.max(0,1-b*1.3),Math.max(0,1-b)),n.bloom.strength=.55+w*.35,b>.45&&!e.ignitePulled&&(e.ignitePulled=!0,n.fly([0,1.6,12],[0,0,0],2.6)),b>=1&&(n.bloom.strength=.55,be(a("氢聚变点火，压力顶住引力——恒星进入主序")))}else if(m.set(e.collapse,1,Math.max(0,e.collapse-.8)*5),u.group.visible=e.collapse>.75,u.group.visible){const b=ee(e.mass,0);u.set(b,ye(b.R)*(e.collapse-.75)*3,{activity:.6,emiss:.8})}m.update(l,y),u.update(l,y)}if(e.scene==="life"){if(e.playing){e.sec+=l;const re=Pe(e.mass);e.sec>=re&&(e.sec=re,e.playing=!1,document.body.classList.remove("playing")),T(Le(e.mass,e.sec),{silent:!0})}const b=e.u,w=ee(e.mass,b),A=ye(w.R);if(w.phase.stage==="sn"){const re=w.k;e.flash=Math.max(e.flash,Math.exp(-Math.pow((re-.2)*5,2))),u.supernova(1+re*30,Math.sin(Math.min(1,re*1.15)*Math.PI)*.9),u.set(w,A*(1-re*.9),{activity:1,emiss:2+e.flash*3,flash:e.flash})}else w.phase.stage==="pn"?(u.planetary(w.k),u.set(w,A*.5,{activity:.2,emiss:1.8})):w.phase.stage==="ns"?(u.clearShell(),u.set(w,.16,{activity:0,emiss:3}),$("remnant:ns")):w.phase.stage==="wd"?(u.clearShell(),u.set(w,.2,{activity:0,emiss:2.4}),$("remnant:wd")):w.phase.stage==="bh"?(u.clearShell(),u.set(w,.24,{activity:0,emiss:0}),u.surface.material.visible=!1,$("remnant:bh")):(u.clearShell(),u.surface.material.visible=!0,u.set(w,A,{activity:w.T<4500?.25:.6,emiss:1.35}));w.phase.stage!=="bh"&&(u.surface.material.visible=!0),e.flash=Math.max(0,e.flash-l*1.2),n.bloom.strength=.55+e.flash*.4;let Z=Math.max(4.5,A*3.1);w.phase.stage==="pn"&&(Z=Math.max(Z,u.shellU.uR.value*1.9)),w.phase.stage==="sn"&&(Z=Math.max(Z,Math.min(40,u.shellU.uR.value*1.6)));const xe=n.camera.position.length();if(!n.flying()&&Math.abs(xe-Z)>Z*.6){const re=n.camera.position.clone().normalize();n.fly(re.multiplyScalar(Z).toArray(),[0,0,0],1.8)}u.update(l,y),oe+=l,oe>.25&&e.playing&&(oe=0,_(),U(),G())}if(e.scene==="remnants"){if(e.remnantTour>=0){e.remnantTour+=l;const b=["wd","ns","bh"],w=Math.min(2,Math.floor(e.remnantTour/6));b[w]!==e.remnantFocus&&O(b[w],{silent:!0,keepTour:!0}),e.remnantTour>=18&&(e.remnantTour=-1)}c.update(l,y,n.camera)}if(e.scene==="hr"){if(e.hrWait>0&&(e.hrWait-=l,e.hrWait<=0&&(e.hrPlaying=!0)),e.hrPlaying){const b=Pe(e.mass);e.hrSec=Math.min(b,e.hrSec+l*(b/30)),e.hrTraceU=Le(e.mass,e.hrSec),g.setCursor(e.mass,e.hrTraceU);const w=g.cursorPos();if(!n.flying()){const A=1-Math.exp(-l*2.5),Z=(w.x-n.controls.target.x)*A,xe=(w.y-n.controls.target.y)*A;n.controls.target.x+=Z,n.controls.target.y+=xe,n.camera.position.x+=Z,n.camera.position.y+=xe}e.hrTraceU>=1&&(e.hrPlaying=!1),oe+=l,oe>.25&&(oe=0,_(),U())}else g.setCursor(e.mass,e.hrTraceU>=0?e.hrTraceU:e.u);g.update(l,y)}if(!n.flying()&&y-e.lastUser>2.5&&e.scene!=="blackhole"&&!e.hrPlaying&&e.hrWait<=0){const b=new qe().setFromVector3(n.camera.position.clone().sub(n.controls.target));b.theta+=l*(e.scene==="hr"?.03:.05),n.camera.position.copy(n.controls.target).add(new z().setFromSpherical(b))}if(e.scene==="blackhole"){if(o.U.uDisk.value+=((e.bhDisk?1:0)-o.U.uDisk.value)*(1-Math.exp(-l*4)),!n.flying()&&y-e.lastUser>0){e.bhDrift+=l;const b=new qe().setFromVector3(n.camera.position);b.theta+=l*.045,b.phi=he.clamp(b.phi+Math.sin(e.bhDrift*.13)*l*.008,.35,1.45),n.camera.position.setFromSpherical(b)}o.render(n.camera,y),oe+=l,oe>.3&&(oe=0,U(),_())}n.render(l,{plate:e.scene!=="blackhole"}),Ce(),e.scene==="blackhole"&&(n.renderer.autoClear=!1,n.renderer.render(v,f),n.renderer.autoClear=!0,i.render(n.renderer)),requestAnimationFrame(Ge)}se(0),requestAnimationFrame(r=>{ke=r,document.body.classList.add("ready"),Ge(r)}),window.__stellar={lesson:se,scene:He,mass:k,time:r=>T(r,{silent:!0}),collapse:C,playCollapse:x,playIgnite:W,playFrom:P,togglePlay:L,bhView:F,traceHR:ue,compareHR:ce,remnant:O,tourRemnants:ae,state:e,stage:n,star:u,nebula:m,blackhole:o,remnants:c,hrspace:g,shot(r){const l=document.createElement("a");l.download=`stellar-${r}.png`,l.href=s.toDataURL("image/png"),l.click()}}}function ka(){return ct.useLayoutEffect(()=>{document.title=a("恒星的一生 · StellarLab"),ga()},[]),S.jsxs("div",{id:"app",children:[S.jsx("canvas",{id:"c3"}),S.jsxs("nav",{className:"topl fade",children:[S.jsx("a",{className:"back",href:ut("/"),children:"← WEDULAB"}),S.jsx(dt,{}),S.jsx("button",{id:"bClassroom",className:"cls",title:a("课堂模式（大屏投影）"),children:a("课堂")})]}),S.jsx("nav",{id:"chapters",className:"fade"}),S.jsxs("section",{id:"chapter",className:"fade fold",children:[S.jsxs("div",{className:"kicker",children:[S.jsx("span",{id:"cNum"}),S.jsx("i",{}),S.jsx("span",{id:"cEn"})]}),S.jsx("h1",{id:"cTitle"}),S.jsx("div",{className:"cite",id:"cCite"}),S.jsxs("div",{id:"cMore",children:[S.jsx("div",{id:"lesson"}),S.jsx("ol",{id:"tasks"})]}),S.jsx("div",{id:"acts"}),S.jsxs("div",{className:"cnav",children:[S.jsx("button",{id:"bPrev",title:a("上一个课题 (,)"),children:"‹"}),S.jsx("button",{id:"lPick",title:a("选择课题"),children:S.jsx("b",{id:"lIdx"})}),S.jsx("button",{id:"bNext",title:a("下一个课题 (.)"),children:"›"}),S.jsx("button",{id:"bFold",className:"txt",children:a("讲解")})]}),S.jsx("div",{id:"lMenu",hidden:!0})]}),S.jsxs("aside",{id:"hud",className:"fade",children:[S.jsxs("div",{className:"stat",children:[S.jsx("small",{id:"s1k"}),S.jsx("b",{id:"s1v"})]}),S.jsxs("div",{className:"stat",children:[S.jsx("small",{id:"s2k"}),S.jsx("b",{id:"s2v"})]}),S.jsxs("div",{className:"stat",children:[S.jsx("small",{id:"s3k"}),S.jsx("b",{id:"s3v"})]}),S.jsx("div",{id:"legend"}),S.jsx("div",{id:"ctrl"})]}),S.jsx("div",{id:"subtitle"})]})}export{ka as default};
