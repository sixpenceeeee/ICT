/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{W as q,v as J,A as K,S as Q,C as _,F as X,c as Y,d as Z,H as $,D as V,_ as ee,x as te,y as F,E as re,z as oe,L as ae,o as ie,p as ne,V as se,a as y}from"./three.module-LqKx5YLA.js";import{O as ce}from"./OrbitControls-CDIEoLUA.js";import{R as le}from"./Reflector-DBBZPD6S.js";import{R as ue}from"./RoomEnvironment-jDtJZvia.js";import{E as fe,O as ve,S as de}from"./OutputPass-CasYoYJR.js";import{R as me}from"./RenderPass-_hnd26dU.js";import{U as pe}from"./UnrealBloomPass-Bixzwy7N.js";const W=new _("#040507"),ge={uniforms:{tDiffuse:{value:null},uTemp:{value:0},uVignette:{value:.3}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTemp, uVignette; varying vec2 vUv;
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.1);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 tint = uTemp > 0.0 ? vec3(0.07, 0.025, -0.03) : vec3(-0.03, 0.01, 0.06);
      c += tint * abs(uTemp) * (0.35 + l);
      vec2 d = vUv - 0.5;
      c *= 1.0 - uVignette * smoothstep(0.2, 0.9, dot(d, d) * 2.4);
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
    }`},xe={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vWorld;
    void main(){
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      gl_Position = projectionMatrix * viewMatrix * w;
    }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec3 color; uniform float uTime; varying vec4 vUv; varying vec3 vWorld;
    void main(){
      vec2 uv = vUv.xy / vUv.w;
      vec3 r = vec3(0.0);
      float k = 0.0045;
      r += texture2D(tDiffuse, uv).rgb * 0.24;
      r += texture2D(tDiffuse, uv + vec2(k, 0.0)).rgb * 0.13;
      r += texture2D(tDiffuse, uv - vec2(k, 0.0)).rgb * 0.13;
      r += texture2D(tDiffuse, uv + vec2(0.0, k)).rgb * 0.13;
      r += texture2D(tDiffuse, uv - vec2(0.0, k)).rgb * 0.13;
      r += texture2D(tDiffuse, uv + vec2(k, k) * 1.6).rgb * 0.06;
      r += texture2D(tDiffuse, uv - vec2(k, k) * 1.6).rgb * 0.06;
      r += texture2D(tDiffuse, uv + vec2(k, -k) * 1.6).rgb * 0.06;
      r += texture2D(tDiffuse, uv - vec2(k, -k) * 1.6).rgb * 0.06;
      float d = length(vWorld.xz);
      float fade = 1.0 - smoothstep(9.0, 24.0, d);
      vec3 c = color + r * 0.16 * fade;
      gl_FragColor = vec4(c, 1.0);
      #include <colorspace_fragment>
    }`},we=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function ke(n,{maker:G=null}={}){const i=new q({canvas:n,antialias:!0,powerPreference:"high-performance"});let v=Math.min(window.devicePixelRatio,2);i.setPixelRatio(v),i.outputColorSpace=J,i.toneMapping=K,i.toneMappingExposure=1;const s=new Q;s.background=W.clone(),s.fog=new X(W.clone(),30,70);const k=new Y(i);s.environment=k.fromScene(new ue(i),.04).texture,k.dispose();const o=new Z(36,1,.1,200);o.position.set(0,15,16);const a=new ce(o,n);a.enableDamping=!0,a.dampingFactor=.08,a.minDistance=3,a.maxDistance=70,a.maxPolarAngle=Math.PI*.47,a.target.set(0,0,.6),s.add(new $("#9fb6ff","#1a1420",.6));const R=new V("#fff1dd",2.2);R.position.set(-6,12,9),s.add(R);const T=new V("#7fa6ff",1.4);T.position.set(7,5,-9),s.add(T);const d=new le(new ee(60,64),{textureWidth:1024,textureHeight:1024,color:new _("#020203"),clipBias:.003,shader:xe});d.rotation.x=-Math.PI/2,d.position.y=-.002,s.add(d);const M=1400,C=new Float32Array(M*3),A=new Float32Array(M);for(let e=0;e<M;e++){const t=18+Math.random()*40,h=Math.random()*Math.PI*2;C.set([Math.cos(h)*t,1+Math.random()*26,Math.sin(h)*t-6],e*3),A[e]=Math.random()}const D=new te;D.setAttribute("position",new F(C,3)),D.setAttribute("aSeed",new F(A,1));const m=new re(D,new oe({uniforms:{uTime:{value:0},uPx:{value:v}},vertexShader:`attribute float aSeed; uniform float uTime, uPx; varying float vA;
      void main(){
        vec3 p = position; p.y += sin(uTime * 0.2 + aSeed * 30.0) * 0.6;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (1.2 + aSeed * 2.2) * uPx * (30.0 / -mv.z);
        vA = (0.25 + 0.75 * aSeed) * (0.6 + 0.4 * sin(uTime * (0.6 + aSeed) + aSeed * 50.0));
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(0.5, 0.65, 1.0) * vA * 0.5, 1.0) * (1.0 - smoothstep(0.1, 0.5, d)); }",transparent:!0,depthWrite:!1,blending:ae}));m.visible=!1,s.add(m);const B=new ie(1,1,{type:ne,samples:4}),u=new fe(i,B);u.addPass(new me(s,o));const S=new pe(new se(256,256),.4,.4,1.1);u.addPass(S),u.addPass(new ve);const z=new de(ge);u.addPass(z);let c=1,l=1,U=0;function p(){const e=n.getBoundingClientRect();c=Math.max(1,e.width),l=Math.max(1,e.height),i.setSize(c,l,!1),u.setPixelRatio(v),u.setSize(c,l);const t=Math.min(U,c*.2);o.aspect=(c+2*t)/l,t>0?o.setViewOffset(c+2*t,l,2*t,0,c,l):o.clearViewOffset(),o.updateProjectionMatrix()}function j(e){U=e,p()}new ResizeObserver(p).observe(n),p();let r=null;function E(e,t,h=1.5){r={p0:o.position.clone(),t0:a.target.clone(),p1:new y(...e),t1:new y(...t),k:0,dur:h}}function O(e,t){r=null,o.position.set(...e),a.target.set(...t),a.update()}let f=0,g=0,x=0,P=0;function H(){f++,f===1&&d.getRenderTarget().setSize(512,512),f===2&&(S.enabled=!1),f===3&&(v=1,i.setPixelRatio(1),m.material.uniforms.uPx.value=1,p())}function L(e){if(x+=e,P++,x<2)return;const t=P/x;x=0,P=0,t<36?g++:g=0,g>=2&&f<3&&(g=0,H())}let b=0;function I(e){if(b+=e,r){r.k=Math.min(1,r.k+e/r.dur);const t=we(r.k);o.position.lerpVectors(r.p0,r.p1,t),a.target.lerpVectors(r.t0,r.t1,t),r.k>=1&&(r=null)}a.update(),m.material.uniforms.uTime.value=b,u.render(e),G?.render(i),L(e)}const w=new y;function N(e){return w.copy(e).project(o),{x:(w.x*.5+.5)*c,y:(-w.y*.5+.5)*l,behind:w.z>1}}return{renderer:i,scene:s,camera:o,controls:a,bloom:S,grade:z,fly:E,jump:O,render:I,project:N,setShift:j,size:()=>[c,l],interrupt:()=>r=null,flying:()=>!!r,time:()=>b}}export{ke as c};
