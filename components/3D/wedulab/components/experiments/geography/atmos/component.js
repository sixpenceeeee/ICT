// WeduLab 实验组件源码 · Page-AE_VCvrP
// 由 _work/decrypt_all.py 从加密构建产物还原，原样保留；@@WLB@@ 已替换为本地 site 相对路径。
/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{t,r as Ba,j as F,a as Wa}from"../../../../site/assets/index-Ch3WoReZ.js";import{L as $a}from"../../../../site/assets/LanguageSwitcher-C48tRXL7.js";import{i as Ua}from"../../../../site/assets/classroom-DZbhOgYV.js";import{W as Da,v as sa,A as Ia,S as Ga,d as Va,G as na,a as jt,x as he,J as la,E as Ha,z as ce,L as ma,e as Xt,f as _e,h as _a,ap as ba,al as ga,aq as qa,ar as xa,V as ya,g as Ma,a5 as Ka,K as $e,an as Ya,y as It,ao as qe,af as Te,C as ia,a7 as Za,a8 as wa,ak as Sa,as as Ja,k as Qa,ai as Xa,t as to}from"../../../../site/assets/three.module-LqKx5YLA.js";import{E as eo,d as ao,a as oo,n as so,b as no,c as lo,e as io}from"../../../../site/assets/aux_2k-CwePq2M0.js";const ro=[122,81,95,55,5,49,53],co=[90,81,95,55,37,49,53,112,6,3,30],ka=s=>String.fromCharCode(...s.map((y,f)=>y^f*7+45&127)),uo=3.2,Aa={dark:{top:"#3a3f47",bottom:"#1a1d22",rim:"#9aa1ab",text:"#f4f6f8",sub:"#c3c9d1",rule:"#e2a336",screw:"#7d848e"},light:{top:"#f4f5f7",bottom:"#d5d9de",rim:"#8d949d",text:"#16191d",sub:"#3d434b",rule:"#c27a12",screw:"#9aa1aa"}};function fo(s,y,f,v,A="dark"){const w=Aa[A]||Aa.dark,M=v,h=v/uo,C=h*.12;s.save(),s.translate(y,f);const N=s.createLinearGradient(0,0,0,h);N.addColorStop(0,w.top),N.addColorStop(1,w.bottom),s.beginPath(),s.roundRect(0,0,M,h,C),s.fillStyle=N,s.fill(),s.lineWidth=h*.035,s.strokeStyle=w.rim,s.beginPath(),s.roundRect(h*.05,h*.05,M-h*.1,h-h*.1,C*.7),s.stroke(),s.fillStyle=w.screw;for(const[L,g]of[[.11,.2],[.11,.8]])for(const E of[L*h,M-L*h])s.beginPath(),s.arc(E,g*h,h*.045,0,Math.PI*2),s.fill();s.textAlign="center",s.textBaseline="alphabetic",s.fillStyle=w.text,s.font=`800 ${h*.46}px "Arial Black", "Helvetica Neue", Arial, sans-serif`,s.fillText(ka(ro),M/2,h*.58),s.fillStyle=w.rule,s.fillRect(M*.3,h*.66,M*.4,h*.025),s.fillStyle=w.sub,s.font=`600 ${h*.2}px "Helvetica Neue", Arial, sans-serif`,s.fillText(ka(co),M/2,h*.88),s.restore()}const po="/assets/climate-Dn10DvAr.bin",Z=144,ft=73,te=Z*ft;let je=null;const K={u:new Float32Array(te),v:new Float32Array(te),p:new Float32Array(te),month:NaN,version:0,ready:()=>je!==null,load(){return fetch(po).then(s=>s.ok?s.arrayBuffer():Promise.reject(s.status)).then(s=>(je=new Uint8Array(s),!0)).catch(()=>!1)},setMonth(s){if(!je||Math.abs(s-this.month)<.004)return!1;this.month=s;const y=[this.u,this.v,this.p];if(s===0)for(let f=0;f<3;f++){const v=y[f];v.fill(0);for(let A=0;A<12;A++){const w=(A*3+f)*te;for(let M=0;M<te;M++)v[M]+=je[w+M]}for(let A=0;A<te;A++)v[A]=f<2?(v[A]/12-128)*.1:950+v[A]/12*.5}else{const f=s-1.5,v=Math.floor(f),A=f-v,w=(v%12+12)%12,M=(w+1)%12;for(let h=0;h<3;h++){const C=y[h],N=(w*3+h)*te,L=(M*3+h)*te;for(let g=0;g<te;g++){const E=je[N+g]*(1-A)+je[L+g]*A;C[g]=h<2?(E-128)*.1:950+E*.5}}}return this.version++,!0},sample(s,y,f){const v=(90-y)/2.5,A=(f%360+360)%360/2.5%Z;let w=v|0;w>ft-2?w=ft-2:w<0&&(w=0);const M=v-w,h=A|0,C=A-h,N=h+1===Z?0:h+1,L=w*Z,g=L+Z;return(s[L+h]*(1-C)+s[L+N]*C)*(1-M)+(s[g+h]*(1-C)+s[g+N]*C)*M},extremum(s,y,f,v,A){let w=A?-1e9:1e9,M=0,h=0;for(let C=0;C<ft;C++){const N=90-C*2.5;if(!(N<s||N>y))for(let L=0;L<Z;L++){const g=(L*2.5+180)%360-180;if(f<v?g<f||g>v:g<f&&g>v)continue;const E=this.p[C*Z+L];(A?E>w:E<w)&&(w=E,M=N,h=g)}}return{p:w,lat:M,lon:h}}},ho=[122,81,95,55,5,49,53],vo=[90,81,95,55,37,49,53,112,6,3,30],Ca=s=>String.fromCharCode(...s.map((y,f)=>y^f*7+45&127)),pa=3.2,Ta={dark:{top:"#3a3f47",bottom:"#1a1d22",rim:"#9aa1ab",text:"#f4f6f8",sub:"#c3c9d1",rule:"#e2a336",screw:"#7d848e"},light:{top:"#f4f5f7",bottom:"#d5d9de",rim:"#8d949d",text:"#16191d",sub:"#3d434b",rule:"#c27a12",screw:"#9aa1aa"}};function mo(s,y,f,v,A="dark"){const w=Ta[A]||Ta.dark,M=v,h=v/pa,C=h*.12;s.save(),s.translate(y,f);const N=s.createLinearGradient(0,0,0,h);N.addColorStop(0,w.top),N.addColorStop(1,w.bottom),s.beginPath(),s.roundRect(0,0,M,h,C),s.fillStyle=N,s.fill(),s.lineWidth=h*.035,s.strokeStyle=w.rim,s.beginPath(),s.roundRect(h*.05,h*.05,M-h*.1,h-h*.1,C*.7),s.stroke(),s.fillStyle=w.screw;for(const[L,g]of[[.11,.2],[.11,.8]])for(const E of[L*h,M-L*h])s.beginPath(),s.arc(E,g*h,h*.045,0,Math.PI*2),s.fill();s.textAlign="center",s.textBaseline="alphabetic",s.fillStyle=w.text,s.font=`800 ${h*.46}px "Arial Black", "Helvetica Neue", Arial, sans-serif`,s.fillText(Ca(ho),M/2,h*.58),s.fillStyle=w.rule,s.fillRect(M*.3,h*.66,M*.4,h*.025),s.fillStyle=w.sub,s.font=`600 ${h*.2}px "Helvetica Neue", Arial, sans-serif`,s.fillText(Ca(vo),M/2,h*.88),s.restore()}function bo(s="dark",y=1024){const f=document.createElement("canvas");return f.width=y,f.height=Math.round(y/pa),mo(f.getContext("2d"),0,0,y,s),f}function go(s,{tone:y="dark",width:f=170,right:v=18,bottom:A=18,left:w=null}={}){const M=new s.CanvasTexture(bo(y,512));"colorSpace"in M?M.colorSpace=s.SRGBColorSpace:M.encoding=s.sRGBEncoding;const h=new s.Mesh(new s.PlaneGeometry(1,1),new s.MeshBasicMaterial({map:M,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));h.name="maker-plate";const C=new s.Scene;C.add(h);const N=new s.OrthographicCamera(0,1,1,0,-1,1),L=new s.Vector2,g=new s.Vector4;return{mesh:h,render(E){if(E.getSize(L),!L.x||!L.y)return;const o=Math.min(f,L.x*.2),k=o/pa;N.right=L.x,N.top=L.y,N.updateProjectionMatrix(),h.scale.set(o,k,1),h.position.set(w===null?L.x-v-o/2:w+o/2,A+k/2,0);const J=E.getRenderTarget(),l=E.autoClear;E.getViewport(g),E.setRenderTarget(null),E.setViewport(0,0,L.x,L.y),E.autoClear=!1,E.render(C,N),E.autoClear=l,E.setViewport(g),E.setRenderTarget(J)}}}const Pt=Math.PI/180,Je=180/Math.PI,Le=(s,y,f)=>s<y?y:s>f?f:s,Ke=(s,y,f)=>{const v=Le((f-s)/(y-s),0,1);return v*v*(3-2*v)},Lt=(s,y,f)=>{const v=(s-y)/f;return Math.exp(-v*v)},ha=s=>((s+180)%360+360)%360-180,Ye=(s,y,f)=>s+(y-s)*f;function xo(){return[t("1月"),t("2月"),t("3月"),t("4月"),t("5月"),t("6月"),t("7月"),t("8月"),t("9月"),t("10月"),t("11月"),t("12月")]}function yo(){return[t("1月"),t("2月"),t("3月"),t("4月"),t("5月"),t("6月"),t("7月"),t("8月"),t("9月"),t("10月"),t("11月"),t("12月")]}const Mo=s=>Math.cos((s-6.6)/12*2*Math.PI),wo=s=>23.44*Math.cos((s-5.67)/12*2*Math.PI),La=(s,y)=>5+y*(6+9*Lt(ha(s-80),0,50)),ua=s=>5+s*8.2;function So(s){if(s<.02)return[0,90];const y=Math.min(90,30/s),f=90-y,v=30/Math.sqrt(s),A=Math.floor(f/v+.5);if(A===0)return[0,90];const w=[0,y];for(let M=1;M<=A;M++)w.push(y+f*M/A);return w.slice(0,8)}function Pa(s,y,f){return s>=y?(f.h=1,f.s=(s-y)/(90-y)*90):(f.h=-1,f.s=(y-s)/(90+y)*90),f}const ko=(s,y,f)=>y>0?f+s*(90-f)/90:f-s*(90+f)/90,ja=[{lat:34,lon:-148,sig:20,amp:s=>1.5+.5*s},{lat:33,lon:-32,sig:18,amp:s=>1.4+.3*s},{lat:-30,lon:-98,sig:20,amp:()=>-1.6},{lat:-28,lon:-10,sig:17,amp:()=>-1.4},{lat:-31,lon:76,sig:19,amp:()=>-1.5},{lat:28,lon:82,sig:22,amp:s=>-2.8*Math.max(0,s)},{lat:48,lon:100,sig:22,amp:s=>2.1*Math.max(0,-s)},{lat:52,lon:-176,sig:16,amp:s=>-1.5*Math.max(0,-s)},{lat:62,lon:-30,sig:14,amp:s=>-.5-.8*Math.max(0,-s)}],ra={h:1,s:0};function Na(s,y,f,v){const A=f.om,w=f.b,M=w.length-1,h=f.p0!==void 0?f.p0:f.geo>0?Ye(ua(f.s),La(y,f.s),f.geo):ua(f.s)*Ke(0,.3,A);Pa(s,h,ra);const C=ra.s,N=ra.h;let L=0;for(;L<M-1&&C>=w[L+1];)L++;const g=w[L],E=w[L+1]-g,o=Le((C-g)/E,0,1),k=Math.sin(Math.PI*o),J=Ke(0,.55,A);let l,tt;if(L%2===0){const T=L===0?7.2:3.4,D=L===0?2.9+(1-J)*3.2:1.4;l=-T*J*Math.pow(k,.85),L===0&&(l*=Le(1+N*s/4,-1,1)),tt=-D*k}else l=(L===1?8.2*(N<0&&f.geo>0?1+.28*f.geo:1):5.2)*J*k,tt=(L===1?1.7:1.2)*k;let V=N*tt;const W=Math.max(.12,Math.cos(s*Pt));if(M>=2&&A>.45){const T=(w[1]+w[2])*.5,D=(w[2]-w[1])*.55,Q=(C-T)/D,H=Math.exp(-Q*Q);if(H>.01){const O=y*Pt,X=f.t||0,I=Math.max(3,Math.round(5*Math.sqrt(A))),st=Math.max(2,I-2),pt=N>0?0:2.1,xt=.62*Ke(.45,.9,A)*(f.wave===void 0?1:.35+.65*f.wave),kt=I*O-.11*X+pt,gt=st*O-.05*X+1.3+pt,ee=Math.sin(kt)+.6*Math.sin(gt),Nt=I*Math.cos(kt)+.6*st*Math.cos(gt),ht=H*(-2*Q)/D*Je;l+=-xt*ht*N*ee,V+=xt*H*Nt/W}}if(f.geo>.01)for(let T=0;T<ja.length;T++){const D=ja[T],Q=s-D.lat;if(Q>2.6*D.sig||Q<-2.6*D.sig)continue;const H=Math.cos(D.lat*Pt),O=ha(y-D.lon)*H;if(O>2.6*D.sig||O<-2.6*D.sig)continue;const X=D.amp(f.s)*f.geo;if(X===0)continue;const I=X*Math.exp(-(Q*Q+O*O)/(D.sig*D.sig))*(2/(D.sig*D.sig))*Je;l+=I*Q,V+=-I*O*H/W}if(f.ncep>.01&&f.ncepSampler){const T=f.ncepSampler(s,y);if(T){const D=Le(f.ncep,0,1);l=Ye(l,T.u*1.18,D),V=Ye(V,T.v*1.18,D),v.slp=T.p}}else v.slp=null;return v.u=l,v.v=V,v.belt=L,v.hemi=N,v.s=C,v.t=o,v}function za(s,y){const f=[t("北风 (N)"),t("东北偏北风 (NNE)"),t("东北风 (NE)"),t("东北偏东风 (ENE)"),t("东风 (E)"),t("东南偏东风 (ESE)"),t("东南风 (SE)"),t("东南偏南风 (SSE)"),t("南风 (S)"),t("西南偏南风 (SSW)"),t("西南风 (SW)"),t("西南偏西风 (WSW)"),t("西风 (W)"),t("西北偏西风 (WNW)"),t("西北风 (NW)"),t("西北偏北风 (NNW)")],v=(Math.atan2(-s,-y)*Je+360)%360;return f[Math.round(v/22.5)%16]}function Ao(s,y,f){const v=Na(s,y,f,{}),A=v.slp!=null?v.slp:f.ncepSampler&&f.geo>.5?f.ncepSampler(s,y)?.p??null:null,w=f.b,M=w.length-1,h=v.belt,C=M===3&&Math.abs(f.om-1)<.08,N=Math.hypot(v.u,v.v),L=v.hemi>0?t("北半球"):t("南半球");let g,E;C?(g=[t("哈德莱环流"),t("费雷尔环流"),t("极地环流")][h],E=[v.hemi>0?t("东北信风带"):t("东南信风带"),t("盛行西风带"),t("极地东风带")][h],h===0&&v.hemi*s<-4&&(E=v.hemi<0?t("夏季西南季风（东南信风越赤道右偏）"):t("越赤道西北季风（东北信风越赤道左偏）"))):M===1?(g=t("极地—赤道单圈环流"),E=f.om<.05?t("近地面直吹赤道气流"):t("弱偏东风带")):(g=h===0?t("哈德莱环流"):h%2?t("第 {0} 环流圈（间接环流）",[h+1]):t("第 {0} 环流圈（直接环流）",[h+1]),E=h%2?t("西风带"):t("东风带"));let o=0,k=1e9;for(let W=0;W<=M;W++){const T=Math.abs(v.s-w[W]);T<k&&(k=T,o=W)}const J=w[h+1]-w[h];let l,tt;k<J*.22?o%2===0?(l=o===0?t("赤道低气压带 · ITCZ"):C?t("副极地低气压带 · 极锋"):t("低气压带"),tt=t("气流辐合上升 → 成云致雨")):(l=o===M?t("极地高气压带"):C?t("副热带高气压带 · 马纬度"):t("高气压带"),tt=t("气流下沉辐散 → 晴朗干燥")):(l=t("高低气压带过渡区"),tt=t("水平气流为主（由高压吹向低压并偏转）"));let V="";if(C){const W=v.s;V=W<9?t("终年高温多雨——典型热带雨林气候带。"):W<20?t("干湿季分明：赤道辐合带移来时为雨季，信风控制时转干（热带草原/季风带）。"):W<35?t("下沉增温干燥——世界主要热带与副热带荒漠纬度带（大陆东岸受季风调节除外）。"):W<55?t("温和多变：盛行西风与锋面气旋终年自西向东输送天气系统。"):W<68?t("极锋风暴活跃带：气旋频发，冷凉湿润。"):t("严寒致密且极度干燥——极地冰原荒漠带。")}return{lat:s,lon:y,u:v.u,v:v.v,slp:A,ncepActive:!!(f.ncep>.5&&f.ncepSampler&&f.geo>.5),speed:N,from:za(v.u,v.v),cell:g,belt:E,pressure:l,vertical:tt,climate:V,hemi:L,beltIndex:h}}const Ra=s=>62+258*Math.pow(Math.cos(s*Pt),1.8),Fa=s=>163+103*Math.pow(Math.cos(s*Pt),1.3)-12*Lt(s,0,8),fa=s=>Ra(s)-Fa(s),Co=(()=>{const f=new Float64Array(361);let v=0,A=0,w=0;for(let M=0;M<361;M++){const h=-90+M*.5,C=Math.cos(h*Pt);A+=fa(h)*C,w+=C}A/=w;for(let M=1;M<361;M++){const h=-90+(M-.5)*.5;v+=(fa(h)-A)*Math.cos(h*Pt)*(.5*Pt),f[M]=2*Math.PI*6371e3*6371e3*v/1e15}return M=>{const h=Le((M+90)*2,0,360),C=Math.floor(h),N=h-C;return f[C]+(f[Math.min(360,C+1)]-f[C])*N}})(),Ea=s=>.35+4.1*Lt(s,7,7)+2.4*Lt(s,-6,9)+2.5*Lt(s,42,17)+3*Lt(s,-46,19)+1.2*Lt(s,0,30),Oa=s=>.1+3*(Lt(s,20,17)+Lt(s,-20,17))+1.6*Lt(s,0,48),To=(()=>{let s=0,y=0;for(let f=-89.75;f<90;f+=.5){const v=Math.cos(f*Pt);s+=Ea(f)*v,y+=Oa(f)*v}return s/y})(),jo=s=>Ea(s)*365,Lo=s=>Oa(s)*To*365,Po=s=>8+7.5/(1+Math.exp((Math.abs(s)-32)/5))+1*Math.cos(s*Pt),Ze={hadley:"#ffb347",ferrel:"#45d6b5",polar:"#7fa8ff",low:"#ff8f73",high:"#7cc0ff",jetP:"#bfe3ff",jetS:"#ffd89a",solar:"#ffb347",ir:"#7fa8ff",rain:"#5db4ff",evap:"#f2a65a"},No=s=>s===0?Ze.hadley:s===1?Ze.ferrel:s===2?Ze.polar:s%2?"#7fe0c9":"#a5b8ff",ut={D2R:Pt,R2D:Je,clamp:Le,smooth:Ke,gauss:Lt,wrap180:ha,lerp:Ye,getMonths:xo,getShortMonths:yo,season:Mo,declination:wo,itcz:La,itczMean:ua,belts:So,toS:Pa,fromS:ko,wind:Na,compass:za,describe:Ao,asr:Ra,olr:Fa,net:fa,transport:Co,precip:jo,evap:Lo,tropo:Po,COL:Ze,cellColor:No},{D2R:rt,R2D:ca,clamp:Gt,wrap180:zo}=ut,Ro=`
  float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x){
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s; }
`,Fo=`
  varying vec3 vD;
  void main(){ vD = position; gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0); }
`,Eo=`
  uniform vec3 uGN; uniform vec3 uGC; uniform float uFade;
  varying vec3 vD;
  ${Ro}
  void main(){
    vec3 d = normalize(vD);
    float sb = dot(d, uGN);
    vec3 gx = uGC; vec3 gy = cross(uGN, uGC);
    float l = atan(dot(d, gy), dot(d, gx));
    float core = 0.5 + 0.5 * cos(l);
    float width = mix(0.10, 0.20, core * core);
    float band = exp(-sb * sb / (width * width));
    float n = fbm(d * 5.0); float n2 = fbm(d * 13.0 + 4.0);
    float dust = smoothstep(0.35, 0.75, fbm(d * 7.0 + vec3(3.1)) + 0.25 * exp(-sb * sb / 0.003));
    float lum = band * (0.25 + 0.75 * core) * (0.35 + 0.9 * n) * (0.6 + 0.6 * n2) * (1.0 - 0.6 * dust);
    vec3 col = mix(vec3(0.42, 0.52, 0.85), vec3(1.0, 0.82, 0.62), core * band) * lum * 0.085;
    col += vec3(0.006, 0.008, 0.016) * (0.5 + n);
    gl_FragColor = vec4(col * uFade, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Oo=`
  attribute float aMag; attribute vec3 aCol;
  uniform float uPx; uniform float uFade;
  varying vec3 vC; varying float vA;
  void main(){
    vC = aCol;
    float s = 5.6 * pow(0.76, aMag);
    vA = clamp(s / 1.3, 0.12, 1.0) * uFade;
    gl_PointSize = max(s, 1.3) * uPx;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  }
`,Bo=`
  varying vec3 vC; varying float vA;
  void main(){
    vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0;
    float a = exp(-r * r * 4.5) * vA;
    gl_FragColor = vec4(vC * a * 1.5, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Wo=`
  varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying vec3 vO;
  void main(){
    vUv = uv;
    vO = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vP = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,$o=`
  uniform sampler2D tDay; uniform sampler2D tNight; uniform sampler2D tAux; uniform sampler2D tSlp;
  uniform vec3 uSunDir; uniform vec3 uAxis; uniform vec2 uTexel;
  uniform float uCloudShift; uniform float uClouds; uniform float uNight; uniform float uBump; uniform float uFade;
  uniform float uBelts; uniform float uZones; uniform float uGrid; uniform float uReal; uniform float uShift;
  uniform float uB[8]; uniform int uNB;
  varying vec2 vUv; varying vec3 vN; varying vec3 vP; varying vec3 vO;

  vec3 beltCol(int j){
    if (j == 0) return vec3(1.0, 0.70, 0.30);
    if (j == 1) return vec3(0.30, 0.82, 1.0);
    return vec3(0.74, 0.70, 1.0);
  }

  float sampleSlpCell(float x, float y){
    vec2 rg = texture2D(tSlp, vec2((x + 0.5) / ${Z}.0, (y + 0.5) / ${ft}.0)).rg;
    return 940.0 + (rg.r * 255.0 + rg.g) * 0.5;
  }

  vec4 bsplineWeights(float t){
    float t2 = t * t, t3 = t2 * t, u = 1.0 - t;
    return vec4(u * u * u, 3.0 * t3 - 6.0 * t2 + 4.0, -3.0 * t3 + 3.0 * t2 + 3.0 * t + 1.0, t3) / 6.0;
  }

  float slpBspline(vec2 uv){
    float x = fract(uv.x + 0.5) * ${Z}.0;
    float y = clamp((1.0 - uv.y) * ${ft-1}.0, 0.0, ${ft-1}.0);
    float xi = floor(x), yi = floor(y);
    vec4 wx = bsplineWeights(x - xi), wy = bsplineWeights(y - yi);
    float acc = 0.0;
    for (int j = 0; j < 4; j++) {
      float yy = clamp(yi + float(j) - 1.0, 0.0, ${ft-1}.0);
      float row = 0.0;
      for (int i = 0; i < 4; i++) {
        row += wx[i] * sampleSlpCell(mod(xi + float(i) - 1.0 + ${Z}.0, ${Z}.0), yy);
      }
      acc += wy[j] * row;
    }
    return acc;
  }

  void main(){
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vP);
    vec3 L = normalize(uSunDir);
    vec4 aux = texture2D(tAux, vUv);
    vec3 Te = cross(uAxis, N); float tl = length(Te); Te = tl > 1e-4 ? Te / tl : vec3(1.0, 0.0, 0.0);
    vec3 Tn = cross(N, Te);
    float hE = texture2D(tAux, vUv + vec2(uTexel.x, 0.0)).r;
    float hN = texture2D(tAux, vUv + vec2(0.0, uTexel.y)).r;
    vec3 Nb = normalize(N - uBump * smoothstep(0.02, 0.2, tl) * ((hE - aux.r) * Te + (hN - aux.r) * Tn));
    float ndl = dot(N, L); float ndlB = dot(Nb, L);
    float ocean = 1.0 - aux.g;
    vec2 cuv = vUv + vec2(uCloudShift, 0.0);
    vec2 ls = vec2(dot(L, Te), dot(L, Tn));
    float cloud = uClouds * smoothstep(0.03, 0.85, texture2D(tAux, cuv).b);
    float shadow = uClouds * smoothstep(0.03, 0.85, texture2D(tAux, cuv + ls * 0.0028).b);
    float dayAmt = smoothstep(-0.10, 0.18, ndl);
    vec3 sunCol = mix(vec3(1.0, 0.46, 0.20), vec3(1.0, 0.965, 0.91), smoothstep(-0.03, 0.34, ndl));
    vec3 dayCol = texture2D(tDay, vUv).rgb;
    dayCol = mix(vec3(dot(dayCol, vec3(0.3, 0.59, 0.11))), dayCol, 1.12);
    float diff = mix(max(ndlB, 0.0), max(ndl, 0.0), 0.3) * smoothstep(-0.03, 0.08, ndl);
    vec3 surf = dayCol * diff * sunCol * (1.0 - 0.5 * shadow) * 1.45;
    vec3 Hv = normalize(L + V);
    float nh = max(dot(normalize(mix(N, Nb, 0.15)), Hv), 0.0);
    float spec = (pow(nh, 420.0) * 1.5 + pow(nh, 36.0) * 0.13) * ocean * (1.0 - cloud) * smoothstep(0.0, 0.12, ndl);
    surf += sunCol * spec;
    surf += dayCol * vec3(0.35, 0.5, 0.8) * 0.05 * dayAmt;
    vec3 cl = sunCol * (max(ndl, 0.0) * 1.05 + 0.06 * dayAmt);
    vec3 col = mix(surf, cl, cloud);
    float nightAmt = 1.0 - smoothstep(-0.20, 0.02, ndl);
    vec3 lights = texture2D(tNight, vUv).rgb;
    float lumL = dot(lights, vec3(0.3, 0.6, 0.1));
    vec3 nightBase = mix(vec3(0.0065, 0.0095, 0.017), vec3(0.0055, 0.011, 0.024), ocean);
    vec3 nightSurf = nightBase + dayCol * vec3(0.55, 0.70, 1.0) * 0.075;
    nightSurf = mix(nightSurf, nightSurf + vec3(0.012, 0.016, 0.026), cloud * 0.75);
    col += nightSurf * nightAmt;
    col += lights * smoothstep(0.02, 0.25, lumL) * vec3(1.0, 0.76, 0.48) * uNight * nightAmt * (1.0 - 0.8 * cloud);

    // Atmospheric circulation overlays (pressure belts, wind zones, NCEP SLP & graticule)
    float lat = degrees(asin(clamp(normalize(vO).y, -1.0, 1.0)));
    float lon = (vUv.x - 0.5) * 360.0;
    float surfLum = dot(col, vec3(0.3, 0.6, 0.1));

    float idealW = 1.0 - uReal;
    if ((uZones > 0.003 || uBelts > 0.003) && idealW > 0.003) {
      float p0 = uShift;
      float s = lat >= p0 ? (lat - p0) / max(90.0 - p0, 1.0) * 90.0 : (p0 - lat) / max(90.0 + p0, 1.0) * 90.0;
      if (uZones > 0.003) {
        vec3 zc = vec3(0.0); float zw = 0.0;
        for (int j = 0; j < 7; j++) {
          if (j >= uNB - 1) break;
          float a = uB[j]; float b = uB[j + 1];
          if (s >= a && s <= b) {
            float tt = (s - a) / max(b - a, 0.001);
            zw = smoothstep(0.0, 0.15, tt) * (1.0 - smoothstep(0.85, 1.0, tt));
            zc = beltCol(j);
          }
        }
        col = mix(col, zc * (0.12 + 1.25 * surfLum), uZones * idealW * 0.30 * zw);
      }
      if (uBelts > 0.003) {
        vec3 bc = vec3(0.0);
        for (int j = 0; j < 8; j++) {
          if (j >= uNB) break;
          float d = abs(s - uB[j]);
          float isLow = mod(float(j), 2.0) < 0.5 ? 1.0 : 0.0;
          vec3 c = mix(vec3(1.0, 0.35, 0.25), vec3(0.24, 0.60, 1.0), isLow);
          float g = exp(-d * d / 20.0) * 0.38 + (1.0 - smoothstep(0.24, 0.68, d)) * 0.72;
          if (uB[j] > 89.0) g = exp(-d * d / 72.0) * 0.42;
          bc += c * g;
        }
        col += bc * uBelts * idealW * (0.28 + 0.36 * dayAmt);
      }
    }

    if (uBelts > 0.003 && uReal > 0.003) {
      float p = slpBspline(vUv);
      float a = clamp((p - 1013.0) / 18.0, -1.0, 1.0);
      vec3 cr = a > 0.0
        ? mix(vec3(1.0, 0.68, 0.40), vec3(1.0, 0.25, 0.18), a)
        : mix(vec3(0.42, 0.74, 1.0), vec3(0.14, 0.38, 1.0), -a);
      float q = p / 4.0;
      float d = abs(fract(q - 0.5) - 0.5) / max(fwidth(q), 1e-4);
      float iso = 1.0 - smoothstep(0.42, 1.45, d);
      float ar = clamp(pow(abs(a), 0.82) * 0.58 * uBelts, 0.0, 0.74);
      col = mix(col, cr * (0.18 + 0.90 * max(surfLum, 0.08)), ar * uReal);
      col = mix(col, vec3(0.92, 0.97, 1.0), iso * 0.44 * uBelts * uReal);
    }

    if (uGrid > 0.003) {
      float wl = fwidth(lat);
      float gl15 = abs(fract(lat / 15.0 + 0.5) - 0.5) * 15.0;
      float gLat15 = (1.0 - smoothstep(wl * 0.7, wl * 1.7, gl15)) * 0.08;
      float gl30 = abs(fract(lat / 30.0 + 0.5) - 0.5) * 30.0;
      float gLat30 = (1.0 - smoothstep(wl * 0.7, wl * 1.8, gl30)) * 0.15;
      float wo = fwidth(lon);
      float go = abs(fract(lon / 30.0 + 0.5) - 0.5) * 30.0;
      float gLon = (1.0 - smoothstep(wo * 0.7, wo * 1.7, go)) * step(abs(lat), 80.0) * 0.09;
      float eq = 1.0 - smoothstep(wl * 1.0, wl * 2.4, abs(lat));
      col += vec3(0.62, 0.82, 1.0) * max(max(gLat15, gLat30), gLon) * uGrid * (0.45 + 0.55 * dayAmt);
      col += vec3(0.95, 0.76, 0.38) * eq * 0.34 * uGrid * (0.55 + 0.45 * dayAmt);
    }

    float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3 atmo = mix(vec3(1.0, 0.45, 0.2), vec3(0.26, 0.5, 1.0), smoothstep(-0.05, 0.3, ndl));
    col += atmo * fr * 0.40 * smoothstep(-0.18, 0.3, ndl);
    col += vec3(0.13, 0.24, 0.52) * fr * 0.20 * nightAmt;
    col = mix(col, vec3(0.30, 0.52, 1.0) * max(ndl, 0.0), 0.05);
    gl_FragColor = vec4(col * uFade, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Uo=`
  varying vec3 vP;
  void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vP = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }
`,Do=`
  uniform vec3 uCenter; uniform float uRadius; uniform vec3 uSunDir; uniform float uFade;
  varying vec3 vP;
  void main(){
    vec3 V = normalize(vP - cameraPosition);
    vec3 oc = uCenter - cameraPosition;
    float tca = dot(oc, V);
    float b = sqrt(max(dot(oc, oc) - tca * tca, 0.0)) / uRadius;
    vec3 L = normalize(uSunDir);
    vec3 Pn = normalize(cameraPosition + V * tca - uCenter);
    vec3 Ns = normalize(vP - uCenter);
    float mu = dot(b >= 1.0 ? Pn : Ns, L);
    float glow = b >= 1.0 ? exp(-(b - 1.0) / 0.018) : pow(b, 10.0) * 0.44;
    glow *= 1.0 - smoothstep(1.09, 1.118, b);
    float day = smoothstep(-0.28, 0.30, mu);
    vec3 col = mix(vec3(1.0, 0.40, 0.16), vec3(0.20, 0.46, 1.0), smoothstep(-0.12, 0.28, mu)) * day;
    col += vec3(0.10, 0.20, 0.46) * 0.11 * (1.0 - day) * smoothstep(0.94, 1.0, b);
    float fwd = pow(max(dot(V, L), 0.0), 10.0);
    col += vec3(1.0, 0.72, 0.45) * fwd * smoothstep(-0.5, -0.05, mu) * 1.6;
    gl_FragColor = vec4(col * glow * 0.92 * uFade, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Io=`
  attribute vec3 aA; attribute vec3 aB; attribute float aFade; attribute float aSpd;
  uniform vec2 uRes; uniform float uWidth; uniform float uOpacity;
  uniform float uReal; uniform float uSingle;
  varying float vSide; varying float vAlpha; varying vec3 vCol;

  vec3 speedCol(float s){
    float t = clamp(s / 10.0, 0.0, 1.0);
    if (t < 0.25) return mix(vec3(0.20, 0.40, 0.75), vec3(0.30, 0.68, 1.00), t / 0.25);
    if (t < 0.52) return mix(vec3(0.30, 0.68, 1.00), vec3(0.82, 0.94, 1.00), (t - 0.25) / 0.27);
    if (t < 0.78) return mix(vec3(0.82, 0.94, 1.00), vec3(1.00, 0.84, 0.46), (t - 0.52) / 0.26);
    return mix(vec3(1.00, 0.84, 0.46), vec3(1.00, 0.46, 0.31), (t - 0.78) / 0.22);
  }

  void main(){
    vec4 a = projectionMatrix * modelViewMatrix * vec4(aA, 1.0);
    vec4 b = projectionMatrix * modelViewMatrix * vec4(aB, 1.0);
    vec2 sa = a.xy / a.w * uRes * 0.5;
    vec2 sb = b.xy / b.w * uRes * 0.5;
    vec2 d = sb - sa; float len = length(d);
    vec2 n = len > 0.001 ? vec2(-d.y, d.x) / len : vec2(0.0);
    vec4 p = mix(a, b, position.x);
    p.xy += n * position.y * uWidth * 2.0 / uRes * p.w;
    gl_Position = p;
    vSide = position.y;
    vec3 mid = normalize(aA + aB);
    vec3 mv = aA - aB; float ml = length(mv);
    vec3 east = normalize(vec3(mid.z, 0.0, -mid.x) + vec3(0.00001, 0.0, 0.0));
    float z = ml > 0.000001 ? dot(mv / ml, east) : 0.0;
    vec3 cE = mix(vec3(1.0, 0.73, 0.36), vec3(0.78, 0.74, 1.0), smoothstep(0.78, 0.90, abs(mid.y)));
    vec3 cW = vec3(0.36, 0.85, 1.0);
    vec3 cBelt = z < 0.0 ? cE : cW;
    vec3 c3 = mix(vec3(0.93, 0.96, 1.0), cBelt, smoothstep(0.05, 0.48, abs(z)));
    vec3 cIdeal = mix(c3, vec3(0.61, 0.82, 1.0), uSingle);
    vCol = mix(cIdeal, speedCol(aSpd), uReal);
    vAlpha = aFade * uOpacity;
  }
`,Go=`
  varying float vSide; varying float vAlpha; varying vec3 vCol;
  void main(){
    float e = 1.0 - smoothstep(0.40, 1.0, abs(vSide));
    gl_FragColor = vec4(vCol, vAlpha * e);
  }
`,Vo=`
  uniform float uLat0; uniform float uAmp; uniform float uM; uniform float uTime; uniform float uH; uniform float uWid; uniform float uPhase;
  varying float vSide; varying float vLon;
  void main(){
    float lon = position.x;
    float lat = uLat0 + uAmp * (sin(uM * lon - uTime * 0.11 + uPhase) + 0.45 * sin((uM - 2.0) * lon - uTime * 0.05 + 1.7 + uPhase)) + position.y * uWid * 0.5;
    float la = radians(clamp(lat, -89.0, 89.0));
    vec3 p = (1.0 + uH) * vec3(cos(la) * cos(lon), sin(la), -cos(la) * sin(lon));
    vSide = position.y; vLon = lon;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,Ho=`
  uniform vec3 uColor; uniform float uOpacity; uniform float uTime;
  varying float vSide; varying float vLon;
  void main(){
    float q = vLon / 6.28318530718;
    float f1 = fract(q * 9.0 - uTime * 0.16);
    float f2 = fract(q * 14.0 - uTime * 0.23 + 0.37);
    float streak = max(pow(f1, 2.6), 0.7 * pow(f2, 3.2));
    float e = pow(max(1.0 - vSide * vSide, 0.0), 1.4);
    float core = pow(max(1.0 - vSide * vSide, 0.0), 6.0);
    float a = e * (0.16 + 0.70 * streak) + core * 0.25 * streak;
    gl_FragColor = vec4(mix(uColor, vec3(1.0), streak * 0.45), a * uOpacity);
  }
`,_o=`
  attribute float aU; attribute float aV;
  varying float vU; varying float vV;
  void main(){ vU = aU; vV = aV; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,qo=`
  uniform vec3 uColor; uniform float uOpacity; uniform float uTime; uniform float uND;
  varying float vU; varying float vV;
  void main(){
    float f = fract(vU * uND - uTime * 0.55 + 0.34 * abs(vV));
    float chev = smoothstep(0.0, 0.10, f) * (1.0 - smoothstep(0.40, 0.56, f));
    float edge = 1.0 - smoothstep(0.65, 1.0, abs(vV));
    gl_FragColor = vec4(mix(uColor, vec3(1.0), chev * 0.40), (0.20 + 0.80 * chev) * edge * uOpacity);
  }
`,Ko=`
  attribute float aAl; varying float vAl;
  void main(){ vAl = aAl; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Yo=`
  uniform vec3 uColor; uniform float uOpacity; varying float vAl;
  void main(){ gl_FragColor = vec4(uColor, vAl * uOpacity); }
`,Zo=s=>23.44*Math.sin(2*Math.PI*((s-1)*30.44+15-80)/365);function da(s,y,f,v){const A=s*rt,w=y*rt,M=-23.4392911*rt,h=Math.cos(w)*Math.cos(A),C=Math.sin(w),N=-Math.cos(w)*Math.sin(A);return(v||new jt).set(f*h,f*(C*Math.cos(M)-N*Math.sin(M)),f*(C*Math.sin(M)+N*Math.cos(M)))}function Jo(s,y={}){const f={ok:!1,destroy(){}};if(!s)return f;let v;try{v=new Da({canvas:s,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{return f}if(!v||!v.getContext())return f;f.ok=!0;const A=Math.min(window.innerWidth,window.innerHeight)<620||window.matchMedia&&matchMedia("(pointer: coarse)").matches,w=Math.min(window.devicePixelRatio||1,2);v.setPixelRatio(w),v.outputColorSpace=sa,v.toneMapping=Ia,v.toneMappingExposure=1,v.setClearColor(0,1);const M=go(to,{tone:"dark",width:146,right:236,bottom:18}),h=new Ga,C=new Va(27,1,.1,6e3),N=new na,L=new na;h.add(N),h.add(L);const g={winds:1,curtain:1,belts:1,zones:.45,jets:0,grid:1,clouds:.88,om:1,shift:0,real:0,month:3.7,seasonal:0,subsolar:0,rotate:0,speed:1,size:.6,elev:10,stars:1},E=Object.assign({},g),o={om:2.2,shift:3.2,real:2.6,size:3,elev:2.6};let k=18,J=-Math.PI/2-18*rt,l=0,tt=1,V=1,W=!0,T=!1,D=1,Q=1,H=0;const O=[],X=a=>(O.push(a),a),I=a=>(O.push(a),a),st=a=>(O.push(a),a),pt=v.capabilities.getMaxAnisotropy?v.capabilities.getMaxAnisotropy():1;function xt(a,i,d,p=!1){const u=st(new ba(new Uint8Array([a,i,d,255]),1,1,ga));return u.colorSpace=p?sa:Sa,u.needsUpdate=!0,u}let kt=0,gt=0,ee=0;function Nt(a,i,d){if(!a)return;kt++;const p=new Image;p.decoding="async",p.onload=()=>{if(T)return;const u=st(new Ja(p));u.colorSpace=i?sa:Sa,u.wrapS=Qa,u.wrapT=Xa,u.anisotropy=Math.min(8,pt),u.needsUpdate=!0,d(u,p),--kt===0&&(ee=1)},p.onerror=()=>{--kt===0&&(ee=1)},p.src=a}const ht={uPx:{value:w},uFade:{value:1}},G={uGN:{value:new jt},uGC:{value:new jt},uFade:{value:1}};{const a=eo||[],i=a.length/4,d=[],p=[],u=[],b=new jt;for(let _=0;_<i;_++){const q=a[_*4+2];if(A&&q>5.2)continue;da(a[_*4],a[_*4+1],4e3,b),d.push(b.x,b.y,b.z),p.push(q);const Jt=Gt(a[_*4+3],-.4,2);let B,bt,ct;if(Jt<.4){const it=(Jt+.4)/.8;B=.62+(1-.62)*it,bt=.74+(.97-.74)*it,ct=1+(.94-1)*it}else{const it=(Jt-.4)/1.6;B=1,bt=.97+(.62-.97)*it,ct=.94+(.36-.94)*it}u.push(B,bt,ct)}const m=da(192.85948,27.12825,1),x=da(266.405,-28.936,1),S=new jt().crossVectors(m,x);G.uGN.value.copy(m),G.uGC.value.copy(x);const P=A?1800:6e3;let U=7;const j=()=>(U=U*16807%2147483647,U/2147483647);for(let _=0;_<P;_++){const q=j()<.6?(j()-.5)*.5:Math.asin(j()*2-1),Jt=j()*Math.PI*2;b.set(0,0,0).addScaledVector(x,Math.cos(q)*Math.cos(Jt)).addScaledVector(S,Math.cos(q)*Math.sin(Jt)).addScaledVector(m,Math.sin(q)).multiplyScalar(4e3),d.push(b.x,b.y,b.z),p.push(6+j()*2.2);const B=j();u.push(.8+.2*B,.85+.1*B,1-.15*B)}const R=X(new he);R.setAttribute("position",new la(d,3)),R.setAttribute("aMag",new la(p,1)),R.setAttribute("aCol",new la(u,3));const lt=new Ha(R,I(new ce({uniforms:ht,vertexShader:Oo,fragmentShader:Bo,blending:ma,depthTest:!0,depthWrite:!1,transparent:!0})));lt.frustumCulled=!1,lt.renderOrder=-9,h.add(lt);const Dt=new Xt(X(new _e(4500,32,16)),I(new ce({uniforms:G,vertexShader:Fo,fragmentShader:Eo,side:_a,depthTest:!1,depthWrite:!1})));Dt.renderOrder=-10,Dt.frustumCulled=!1,h.add(Dt)}const zt=new Uint8Array(Z*ft*4);for(let a=0;a<Z*ft;a++)zt[a*4]=146,zt[a*4+1]=128,zt[a*4+3]=255;const Vt=st(new ba(zt,Z,ft,ga,qa));Vt.magFilter=xa,Vt.minFilter=xa,Vt.needsUpdate=!0;const Rt=new Float32Array(Z*ft);let z=-1;function Qe(){const a=K.p;for(let i=0;i<ft;i++){const d=i*Z;for(let p=0;p<Z;p++)Rt[d+p]=(a[d+(p+Z-1)%Z]+2*a[d+p]+a[d+(p+1)%Z])*.25}for(let i=0;i<ft;i++){const d=Math.max(0,i-1)*Z,p=i*Z,u=Math.min(ft-1,i+1)*Z;for(let b=0;b<Z;b++){const m=(Rt[d+b]+2*Rt[p+b]+Rt[u+b])*.25,x=Gt((m-940)*2,0,255),S=Math.floor(x),P=Math.round((x-S)*255),U=(p+b)*4;zt[U]=S,zt[U+1]=P,zt[U+3]=255}}Vt.needsUpdate=!0}const ve=38*rt,nt=new jt(Math.sin(ve),0,Math.cos(ve)).normalize(),et={tDay:{value:xt(12,28,56,!0)},tNight:{value:xt(0,0,0,!0)},tAux:{value:xt(0,0,0,!1)},tSlp:{value:Vt},uSunDir:{value:nt},uAxis:{value:new jt(0,1,0)},uTexel:{value:new ya(1.5/4096,1.5/2048)},uCloudShift:{value:0},uClouds:{value:.88},uNight:{value:2.4},uBump:{value:9},uFade:{value:0},uBelts:{value:1},uZones:{value:.45},uGrid:{value:1},uReal:{value:0},uShift:{value:0},uB:{value:[0,30,60,90,90,90,90,90]},uNB:{value:4}},Xe=X(new _e(1,A?96:144,A?48:72)),Ue=new Xt(Xe,I(new ce({uniforms:et,vertexShader:Wo,fragmentShader:$o,transparent:!1,depthTest:!0,depthWrite:!0,extensions:{derivatives:!0}})));Ue.renderOrder=1,N.add(Ue);const me=v.capabilities.maxTextureSize>=4096&&!A;Nt(me?ao:oo,!0,a=>{et.tDay.value=a}),Nt(me?so:no,!0,a=>{et.tNight.value=a}),Nt(me?lo:io,!1,(a,i)=>{et.tAux.value=a,et.uTexel.value.set(1.5/i.width,1.5/i.height)}),kt===0&&(ee=1);const Pe={uCenter:{value:new jt(0,0,0)},uRadius:{value:1},uSunDir:{value:nt},uFade:{value:0}},be=new Xt(X(new _e(1.12,96,48)),I(new ce({uniforms:Pe,vertexShader:Uo,fragmentShader:Do,blending:ma,transparent:!0,depthWrite:!1})));be.renderOrder=2,h.add(be);const Ft=new na,ta=new Xt(X(new _e(.021,18,14)),I(new Ma({color:16769172,toneMapped:!1}))),ae=new Xt(X(new Ka(.032,.046,32)),I(new Ma({color:16765562,transparent:!0,opacity:.78,side:$e,depthWrite:!1,toneMapped:!1})));Ft.add(ta),Ft.add(ae),Ft.renderOrder=7,Ft.visible=!1,h.add(Ft);const Y=y.particles||(A?2600:5200),dt=15,Et=dt-1,ge=.082,Ne=1.0135,de=.52,Ht=new Float32Array(Y),oe=new Float32Array(Y),At=new Float32Array(Y),ze=new Float32Array(Y),_t=new Uint8Array(Y),$=new Float32Array(Y*dt*3),Ot=new Float32Array(Y*dt),yt=new Float32Array(Y*Et*3),Bt=new Float32Array(Y*Et*3),Re=new Float32Array(Y*Et),Mt=new Float32Array(Y*Et),se={uRes:{value:new ya(1,1)},uWidth:{value:1.5*w},uOpacity:{value:1},uReal:{value:0},uSingle:{value:0}},Wt=X(new Ya);Wt.setAttribute("position",new It(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),Wt.setIndex([0,1,2,0,2,3]);const qt=new qe(yt,3),ue=new qe(Bt,3),xe=new qe(Re,1);qt.setUsage(Te),ue.setUsage(Te),xe.setUsage(Te),Wt.setAttribute("aA",qt),Wt.setAttribute("aB",ue),Wt.setAttribute("aSpd",xe),Wt.setAttribute("aFade",new qe(Mt,1)),Wt.instanceCount=Y*Et;const ne=new Xt(Wt,I(new ce({uniforms:se,vertexShader:Io,fragmentShader:Go,transparent:!0,depthWrite:!1,side:$e})));ne.frustumCulled=!1,ne.renderOrder=3,N.add(ne);for(let a=0;a<Et;a++){const i=Math.pow(1-a/Et,1.35)*.92;for(let d=0;d<Y;d++)Mt[a*Y+d]=i}const at=[0,0,0];function vt(a,i,d,p){const u=a*rt,b=i*rt,m=Math.cos(u);p[0]=d*m*Math.cos(b),p[1]=d*ye(u),p[2]=-d*m*Math.sin(b)}function ye(a){return Math.sin(a)}function Fe(a,i){Ht[a]=Math.asin(Math.random()*2-1)*ca,oe[a]=Math.random()*360-180,ze[a]=3.5+Math.random()*6,At[a]=i?Math.random()*ze[a]:0,_t[a]=0,vt(Ht[a],oe[a],Ne,at);const d=a*dt*3,p=a*dt;for(let u=0;u<dt;u++)$[d+u*3]=at[0],$[d+u*3+1]=at[1],$[d+u*3+2]=at[2],Ot[p+u]=4}for(let a=0;a<Y;a++)Fe(a,!0);let le=0;const De=(a,i)=>K.ready()?{u:K.sample(K.u,a,i),v:K.sample(K.v,a,i),p:K.sample(K.p,a,i)}:null,wt={om:1,s:0,t:0,geo:0,p0:0,b:ut.belts(1),wave:.55,ncep:0,ncepSampler:De},Ct={};function Ie(){const a=g.om<.015?0:g.om,i=ut.belts(a);wt.om=a,wt.b=i,wt.s=ut.season(g.month-1),wt.t=H,wt.geo=g.real,wt.p0=g.real>.5?void 0:g.shift,wt.wave=.55*(1-g.real),wt.ncep=K.ready()?g.real:0}function Ge(a){const i=a*g.speed,d=de*i;le+=i;const p=le>=ge;p&&(le=le%ge);for(let u=0;u<Y;u++){const b=u*dt*3,m=u*dt;let x=Ot[m];if(_t[u])p&&(_t[u]++,_t[u]>dt+1&&Fe(u,!1));else{ut.wind(Ht[u],oe[u],wt,Ct),x=Math.hypot(Ct.u,Ct.v);let P=Ht[u]+Ct.v*d;const U=Math.max(.15,Math.cos(Ht[u]*rt));let j=oe[u]+Ct.u*d/U;(P>88.5||P<-88.5)&&(_t[u]=1,P=Gt(P,-88.5,88.5)),j>180?j-=360:j<-180&&(j+=360),Ht[u]=P,oe[u]=j,At[u]+=i,At[u]>ze[u]&&(_t[u]=1)}vt(Ht[u],oe[u],Ne,at),p&&($.copyWithin(b+3,b,b+(dt-1)*3),$[b]=at[0],$[b+1]=at[1],$[b+2]=at[2],Ot.copyWithin(m+1,m,m+dt-1),Ot[m]=x);const S=u*3;yt[S]=at[0],yt[S+1]=at[1],yt[S+2]=at[2]}if(p){for(let u=0;u<Et;u++){const b=u*Y*3,m=u*Y;for(let x=0;x<Y;x++){const S=x*dt*3+u*3,P=b+x*3;Bt[P]=$[S],Bt[P+1]=$[S+1],Bt[P+2]=$[S+2],Re[m+x]=Ot[x*dt+u],u>0&&(yt[P]=$[S-3],yt[P+1]=$[S-2],yt[P+2]=$[S-1])}}qt.clearUpdateRanges(),ue.clearUpdateRanges(),xe.clearUpdateRanges(),ue.needsUpdate=!0,xe.needsUpdate=!0}else qt.clearUpdateRanges(),qt.addUpdateRange(0,Y*3);qt.needsUpdate=!0}const ea=(()=>{const i=new Float32Array(2166),d=[];for(let u=0;u<=360;u++){const b=u/360*Math.PI*2;if(i[u*6]=b,i[u*6+1]=-1,i[u*6+3]=b,i[u*6+4]=1,u<360){const m=u*2;d.push(m,m+1,m+2,m+1,m+3,m+2)}}const p=X(new he);return p.setAttribute("position",new It(i,3)),p.setIndex(d),p})(),Tt=[];for(let a=0;a<8;a++){const i={uLat0:{value:0},uAmp:{value:0},uM:{value:5},uTime:{value:0},uH:{value:.1},uWid:{value:5},uPhase:{value:0},uColor:{value:new ia("#ffffff")},uOpacity:{value:0}},d=new Xt(ea,I(new ce({uniforms:i,vertexShader:Vo,fragmentShader:Ho,transparent:!0,depthWrite:!1,side:$e})));d.frustumCulled=!1,d.renderOrder=4,d.visible=!1,N.add(d),Tt.push({mesh:d,u:i,amp:0,lat:0,h:.1,polar:!1,hemi:1,active:!1})}const mt=88,$t=22,Ut=[];function ot(){const a=(mt+1)*2,i=new Float32Array(a*3),d=new Float32Array(a),p=new Float32Array(a),u=[];for(let _=0;_<=mt;_++)if(p[_*2]=-1,p[_*2+1]=1,_<mt){const q=_*2;u.push(q,q+1,q+2,q+1,q+3,q+2)}const b=X(new he);b.setAttribute("position",new It(i,3).setUsage(Te)),b.setAttribute("aU",new It(d,1).setUsage(Te)),b.setAttribute("aV",new It(p,1)),b.setIndex(u);const m={uColor:{value:new ia},uOpacity:{value:0},uTime:{value:0},uND:{value:10}},x=new Xt(b,I(new ce({uniforms:m,vertexShader:_o,fragmentShader:qo,transparent:!0,depthWrite:!1,side:$e})));x.frustumCulled=!1,x.renderOrder=6;const S=($t+1)*2,P=new Float32Array(S*3),U=new Float32Array(S),j=[];for(let _=0;_<=$t;_++)if(U[_*2]=.32,U[_*2+1]=.03,_<$t){const q=_*2;j.push(q,q+1,q+2,q+1,q+3,q+2)}const R=X(new he);R.setAttribute("position",new It(P,3).setUsage(Te)),R.setAttribute("aAl",new It(U,1)),R.setIndex(j);const lt={uColor:{value:new ia},uOpacity:{value:0}},Dt=new Xt(R,I(new ce({uniforms:lt,vertexShader:Ko,fragmentShader:Yo,transparent:!0,depthWrite:!1,side:$e})));return Dt.frustumCulled=!1,Dt.renderOrder=5,L.add(Dt),L.add(x),{mesh:x,fill:Dt,u:m,fu:lt,pos:i,aU:d,fpos:P,g:b,fg:R}}for(let a=0;a<16;a++)Ut.push(ot());const aa=X(new he),St=180,ie=new Float32Array((St+1)*2*3);{let a=0;for(const i of[-1,1])for(let d=0;d<=St;d++){const p=-90+180*d/St,u=1+.045+.0088*ut.tropo(p)+.018,b=p*rt;ie[a++]=i*u*Math.cos(b),ie[a++]=u*Math.sin(b),ie[a++]=0}aa.setAttribute("position",new It(ie,3))}const Me=I(new Za({color:10471679,transparent:!0,opacity:.28,depthWrite:!1,toneMapped:!1})),Ve=new wa(X(new he().setAttribute("position",new It(ie.subarray(0,(St+1)*3),3))),Me),oa=new wa(X(new he().setAttribute("position",new It(ie.subarray((St+1)*3),3))),Me);L.add(Ve),L.add(oa);const Kt=new Float32Array(mt+1),Yt=new Float32Array(mt+1),fe=new Float32Array(mt+1);function we(a,i,d,p,u,b,m){const x=p>d?1:-1,S=Math.min(2.2,Math.abs(p-d)*.1)*x,P=d+S,U=p-S,j=(P+U)/2,R=U-P,lt=.036,Dt=(lt+u)/2,_=u-lt;for(let B=0;B<=mt;B++){const bt=b*B/mt*Math.PI*2,ct=Math.cos(bt),it=Math.sin(bt),Ce=Math.sign(ct)*Math.pow(Math.abs(ct),.42),He=Math.sign(it)*Math.pow(Math.abs(it),.42),Qt=(j-R/2*Ce)*rt,va=1+Dt+_/2*He;Kt[B]=i*va*Math.cos(Qt),Yt[B]=va*Math.sin(Qt),fe[B]=B===0?0:fe[B-1]+Math.hypot(Kt[B]-Kt[B-1],Yt[B]-Yt[B-1])}const q=.0105,Jt=fe[mt];for(let B=0;B<=mt;B++){const bt=B===0?mt-1:B-1,ct=B===mt?1:B+1;let it=Kt[ct]-Kt[bt],Ce=Yt[ct]-Yt[bt];const He=Math.hypot(it,Ce)||1;it/=He,Ce/=He;const Qt=B*6;a.pos[Qt]=Kt[B]+Ce*q,a.pos[Qt+1]=Yt[B]-it*q,a.pos[Qt+2]=0,a.pos[Qt+3]=Kt[B]-Ce*q,a.pos[Qt+4]=Yt[B]+it*q,a.pos[Qt+5]=0,a.aU[B*2]=a.aU[B*2+1]=fe[B]/Jt}a.g.attributes.position.needsUpdate=!0,a.g.attributes.aU.needsUpdate=!0,a.u.uND.value=Math.max(4,Math.round(Jt/.07)),a.u.uColor.value.set(m),a.fu.uColor.value.set(m);for(let B=0;B<=$t;B++){const bt=(d+(p-d)*B/$t)*rt,ct=B*6,it=1+u+.016;a.fpos[ct]=i*Math.cos(bt),a.fpos[ct+1]=Math.sin(bt),a.fpos[ct+2]=0,a.fpos[ct+3]=i*it*Math.cos(bt),a.fpos[ct+4]=it*Math.sin(bt),a.fpos[ct+5]=0}a.fg.attributes.position.needsUpdate=!0,a.mesh.visible=a.fill.visible=!0}let Ee="";function Zt(a,i){const d=a.length-1;for(let b=0;b<8;b++)et.uB.value[b]=b<=d?a[b]:90;et.uNB.value=d+1;let p=0;for(let b=1;b>=-1;b-=2)for(let m=0;m<d;m++){const x=ut.fromS(a[m],b,i),S=ut.fromS(a[m+1],b,i),P=(x+S)/2,U=.045+.0088*(d===1?13:ut.tropo(P)),j=d===1?"#78beff":ut.cellColor(m);for(let R=-1;R<=1;R+=2)p<Ut.length&&we(Ut[p++],R,x,S,U,m%2===0?1:-1,j)}for(;p<Ut.length;p++)Ut[p].mesh.visible=Ut[p].fill.visible=!1;let u=0;for(let b=1;b>=-1;b-=2)for(let m=1;m<d&&!(u>=Tt.length);m++){const x=Tt[u++],S=m%2===0,P=S?a[m]-Math.min(5,(a[m]-a[m-1])*.18):a[m];x.lat=ut.fromS(P,b,i),x.amp=S?Math.min(6,(a[m]-a[m-1])*.2):1.3,x.h=S?.082:.104,x.polar=S,x.hemi=b,x.u.uLat0.value=x.lat,x.u.uM.value=S?5:6,x.u.uH.value=x.h,x.u.uWid.value=S?5:4.2,x.u.uPhase.value=b>0?.4:2.9,x.u.uColor.value.set(S?ut.COL.jetP:ut.COL.jetS),x.active=!0}for(;u<Tt.length;u++)Tt[u].active=!1,Tt[u].mesh.visible=!1}function Oe(){if(T)return;const a=s.clientWidth||1,i=s.clientHeight||1;a===D&&i===Q||(D=a,Q=i,v.setPixelRatio(w),v.setSize(D,Q,!1),se.uRes.value.set(D*w,Q*w),se.uWidth.value=(A?1.28:1.48)*w,ht.uPx.value=w,C.aspect=D/Q,C.updateProjectionMatrix())}let re=!1,Se=0,ke=0;const Be=a=>{re=!0,Se=a.clientX,ke=a.clientY,k=null;try{s.setPointerCapture(a.pointerId)}catch{}s.classList.add("dragging")},Ae=a=>{if(!re)return;const i=a.clientX-Se,d=a.clientY-ke;Se=a.clientX,ke=a.clientY;const u=1.9/(Gt(g.size*tt,.38,1.25)*Math.min(D,Q));J+=i*u,l=Gt(l+d*u*ca*.85,-52-E.elev,62-E.elev)},pe=()=>{re&&(re=!1,s.classList.remove("dragging"))},We=a=>{a.preventDefault();const i=Math.exp(-a.deltaY*.0011);V=Gt(V*i,.62,1.85)};s.addEventListener("pointerdown",Be),s.addEventListener("pointermove",Ae),s.addEventListener("pointerup",pe),s.addEventListener("pointercancel",pe),s.addEventListener("wheel",We,{passive:!1});const e=new jt(0,1,0),n=new jt,c=new jt;function r(a,i,d,p){return n.set(a,i,d),p&&(c.copy(C.position).normalize(),n.clone().normalize().dot(c)<.14)?{x:0,y:0,vis:!1,facing:0}:(n.project(C),n.z>=1?{x:0,y:0,vis:!1,facing:0}:{x:(n.x*.5+.5)*D,y:(-n.y*.5+.5)*Q,vis:!0})}return f.centralLon=()=>zo((-Math.PI/2-J)*ca),f.projectEarth=(a,i,d=1.012)=>(vt(a,i,d,at),n.set(at[0],at[1],at[2]).applyAxisAngle(e,J),r(n.x,n.y,n.z,!0)),f.projectViewAz=(a,i,d=1.012)=>f.projectEarth(a,f.centralLon()+i,d),f.projectLimb=(a,i=1,d=.05)=>{const b=1+(.045+.0088*((g.om<.08?1:3)===1?13:ut.tropo(a)))+d,m=a*rt;return r(i*b*Math.cos(m),b*Math.sin(m),0,!1)},f.projectSubsolar=(a=1.055)=>r(nt.x*a,nt.y*a,nt.z*a,!0),f.jets=Tt,f.prewarm=()=>{Ie();for(let i=0;i<Y;i++)Fe(i,!0);le=0;const a=g.speed;g.speed=1;for(let i=0;i<22;i++)H+=.085,wt.t=H,Ge(.085);g.speed=a},f.set=a=>{for(const i in a)i==="lon"?(k=a.lon,l=0):i==="zoom"?V=Gt(a.zoom,.62,1.85):i in E&&(E[i]=a[i])},f.snap=()=>{for(const a in E)g[a]=E[a];tt=V,k!==null&&(J=-Math.PI/2-k*rt)},f.setActive=a=>{W=!!a},f.resize=Oe,f.step=(a,i)=>{if(T||!W)return;Oe(),H+=a*(.4+.6*g.speed);for(const j in E){if(j==="month"||j==="speed"){g[j]=E[j];continue}const R=o[j]||4;g[j]+=(E[j]-g[j])*(1-Math.exp(-a*R))}tt+=(V-tt)*(1-Math.exp(-a*7)),gt+=(ee-gt)*(1-Math.exp(-a*3)),K.ready()&&(K.setMonth(g.seasonal>.5?g.month:0),K.version!==z&&(z=K.version,Qe(),i&&i()));const d=g.om<.015?0:g.om,p=ut.belts(d),u=g.shift,b=p.length+"|"+p[1].toFixed(2)+"|"+u.toFixed(2);b!==Ee&&(Ee=b,Zt(p,u)),Ie();const m=Gt(g.size*tt,.36,1.25),x=Gt(g.elev+l,-52,62)*rt,S=m*(Math.min(D,Q)/Math.max(Q,1))*Math.tan(C.fov*.5*rt),P=Math.sqrt(1+S*S)/Math.max(S,.02);if(C.position.set(0,P*Math.sin(x),P*Math.cos(x)),C.lookAt(0,0,0),C.updateProjectionMatrix(),C.updateMatrixWorld(),!re)if(k!==null){const j=-Math.PI/2-k*rt;let R=(j-J)%(Math.PI*2);R>Math.PI?R-=Math.PI*2:R<-Math.PI&&(R+=Math.PI*2),Math.abs(R)<.002?(J=j,k=null):J+=R*(1-Math.exp(-a*3.2))}else g.rotate>.5&&(J+=a*.14);N.rotation.y=J;const U=(g.seasonal>.5?Zo(g.month):0)*rt;if(nt.set(Math.sin(ve)*Math.cos(U),Math.sin(U),Math.cos(ve)*Math.cos(U)).normalize(),Ft.visible=g.subsolar>.05,Ft.visible){Ft.position.copy(nt).multiplyScalar(1.012),ae.lookAt(nt.x*2,nt.y*2,nt.z*2);const j=1+.12*Math.sin(H*3.2);ae.scale.setScalar(j)}et.uCloudShift.value=-H*7e-4%1,et.uClouds.value=g.clouds*gt,et.uBelts.value=g.belts,et.uZones.value=g.zones,et.uGrid.value=g.grid,et.uReal.value=g.real,et.uShift.value=g.shift,et.uFade.value=gt,Pe.uFade.value=gt,ht.uFade.value=g.stars*(.25+.75*gt),G.uFade.value=g.stars*(.35+.65*gt),ne.visible=g.winds>.01,ne.visible&&(se.uOpacity.value=g.winds*gt,se.uReal.value=g.real,se.uSingle.value=Gt(1-d*2.5,0,1),Ge(a));for(let j=0;j<Tt.length;j++){const R=Tt[j];R.mesh.visible=R.active&&g.jets>.01,R.mesh.visible&&(R.u.uOpacity.value=g.jets,R.u.uTime.value=H,R.u.uAmp.value=R.amp)}for(let j=0;j<Ut.length;j++){const R=Ut[j];R.mesh.visible&&(R.u.uOpacity.value=g.curtain,R.fu.uOpacity.value=g.curtain,R.u.uTime.value=H)}Me.opacity=.26*g.curtain,L.visible=g.curtain>.01,v.render(h,C),M.render(v)},f.destroy=()=>{T||(T=!0,s.removeEventListener("pointerdown",Be),s.removeEventListener("pointermove",Ae),s.removeEventListener("pointerup",pe),s.removeEventListener("pointercancel",pe),s.removeEventListener("wheel",We),O.forEach(a=>a.dispose&&a.dispose()),M.mesh.geometry.dispose(),M.mesh.material.map.dispose(),M.mesh.material.dispose(),v.dispose())},Oe(),f}function Qo(){const s=e=>document.querySelector(e),y=(e,n,c)=>Math.max(n,Math.min(c,e)),f=(e,n,c)=>{const r=y((c-e)/(n-e),0,1);return r*r*(3-2*r)},v=(e,n,c)=>Math.exp(-((e-n)*(e-n))/(2*c*c)),A=(e,n,c,r)=>{const a=n-e,i=c/r;return Math.abs(a)<=i?n:e+Math.sign(a)*i},w=(e,n,c)=>e+(n-e)*c,M=(e,n,c)=>[w(e[0],n[0],c),w(e[1],n[1],c),w(e[2],n[2],c)],h=(e,n)=>`rgba(${e.map(Math.round).join(",")},${n})`,C=[255,172,96],N=[110,192,255],L=[235,240,248],g=Math.PI/180,E=s("#stage"),o={ch:0,mode:"globe",scn:"basic",step:4,hotA:!0,day:!0,auto:!1,strength:1,fx:.3,smoke:!0,particles:!0,iso:!0,arrows:!0,plabels:!0,temp:!0,cells:3,field:"ideal",month:3.7,play:!1,winds:!0,curtain:!0,belts:!0,jets:!1,grid:!0,clouds:!0,labels:!0,rotate:!1,speed:1,quiz:null},k={sg:1,amp:1,h:1,D:1,lab:1,dn:1,shift:0},J=s("#c2"),l=J.getContext("2d"),tt=document.createElement("canvas"),V=tt.getContext("2d");let W=0,T=0,D=1;const Q={basic:{k:1,x0:.2,x1:.8,S0:-1,Tb:e=>v(e,.2,.09)-v(e,.8,.09),W:e=>v(e,.2,.07)-v(e,.8,.07),ups:[.2,.8],sgn:()=>o.hotA?1:-1,hn:()=>0,cols:[{x:.2,name:"A"},{x:.8,name:"B"}]},city:{k:2,x0:.2,x1:.8,S0:1,Tb:e=>1.1*v(e,.5,.1)-.55*(v(e,.2,.09)+v(e,.8,.09)),W:e=>v(e,.5,.075)-.5*(v(e,.25,.075)+v(e,.75,.075)),ups:[.5],sgn:()=>1,hn:()=>0,cols:[{x:.2,name:t("郊区")},{x:.5,name:t("市区")},{x:.8,name:t("郊区")}]},sea:{k:1,x0:.22,x1:.78,S0:1,Tb:e=>v(e,.76,.12)-v(e,.24,.12),W:e=>v(e,.72,.09)-v(e,.28,.09),ups:[.28,.72],sgn:()=>o.day?1:-1,hn:e=>.05*f(.5,.58,e),cols:[{x:.24,name:t("海洋")},{x:.76,name:t("陆地")}]},valley:{k:2,x0:.1,x1:.9,S0:-1,Tb:e=>v(e,.16,.1)+v(e,.84,.1)-v(e,.5,.1),W:e=>v(e,.2,.08)+v(e,.8,.08)-2*v(e,.5,.08),ups:[.2,.5,.8],sgn:()=>o.day?1:-1,hn:e=>.95*Math.pow(Math.abs(e-.5)/.5,1.6),cols:[{x:.18,name:t("山坡")},{x:.5,name:t("谷地")},{x:.82,name:t("山坡")}]}},H=()=>Q[o.scn],O=e=>W*(.04+.92*e),X=()=>T*.27,I=()=>T*.8,st=e=>I()-H().hn(y(e,0,1))*T*.34,pt=(e,n)=>{const c=st(e);return c+n*(X()-c)},xt=e=>H().Tb(e)*k.sg*k.D,kt={};function gt(e){if(kt[e])return kt[e];const n=720,c=-.1,r=1.2/n,a=Q[e].W,i=new Float32Array(n+1);for(let p=0;p<n;p++)i[p+1]=i[p]+a(c+(p+.5)*r)*r;let d=0;for(let p=0;p<=n;p++)i[p]-=i[n]*p/n,d=Math.max(d,Math.abs(i[p]));for(let p=0;p<=n;p++)i[p]/=d;return kt[e]={g:i,n,x0:c,dx:r,k:1/d}}function ee(e,n){const c=(n-e.x0)/e.dx;if(c<=0||c>=e.n)return 0;const r=c|0;return e.g[r]+(e.g[r+1]-e.g[r])*(c-r)}function Nt(e,n){const c=gt(o.scn),r=-.9*k.sg*k.amp*o.strength;return[r*Math.PI*Math.cos(Math.PI*n)*ee(c,e)*k.h,-r*Math.sin(Math.PI*n)*H().W(e)*c.k]}const ht=1300,G={x:new Float32Array(ht),z:new Float32Array(ht),life:new Float32Array(ht),px:new Float32Array(ht),py:new Float32Array(ht)};function zt(e){G.x[e]=-.02+Math.random()*1.04,G.z[e]=.02+Math.random()*.96,G.life[e]=2+Math.random()*6,G.px[e]=NaN}function Vt(){for(let e=0;e<ht;e++)zt(e),G.life[e]*=Math.random();V.clearRect(0,0,W,T),z.n=0,z.E=z.R=0}const Rt=600,z={x:new Float32Array(Rt),z:new Float32Array(Rt),done:new Uint8Array(Rt),n:0,head:0,acc:0,E:0,R:0},Qe=Array.from({length:140},()=>[Math.random(),Math.random()*.7,Math.random()*1.3+.3,Math.random()]),ve=Array.from({length:16},(e,n)=>({x:.395+n*.0135,w:.011,h:.06+.13*Math.abs(Math.sin(n*12.9898)*.5+Math.sin(n*3.1)*.5),seed:n})),nt=.14;function et(){const e=E.getBoundingClientRect();D=Math.min(devicePixelRatio,2),W=e.width,T=e.height,J.width=Math.round(W*D),J.height=Math.round(T*D),tt.width=Math.round(W),tt.height=Math.round(T),l.setTransform(D,0,0,D,0,0)}function Xe(e){const n=k.dn,c=M([4,7,14],[16,36,58],n),r=M([10,20,36],[34,66,92],n),a=l.createLinearGradient(0,0,0,I());if(a.addColorStop(0,h(c,1)),a.addColorStop(1,h(r,1)),l.fillStyle=a,l.fillRect(0,0,W,T),n<.99)for(const[m,x,S,P]of Qe)l.fillStyle=`rgba(220,230,255,${(1-n)*(.35+.35*Math.sin(e/900+P*9))})`,l.fillRect(m*W,x*T,S,S);const i=I()-T*.2,d=l.createLinearGradient(0,i,0,I()),p=M([40,52,78],[150,185,205],n);if(d.addColorStop(0,h(p,0)),d.addColorStop(1,h(p,.28)),l.fillStyle=d,l.fillRect(0,i,W,I()-i),o.scn!=="valley"){l.fillStyle=h(M([14,22,34],[58,86,108],n),.55),l.beginPath(),l.moveTo(o.scn==="sea"?O(.52):0,I());for(let m=0;m<=120;m++){const x=(o.scn==="sea"?.52:-.05)+m/120*(o.scn==="sea"?.53:1.1),S=.035+.025*Math.sin(x*13.1+1.3)+.018*Math.sin(x*31.7);l.lineTo(O(x),I()-S*T)}l.lineTo(W,I()),l.closePath(),l.fill()}const u=W*.86,b=T*.15;if(n>.01){const m=l.createRadialGradient(u,b,0,u,b,T*.22);m.addColorStop(0,`rgba(255,220,150,${.55*n})`),m.addColorStop(1,"rgba(255,200,120,0)"),l.fillStyle=m,l.fillRect(u-T*.22,b-T*.22,T*.44,T*.44),l.fillStyle=`rgba(255,236,190,${n})`,l.beginPath(),l.arc(u,b,T*.032,0,7),l.fill()}n<.99&&(l.fillStyle=`rgba(230,236,250,${1-n})`,l.beginPath(),l.arc(u,b,T*.026,0,7),l.fill(),l.fillStyle=h(c,1-n),l.beginPath(),l.arc(u+T*.012,b-T*.008,T*.023,0,7),l.fill())}function Ue(){if(o.temp)for(const e of H().cols){const n=xt(e.x);if(Math.abs(n)<.05)continue;const c=O(e.x),r=st(e.x),a=W*.16,i=n>0?C:N,d=l.createRadialGradient(c,r,0,c,r,a);d.addColorStop(0,h(i,.3*Math.min(1,Math.abs(n)))),d.addColorStop(1,h(i,0)),l.save(),l.translate(c,r),l.scale(1,1.35),l.translate(-c,-r),l.fillStyle=d,l.fillRect(c-a,r-a,2*a,2*a),l.restore()}}function me(e){const n=document.createElement("canvas"),c=320,r=180;n.width=c,n.height=r;const a=n.getContext("2d");let i=11;const d=()=>(i=i*16807%2147483647)/2147483647;for(let b=0;b<40;b++){const m=d()*2-1,x=c/2+m*c*.36,S=(14+d()*26)*(1-Math.abs(m)*.45),P=r*.74-(1-m*m)*r*.46*(.5+.5*d())+S*.3,U=a.createRadialGradient(x,P-S*.35,S*.1,x,P,S);U.addColorStop(0,"rgba(255,255,255,1)"),U.addColorStop(.65,"rgba(255,255,255,.8)"),U.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=U,a.beginPath(),a.arc(x,P,S,0,7),a.fill()}a.globalCompositeOperation="source-atop";const p=a.createLinearGradient(0,r*.15,0,r*.85);p.addColorStop(0,e?"#9aa8c2":"#fffdf6"),p.addColorStop(.55,e?"#6f7d98":"#e4e9f0"),p.addColorStop(1,e?"#3a4560":"#8e9db3"),a.fillStyle=p,a.fillRect(0,0,c,r),a.globalCompositeOperation="destination-out";const u=a.createLinearGradient(0,r*.72,0,r*.84);return u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(1,"rgba(0,0,0,1)"),a.fillStyle=u,a.fillRect(0,r*.72,c,r*.28),n}const Pe=[me(!1),me(!0)],be={};function Ft(e,n){const c=H();for(const r of c.ups){const a=o.scn+r,i=y(Nt(r,.5)[1]/3.2,0,1);be[a]=A(be[a]||0,i,e,2.2);const d=be[a];if(d<.02)continue;const p=1-k.dn,u=o.scn==="valley"&&r===.5,b=u?.5:o.scn==="sea"?.58:.64,m=W*(.12+.09*d)*(u?1.2:1),x=m*.5625,S=O(r)+Math.sin(n/2600+r*9)*W*.004,P=pt(r,b);if(l.save(),l.globalAlpha=.9*d*(1-p),l.drawImage(Pe[0],S-m/2,P-x*.8,m,x),l.globalAlpha=.9*d*p,l.drawImage(Pe[1],S-m/2,P-x*.8,m,x),l.restore(),u&&d>.25){l.strokeStyle=`rgba(170,200,240,${.4*d})`,l.lineWidth=1,l.beginPath();for(let U=0;U<46;U++){const j=S+(U*37.7%1-.5)*m*.7+(U*.618%1-.5)*m*.2,R=st(r)-P-6,lt=(n/650+U*.137)%1*R;l.moveTo(j,P+lt),l.lineTo(j-2,P+lt+9)}l.stroke(),o.plabels&&de(t("夜雨"),S+m*.42,P+x*.25,[150,196,255],d,11)}}}function ta(){if(!o.iso)return;const e=[.16,.38,.62,.84];l.save(),l.setLineDash([7,6]),l.lineWidth=1.3,e.forEach((n,c)=>{l.strokeStyle="rgba(200,222,255,.42)",l.beginPath();for(let r=0;r<=140;r++){const a=-.02+1.04*r/140,i=y(n+xt(a)*(n-.5)*.3*o.strength,.02,.98);r?l.lineTo(O(a),pt(a,i)):l.moveTo(O(a),pt(a,i))}l.stroke(),l.setLineDash([]),l.fillStyle="rgba(200,222,255,.7)",l.font="600 11px JetBrains Mono",l.textBaseline="middle",l.fillText("P"+"₁₂₃₄"[c],O(0)-26,pt(0,n)),l.setLineDash([7,6])}),l.restore()}const ae=[];for(let e=-2;e<=2;e++)for(let n=1;n<=4;n++)ae.push({style:h(e>0?M(L,C,e/2):M(L,N,-e/2),n/4),xy:new Float32Array(ht*4),n:0});function Y(e){V.globalCompositeOperation="destination-out",V.fillStyle="rgba(0,0,0,.13)",V.fillRect(0,0,W,T),V.globalCompositeOperation="lighter",V.lineWidth=1.4;for(const r of ae)r.n=0;const n=k.amp<.05,c=n?.012:.002;for(let r=0;r<ht;r++){const a=G.x[r],i=G.z[r],[d,p]=Nt(a,i),[u,b]=Nt(a+d*nt*e*.5,i+p*nt*e*.5);if(G.x[r]=a+u*nt*e+(Math.random()-.5)*c*e*10,G.z[r]=i+b*nt*e+(Math.random()-.5)*c*e*10,G.life[r]-=e,G.life[r]<=0||G.z[r]<.01||G.z[r]>.99||G.x[r]<-.04||G.x[r]>1.04){zt(r);continue}if(!o.particles){G.px[r]=NaN;continue}const m=O(G.x[r]),x=pt(G.x[r],G.z[r]),S=Math.hypot(u,b)+1e-6,P=y(b/S,-1,1),U=Math.min(1,G.life[r]*2)*(n?.5:.1+.85*Math.pow(Math.min(1,S/2.4),.7))*(1-f(.8,.99,G.z[r])),j=Math.ceil(U*4);if(j>0&&G.px[r]===G.px[r]){const R=ae[(Math.round(P*2)+2)*4+j-1],lt=R.n*4;R.xy[lt]=G.px[r],R.xy[lt+1]=G.py[r],R.xy[lt+2]=m,R.xy[lt+3]=x+(x===G.py[r]&&m===G.px[r]?.8:0),R.n++}G.px[r]=m,G.py[r]=x}for(const r of ae)if(r.n){V.strokeStyle=r.style,V.beginPath();for(let a=0;a<r.n*4;a+=4)V.moveTo(r.xy[a],r.xy[a+1]),V.lineTo(r.xy[a+2],r.xy[a+3]);V.stroke()}if(o.scn==="city"&&o.smoke){for(z.acc+=e*45;z.acc>=1;){z.acc--;const i=z.head;z.head=(z.head+1)%Rt,z.n=Math.min(Rt,z.n+1),z.x[i]=o.fx+(Math.random()-.5)*.006,z.z[i]=.07,z.done[i]=0,z.E++}const r=Math.exp(-e/12);z.E*=r,z.R*=r,V.globalCompositeOperation="source-over",V.fillStyle="rgba(196,188,176,.5)",V.beginPath();const a=H();for(let i=0;i<z.n;i++){let[d,p]=Nt(z.x[i],z.z[i]);(z.x[i]<a.x0||z.x[i]>a.x1)&&(d=(z.x[i]<.5?-1:1)*.06,p=.05),z.x[i]+=d*nt*e+(Math.random()-.5)*.004,z.z[i]=y(z.z[i]+p*nt*e+(Math.random()-.5)*.004,.02,.97),!z.done[i]&&z.x[i]>.43&&z.x[i]<.57&&z.z[i]<.35&&(z.done[i]=1,z.R++);const u=O(z.x[i]),b=pt(z.x[i],z.z[i]);V.moveTo(u+3,b),V.arc(u,b,3,0,7)}V.fill()}V.globalCompositeOperation="source-over"}function dt(){l.beginPath(),l.moveTo(0,T);for(let e=0;e<=200;e++){const n=-.05+1.1*e/200;l.lineTo(O(n),st(n))}l.lineTo(W,T),l.closePath()}function Et(e){const n=o.scn;dt();const c=l.createLinearGradient(0,I()-T*.34,0,T);if(c.addColorStop(0,n==="valley"?"#26352a":"#1c2a20"),c.addColorStop(1,"#070a08"),l.fillStyle=c,l.fill(),n==="sea"){const r=O(.5),a=l.createLinearGradient(0,I(),0,T);a.addColorStop(0,"#16506f"),a.addColorStop(1,"#061522"),l.fillStyle=a,l.fillRect(0,I(),r,T-I()),l.strokeStyle="rgba(160,220,255,.25)",l.lineWidth=1;for(let i=0;i<5;i++){l.beginPath();for(let d=0;d<=r;d+=8){const p=I()+10+i*16+Math.sin(d/30+e/700+i)*2.5;d?l.lineTo(d,p):l.moveTo(d,p)}l.stroke()}}l.lineWidth=3;for(let r=0;r<200;r++){const a=-.05+1.1*r/200,i=-.05+1.1*(r+1)/200,d=o.temp?xt((a+i)/2):0;l.strokeStyle=h(d>0?M([120,140,120],C,Math.min(1,d)):M([120,140,120],N,Math.min(1,-d)),.5+.5*Math.min(1,Math.abs(d))),l.beginPath(),l.moveTo(O(a),st(a)),l.lineTo(O(i),st(i)),l.stroke()}if(n==="city"){for(const p of ve){const u=O(p.x),b=W*.92*p.w,m=T*p.h,x=I();l.fillStyle="#131b26",l.fillRect(u,x-m,b,m),l.strokeStyle="rgba(255,255,255,.06)",l.lineWidth=1,l.strokeRect(u+.5,x-m+.5,b-1,m-1);for(let S=x-m+6;S<x-6;S+=7)for(let P=u+3;P<u+b-3;P+=5)Math.sin(P*7.1+S*3.3+p.seed)>.15&&(l.fillStyle="rgba(255,208,120,.55)",l.fillRect(P,S,2,3))}ge([.04,.08,.12,.16,.25,.29,.33,.67,.71,.75,.84,.88,.92,.96]);const r=O(o.fx),a=I();l.fillStyle="#2a2622",l.fillRect(r-14,a-16,28,16),l.fillRect(r+6,a-34,5,20),l.strokeStyle="rgba(216,178,106,.7)",l.lineWidth=1,l.strokeRect(r-14+.5,a-16+.5,27,15),de(t("工业区"),r,a+16,[216,178,106],1,11);const i=H(),d=X()-16;l.strokeStyle="rgba(243,217,162,.55)",l.setLineDash([4,4]),l.lineWidth=1,l.beginPath(),l.moveTo(O(i.x0),d),l.lineTo(O(i.x1),d),l.moveTo(O(i.x0),d-5),l.lineTo(O(i.x0),d+5),l.moveTo(O(i.x1),d-5),l.lineTo(O(i.x1),d+5),l.stroke(),l.setLineDash([]),l.fillStyle="rgba(243,217,162,.85)",l.font="600 12px serif",l.textAlign="center",l.fillText(t("城市热岛环流范围"),O(.5),d-8),l.textAlign="left"}if(n==="sea"&&(ge([.6,.64,.7,.8,.86,.93]),Ne([.56,.74,.9])),n==="valley"&&(ge([.08,.13,.24,.29,.71,.76,.87,.92]),Ne([.47,.5,.53])),n==="basic")for(const r of H().cols){const a=xt(r.x),i=O(r.x),d=st(r.x);if(o.temp&&a>.1)for(let p=-1;p<=1;p++){l.strokeStyle=`rgba(255,172,96,${.5*a})`,l.lineWidth=1.5,l.beginPath();for(let u=0;u<=16;u++){const b=d-6-u*2,m=i+p*14+Math.sin(u*.8-e/200)*3;u?l.lineTo(m,b):l.moveTo(m,b)}l.stroke()}}}function ge(e){for(const n of e){const c=O(n),r=st(n),a=16+n*97%1*8;l.fillStyle="#1f3a28",l.beginPath(),l.moveTo(c,r-a),l.lineTo(c+6,r-2),l.lineTo(c-6,r-2),l.closePath(),l.fill()}}function Ne(e){for(const n of e){const c=O(n),r=st(n);l.fillStyle="#2b2a2c",l.fillRect(c-7,r-10,14,10),l.fillStyle="#3d2f28",l.beginPath(),l.moveTo(c-9,r-10),l.lineTo(c,r-17),l.lineTo(c+9,r-10),l.closePath(),l.fill(),l.fillStyle=`rgba(255,208,120,${.3+.5*(1-k.dn)})`,l.fillRect(c-2,r-7,4,4)}}function de(e,n,c,r,a,i=12){if(a<.02)return;l.font=`700 ${i}px serif`;const d=l.measureText(e).width+16,p=i+10;l.globalAlpha=a,l.fillStyle="rgba(8,12,18,.82)",l.strokeStyle=h(r,.8),l.lineWidth=1,l.beginPath(),l.roundRect?l.roundRect(n-d/2,c-p/2,d,p,3):l.rect(n-d/2,c-p/2,d,p),l.fill(),l.stroke(),l.fillStyle=h(r,1),l.textAlign="center",l.textBaseline="middle",l.fillText(e,n,c+.5),l.textAlign="left",l.globalAlpha=1}function Ht(){for(const e of H().cols){const n=xt(e.x),c=n>.05,r=n<-.05,a=O(e.x),i=o.scn==="basic"?t("{0} 地{1}",[e.name,c?t(" · 受热"):r?t(" · 冷却"):""]):e.name;if(de(i,a,st(e.x)+22,c?C:r?N:[200,206,214],1,12),!o.plabels||!c&&!r)continue;const d=k.lab*Math.min(1,Math.abs(n)*1.5);de(c?t("低压"):t("高压"),a,pt(e.x,.1),c?[111,182,255]:[255,138,115],d),de(c?t("高压"):t("低压"),a,pt(e.x,.9),c?[255,138,115]:[111,182,255],d)}}function oe(e){if(!o.arrows||k.h<.05||k.amp<.05)return;const n=H(),c=n.x1-n.x0,r=Math.sign(n.S0*k.sg);l.save(),l.globalAlpha=Math.min(k.h,k.amp)*.9*Math.min(1,Math.abs(k.sg)*2);for(let a=0;a<n.k;a++){const i=n.x0+(a+.5)*c/n.k,d=.34*c/n.k,p=.3,u=r*(a%2?-1:1),b=m=>{const x=i+d*Math.cos(m)*u,S=.5+p*Math.sin(m);return[O(x),pt(x,S)]};l.strokeStyle="rgba(255,226,170,.75)",l.lineWidth=2,l.setLineDash([10,8]),l.lineDashOffset=-e/40,l.beginPath();for(let m=0;m<=90;m++){const[x,S]=b(m/90*Math.PI*2);m?l.lineTo(x,S):l.moveTo(x,S)}l.stroke(),l.setLineDash([]);for(const m of[-Math.PI/2,0,Math.PI/2,Math.PI]){const[x,S]=b(m),[P,U]=b(m+.05),j=Math.atan2(U-S,P-x);l.fillStyle="#ffe2aa",l.beginPath(),l.moveTo(x+Math.cos(j)*8,S+Math.sin(j)*8),l.lineTo(x+Math.cos(j+2.5)*8,S+Math.sin(j+2.5)*8),l.lineTo(x+Math.cos(j-2.5)*8,S+Math.sin(j-2.5)*8),l.closePath(),l.fill()}}l.restore()}let At=0;function ze(e,n){const c=H(),r=o.scn==="basic";if(o.auto&&(At+=e,r&&At>4.2&&(At=0,o.step=o.step%4+1,we()),!r&&At>9&&(At=0,o.day=!o.day,we())),k.sg=A(k.sg,c.sgn(),e,1.6),k.amp=A(k.amp,r&&o.step<2?0:1,e,1),k.D=A(k.D,r&&o.step<2?0:1,e,1),k.h=A(k.h,r&&o.step<4?0:1,e,1),k.lab=A(k.lab,r&&o.step<3?0:1,e,.6),k.dn=A(k.dn,(o.scn==="sea"||o.scn==="valley")&&!o.day?0:1,e,1.6),Xe(n),Ue(),ta(),Y(e),l.drawImage(tt,0,0,W,T),Ft(e,n),Et(n),oe(n),Ht(),W>560){const a=Math.min(138,W*.18);fo(l,W-236-a,T-18-a/3.2,a,"light")}o.scn==="city"&&Ie()}const _t=s("#c3"),$=Jo(_t),Ot=e=>23.44*Math.sin(2*Math.PI*((e-1)*30.44+15-80)/365),yt=[t("1 月"),t("2 月"),t("3 月"),t("4 月"),t("5 月"),t("6 月"),t("7 月"),t("8 月"),t("9 月"),t("10 月"),t("11 月"),t("12 月")],Bt=()=>o.ch===8||o.ch===9,Re=e=>yt[Math.floor(e-1)%12],Mt=()=>o.field==="real",se=()=>-Math.cos(2*Math.PI*(o.month-1.5)/12),Wt=()=>o.cells===1?[{lat:0,t:"L",name:t("低压（赤道受热）")},{lat:90,t:"H",name:t("高压（极地冷却）")},{lat:-90,t:"H",name:t("高压（极地冷却）")}]:[{lat:0,t:"L",name:t("赤道低气压带")},{lat:30,t:"H",name:t("副热带高气压带")},{lat:-30,t:"H",name:t("副热带高气压带")},{lat:60,t:"L",name:t("副极地低气压带")},{lat:-60,t:"L",name:t("副极地低气压带")},{lat:90,t:"H",name:t("极地高气压带")},{lat:-90,t:"H",name:t("极地高气压带")}],qt=[[t("亚洲高压"),"H",35,65,70,130,1028],[t("北美高压"),"H",35,60,-125,-95,1022.5],[t("阿留申低压"),"L",40,65,160,-140,1003],[t("冰岛低压"),"L",50,75,-60,0,1003],[t("亚洲低压"),"L",15,40,40,90,1002],[t("北美低压"),"L",25,40,-120,-100,1011],[t("夏威夷高压"),"H",20,45,-170,-120,1025],[t("亚速尔高压"),"H",20,45,-60,0,1025]].map(([e,n,c,r,a,i,d])=>({name:e,t:n,a0:c,a1:r,o0:a,o1:i,th:d,lat:(c+r)/2,lon:(a+i)/2,p:1013,k:0}));function ue(){if(K.ready())for(const e of qt){const n=K.extremum(e.a0,e.a1,e.o0,e.o1,e.t==="H");e.lat=n.lat,e.lon=n.lon,e.p=n.p,e.k=y(((e.t==="H"?n.p-e.th:e.th-n.p)+1)/2,0,1)}}const xe=[[t("东亚冬季风 · 西北风"),38,122,-1],[t("南亚冬季风 · 东北风"),16,84,-1],[t("东亚夏季风 · 东南风"),27,124,1],[t("南亚夏季风 · 西南风"),13,70,1]],ne=s("#labels");let at=[];function vt(e,n,c,r=null){const a=document.createElement("div");a.className="lb "+e,a.innerHTML=`<span>${n}</span>`,ne.appendChild(a);const i={el:a,projectFn:c,alpha:r};return at.push(i),i}function ye(){if(ne.innerHTML="",at=[],!(o.mode!=="globe"||!o.labels||!$.ok)){if(o.belts&&!Mt())for(const e of Wt()){const n=Math.abs(e.lat)>=85;vt((e.t==="H"?"hi":"lo")+(n?" polar":""),e.name,()=>n?$.projectLimb(e.lat>0?84:-84,-1,.03):$.projectViewAz(y(e.lat+k.shift,-82,82),-35,1.015))}if(o.belts&&Mt())for(const e of qt){const n=vt(e.t==="H"?"hi":"lo","",()=>$.projectEarth(e.lat,e.lon,1.015),()=>e.k);n.center=e}if(o.winds&&o.cells===3&&!Mt()){const e=[[15,28,t("东北信风带")],[45,28,t("盛行西风带")],[68,36,t("极地东风带")],[-15,28,t("东南信风带")],[-45,28,t("盛行西风带")],[-68,36,t("极地东风带")]];for(const[n,c,r]of e)vt("wind",r,()=>$.projectViewAz(n+k.shift,c,1.02))}if(o.winds&&Mt()&&o.ch===9)for(const[e,n,c,r]of xe)vt("wind",e,()=>$.projectEarth(n,c,1.02),()=>y(se()*r*2-.4,0,1));if(o.jets&&o.cells===3&&(vt("jet",t("副热带急流"),()=>$.projectViewAz(30+k.shift,4,1.115)),vt("jet",t("极锋急流"),()=>$.projectViewAz(57+k.shift*.6,-6,1.095))),o.curtain&&o.ch!==9){const e=o.cells===1?[[45,"#78beff",t("单圈环流")],[-45,"#78beff",t("单圈环流")]]:[[15,"#ffb347",t("低纬环流")],[45,"#45d6b5",t("中纬环流")],[75,"#7fa8ff",t("高纬环流")],[-15,"#ffb347",t("低纬环流")],[-45,"#45d6b5",t("中纬环流")],[-75,"#7fa8ff",t("高纬环流")]];for(const[n,c,r]of e)vt("cell",`<i style="background:${c}"></i>${r}`,()=>$.projectLimb(n+k.shift,1,.016));vt("cell faint",t("对流层顶"),()=>$.projectLimb(28,-1,.022))}o.ch===8&&(vt("sun",t("太阳直射点"),()=>$.projectSubsolar(1.06)),vt("mark",t("地中海沿岸 38°N"),()=>$.projectViewAz(38,2,1.02)))}}function Fe(){if($.ok)for(const e of at){if(e.center){const c=e.center,r=`${c.name} <b>${c.t==="H"?"H":"L"} ${Math.round(c.p)}</b>`;e.txt!==r&&(e.el.firstChild.innerHTML=e.txt=r)}const n=e.projectFn();e.el.style.opacity=n.vis?e.alpha?e.alpha():1:0,n.vis&&(e.el.style.transform=`translate(${n.x.toFixed(1)}px,${n.y.toFixed(1)}px)`)}}function le(){const e=o.curtain&&o.ch!==9;$.set({om:o.cells===1?0:1,shift:k.shift,real:Mt()&&K.ready()?1:0,winds:o.winds?1:0,curtain:e?1:0,belts:o.belts?o.ch===6?.42:.92:0,zones:o.belts&&!Mt()?o.ch===7?.68:.36:0,jets:o.jets&&o.cells===3?.9:0,grid:o.grid?1:0,clouds:o.clouds?.88:0,rotate:o.rotate?1:0,speed:o.speed,month:o.month,seasonal:Bt()?1:0,subsolar:o.ch===8?1:0})}let De=0;function wt(e){o.play&&(o.month+=e*1.1,o.month>=13&&(o.month-=12),Ee());const n=Bt()?Ot(o.month):0;k.shift+=((o.ch===8&&o.cells===3?n*.3:0)-k.shift)*(1-Math.exp(-e*3)),le(),$.step(e,ue),Fe(),o.ch===8&&ea(),o.ch===9&&(De+=e)>.2&&(De=0,mt())}const Ct=s("#hud");function Ie(){const e=z.E>1?y(z.R/z.E,0,1):0,n=Math.abs(o.fx-.5)*40,c=o.fx>H().x0;Ct.innerHTML=t(`<div class="hh">POLLUTION · 污染扩散</div><div class="kv"><span>工业区距市中心</span><b>{0} km</b>
    <span>位于热岛环流</span><b class="{1}">{2}</b>
    <span>流入市区的污染物</span><b class="{3}">{4}</b></div>
    <div class="bar"><i style="width:{5}%"></i></div>`,[n.toFixed(1),c?"r":"ok",c?t("范围以内"):t("范围以外"),e>.25?"r":e>.08?"g":"ok",o.smoke?(e*100).toFixed(0)+" %":"—",o.smoke?e*100:0])}function Ge(e){const n=e-k.shift;return Math.abs(n-30)<6?[t("副热带高气压带"),t("炎热干燥"),"r"]:n>30&&n<60?[t("盛行西风带"),t("温和多雨"),"ok"]:n<30?[t("东北信风带"),t("干燥"),"g"]:[t("副极地低气压带"),t("多雨"),"ok"]}function ea(){const e=Ot(o.month),n=Math.floor(o.month-1)%12,[c,r,a]=Ge(38);Ct.innerHTML=t(`<div class="hh">SEASON · 季节移动</div><div class="kv"><span>月份</span><b class="g">{0}</b>
    <span>太阳直射点</span><b>{1}° {2}</b>
    <span>气压带风带</span><b>{3}</b>
    <span>地中海沿岸受</span><b class="{4}">{5}</b><span>天气特点</span><b class="{6}">{7}</b></div>`,[yt[n],Math.abs(e).toFixed(1),e>=0?"N":"S",Math.abs(k.shift)<.3?t("接近春秋分位置"):(k.shift>0?t("北移 "):t("南移 "))+Math.abs(k.shift).toFixed(1)+"°",a,c,a,r])}const Tt=(e,n)=>[t("北"),t("东北"),t("东"),t("东南"),t("南"),t("西南"),t("西"),t("西北")][Math.round((Math.atan2(-e,-n)/g+360)%360/45)%8]+t("风");function mt(){if(!K.ready()){Ct.innerHTML=t('<div class="hh">MONSOON · 季风</div><div class="kv"><span>气候资料</span><b>加载中…</b></div>',[]);return}const e=(r,a)=>{const i=K.sample(K.u,r,a),d=K.sample(K.v,r,a);return`${Tt(i,d)} ${Math.hypot(i,d).toFixed(1)} m/s`},n=Ot(o.month),c=K.sample(K.p,48,95);Ct.innerHTML=t(`<div class="hh">MONSOON · 月平均实况</div><div class="kv"><span>月份</span><b class="g">{0}</b>
    <span>太阳直射点</span><b>{1}° {2}</b>
    <span>蒙古高原气压</span><b class="{3}">{4} hPa</b>
    <span>上海 近地面风</span><b>{5}</b>
    <span>孟买 近地面风</span><b>{6}</b></div>`,[Re(o.month),Math.abs(n).toFixed(1),n>=0?"N":"S",c>1016?"r":"ok",c.toFixed(0),e(31,121.5),e(19,72.8)])}function $t(){const e=s("#legend");if(o.mode==="2d")e.innerHTML=t('<div><i style="background:rgb({0})"></i>上升气流（受热）</div><div><i style="background:rgb({1})"></i>下沉气流（冷却）</div><div><i style="background:rgb({2})"></i>水平气流</div>{3}',[C,N,L,o.iso?t('<div><i style="background:repeating-linear-gradient(90deg,rgba(200,222,255,.7) 0 5px,transparent 5px 9px)"></i>等压面 P₁&gt;P₂&gt;P₃&gt;P₄</div>'):""]);else{const n=o.curtain&&o.ch!==9?o.cells===1?`<div><i style="background:#78beff"></i>${t("单圈环流")}</div>`:`<div><i style="background:#ffb347"></i>${t("低纬环流")}</div><div><i style="background:#45d6b5"></i>${t("中纬环流")}</div><div><i style="background:#7fa8ff"></i>${t("高纬环流")}</div>`:"",c=o.jets&&o.cells===3?`<div><i style="background:linear-gradient(90deg,#ffd89a,#bfe3ff)"></i>${t("高空急流")}</div>`:"";e.innerHTML=(Mt()?t('<div><i style="background:linear-gradient(90deg,#3366bf,#4dadff,#d1f0ff,#ffd675,#ff7550)"></i>近地面风速 0 → 10 m/s</div><div><i class="band" style="background:#ff6b57"></i>高压（海平面气压）</div><div><i class="band" style="background:#4fa3ff"></i>低压</div><div><i style="background:rgba(255,255,255,.75);height:1px"></i>等压线 · 间隔 4 hPa</div>',[]):(o.cells===3?t('<div><i style="background:#ffb85a"></i>信风带</div><div><i style="background:#5ad8ff"></i>盛行西风带</div><div><i style="background:#c6bdff"></i>极地东风带</div>',[]):t('<div><i style="background:#9cd1ff"></i>近地面气流</div>',[]))+t('<div><i class="band" style="background:#ff6b57"></i>高气压带</div><div><i class="band" style="background:#4fa3ff"></i>低气压带</div>',[]))+n+c+(Mt()?t('<div class="src">NCEP/NCAR 再分析 1991–2020 · {0}</div>',[Bt()?t("月平均"):t("年平均")]):"")}}const Ut={play:'<svg viewBox="0 0 14 14"><path d="M3.5 2.5l8 4.5-8 4.5z"/></svg>',pause:'<svg viewBox="0 0 14 14"><path d="M4 2.5v9M10 2.5v9"/></svg>',swap:'<svg viewBox="0 0 14 14"><path d="M2 5h10l-3-3M12 9H2l3 3"/></svg>',arrow:'<svg viewBox="0 0 14 14"><path d="M2 7h10M8 3l4 4-4 4"/></svg>',rot:'<svg viewBox="0 0 14 14"><path d="M12 7a5 5 0 1 1-1.5-3.6"/><path d="M11 1v3H8"/></svg>'},ot=(e,n,c="",r=!1,a="")=>`<button class="btn ${a}${r?" on":""}" data-act="${e}">${Ut[c]||""}${n}</button>`,aa=()=>{const e=o.hotA?"A":"B",n=o.hotA?"B":"A";return[[t("受热均匀"),t("地面各处受热均匀时，同一高度上的气压处处相等，<b>等压面与地面平行</b>，空气没有明显的流动（粒子只做微小的随机运动）。")],[t("垂直运动"),t("{0} 地受热，近地面空气<b>膨胀上升</b>；{1} 地冷却，空气<b>收缩下沉</b>。热力环流首先表现为空气的垂直运动，等压面开始弯曲。",[e,n])],[t("形成气压差"),t("{0} 地近地面空气上升流失，形成<b>低压</b>；高空空气堆积，形成<b>高压</b>。{1} 地正好相反。于是<b>同一水平面</b>上出现了气压差。",[e,n])],[t("水平运动"),t("空气从高压流向低压：近地面由 {0} 吹向 {1}，高空由 {2} 流向 {3}，与垂直运动连成一个闭合的<b>热力环流</b>。",[n,e,e,n])]]},St=[{t:t("大气运动总览"),en:"Overview",mode:"globe",cells:3,lon:18,elev:11,size:.64,body:()=>t(`
      <p class="lead">大气运动的根本能量来自太阳辐射。地表<b>冷热不均</b>引起空气的垂直运动和同一水平面上的气压差，形成<b>热力环流</b>；在全球尺度上，再叠加<b>地球自转</b>的影响，就形成了三圈环流和七个气压带、六个风带。</p>
      <div class="sec">两个模块</div>
      <div class="cards">
        <button class="card" data-act="go:1"><em>01–04</em><b>热力环流</b><span>原理四步拆解、城市热岛、海陆风、山谷风——二维剖面上的粒子流动。</span></button>
        <button class="card" data-act="go:5"><em>05–09</em><b>全球大气环流</b><span>单圈与三圈环流、气压带和风带、季节移动，以及基于 NCEP 真实资料的海陆分布与季风。</span></button>
      </div>
      <div class="sec">操作</div>
      <ul class="pts"><li>三维地球可<b>拖动旋转</b>、滚轮缩放；地球边缘的光环是经向环流剖面，始终朝向你。</li><li>键盘 <b>← →</b> 切换章节，<b>F</b> 全屏，适合投屏讲解。</li></ul>`,[])},{t:t("热力环流原理"),en:"Thermal circulation",mode:"2d",scn:"basic",enter(){o.step=1},body:()=>{const e=aa();return t(`
      <p class="lead">热力环流是由地面<b>冷热不均</b>而形成的空气环流，是大气运动最简单的形式。按步骤看它是怎样形成的：</p>
      <div class="steps">{0}</div>
      <div class="stext">{1}</div>
      <div class="acts" style="margin-top:12px">{2}{3}</div>
      <div class="sec">规律</div>
      <div class="rule" data-k="RULE"><p>热 → 上升 → 近地面低压、高空高压<br>冷 → 下沉 → 近地面高压、高空低压</p></div>
      <ul class="pts">
        <li>等压面<b>高压处上凸、低压处下凹</b>。</li>
        <li>同一地点，<b>近地面与高空</b>的气压性质相反。</li>
        <li>水平方向上，空气总是由<b>高压流向低压</b>。</li>
        <li>垂直方向上，<b>近地面气压总是高于高空</b>——"高压""低压"是与同一水平面比较而言。</li>
      </ul>`,[e.map((n,c)=>`<button data-act="step:${c+1}" class="${o.step===c+1?"on":o.step>c+1?"done":""}"><i>0${c+1}</i>${n[0]}</button>`).join(""),e[o.step-1][1],ot("auto",o.auto?t("暂停演示"):t("自动演示"),o.auto?"pause":"play",o.auto),ot("swapHot",t("交换冷热"),"swap")])}},{t:t("城市热岛环流"),en:"Urban heat island",mode:"2d",scn:"city",body:()=>t(`
      <p class="lead">城市人口、工业集中，生产生活释放大量<b>废热</b>，水泥、沥青路面吸热多、绿地少，市区气温高于郊区，形成<b>城市热岛</b>。市区空气上升、郊区空气下沉，近地面风从<b>郊区吹向市区</b>。</p>
      <div class="rule" data-k="PATTERN"><p>近地面：郊区 → 市区<small>高空：市区 → 郊区；市区上升，郊区下沉。</small></p></div>
      <div class="sec">工业区布局实验</div>
      <div class="rng"><label>工业区位置</label><input type="range" id="fxR" min="0.02" max="0.46" step="0.005" value="{0}"><output id="fxO">{1} km</output></div>
      <div class="acts">{2}{3}{4}</div>
      <div class="note">把工业区放在热岛环流的<b>下沉区以内</b>，污染物会随近地面风流入市区；布局在<b>下沉距离之外</b>，污染物就不会回流市区。左下角实时统计流入市区的污染物比例。</div>
      <div class="sec">应用</div>
      <ul class="pts"><li>大气污染较重的工业应布局在<b>热岛环流之外</b>。</li><li>城市绿地宜布置在<b>环流内部、下沉区附近</b>，净化流向市区的空气。</li><li>增加绿地、水面，使用浅色屋顶，可以减弱热岛效应。</li></ul>`,[o.fx,(Math.abs(o.fx-.5)*40).toFixed(1),ot("smoke",o.smoke?t("停止排放"):t("排放污染物"),"play",o.smoke),ot("fx:.3",t("放在环流内"),"arrow"),ot("fx:.08",t("放在环流外"),"arrow")])},{t:t("海陆风"),en:"Sea & land breeze",mode:"2d",scn:"sea",body:()=>t(`
      <p class="lead">陆地比热容小，<b>升温、降温都比海洋快</b>。白天陆地气温高、近地面形成低压，风从海洋吹向陆地——<b>海风</b>；夜晚陆地降温快，气压比海洋高，风从陆地吹向海洋——<b>陆风</b>。</p>
      <div class="seg" style="margin-bottom:10px"><button data-act="day:1" class="{0}">白天 · 海风</button><button data-act="day:0" class="{1}">夜晚 · 陆风</button></div>
      <div class="acts">{2}</div>
      <div class="rule" data-k="MNEMONIC" style="margin-top:16px"><p>白天海风 · 夜晚陆风<small>近地面风总是从较冷（高压）的一侧吹向较热（低压）的一侧。</small></p></div>
      <ul class="pts"><li>海风使滨海地区夏季白天<b>较为凉爽</b>、空气湿润。</li><li>传统渔民“借陆风清晨出海、借海风傍晚归航”。</li></ul>`,[o.day?"on":"",o.day?"":"on",ot("auto",o.auto?t("停止循环"):t("昼夜自动循环"),o.auto?"pause":"play",o.auto)])},{t:t("山谷风"),en:"Mountain & valley breeze",mode:"2d",scn:"valley",body:()=>t(`
      <p class="lead">白天山坡增温快，坡面上方空气比同高度谷地上空暖，空气沿山坡上升，谷底空气补充——<b>谷风</b>；夜晚山坡降温快，冷空气沿坡下滑流入谷底——<b>山风</b>。</p>
      <div class="seg" style="margin-bottom:10px"><button data-act="day:1" class="{0}">白天 · 谷风</button><button data-act="day:0" class="{1}">夜晚 · 山风</button></div>
      <div class="acts">{2}</div>
      <div class="rule" data-k="MNEMONIC" style="margin-top:16px"><p>白天谷风 · 夜晚山风</p></div>
      <ul class="pts">
        <li>夜晚谷底暖湿空气被冷空气抬升，易成云致雨，山区多<b>夜雨</b>。</li>
        <li>冷空气在谷底堆积易形成<b>逆温</b>，污染物不易扩散——谷地不宜布局大气污染严重的工业。</li>
      </ul>`,[o.day?"on":"",o.day?"":"on",ot("auto",o.auto?t("停止循环"):t("昼夜自动循环"),o.auto?"pause":"play",o.auto)])},{t:t("单圈环流"),en:"Single-cell model",mode:"globe",cells:1,lon:18,elev:6,size:.64,body:()=>t(`
      <p class="lead">先做两个假设：<b>地表均匀</b>、<b>地球不自转</b>。赤道受热最多，空气膨胀上升，高空流向两极；两极冷却，空气收缩下沉，近地面由两极流回赤道。南北半球<b>各形成一个</b>闭合的热力环流。</p>
      <div class="rule" data-k="MODEL"><p>赤道：受热 → 上升 → 近地面低压<br>极地：冷却 → 下沉 → 近地面高压</p></div>
      <ul class="pts"><li>观察地球边缘的剖面：粒子在赤道上升、在两极下沉。</li><li>近地面气流沿经线<b>由极地直接吹向赤道</b>，没有东西向的偏转。</li><li>实际上地球在自转，这种单圈环流并不存在——见下一节。</li></ul>
      <div class="acts" style="margin-top:14px">{0}</div>`,[ot("go:6",t("加入地球自转"),"arrow",!1,"pri")])},{t:t("三圈环流"),en:"Three-cell model",mode:"globe",cells:3,lon:18,elev:7,size:.64,body:()=>t(`
      <p class="lead">地球自转产生<b>地转偏向力</b>（北半球向右、南半球向左）。赤道上空流向极地的气流，在约 <b>30°</b> 附近已偏转成西风，空气堆积下沉，单圈环流被分割成<b>三个环流圈</b>。</p>
      <ul class="pts">
        <li><b>低纬环流</b>：赤道上升 → 高空流向 30° → 下沉 → 近地面流回赤道。</li>
        <li><b>中纬环流</b>：30° 下沉的气流一部分流向高纬，在 60° 附近与极地冷空气相遇、被抬升。</li>
        <li><b>高纬环流</b>：极地冷却下沉 → 近地面流向 60° → 上升 → 高空流回极地。</li>
      </ul>
      <div class="note">近地面的气流在地转偏向力作用下偏转：低纬吹<b>信风</b>，中纬吹<b>西风</b>，高纬吹<b>极地东风</b>——看地球表面粒子的方向。</div>
      <div class="acts" style="margin-top:14px">{0}</div>`,[ot("cells",o.cells===3?t("关闭地球自转（对比单圈）"):t("恢复地球自转"),"swap",o.cells===1)])},{t:t("气压带与风带"),en:"Pressure & wind belts",mode:"globe",cells:3,lon:18,elev:12,size:.65,body:()=>t(`
      <p class="lead">三圈环流在近地面形成<b>七个气压带</b>、<b>六个风带</b>，高低压相间分布，风带夹在气压带之间。</p>
      <div class="sec">气压带</div>
      <table class="belt">
        <tr><td><i class="dot" style="background:#4fa3ff"></i>赤道低气压带</td><td>受热上升</td><td>0°｜热力</td></tr>
        <tr><td><i class="dot" style="background:#ff6b57"></i>副热带高气压带</td><td>气流堆积下沉</td><td>30°｜动力</td></tr>
        <tr><td><i class="dot" style="background:#4fa3ff"></i>副极地低气压带</td><td>冷暖气流相遇抬升</td><td>60°｜动力</td></tr>
        <tr><td><i class="dot" style="background:#ff6b57"></i>极地高气压带</td><td>冷却下沉</td><td>90°｜热力</td></tr>
      </table>
      <div class="sec">风带</div>
      <table class="belt">
        <tr><td><i class="dot" style="background:#ffb85a"></i>信风带</td><td>北半球东北风，南半球东南风</td><td>0–30°</td></tr>
        <tr><td><i class="dot" style="background:#5ad8ff"></i>盛行西风带</td><td>北半球西南风，南半球西北风</td><td>30–60°</td></tr>
        <tr><td><i class="dot" style="background:#c6bdff"></i>极地东风带</td><td>北半球东北风，南半球东南风</td><td>60–90°</td></tr>
      </table>
      <div class="rule" data-k="MNEMONIC" style="margin-top:16px"><p>赤低 · 副高 · 副低 · 极高<small>风从高压吹向低压，再按“北右南左”偏转。</small></p></div>`,[])},{t:t("季节移动"),en:"Seasonal shift",mode:"globe",cells:3,lon:18,elev:14,size:.65,body:()=>t(`
      <p class="lead">气压带和风带随<b>太阳直射点</b>的移动而移动：就北半球而言，大致<b>夏季北移、冬季南移</b>，移动幅度约 5～10 个纬度。</p>
      <div class="rng"><label>月份</label><input type="range" id="monR" min="1" max="12.99" step="0.01" value="{0}"><output id="monO">{1}</output></div>
      <div class="acts">{2}{3}{4}</div>
      <div class="sec">对气候的影响</div>
      <ul class="pts">
        <li><b>地中海气候</b>（约 30°–40° 大陆西岸）：夏季受<b>副热带高气压带</b>控制，炎热干燥；冬季受<b>西风带</b>控制，温和多雨。看左下角 38°N 的实时判断。</li>
        <li><b>热带草原气候</b>：赤道低气压带与信风带交替控制，干湿季分明。</li>
      </ul>`,[o.month,yt[Math.floor(o.month-1)%12],ot("play",o.play?t("暂停"):t("播放一年"),o.play?"pause":"play",o.play),ot("mon:1.5",t("1 月"),""),ot("mon:7.5",t("7 月"),"")])},{t:t("海陆分布与季风"),en:"Land–sea contrast & monsoon",mode:"globe",cells:3,field:"real",lon:98,elev:21,size:.68,enter(){o.month=1.5},body:()=>t(`
      <p class="lead">真实的地球表面海陆相间。陆地<b>冬冷夏热</b>、海洋冬暖夏凉，气压带被切断成一个个<b>高、低压中心</b>，季风也由此产生。地球上显示的是 NCEP 再分析资料 <b>1991–2020 年</b>的月平均近地面风和海平面气压。</p>
      <div class="rng"><label>月份</label><input type="range" id="monR" min="1" max="12.99" step="0.01" value="{0}"><output id="monO">{1}</output></div>
      <div class="acts">{2}{3}{4}</div>
      <div class="sec">1 月 · 北半球冬季</div>
      <ul class="pts"><li>亚欧大陆冷却，形成强大的<b>亚洲高压</b>（蒙古—西伯利亚高压），把<b>副极地低气压带</b>切断，只在海洋上保留<b>阿留申低压</b>和<b>冰岛低压</b>。</li><li>我国东部吹<b>西北季风</b>，寒冷干燥；南亚吹<b>东北季风</b>。</li></ul>
      <div class="sec">7 月 · 北半球夏季</div>
      <ul class="pts"><li>亚欧大陆受热，形成<b>亚洲低压</b>（印度低压），把<b>副热带高气压带</b>切断，只在海洋上保留<b>夏威夷高压</b>和<b>亚速尔高压</b>。</li><li>我国东部吹<b>东南季风</b>，高温多雨；南亚吹<b>西南季风</b>——南半球的东南信风越过赤道后向右偏转而成。</li></ul>
      <div class="rule" data-k="COMPARE"><p>东亚季风：海陆热力性质差异<small>南亚季风：海陆热力性质差异 + 气压带、风带的季节移动</small></p></div>
      <div class="note">在右下“显示设置”里切回<b>理想模型</b>对比：真实大气中，只有海洋广阔的南半球，气压带才大致呈带状分布。</div>`,[o.month,Re(o.month),ot("mon:1.5",t("1 月"),""),ot("mon:7.5",t("7 月"),""),ot("play",o.play?t("暂停"):t("播放一年"),o.play?"pause":"play",o.play)])},{t:t("随堂检测"),en:"Quiz",mode:"globe",cells:3,lon:18,elev:11,size:.64,enter(){Ve()},body:()=>oa()}],ie=[[t("热力环流中，近地面受热地区形成："),[t("低压"),t("高压"),t("与周围相等"),t("无法判断")],t("受热空气膨胀上升，近地面空气减少，形成低压。")],[t("某地近地面为高压，其上空为："),[t("低压"),t("高压"),t("与近地面相同"),t("无气压")],t("同一地点近地面与高空的气压性质相反。")],[t("下列关于气压的说法，正确的是："),[t("同一地点近地面气压总是高于高空"),t("近地面低压处的气压一定低于其上空的高压"),t("等压面上凸处为低压"),t("空气总是由低压流向高压")],t("气压随高度升高而降低，所谓高压、低压是与同一水平面比较。")],[t("白天滨海地区近地面的风向是："),[t("由海洋吹向陆地"),t("由陆地吹向海洋"),t("沿海岸线吹"),t("静风")],t("白天陆地升温快、形成低压，吹海风。")],[t("夜晚山谷中盛行："),[t("山风，冷空气沿山坡下滑"),t("谷风，空气沿山坡上升"),t("海风"),t("信风")],t("夜晚山坡降温快，冷空气沿坡下滑。")],[t("城市热岛环流中，近地面风向是："),[t("由郊区吹向市区"),t("由市区吹向郊区"),t("始终由北向南"),t("没有固定方向")],t("市区气温高、近地面低压，郊区空气流入市区。")],[t("北半球 0°～30° 近地面的风带是："),[t("东北信风带"),t("东南信风带"),t("盛行西风带"),t("极地东风带")],t("由副热带高压吹向赤道低压，北半球向右偏成东北风。")],[t("副热带高气压带的成因是："),[t("动力因素：高空气流堆积下沉"),t("热力因素：地面冷却"),t("地形抬升"),t("海陆热力差异")],t("赤道上空流向极地的气流在 30° 附近偏转、堆积下沉。")],[t("7 月份，全球气压带、风带总体："),[t("向北移动"),t("向南移动"),t("位置不变"),t("向东移动")],t("北半球夏季太阳直射点北移，气压带风带随之北移。")],[t("南半球盛行西风的风向是："),[t("西北风"),t("西南风"),t("东南风"),t("东北风")],t("由副热带高压吹向副极地低压（向南），南半球向左偏成西北风。")],[t("1 月份，切断北半球副极地低气压带的是："),[t("亚洲高压（蒙古—西伯利亚高压）"),t("亚洲低压（印度低压）"),t("夏威夷高压"),t("阿留申低压")],t("冬季亚欧大陆冷却形成高压，副极地低气压带只在海洋上保留阿留申低压和冰岛低压。")],[t("我国东部地区夏季盛行："),[t("东南季风"),t("西北季风"),t("东北信风"),t("盛行西风")],t("夏季亚洲大陆形成低压，风从太平洋上的高压吹向大陆。")],[t("南亚夏季西南季风的直接来源是："),[t("南半球东南信风越过赤道后右偏"),t("北半球东北信风增强"),t("盛行西风带南移"),t("亚洲高压向南扩展")],t("气压带风带北移，东南信风越过赤道，受北半球地转偏向力影响右偏成西南风。")]],Me=e=>{for(let n=e.length-1;n>0;n--){const c=Math.random()*(n+1)|0;[e[n],e[c]]=[e[c],e[n]]}return e};function Ve(){o.quiz={list:Me(ie.map(([e,n,c])=>({q:e,ans:n[0],opts:Me(n.slice()),why:c}))),i:0,score:0,picked:null}}function oa(){const e=o.quiz;if(!e)return"";if(e.i>=e.list.length){const r=e.score/e.list.length;return`<div class="score"><b>${e.score}/${e.list.length}</b><span>${r===1?t("全对！大气环流已经掌握得很扎实。"):r>=.6?t("不错，回看错题对应的章节巩固一下。"):t("建议从“热力环流原理”开始再复习一遍。")}</span></div>
      <div class="acts">${ot("quizRestart",t("再测一次"),"rot",!1,"pri")}</div>`}const n=e.list[e.i],c=e.picked!=null;return t(`<div class="qcard"><div class="qn">QUESTION {0} / {1} · 得分 {2}</div>
    <h3>{3}</h3>
    <div class="opts">{4}</div>
    {5}
  </div>
  <div class="acts" style="margin-top:14px">{6}</div>`,[String(e.i+1).padStart(2,"0"),String(e.list.length).padStart(2,"0"),e.score,n.q,n.opts.map((r,a)=>`<button class="opt ${c&&r===n.ans?"ok":""} ${c&&a===e.picked&&r!==n.ans?"bad":""}" data-act="ans:${a}" ${c?"disabled":""}>${r}</button>`).join(""),c?`<div class="fb"><b class="${n.opts[e.picked]===n.ans?"ok":"bad"}">${n.opts[e.picked]===n.ans?t("回答正确"):t("答案：")+n.ans}</b> —— ${n.why}</div>`:"",c?ot("quizNext",e.i+1<e.list.length?t("下一题"):t("查看成绩"),"arrow",!1,"pri"):""])}const Kt=[["particles",t("粒子")],["iso",t("等压面")],["arrows",t("环流箭头")],["plabels",t("气压标注")],["temp",t("温度着色")]],Yt=[["winds",t("地面风")],["curtain",t("环流剖面")],["belts",t("气压带")],["jets",t("高空急流")],["grid",t("经纬网")],["clouds",t("云层")],["labels",t("标注")],["rotate",t("自动旋转")]];function fe(){const e=o.mode==="2d";s("#viewBody").innerHTML=(e?"":t('<div class="seg" style="margin-bottom:10px"><button data-f="ideal" class="{0}">理想模型</button><button data-f="real" class="{1}">真实气候 · NCEP</button></div>',[o.field==="ideal"?"on":"",o.field==="real"?"on":""]))+`<div class="rng"><label>${e?t("冷热差异"):t("流速")}</label><input type="range" id="kR" min="0.3" max="1.8" step="0.05" value="${e?o.strength:o.speed}"><output id="kO">${(e?o.strength:o.speed).toFixed(2)}×</output></div>
    <div class="tgs">${(e?Kt:Yt).map(([n,c])=>`<button class="tg${o[n]?" on":""}" data-k="${n}">${c}</button>`).join("")}</div>`}function we(){const e=St[o.ch];s("#lesson").innerHTML=`<div class="lh"><span class="no">${String(o.ch).padStart(2,"0")}</span><div><h2>${e.t}</h2><em>${e.en}</em></div></div>`+e.body();const n=s("#fxR");n&&(n.oninput=()=>{o.fx=+n.value,s("#fxO").textContent=(Math.abs(o.fx-.5)*40).toFixed(1)+" km",z.E=z.R=0});const c=s("#monR");c&&(c.oninput=()=>{o.month=+c.value,o.play=!1,Ee()})}function Ee(){const e=s("#monR");e&&document.activeElement!==e&&(e.value=o.month);const n=s("#monO");n&&(n.textContent=yt[Math.floor(o.month-1)%12])}function Zt(e,n=!1){e=y(e,0,St.length-1);const c=St[e],r=o.mode,a=o.scn;o.ch=e,o.mode=c.mode,o.auto=!1,o.play=!1,o.quiz=null,At=0,c.mode==="2d"?(o.scn=c.scn,o.day=!0,o.scn!=="basic"&&(o.step=4),$.setActive(!1)):(o.cells=c.cells,o.field=c.field||"ideal",$.setActive(!0),$.set({lon:c.lon??18,elev:c.elev??11,size:c.size??.64,zoom:1})),e===8&&(o.month=7.5),o.labels=e!==10,c.enter&&c.enter(),J.style.display=o.mode==="2d"?"block":"none",_t.style.display=o.mode==="globe"?"block":"none",o.mode==="2d"&&(a!==o.scn||r!=="2d")&&(et(),Vt()),Oe(n||r!=="globe"),Ct.classList.toggle("on",o.mode==="2d"&&o.scn==="city"||Bt()),fe(),we(),$t(),ye(),ke(),document.querySelectorAll(".ni").forEach(d=>d.classList.toggle("on",+d.dataset.i===e)),document.querySelectorAll("#prog i").forEach((d,p)=>{d.className=p<e?"on":p===e?"cur":""});const i=s("#chapter");i.querySelector(".n").innerHTML=`CHAPTER ${String(e).padStart(2,"0")} <span>/ ${String(St.length-1).padStart(2,"0")}</span>`,i.querySelector("h1").textContent=c.t,i.querySelector("p").textContent=c.en,i.classList.remove("anim"),i.offsetWidth,i.classList.add("anim"),s("#lesson").scrollTop=0,history.replaceState(null,"","#"+e)}function Oe(e){if(o.mode==="2d"){const n=H(),c=o.scn==="basic";k.sg=n.sgn(),k.amp=k.D=c&&o.step<2?0:1,k.h=c&&o.step<4?0:1,k.lab=c&&o.step<3?0:1,k.dn=(o.scn==="sea"||o.scn==="valley")&&!o.day?0:1;for(let r=0;r<90;r++)Y(1/30)}else $.ok&&(k.shift=o.ch===8&&o.cells===3?Ot(o.month)*.3:0,le(),e&&$.snap(),$.prewarm())}s("#lesson").addEventListener("click",e=>{const n=e.target.closest("[data-act]");if(!n)return;const[c,r]=n.dataset.act.split(":");switch(c){case"go":Zt(+r);return;case"step":o.step=+r,o.auto=!1;break;case"auto":o.auto=!o.auto,At=0;break;case"swapHot":o.hotA=!o.hotA;break;case"smoke":o.smoke=!o.smoke,z.E=z.R=0;break;case"fx":o.fx=+r,z.E=z.R=0;break;case"day":o.day=r==="1",o.auto=!1;break;case"cells":o.cells=o.cells===3?1:3,$t(),ye();break;case"play":o.play=!o.play;break;case"mon":o.month=+r,o.play=!1;break;case"ans":{const a=o.quiz;if(a.picked!=null)return;a.picked=+r,a.list[a.i].opts[a.picked]===a.list[a.i].ans&&a.score++;break}case"quizNext":o.quiz.i++,o.quiz.picked=null;break;case"quizRestart":Ve();break}we()}),s("#viewBody").addEventListener("click",e=>{const n=e.target.closest("[data-f]");if(n){o.field=n.dataset.f,fe(),ye(),$t();return}const c=e.target.closest(".tg");c&&(o[c.dataset.k]=!o[c.dataset.k],c.classList.toggle("on",o[c.dataset.k]),o.mode==="globe"&&ye(),$t())}),s("#viewBody").addEventListener("input",e=>{if(e.target.id!=="kR")return;const n=+e.target.value;o.mode==="2d"?o.strength=n:o.speed=n,s("#kO").textContent=n.toFixed(2)+"×"}),s("#nav").innerHTML=t('<div class="navh">THERMAL · 热力环流</div>')+St.map((e,n)=>(n===5?t('<div class="navh">GLOBAL · 全球大气环流</div>'):n===10?t('<div class="navh">REVIEW · 复习</div>'):"")+`<button class="ni" data-i="${n}"><em>${String(n).padStart(2,"0")}</em><b>${e.t}</b><small>${e.en}</small></button>`).join("")+t('<div class="navf"><kbd>←</kbd> <kbd>→</kbd> 切换章节<br><kbd>F</kbd> 全屏</div>'),s("#nav").addEventListener("click",e=>{const n=e.target.closest(".ni");n&&Zt(+n.dataset.i)}),s("#prog").innerHTML=St.map(()=>"<i></i>").join(""),s("#bPrev").onclick=()=>Zt(o.ch-1),s("#bNext").onclick=()=>Zt(o.ch+1);const re=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});s("#bFull").onclick=re,Ua(s,"#bClassroom");const Se=e=>{e.target.tagName!=="INPUT"&&(e.key==="ArrowRight"?Zt(o.ch+1):e.key==="ArrowLeft"?Zt(o.ch-1):(e.key==="f"||e.key==="F")&&re())};addEventListener("keydown",Se);function ke(){const e=E.getBoundingClientRect();e.width&&($.resize(),o.mode==="2d"&&(Math.round(e.width)!==Math.round(W)||Math.round(e.height)!==Math.round(T))&&(et(),Vt()))}const Be=new ResizeObserver(ke);Be.observe(E);let Ae=0,pe=performance.now();function We(e){Ae=requestAnimationFrame(We);const n=y((e-pe)/1e3,0,.05);pe=e,o.mode==="2d"?ze(n,e):wt(n)}K.load().then(e=>{e&&o.mode==="globe"&&Mt()&&(K.setMonth(Bt()?o.month:0),ue(),$.prewarm())}),et(),Vt();{const e=parseInt(location.hash.slice(1),10);Zt(isNaN(e)?0:e,!0)}return Ae=requestAnimationFrame(We),()=>{cancelAnimationFrame(Ae),Be.disconnect(),removeEventListener("keydown",Se),$.destroy()}}function ss(){return Ba.useLayoutEffect(()=>(document.title=t("大气环流粒子课堂"),Qo()),[]),F.jsx(F.Fragment,{children:F.jsxs("div",{id:"app",children:[F.jsxs("header",{id:"top",children:[F.jsx("a",{className:"back",href:Wa("/"),children:"← WEDULAB"}),F.jsxs("div",{className:"brand",children:[F.jsxs("svg",{viewBox:"0 0 32 32",fill:"none",children:[F.jsx("circle",{cx:"16",cy:"16",r:"11",stroke:"#d8b26a",strokeOpacity:".35"}),F.jsx("path",{d:"M6 16c3-6 7-6 10 0s7 6 10 0",stroke:"#d8b26a",strokeWidth:"1.5"}),F.jsx("path",{d:"M8 10c2.5-2.5 5.5-2.5 8 0M16 22c2.5 2.5 5.5 2.5 8 0",stroke:"#72c4ff",strokeWidth:"1.2"})]}),F.jsxs("div",{children:[F.jsxs("b",{children:["ATMOS",F.jsx("i",{children:"·FLOW"})]}),F.jsx("span",{children:t("大气环流 · 粒子动画演示")})]})]}),F.jsx("div",{className:"prog",id:"prog"}),F.jsx($a,{}),F.jsxs("div",{className:"tbtns",children:[F.jsx("button",{className:"tb",id:"bPrev",title:t("上一节 (←)"),children:F.jsx("svg",{viewBox:"0 0 16 16",children:F.jsx("path",{d:"M10 3L5 8l5 5"})})}),F.jsx("button",{className:"tb",id:"bNext",title:t("下一节 (→)"),children:F.jsx("svg",{viewBox:"0 0 16 16",children:F.jsx("path",{d:"M6 3l5 5-5 5"})})}),F.jsxs("button",{className:"tb",id:"bClassroom",title:t("课堂模式：放大舞台与讲解文字，收起课题列表"),children:[F.jsxs("svg",{viewBox:"0 0 16 16",children:[F.jsx("rect",{x:"2",y:"2.5",width:"12",height:"8",rx:"1"}),F.jsx("path",{d:"M6 13.5h4M8 10.5v3"})]}),t("大屏")]}),F.jsx("button",{className:"tb",id:"bFull",title:t("全屏 (F)"),children:F.jsx("svg",{viewBox:"0 0 16 16",children:F.jsx("path",{d:"M2 6V2h4M14 6V2h-4M2 10v4h4M14 10v4h-4"})})})]})]}),F.jsx("nav",{id:"nav"}),F.jsxs("main",{id:"stage",children:[F.jsx("canvas",{id:"c2"}),F.jsx("canvas",{id:"c3"}),F.jsx("div",{id:"labels"}),F.jsxs("div",{id:"chapter",children:[F.jsx("div",{className:"n"}),F.jsx("h1",{}),F.jsx("p",{})]}),F.jsx("div",{id:"hud"}),F.jsx("div",{id:"legend"})]}),F.jsxs("aside",{id:"panel",children:[F.jsx("div",{id:"lesson"}),F.jsxs("div",{id:"view",children:[F.jsx("div",{className:"vh",children:t("VIEW · 显示设置")}),F.jsx("div",{id:"viewBody"})]})]})]})})}export{ss as default};
