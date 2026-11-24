// WeduLab 实验组件源码 · Page-B2uCIVQN
// 由 _work/decrypt_all.py 从加密构建产物还原，原样保留；@@WLB@@ 已替换为本地 site 相对路径。
/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{t as a,r as M,j as t,_ as Ys,a as Xs}from"../../../../site/assets/index-Ch3WoReZ.js";import{L as Qs}from"../../../../site/assets/LanguageSwitcher-C48tRXL7.js";import{W as Zs,x as zt,J as wt,e as La,S as Ea,a6 as Js,ap as va,aG as Ya,aq as $t,k as ya,bR as en,aj as At,al as ga,p as tn,o as pt,am as Lt,a as J,bP as Xa,V as Ge,M as kt,d as an,bS as sn,at as nn,ai as on,z as Pa,aH as Fa,L as rn,bH as ln,aD as cn,aF as un,bT as dn,Q as ks,an as hn,ao as mn,a9 as Qa,a7 as wa,a8 as fn,C as pn,R as xn}from"../../../../site/assets/three.module-LqKx5YLA.js";import{A as vn}from"../../../../site/assets/atmo-D1pZUpj4.js";import{T as Zt,l as Wt,E as yn,b as gn,r as wn,g as bn,a as Za,s as Mn,t as Ja,M as Sn}from"../../../../site/assets/earthAssets-CQ3fHsLX.js";import{i as jn}from"../../../../site/assets/classroom-DZbhOgYV.js";import{g as kn,f as Cn}from"../../../../site/assets/feature-CP2KbRLs.js";import{g as Tn}from"../../../../site/assets/mercator-pLcHVXhI.js";import"../../../../site/assets/quality-Cr2yAoWJ.js";import"../../../../site/assets/water-DJZa_PVA.js";import"../../../../site/assets/stars-DmUb6hIv.js";import"../../../../site/assets/index-BFjl4aSk.js";const Nn=vn.replace("vec3 atmoDens(float h) {","vec3 atmoDens(float h) { h = max(h, 0.0);"),Rn=`
out vec2 vUv;
void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Cs=`
#define PI 3.14159265358979
#define TAU 6.28318530717959
const float PRK = 6371.0;
const float CBOT = 0.15;
const float CTOP = 17.0;
const float LN_MAX = ${Math.log(3e3).toFixed(6)};
uniform sampler2D uMacro, uMacroB;
uniform float uMacroMix;
uniform vec4 uStorm;   // rin0 (km), tan(tilt), eye clarity E, hemisphere sign s
uniform vec4 uStorm2;  // Rm (km), wall top (km), V max (m/s), organisation
uniform vec4 uHol;     // Holland B, Δp/ρ (m²/s²), Rm (km), surface reduction G
uniform float uPat;    // pattern rotation (rad)
uniform float uLand;   // 0 sea … 1 decaying over land

vec2 raySph(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd), c = dot(ro, ro) - r * r, d = b * b - c;
  if (d < 0.0) return vec2(1e9, -1e9);
  d = sqrt(d);
  return vec2(-b - d, -b + d);
}
// Great-circle radius from the storm centre (km), azimuth (ccw from east), height (km), and azimuthal-equidistant
// plane coordinates (east, north) in km.
void locate(vec3 p, out float r, out float th, out float h, out vec2 xy) {
  h = length(p) - PRK;
  float q = length(p.xz);
  r = PRK * atan(q, p.y);
  th = atan(-p.z, p.x);
  xy = vec2(p.x, -p.z) * (r / max(q, 1e-5));
}
vec4 macroAt(float r, float th) {
  vec2 uv = vec2((th - uStorm.w * uPat) / TAU, log(max(r, 1.0)) / LN_MAX);
  vec4 a = textureLod(uMacro, uv, 0.0);
  if (uMacroMix <= 0.0) return a;
  return mix(a, textureLod(uMacroB, uv, 0.0), uMacroMix);
}
float hollandWind(float r) {
  if (uStorm2.z <= 0.0) return 0.0;
  float x = pow(uHol.z / max(r, 0.3), uHol.x);
  return uHol.w * sqrt(max(0.0, uHol.y * uHol.x * x * exp(-x)));
}
// Inner edge of the eyewall at height h; it flares outwards near the top (the "stadium").
float wallInner(float h, float th) {
  float a = th - uStorm.w * uPat * 2.2;
  float wob = 1.0 + 0.032 * sin(3.0 * a + 1.7) + 0.02 * sin(5.0 * a + 0.4) + 0.011 * sin(9.0 * a + 2.9);
  float hh = max(h, 0.0);
  return (uStorm.x + hh * uStorm.y + 2.2 * smoothstep(11.0, 16.5, hh)) * wob;
}
`,An=`
precision highp float;
precision highp sampler3D;
${Cs}
in vec2 vUv;
layout(location = 0) out vec4 oCloud;
layout(location = 1) out vec4 oDepth;
uniform sampler3D uShape, uDetail;
uniform sampler2D uBlue;
uniform vec3 uCamPos;
uniform mat3 uCamRot;
uniform vec2 uTanHalf;
uniform vec2 uRes;
uniform vec3 uSun, uSunCol, uSkyAmb, uGroundAmb;
uniform vec4 uAdv;     // advection spin A, spin B (storm seconds), weight of B, dual-phase flag
uniform float uFrame, uTime, uSigma, uDetailFar, uMaxDist, uFarNoise, uPixAng, uLightScale, uRelief;
uniform vec2 uJit;
uniform int uSteps, uLightSteps;

float sat(float x) { return clamp(x, 0.0, 1.0); }
float remap(float v, float a, float b, float c, float d) { return c + (v - a) / max(b - a, 1e-4) * (d - c); }
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float omega(float r) {
  float x = r / uStorm2.x;
  float v = uStorm2.z * (x < 1.0 ? x : inversesqrt(x));
  return v / (max(r, 0.5) * 1000.0);
}
float HG(float mu, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1e-4, 1.0 + g2 - 2.0 * g * mu), 1.5));
}

// Set by density(): how much of the sample is cirrus shield, and the shield-top geometry, for the relief shading.
float gCanW = 0.0, gCanTop = 0.0, gH = 0.0, gLb = 0.0;
vec2 gXa = vec2(0.0);
// Height of the cirrus shield top at plane point xa: broad lumps (42 km), domain-warped mid bumps (~20 km, warping
// hides the texture tiling) and fine striations along the anticyclonic outflow spiral. The striations are sampled in
// polar coordinates with a whole number of repeats round the circle, so they wrap without a seam.
float shieldTop(vec2 xa, float h, float lb) {
  float nL = textureLod(uShape, vec3(xa.x, 5.1, xa.y) / 42.0, max(lb + 1.6, 0.0)).r;
  vec2 w = xa / 21.0 + (nL - 0.5) * 1.3;
  float nC = textureLod(uShape, vec3(w.x, 3.7, w.y), max(lb + 2.6, 0.0)).r;
  float r = length(xa) + 1e-3;
  float psi = atan(xa.y, xa.x) + uStorm.w * log(r / 250.0) * 1.43;
  float nS = textureLod(uShape, vec3(psi * (40.0 / TAU), log(r) * 1.7, 0.31 + nL * 0.4), max(lb + 2.0, 0.0)).r;
  float edgeR = smoothstep(uStorm.x * 2.0, uStorm.x * 6.0, r);
  return 13.4 + 1.5 * (nL - 0.5) * 2.0 + 1.8 * (nC - 0.5) + 1.3 * (nS - 0.5) * edgeR;
}
// full: erosion by the fine shape and detail noise. Returns density 0..1; rain medium density in rainD.
float density(vec3 p, float t, bool full, out float rainD, out float topOut) {
  rainD = 0.0;
  topOut = 0.0;
  float r, th, h; vec2 xy;
  locate(p, r, th, h, xy);
  if (h > CTOP || h < 0.0 || r > 2950.0) return 0.0;
  vec4 m = macroAt(r, th);
  float cov = m.r, top = m.g * 18.0, canopy = m.b, rain = m.a;
  topOut = top;
  float w = omega(r) * uStorm.w;
  vec2 xa = rot(xy, -w * uAdv.x);
  // explicit LOD from the pixel footprint (implicit derivatives are undefined inside the divergent march loop)
  float lb = log2(max(t * uPixAng, 1e-4));
  float lodL = max(lb + 1.6, 0.0), lodS = max(lb + 3.9, 0.0), lodD = max(lb + 4.07, 0.0);
  // large lumps, tile ~42 km: wall bulges, cluster texture seen from far away
  vec3 qL = vec3(xa.x, h * 0.9 + uTime * 0.004, xa.y) / 42.0;
  float nL = textureLod(uShape, qL, lodL).r;
  if (uAdv.w > 0.5) {
    vec2 xb = rot(xy, -w * uAdv.y);
    nL = mix(nL, textureLod(uShape, vec3(xb.x, h * 0.9 + uTime * 0.004, xb.y) / 42.0 + 0.37, lodL).r, uAdv.z);
  }
  // fine billows (only near the camera): also used to make the eyewall face cauliflower-like
  float nearW = 1.0 - smoothstep(uFarNoise * 0.6, uFarNoise, t);
  float nS = 0.5;
  if (nearW > 0.0) {
    vec3 q = vec3(xa.x, h * 1.25 + uTime * 0.01, xa.y) / 8.5;
    nS = mix(0.5, textureLod(uShape, q, lodS).r, nearW);
  }
  // eyewall: analytic inner edge, displaced by big lumps (km) and billows, with faint ledges
  float rin = wallInner(h, th);
  float edge = r - rin + (nL - 0.5) * 7.0 + (nS - 0.5) * 3.2 + 0.45 * sin(h * 1.9 + th * 3.0 + nL * 4.0);
  float wallM = smoothstep(-1.2, 2.6, edge);
  float E = uStorm.z;
  // low stratocumulus over the eye floor (~40 % cover), broken by both noises
  // low stratocumulus over the eye floor: thin and soft-edged (a hard threshold here turns into a stair-stepped
  // seam once the low-resolution cloud buffer is upsampled)
  float eyeLow = (1.0 - smoothstep(0.7, 1.9, h)) * smoothstep(0.5, 0.95, nL * 0.5 + nS * 0.5) * 0.32;
  float fill = (1.0 - E);
  float covE = max(eyeLow, fill * cov);
  float covEff = mix(covE, cov, wallM);
  float topE = mix(fill < 0.5 ? 2.0 : top * fill + 2.0 * (1.0 - fill), top, wallM);
  float base = mix(0.35, 1.1, 1.0 - cov) * (0.8 + 0.4 * nL);
  if (wallM < 0.5 && fill < 0.5) base = 0.55;
  float span = max(topE - base, 0.5);
  float hp = smoothstep(base, base + 0.5, h) * (1.0 - smoothstep(topE - 0.3 * span - 0.4, topE, h));
  float d = covEff * hp;
  // outflow canopy (cirrus shield / CDO top): kept separate from the convective cloud so the erosion below never
  // punches holes in it; it gets relief instead (lumpy top, overshooting turrets round the eyewall) that the sun
  // shadows, which is what makes a satellite image of a super typhoon read as 3D
  float turret = smoothstep(0.55, 0.85, nL) * smoothstep(rin + 40.0, rin + 4.0, r) * cov;
  // relief on the cirrus shield: the low sun turns it into the satellite-photo texture
  float canTop = (canopy > 0.02 && uRelief > 0.5 ? shieldTop(xa, h, lb) : 13.4 + 1.6 * (nL - 0.5) * 2.0) + 2.2 * turret;
  float canBase = 10.6 + 1.2 * nL;
  float canD = canopy * smoothstep(canBase, canBase + 1.0, h) * (1.0 - smoothstep(canTop - 1.0, canTop, h)) * smoothstep(-2.0, 3.0, edge);
  if (d <= 0.004 && canD <= 0.004) {
    rainD = rain * (1.0 - smoothstep(base, base + 1.2, h)) * smoothstep(-3.0, 8.0, edge) * (0.45 + 0.9 * nL) * (1.0 + 0.6 * smoothstep(1.2, 0.0, h)) * 0.75;
    return 0.0;
  }
  // erosion: billowy shape noise near, large-scale lumps far; very far, a 170 km octave hides the 42 km tiling
  float n = mix(nL, nS * 0.75 + nL * 0.25, nearW);
  float farW = smoothstep(150.0, 500.0, t);
  if (farW > 0.0) {
    float nXL = textureLod(uShape, vec3(xa.x, h * 0.5, xa.y) / 170.0 + 0.21, max(lb - 0.4, 0.0)).r;
    n = mix(n, mix(nL * 0.45 + nXL * 0.55, 1.0, 0.3), farW);
    d = mix(d, d * (0.85 + 0.3 * nXL), farW);
  }
  d = sat(remap(n, 1.0 - d, 1.0, 0.0, 1.0));
  if (full && d > 0.0 && t < uDetailFar) {
    vec3 qd = vec3(xa.x, h * 1.4 - uTime * 0.02, xa.y) / 1.9;
    float dn = textureLod(uDetail, qd, lodD).r;
    // fluffier at the top and along the eye face, wispier in the canopy
    float k = mix(0.28, 0.5, smoothstep(0.6, 1.0, wallM) * (1.0 - smoothstep(0.0, 4.0, edge)));
    float fade = 1.0 - smoothstep(uDetailFar * 0.5, uDetailFar, t);
    d = sat(remap(d, dn * k * fade, 1.0, 0.0, 1.0));
  }
  rainD = rain * (1.0 - smoothstep(base, base + 1.2, h)) * smoothstep(-3.0, 8.0, edge) * (0.45 + 0.9 * nL) * (1.0 + 0.6 * smoothstep(1.2, 0.0, h)) * 0.75;
  // canopy: gentle modulation only (thin veils at the feathered edge come from the macro map)
  float canN = mix(nL, n, nearW * 0.6);
  canD *= 0.45 + 0.55 * smoothstep(0.2, 0.75, canN);
  gCanW = canD > d ? canopy * (1.0 - turret) : 0.0;
  gCanTop = canTop - 2.2 * turret;
  gH = h;
  gXa = xa;
  gLb = lb;
  d = max(d, canD);
  return d * mix(1.0, 0.55, uLand * (1.0 - smoothstep(0.0, 0.6, nL)));
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0 + uJit;
  vec3 rd = normalize(uCamRot * vec3(ndc.x * uTanHalf.x, ndc.y * uTanHalf.y, -1.0));
  vec3 ro = uCamPos;
  float camH = length(ro) - PRK;
  // march interval inside the cloud shell, before the ocean
  vec2 tTop = raySph(ro, rd, PRK + CTOP);
  vec2 tGnd = raySph(ro, rd, PRK + CBOT);
  float t0 = max(tTop.x, 0.0), t1 = tTop.y;
  if (camH > CTOP && tTop.x < 0.0) t1 = -1.0;
  if (tGnd.x > 0.0) t1 = min(t1, tGnd.x);
  t1 = min(t1, t0 + uMaxDist);
  float blue = texture(uBlue, gl_FragCoord.xy / 64.0).r;
  float jit = fract(blue + uFrame * 0.618034);
  vec3 col = vec3(0.0);
  float T = 1.0, dSum = 0.0, wSum = 0.0;
  if (t1 > t0) {
    float shellPath = t1 - t0;
    // step plan: fine near the camera / the shell entry, growing geometrically; from space spread over the shell
    float dt0 = camH < CTOP ? 0.11 : clamp(shellPath / float(uSteps) * 0.45, 0.12, 2.5);
    float kGrow = camH < CTOP ? 0.032 : 0.02;
    float t = t0 + dt0 * jit;
    float mu = dot(rd, uSun);
    float phase0 = mix(HG(mu, 0.8), HG(mu, -0.3), 0.45);
    float phase1 = mix(HG(mu, 0.4), HG(mu, -0.15), 0.45);
    float phase2 = mix(HG(mu, 0.2), HG(mu, -0.07), 0.45);
    bool wasEmpty = true;
    float dtPrev = dt0;
#ifdef SHELL
    // T4: a handful of concentric shells instead of a march
    for (int i = 0; i < 12; i++) {
      float hl = 0.8 + float(i) * 1.3;
      vec2 ts = raySph(ro, rd, PRK + hl);
      float tl = camH > hl ? ts.x : ts.y;
      if (tl < 0.0 || tl > t1 + 30.0) continue;
      vec3 p = ro + rd * tl;
      float rainD, top;
      float dn = density(p, tl, false, rainD, top);
      float sig = dn * uSigma * 1.3 / max(abs(dot(rd, normalize(p))), 0.15);
      float h = length(p) - PRK;
      float od = max(0.0, top - h) * dn * uSigma * 0.5;
      vec3 S = uSunCol * exp(-od) * phase0 * 1.6 + uSkyAmb * (0.5 + 0.5 * h / 16.0);
      float Ts = exp(-sig);
      col += T * S * (1.0 - Ts);
      dSum += tl * T * (1.0 - Ts); wSum += T * (1.0 - Ts);
      T *= Ts;
    }
#else
    for (int i = 0; i < 96; i++) {
      if (i >= uSteps || t > t1 || T < 0.02) break;
      vec3 p = ro + rd * t;
      float rainD, top;
      float dn = density(p, t, true, rainD, top);
      float rel = camH < CTOP ? t : t - t0;
      float dt = clamp(dt0 + rel * kGrow, dt0, camH < CTOP ? 4.0 : 6.0);
      if (dn > 0.003) {
        if (wasEmpty && dtPrev > dt0 * 2.5) { t -= dtPrev * 0.5; wasEmpty = false; continue; }
        wasEmpty = false;
        float h = length(p) - PRK;
        // sunlight: short geometric march towards the sun, then the cloud column as a cheap tail
        float od = 0.0, ds = 0.22 * uLightScale, dsum = 0.0;
        for (int j = 0; j < 6; j++) {
          if (j >= uLightSteps) break;
          vec3 lp = p + uSun * (dsum + ds * 0.5);
          float rr, tt;
          od += density(lp, t, false, rr, tt) * ds;
          dsum += ds;
          ds *= 2.1;
        }
        float sinE = max(dot(normalize(p), uSun), 0.12);
        float hReach = h + dsum * sinE;
        float r, th, hh; vec2 xy;
        locate(p, r, th, hh, xy);
        float covHere = macroAt(r, th).r;
        od += max(0.0, top - hReach) / sinE * covHere * (uLightSteps > 0 ? 0.25 : 0.55);
        od *= uSigma;
        // relief shading of the cirrus shield top (a bump map on the heightfield): slopes facing the sun brighten,
        // lee slopes darken. The march alone cannot resolve 1–2 km bumps from orbit; this costs two fetches.
        float relief = 1.0;
        if (uRelief > 0.5 && gCanW > 0.3 && h > gCanTop - 1.6 && camH > 30.0) {
          vec2 sunH = normalize(vec2(uSun.x, -uSun.z) + 1e-5);
          float tanE = uSun.y / max(length(uSun.xz), 1e-3);
          float dl = 2.5 + 0.004 * t;
          float f = (shieldTop(gXa + sunH * dl, gH, gLb) - gCanTop) / dl;
          float rel = (1.0 - f / max(tanE, 0.15)) * inversesqrt(1.0 + f * f);
          relief = mix(1.0, clamp(rel, 0.12, 1.9), gCanW * smoothstep(gCanTop - 1.6, gCanTop - 0.6, h));
        }
        vec3 sun = uSunCol * (exp(-od) * phase0 * relief + 0.5 * exp(-od * 0.25) * phase1 * mix(1.0, relief, 0.7) + 0.25 * exp(-od * 0.0625) * phase2);
        // powder: dark creases where the cloud is thin towards the viewer but thick towards the sun
        sun *= 0.55 + 0.45 * (1.0 - exp(-dn * uSigma * 1.6));
        // ambient: open sky above the eye face (the wall leans outwards), otherwise attenuated by the cloud above
        float rinTop = wallInner(15.0, th);
        float roof = smoothstep(rinTop - 3.0, rinTop + 3.0, r);
        float above = max(0.0, top - h) * roof;
        vec3 amb = uSkyAmb * exp(-above * covHere * 0.35) * (0.6 + 0.4 * smoothstep(0.0, 14.0, h)) + uGroundAmb * exp(-h * 0.25);
        // crevices of the eye face get less sky; the base of the wall is darkened by rain and thick stratiform cloud
        float wallIn = clamp(r - wallInner(h, th), 0.0, 8.0);
        amb *= mix(1.0, 0.45, smoothstep(0.0, 4.0, wallIn));
        float baseDark = mix(0.5, 1.0, smoothstep(1.0, 6.5, h));
        sun *= baseDark;
        amb *= baseDark;
        float sig = dn * uSigma;
        float Ts = exp(-sig * dt);
        vec3 S = sun + amb;
        col += T * S * (1.0 - Ts);
        dSum += t * T * (1.0 - Ts); wSum += T * (1.0 - Ts);
        T *= Ts;
      } else {
        if (rainD > 0.01) {
          // rain shafts under the cloud base: grey, lit mostly by what leaks through the deck
          float sig = rainD * 0.28;
          float Ts = exp(-sig * dt);
          vec3 S = uSkyAmb * 0.42 + uSunCol * 0.006;
          col += T * S * (1.0 - Ts);
          T *= Ts;
        }
        // skip empty space: faster where the macro map is empty, sphere-trace inside a clear eye
        float r, th, h; vec2 xy;
        locate(p, r, th, h, xy);
        float skip = dt * (wasEmpty ? 1.8 : 1.3);
        if (uStorm.z > 0.9 && h > 2.6) {
          float rin = wallInner(h, th);
          if (r < rin - 4.0) skip = max(skip, (rin - 4.0 - r) * 0.8);
        }
        if (macroAt(r, th).r + macroAt(r, th).b < 0.02) skip = max(skip, dt * 3.0);
        dt = skip;
        wasEmpty = true;
      }
      dtPrev = dt;
      t += dt;
    }
#endif
  }
  // empty rays keep where they ended (the sea, or the top of the cloud shell) so the composite can tell which cloud
  // texels lie behind a full-resolution sea point
  float depth = wSum > 1e-4 ? dSum / wSum : (t1 > t0 ? t1 : 1e3);
#ifdef DBG
  {
    vec3 p = ro + rd * 0.6;
    float r, th, h; vec2 xy;
    locate(p, r, th, h, xy);
    vec4 m = macroAt(r, th);
    vec2 xa = xy;
    float nL = textureLod(uShape, vec3(xa.x, h * 0.9, xa.y) / 42.0, 0.0).r;
    float nS = textureLod(uShape, vec3(xa.x, h * 1.25, xa.y) / 8.5, 0.0).r;
    float rr, tp;
    float dd = density(p, 0.6, true, rr, tp);
    col = DBG == 1 ? vec3(nL) : DBG == 2 ? vec3(m.r, m.g, m.b) : DBG == 3 ? vec3(nS) : DBG == 4 ? vec3(dd) : vec3(fract(xy * 2.0), 0.0);
    T = 0.0;
  }
#endif
  oCloud = vec4(col, T);
  oDepth = vec4(min(depth, 6e4), 0.0, 0.0, 1.0);
}
`,Ln=`
precision highp float;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uCur, uDepth, uHist;
uniform mat3 uCamRot;
uniform vec2 uTanHalf, uTexel;
uniform mat4 uPrevVP;      // previous projection × previous view (rotation only)
uniform vec3 uCamDelta;    // current − previous camera position, km
uniform float uBlend, uReset;
vec3 toYCoCg(vec3 c) { return vec3(0.25 * c.r + 0.5 * c.g + 0.25 * c.b, 0.5 * c.r - 0.5 * c.b, -0.25 * c.r + 0.5 * c.g - 0.25 * c.b); }
void main() {
  vec4 c = texture(uCur, vUv);
  if (uReset > 0.5) { oColor = c; return; }
  float d = texture(uDepth, vUv).r;
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uCamRot * vec3(ndc.x * uTanHalf.x, ndc.y * uTanHalf.y, -1.0));
  vec4 clip = uPrevVP * vec4(dir * d + uCamDelta, 1.0);
  vec2 puv = clip.xy / clip.w * 0.5 + 0.5;
  if (clip.w <= 0.0 || any(lessThan(puv, vec2(0.0))) || any(greaterThan(puv, vec2(1.0)))) { oColor = c; return; }
  vec4 h = texture(uHist, puv);
  // neighbourhood variance clip in YCoCg (colour) and plain range (transmittance)
  vec3 m1 = vec3(0.0), m2 = vec3(0.0);
  float tmin = 1.0, tmax = 0.0;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec4 s = texture(uCur, vUv + vec2(x, y) * uTexel);
      vec3 q = toYCoCg(s.rgb);
      m1 += q; m2 += q * q;
      tmin = min(tmin, s.a); tmax = max(tmax, s.a);
    }
  m1 /= 9.0; m2 /= 9.0;
  vec3 sd = sqrt(max(m2 - m1 * m1, 0.0)) * 1.25;
  vec3 hq = clamp(toYCoCg(h.rgb), m1 - sd, m1 + sd);
  vec3 hc = vec3(hq.x + hq.y - hq.z, hq.x + hq.z, hq.x - hq.y - hq.z);
  float ha = clamp(h.a, tmin - 0.02, tmax + 0.02);
  oColor = mix(vec4(max(hc, 0.0), ha), c, uBlend);
}
`,En=`
precision highp float;
precision highp sampler3D;
${Cs}
${Nn}
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uCloud, uDepth, uDay, uNight, uWater, uClouds, uSky;
uniform float uSkyReady, uSid;
uniform sampler3D uShape;
uniform vec3 uCamPos;
uniform mat3 uCamRot, uGeo;
uniform vec2 uTanHalf, uCloudRes;
uniform vec3 uSun, uSunCol;
uniform float uAirLit, uFog, uTime, uFlash, uEarthReady, uGlobalClouds, uCloudsOn;
uniform vec3 uFogCol;
uniform vec2 uFlashUv;
uniform vec3 uCamLocal;    // camera east, north (km) and height, computed in double precision on the CPU
uniform vec3 uCamEast, uCamNorth;
uniform float uPixFull, uCamTheta;
uniform vec4 uFlashCol;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
// Catmull-Rom upsampling of the low-resolution cloud buffer (5 bilinear taps)
vec4 cloudSample(vec2 uv) {
  vec2 sp = uv * uCloudRes - 0.5;
  vec2 f = sp - floor(sp);
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  vec2 w3 = f * f * (-0.5 + 0.5 * f);
  vec2 w12 = w1 + w2;
  vec2 o12 = w2 / w12;
  vec2 base = floor(sp) + 0.5;
  vec2 t0 = (base - 1.0) / uCloudRes, t3 = (base + 2.0) / uCloudRes, t12 = (base + o12) / uCloudRes;
  vec4 c = texture(uCloud, vec2(t12.x, t0.y)) * w12.x * w0.y
         + texture(uCloud, vec2(t0.x, t12.y)) * w0.x * w12.y
         + texture(uCloud, t12) * w12.x * w12.y
         + texture(uCloud, vec2(t3.x, t12.y)) * w3.x * w12.y
         + texture(uCloud, vec2(t12.x, t3.y)) * w12.x * w3.y;
  float ws = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  c /= ws;
  // clamp to the four nearest texels: Catmull-Rom's negative lobes would draw dark halos round hard cloud edges
  ivec2 ip = ivec2(floor(sp));
  ivec2 mx = ivec2(uCloudRes) - 1;
  vec4 a = texelFetch(uCloud, clamp(ip, ivec2(0), mx), 0), b = texelFetch(uCloud, clamp(ip + ivec2(1, 0), ivec2(0), mx), 0);
  vec4 e = texelFetch(uCloud, clamp(ip + ivec2(0, 1), ivec2(0), mx), 0), g = texelFetch(uCloud, clamp(ip + ivec2(1, 1), ivec2(0), mx), 0);
  c = clamp(c, min(min(a, b), min(e, g)), max(max(a, b), max(e, g)));
  return vec4(max(c.rgb, 0.0), clamp(c.a, 0.0, 1.0));
}
// Sun visibility on the sea surface: cloud where the sun ray crosses ~7 km, plus the eyewall seen from below.
// Sun visibility on the sea surface: cloud cover where the sun ray crosses 3, 7 and 11 km, averaged (a soft penumbra
// instead of one hard-edged lookup), with the eyewall's inner edge widened to several kilometres.
float seaShadow(vec3 p) {
  float sinE = max(dot(normalize(p), uSun), 0.1);
  float vis = 0.0;
  for (int i = 0; i < 3; i++) {
    float hh = 3.0 + 4.0 * float(i);
    vec3 q = p + uSun * (hh / sinE);
    float r, th, h; vec2 xy;
    locate(q, r, th, h, xy);
    vec4 m = macroAt(r, th);
    float wall = smoothstep(-6.0, 6.0, r - wallInner(hh, th));
    float eyeHole = mix(1.0, wall, uStorm.z);
    float cov = clamp(max(m.r * eyeHole, m.b * 0.8 * eyeHole), 0.0, 1.0);
    vis += mix(1.0, 0.1, smoothstep(0.0, 0.8, cov));
  }
  return vis / 3.0;
}
vec3 skyDir(vec3 dir) {
  vec3 tr;
  vec3 s = scatter(uCamPos, dir, 1e9, uSun, 6, 3, tr);
  return s * uAirLit;
}
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 rd = normalize(uCamRot * vec3(ndc.x * uTanHalf.x, ndc.y * uTanHalf.y, -1.0));
  vec3 ro = uCamPos;
  float camH = length(ro) - PRK;
  vec2 tg = raySph(ro, rd, PRK);
  // a miss returns (1e9, −1e9): only a real hit in front of the camera is ground
  bool ground = tg.x > 0.0 && tg.y > 0.0 && tg.x < 1e8;
  vec3 bg = vec3(0.0);
  float tBg = 1e9;
  if (ground) {
    tBg = tg.x;
    vec3 p = ro + rd * tg.x;
    vec3 n = normalize(p);
    float r, th, h; vec2 xy;
    locate(p, r, th, h, xy);
    if (camH < 200.0 && tg.x < 400.0) {
      // near the camera: plane coordinates from the camera's (double precision) position, so wave noise does not shimmer
      xy = uCamLocal.xy + vec2(dot(rd, uCamEast), dot(rd, uCamNorth)) * tg.x;
      r = length(xy);
      th = atan(xy.y, xy.x);
    }
    float shadow = uCloudsOn > 0.5 ? seaShadow(p) : 1.0;
    float sunN = max(dot(n, uSun), 0.0);
    vec3 sunTr = sunTrans(p, uSun, 3);
    // --- near: storm sea. Dark water, wind-roughened waves, whitecaps and wind streaks whose amount follows the
    // Holland wind; every noise layer is rotated and incommensurate with the others and fades to its mean once its
    // period shrinks below a few pixels, so the tileable 3D noise never shows as a repeating grid ---
    vec3 east = normalize(vec3(1.0, 0.0, 0.0) - n * n.x);
    vec3 north = normalize(cross(n, east));
    float wind = hollandWind(r);
    float foot = tg.x * uPixFull / max(-dot(rd, n), 0.03); // km covered by one pixel on the sea
    float slow = uTime * 0.035;
    // waves: three octaves (wavelength in km), each with two rotated layers; gradient by finite differences
    vec2 g = vec2(0.0);
    float amp = 0.55 + clamp(wind / 35.0, 0.0, 1.6);
    for (int o = 0; o < 3; o++) {
      float L = o == 0 ? 1.7 : o == 1 ? 0.53 : 0.17;
      float fade = 1.0 - smoothstep(L * 0.05, L * 0.22, foot);
      if (fade <= 0.0) continue;
      vec2 pa = rot2(xy, 0.6 + float(o) * 1.7) / L;
      vec2 pb = rot2(xy, -0.9 + float(o) * 2.3) / (L * 1.37);
      float e = 0.02;
      float h0 = texture(uShape, vec3(pa.x, slow + float(o) * 0.31, pa.y)).r + texture(uShape, vec3(pb.x, slow * 1.3 + 0.5, pb.y)).r;
      float hx = texture(uShape, vec3(pa.x + e, slow + float(o) * 0.31, pa.y)).r + texture(uShape, vec3(pb.x + e * 0.73, slow * 1.3 + 0.5, pb.y)).r;
      float hz = texture(uShape, vec3(pa.x, slow + float(o) * 0.31, pa.y + e)).r + texture(uShape, vec3(pb.x, slow * 1.3 + 0.5, pb.y + e * 0.73)).r;
      g += vec2(hx - h0, hz - h0) * (o == 0 ? 1.4 : o == 1 ? 1.0 : 0.7) * fade;
    }
    g *= amp;
    vec3 wn = normalize(n + east * (-g.x) + north * (-g.y));
    float near = (1.0 - smoothstep(25.0, 140.0, camH)) * (1.0 - smoothstep(90.0, 320.0, tg.x));
    vec3 refl = reflect(rd, wn);
    if (dot(refl, n) < 0.02) refl = normalize(refl + n * (0.02 - dot(refl, n)));
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(-rd, wn), 0.0), 5.0);
    // what the sea mirrors: sky under the storm is grey; keep the reflected horizon neutral (no green cast)
    vec3 skyR = skyDir(refl);
    float skyL = dot(skyR, vec3(0.2126, 0.7152, 0.0722));
    skyR = mix(vec3(skyL), skyR, 0.55 + 0.35 * uAirLit) * mix(0.3, 0.75, shadow);
    {
      // inside a clear eye the sea mirrors the stadium wall, not open sky: find where the reflected ray meets the wall
      vec2 dirH = normalize(vec2(dot(refl, east), dot(refl, north)) + 1e-5);
      vec2 rad = xy / max(r, 1e-3);
      float al = dot(dirH, rad);
      float rinW = wallInner(5.0, th);
      float dist = -r * al + sqrt(max(rinW * rinW - r * r * (1.0 - al * al), 0.0));
      float elev = asin(clamp(dot(refl, n), -1.0, 1.0));
      float hitW = (1.0 - smoothstep(-0.03, 0.08, elev - atan(13.0, max(dist, 0.5)))) * uStorm.z * smoothstep(rinW + 2.0, rinW - 4.0, r);
      vec2 hitN = -normalize(rad * r + dirH * dist);
      vec2 sunH = normalize(vec2(dot(uSun, east), dot(uSun, north)) + 1e-5);
      float lit = smoothstep(-0.2, 0.6, dot(hitN, sunH));
      vec3 wallC = vec3(0.3, 0.34, 0.42) * 0.3 * uAirLit + uSunCol * 0.01 * lit;
      skyR = mix(skyR, wallC, hitW);
    }
    // sun glint, widened by the roughness of a storm sea
    float rs = max(dot(refl, uSun), 0.0);
    float spec = (pow(rs, 900.0) * 90.0 + pow(rs, 90.0) * 1.2) / (1.0 + wind * 0.05);
    float ambient = 0.3 * uAirLit + 0.05;
    vec3 water = vec3(0.005, 0.017, 0.024) * (uSunCol * sunN * shadow * 0.06 + ambient);
    vec3 sea = water * (1.0 - fres) + skyR * fres + uSunCol * sunTr * spec * shadow * 0.05;
    // whitecaps: Monahan's whitecap fraction W = 3.84e-6 U^3.41 (U in m/s), capped; drawn as patches near the camera
    // and as their average further away. Streaks: noise stretched along the wind in polar coordinates round the storm
    // (along = arc length, across = radius); the azimuth is measured from the camera so the seam lies behind the storm.
    float cover = clamp(3.84e-6 * pow(max(wind, 0.0), 3.41), 0.0, 0.35);
    vec2 pw = rot2(xy, 1.1) / 0.31, pv = rot2(xy, -0.43) / 0.47 + 0.37;
    float cap = 0.5 * texture(uShape, vec3(pw.x, uTime * 0.05 + 0.7, pw.y)).r + 0.5 * texture(uShape, vec3(pv.x, uTime * 0.04 + 0.2, pv.y)).r;
    // the Perlin-Worley volume is not centred on 0.5 (median ≈ 0.73, the average of two layers has sd ≈ 0.07):
    // place the threshold at the (1 − cover) quantile so the foam fraction on screen matches the whitecap fraction
    float zq = 1.28 * (0.5 - cover) / 0.4;
    float capThr = 0.73 + 0.07 * zq;
    float capFade = 1.0 - smoothstep(0.012, 0.06, foot);
    float caps = mix(cover, smoothstep(capThr - 0.015, capThr + 0.015, cap), capFade);
    float thr = atan(xy.y, xy.x) - uCamTheta;
    thr -= TAU * floor((thr + PI) / TAU);
    float along = r * thr, across = r + 0.36 * r * thr;
    float st = texture(uShape, vec3(along / 4.0 + uTime * 0.02, 0.43, across / 0.26)).r;
    float stFade = 1.0 - smoothstep(0.03, 0.14, foot);
    float streaks = smoothstep(18.0, 32.0, wind) * mix(0.14, smoothstep(0.78, 0.88, st), stFade);
    float foam = clamp(max(caps * 0.8, streaks * 0.85) * smoothstep(12.0, 22.0, wind), 0.0, 0.8);
    vec3 foamC = vec3(0.8, 0.84, 0.88) * (uSunCol * sunN * shadow * 0.026 + ambient * 0.6);
    sea = mix(sea, foamC, foam);
    // spray: in hurricane-force winds the air just above the sea turns white with spume
    float spray = smoothstep(38.0, 65.0, wind) * 0.15;
    sea = mix(sea, foamC * 0.9, spray);
    // --- far: the Earth from orbit — Blue Marble day, ocean glint, real satellite clouds with shadows, city lights ---
    vec3 farC = vec3(0.0);
    if (near < 1.0) {
      vec3 gp = uGeo * n;
      float lat = asin(clamp(gp.z, -1.0, 1.0)), lon = atan(gp.y, gp.x);
      vec2 uv = vec2(lon / TAU + 0.5, lat / PI + 0.5);
      vec3 alb = mix(vec3(0.008, 0.025, 0.06), pow(texture(uDay, uv).rgb, vec3(2.2)), uEarthReady);
      // grade: under a filmic curve the raw deserts read orange; pull saturation and red down a touch
      float lum = dot(alb, vec3(0.2126, 0.7152, 0.0722));
      alb = mix(vec3(lum), alb, 0.8) * vec3(0.93, 0.98, 1.05);
      float wat = mix(1.0, texture(uWater, uv).r, uEarthReady);
      float mu = dot(n, uSun);
      float sunN2 = max(mu, 0.0);
      vec3 lit = uSunCol * sunTr * sunN2;
      // ocean: Fresnel-weighted glint with a sharp core and a broad, wind-roughened lobe
      vec3 hv = normalize(uSun - rd);
      float nh = max(dot(n, hv), 0.0), nv = max(dot(n, -rd), 0.0);
      float fr = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
      float glint = (pow(nh, 2400.0) * 40.0 + pow(nh, 220.0) * 1.6 + pow(nh, 40.0) * 0.12) * (0.3 + 0.7 * fr);
      vec3 surf = alb * lit / PI;
      surf += wat * (vec3(0.004, 0.012, 0.03) * sunN2 * 2.0 + uSunCol * sunTr * glint * 0.05 * sunN2);
      // sky reflection off the open ocean (cheap stand-in for the near sea's reflected sky, so the hand-over from the
      // animated sea to the globe at 90–320 km does not show as a dark band); it matters at grazing angles from low down
      surf += wat * fr * vec3(0.2, 0.27, 0.36) * (0.15 + 0.85 * smoothstep(-0.1, 0.4, mu)) * uAirLit;
      // real satellite clouds (Blue Marble cloud layer), faded out around our storm, with soft shadows on the ground
      float gc = 0.0;
      if (uGlobalClouds > 0.5) {
        float mask = smoothstep(1050.0, 1750.0, r);
        gc = smoothstep(0.1, 0.9, texture(uClouds, uv).r) * mask;
        vec3 ns = normalize(n + uSun * (9.0 / (PRK * max(sunN2, 0.12))));
        vec3 gs = uGeo * ns;
        vec2 uvS = vec2(atan(gs.y, gs.x) / TAU + 0.5, asin(clamp(gs.z, -1.0, 1.0)) / PI + 0.5);
        float gcs = smoothstep(0.1, 0.9, texture(uClouds, uvS).r) * mask;
        surf *= 1.0 - 0.6 * gcs;
        // clouds: bright, slightly cool white; a soft wrap at the terminator; thick cores brighter than thin veils
        float wrap = clamp((mu + 0.12) / 1.12, 0.0, 1.0);
        vec3 cl = uSunCol * sunTr * wrap * (0.72 + 0.28 * gc) / PI * 0.92 + vec3(0.02, 0.03, 0.05) * wrap;
        surf = mix(surf, cl, gc * 0.95);
      }
      // night side: city lights, dimmed under cloud
      float nightK = smoothstep(0.04, -0.14, mu);
      vec3 lights = pow(texture(uNight, uv).rgb, vec3(2.2)) * vec3(1.0, 0.72, 0.42) * 1.4;
      surf += lights * nightK * (1.0 - gc * 0.85) * uEarthReady;
      farC = surf * shadow;
    }
    bg = mix(farC, sea, near);
  } else {
    // space: Milky Way and catalogue stars (equatorial map, oriented with the Earth), fading in above the atmosphere
    {
      vec3 gp = uGeo * rd;
      float ra = atan(gp.y, gp.x) + uSid, dec = asin(clamp(gp.z, -1.0, 1.0));
      vec2 suv = vec2(fract(0.5 - ra / TAU), dec / PI + 0.5);
      vec3 sky = pow(texture(uSky, suv).rgb, vec3(2.2));
      float k = smoothstep(60.0, 600.0, camH) * uSkyReady * (1.0 - smoothstep(0.92, 0.995, dot(rd, uSun)));
      bg += sky * k * 0.9;
    }
    float sunD = smoothstep(0.99996, 0.99999, dot(rd, uSun));
    bg += uSunCol * sunTrans(ro + rd * 0.001, uSun, 3) * sunD * 60.0;
  }
  vec3 trans;
  vec3 ins = scatter(ro, rd, tBg, uSun, 8, 3, trans) * uAirLit;
  vec3 colBg = bg * trans + ins;
  // storm haze near the sea (spray, rain): grey fog, fades out with altitude
  // storm haze (spray, drizzle) hugging the sea: exponential height fog (scale height 1.6 km) integrated along the
  // ray, so it thickens towards the sea horizon and the cloud base but leaves the sky overhead clear
  vec3 up0 = ro / max(length(ro), 1.0);
  float sUp = dot(rd, up0);
  float hazeK = (uFog + 0.006) * exp(-max(camH, 0.0) / 1.6);
  float tH = min(tBg, 600.0);
  float odBg = abs(sUp) > 1e-3 ? hazeK * 1.6 * (1.0 - exp(-tH * sUp / 1.6)) / sUp : hazeK * tH;
  colBg = mix(uFogCol, colBg, exp(-max(odBg, 0.0)));
  vec4 c = uCloudsOn > 0.5 ? cloudSample(vUv) : vec4(0.0, 0.0, 0.0, 1.0);
  if (ground && uCloudsOn > 0.5) {
    // depth-aware upsampling where the sea is in front: a low-resolution texel whose cloud lies beyond this pixel's
    // sea point cannot be visible here, so it is dropped (otherwise the wall's foot draws a stair-stepped seam)
    vec2 sp = vUv * uCloudRes - 0.5;
    ivec2 i0 = ivec2(floor(sp));
    vec2 fr = sp - floor(sp);
    ivec2 mx = ivec2(uCloudRes) - 1;
    vec4 acc = vec4(0.0);
    float wsum = 0.0, rejected = 0.0;
    for (int k = 0; k < 4; k++) {
      ivec2 o = ivec2(k & 1, k >> 1);
      ivec2 ij = clamp(i0 + o, ivec2(0), mx);
      float wb = (o.x == 1 ? fr.x : 1.0 - fr.x) * (o.y == 1 ? fr.y : 1.0 - fr.y);
      float di = texelFetch(uDepth, ij, 0).r;
      float ok = 1.0 - smoothstep(tBg * 1.04 + 0.2, tBg * 1.15 + 0.6, di);
      rejected += (1.0 - ok) * wb;
      float w = wb * max(ok, 0.002);
      acc += texelFetch(uCloud, ij, 0) * w;
      wsum += w;
    }
    if (rejected > 0.001) c = mix(c, acc / max(wsum, 1e-5), smoothstep(0.0, 0.05, rejected));
  }
  float d = texture(uDepth, vUv).r;
  float tAir = ground ? tBg : max(raySph(ro, rd, AR).y, 1.0);
  float f = clamp(d / tAir, 0.0, 1.0);
  // aerial perspective on cloud: the transmittance's colour is softened, otherwise distant decks seen at grazing
  // angles turn yellow-orange
  vec3 trC = pow(trans, vec3(f));
  trC = mix(vec3(dot(trC, vec3(0.2126, 0.7152, 0.0722))), trC, 0.45);
  vec3 cloud = c.rgb * trC + ins * f * (1.0 - c.a);
  float tC = min(d, 600.0);
  float odC = abs(sUp) > 1e-3 ? hazeK * 1.6 * (1.0 - exp(-tC * sUp / 1.6)) / sUp : hazeK * tC;
  cloud = mix(uFogCol * (1.0 - c.a), cloud, exp(-max(odC, 0.0)));
  vec3 col = colBg * c.a + cloud;
  // lightning: soft glow spread through the cloud around a point, plus a faint global lift (never stored in history)
  if (uFlash > 0.0) {
    vec2 dd = (vUv - uFlashUv) * vec2(uTanHalf.x / uTanHalf.y, 1.0);
    float glow = exp(-dot(dd, dd) * 5.0) * 1.6 + 0.25;
    col += uFlashCol.rgb * uFlash * glow * (1.0 - c.a * 0.85);
  }
  oColor = vec4(col, 1.0);
}
`,Pn=`
precision highp float;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform float uThreshold;
void main() {
  vec3 c = vec3(0.0);
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) c += texture(uSrc, vUv + (vec2(x, y) - 0.5) * uTexel).rgb;
  c *= 0.25;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  oColor = vec4(c * max(l - uThreshold, 0.0) / max(l, 1e-4), 1.0);
}
`,Fn=`
precision highp float;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uSrc;
uniform vec2 uDir;
void main() {
  vec3 c = texture(uSrc, vUv).rgb * 0.2270270;
  c += (texture(uSrc, vUv + uDir * 1.3846154).rgb + texture(uSrc, vUv - uDir * 1.3846154).rgb) * 0.3162162;
  c += (texture(uSrc, vUv + uDir * 3.2307692).rgb + texture(uSrc, vUv - uDir * 3.2307692).rgb) * 0.0702703;
  oColor = vec4(c, 1.0);
}
`,Dn=`
precision highp float;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D uScene, uBloomA, uBloomB;
uniform vec2 uRes;
uniform float uExposure, uBloom, uDrops, uTime, uVignette, uFade;
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 aces(vec3 x) {
  const mat3 I = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
  const mat3 O = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
  vec3 v = I * x;
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return clamp(O * (a / b), 0.0, 1.0);
}
vec3 toSrgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
// windscreen water: drops on a jittered grid, sliding back with the airflow; returns a refraction offset
vec2 drops(vec2 uv) {
  vec2 off = vec2(0.0);
  float asp = uRes.x / uRes.y;
  for (int L = 0; L < 2; L++) {
    float sc = L == 0 ? 14.0 : 26.0;
    vec2 g = vec2(uv.x * asp, uv.y) * sc;
    g.x -= uTime * (L == 0 ? 0.9 : 1.6);
    vec2 id = floor(g), f = fract(g) - 0.5;
    float h = hash12(id + float(L) * 17.0);
    if (h > uDrops * 0.9) continue;
    vec2 c = (vec2(hash12(id + 3.1), hash12(id + 7.7)) - 0.5) * 0.6;
    vec2 v = f - c;
    v.x *= 0.6;
    float r = 0.08 + 0.1 * hash12(id + 1.3);
    float m = smoothstep(r, r * 0.4, length(v));
    off += v * m * 0.07 / sc;
    // trail behind the drop
    float tr = smoothstep(0.03, 0.0, abs(v.y)) * step(0.0, v.x) * smoothstep(0.5, 0.0, v.x) * 0.3;
    off += vec2(0.0, v.y) * tr * 0.02 / sc;
  }
  return off;
}
void main() {
  vec2 uv = vUv;
  if (uDrops > 0.001) uv += drops(vUv);
  vec3 c = texture(uScene, uv).rgb;
  c += (texture(uBloomA, uv).rgb * 0.6 + texture(uBloomB, uv).rgb * 0.4) * uBloom;
  c *= uExposure;
  c = aces(c);
  vec2 q = vUv - 0.5;
  c *= 1.0 - uVignette * dot(q, q) * 1.6;
  c = toSrgb(c) * uFade;
  c += (hash12(gl_FragCoord.xy + fract(uTime) * 91.0) + hash12(gl_FragCoord.xy * 1.7 - fract(uTime * 0.7) * 53.0) - 1.0) / 255.0;
  oColor = vec4(c, 1.0);
}
`,Pt=(e,s,n)=>{const r=Math.min(1,Math.max(0,(n-e)/(s-e)));return r*r*(3-2*r)},Ts=35,es=17,zn=e=>Pt(28,38,e),ua=(e,s)=>.75*e+s*Math.tan(Ts*Math.PI/180);function Vt(e){const s=e.V,n=e.Rm,r=Math.sign(e.lat)||1,o=Pt(12,34,s);return{s:r,Rm:n,E:zn(s),org:o,rin0:.75*n,tanA:Math.tan(Ts*Math.PI/180),wallTop:14.5+1.5*Pt(30,60,s),cdoTop:12+1.2*Pt(30,60,s),cdoR:(210+140*Pt(30,65,s))*(.35+.65*o),moat:[2.2*n,3*n],pitch:22*Math.PI/180,bands:3,bandR:260+520*o}}const Ha=1.15,Bn=1010,qt=.8,In=7292e-8,Ye=6371,Ns=[{id:"td",min:10.8},{id:"ts",min:17.2},{id:"sts",min:24.5},{id:"ty",min:32.7},{id:"sty",min:41.5},{id:"superty",min:51}],Da=32.7,On={V:55,Rm:30,lat:18,preset:!0},Rs=20,qn=35,ts=.55,Hn=(e,s,n)=>Math.min(n,Math.max(s,e)),Un=e=>2*In*Math.sin(Math.abs(e)*Math.PI/180),da=e=>Hn(.87+.018*e,1,2.5),ha=e=>Ha*Math.E*(e/qt)**2/da(e)/100,Vn=e=>Bn-ha(e),Jt=(e,s)=>46.4*Math.exp(-.0155*(e/qt)+.0169*Math.abs(s));function za(e,s){const n=Vn(e.V);return s<=1e-6?n:n+ha(e.V)*Math.exp(-((e.Rm/s)**da(e.V)))}function nt(e,s){if(s<=1e-6||e.V<=0)return 0;const n=da(e.V),r=ha(e.V)*100,o=Un(e.lat),l=s*1e3,i=(e.Rm/s)**n,u=Math.sqrt(n*r/Ha*i*Math.exp(-i)+(l*o/2)**2)-o*l/2;return qt*u}function _n(e){let s=0,n=0;for(let r=1;r<=300;r+=.25){const o=nt(e,r);o>s&&([s,n]=[o,r])}return{v:s,r:n}}function Gn(e,s,n,r=[0,0],o=Rs){const l=Math.hypot(s,n);if(l<1e-6)return[r[0]*ts*0,0];const i=nt(e,l),u=Math.sign(e.lat)||1,h=o*Math.PI/180,m=s/l,f=n/l,g=-f,c=m,x=e.V>0?ts*i/e.V:0;return[i*(u*Math.cos(h)*g-Math.sin(h)*m)+x*r[0],i*(u*Math.cos(h)*c-Math.sin(h)*f)+x*r[1]]}function As(e,s){const n=5+.6*e.V;return s<e.Rm?n*(.15+.85*(s/e.Rm)**2):n*Math.exp(-(s-e.Rm)/60)}const Ls=3e3,Es=Math.log(Ls),Ps=[1024,512],as=[256,128],He=(e,s,n)=>{const r=Math.min(1,Math.max(0,(n-e)/(s-e)));return r*r*(3-2*r)};function Kt(e,s,n){let r=e*374761393+s*668265263+n*2147483647|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function $n(e,s,n){const r=Math.floor(e),o=Math.floor(s),l=e-r,i=s-o,u=l*l*(3-2*l),h=i*i*(3-2*i),m=Kt(r,o,n),f=Kt(r+1,o,n),g=Kt(r,o+1,n),c=Kt(r+1,o+1,n);return m+(f-m)*u+(g-m)*h+(m-f-g+c)*u*h}function Yt(e,s,n,r=4){let o=0,l=.5,i=0;for(let u=0;u<r;u++)o+=l*$n(e,s,n+u*17),i+=l,e=e*2.03+11.7,s=s*2.03-5.3,l*=.5;return o/i}const Wn=[1,.7,.4],Kn=[.62,.45,.32],Yn=[0,2.3,4.2];function Xn(e,[s,n]=Ps,r={},o=new Uint8Array(s*n*4)){const l=Vt(e),i=r.seed??5,u=r.land??0,h=l.org*(1-.55*u),m=Math.tan(l.pitch),f=Math.max(l.cdoR*.62,l.Rm*2.5);for(let g=0;g<n;g++){const c=Math.exp((g+.5)/n*Es),x=As(e,c)/(5+.6*Math.max(e.V,20));for(let v=0;v<s;v++){const w=(v+.5)/s*2*Math.PI,P=c*Math.cos(w),p=c*Math.sin(w),j=Yt(P/320+3.1,p/320-1.7,i,4),T=Yt(P/80,p/80,i+101,4),S=Yt(P/26,p/26,i+202,3),k=Math.log(Math.max(c,1)/f),C=1-He(l.Rm*1.05,l.Rm*1.9,c),I=1-He(l.Rm*1.6,l.moat[0]*1.15,c),q=w+l.s*k/m+.55*(j-.5),ee=k/(2*Math.PI*m);let G=0;for(let Ee=0;Ee<l.bands;Ee++){let Ie=q-Yn[Ee];Ie-=2*Math.PI*Math.round(Ie/(2*Math.PI));const xe=Kn[Ee]*(.55+.55*h);if(ee<-.3||ee>xe+.25)continue;const Re=He(-.3,.05,ee)*(1-He(xe-.2,xe+.25,ee)),De=(.12+.1*Math.max(0,ee))*(.7+.65*j),Se=He(.3,.72,T*.6+S*.4);G=Math.max(G,Wn[Ee]*Re*Math.exp(-((Ie/De)**2))*(.2+.95*Se))}const d=He(l.moat[0]*.8,l.moat[0],c)*(1-He(l.moat[1],l.moat[1]*1.6,c));let A=Math.max(C,I*(.75+.35*T),G*(1-.55*d));const F=He(.58,.8,j*.75+T*.35),U=F*(1-He(300,950,c))*(.55+.45*Math.min(1,e.V/15));let W=A*h+U*(1-h);W*=1-u*.5*Math.max(0,Math.min(1,(.55-T)*3)),W=Math.max(0,Math.min(1,W));const Z=l.cdoR*(.86+.28*(j-.5)),re=w-l.s*Math.log(Math.max(c,1)/l.cdoR)/Math.tan(35*Math.PI/180),R=Math.log(Math.max(c,1)),K=Yt(Math.cos(re)*7+R*2.4+4.2,Math.sin(re)*7-R*1.7,i+303,4)*.7+T*.3,we=1-He(Z*.7,Z*(1+.32*K),c),Te=G*.75*(1-He(l.cdoR*1,l.cdoR*2.8,c))*He(.38,.68,K);let ue=Math.max(we,Te)*h;ue=Math.max(ue,U*(1-h)*.85),ue*=1-.6*u,ue=Math.max(0,Math.min(1,ue*(.85+.25*T)));let Me=G>.05?5+6*T*(.5+.5*G):3;Me=Math.max(Me,l.cdoTop*I,l.wallTop*C),Me=Me*h+(6+8*F*j)*(1-h);const pe=Math.max(0,Math.min(1,x*h*1.2*C+G*.8*h*(1-d)+U*.5*(1-h))),Ne=(g*s+v)*4;o[Ne]=Math.round(W*255),o[Ne+1]=Math.round(Math.max(0,Math.min(1,Me/18))*255),o[Ne+2]=Math.round(ue*255),o[Ne+3]=Math.round(pe*255)}}return o}function Ua(e){let s=e>>>0;return()=>{s=s+1831565813>>>0;let n=s;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Fs(e,s){const n=new Float32Array(e*e*e*3);for(let r=0;r<n.length;r++)n[r]=s();return n}function ea(e,s,n,r,o){const l=Math.floor(n),i=Math.floor(r),u=Math.floor(o),h=n-l,m=r-i,f=o-u;let g=9;for(let c=-1;c<=1;c++){const x=((u+c)%s+s)%s;for(let v=-1;v<=1;v++){const w=((i+v)%s+s)%s;for(let P=-1;P<=1;P++){const p=((l+P)%s+s)%s,j=((x*s+w)*s+p)*3,T=P+e[j]-h,S=v+e[j+1]-m,k=c+e[j+2]-f,C=T*T+S*S+k*k;C<g&&(g=C)}}}return Math.sqrt(g)}function Qn(e,s){const n=new Float32Array(e*e*e*3);for(let r=0;r<n.length;r+=3){const o=s()*2-1,l=s()*Math.PI*2,i=Math.sqrt(1-o*o);n[r]=i*Math.cos(l),n[r+1]=i*Math.sin(l),n[r+2]=o}return n}const ba=e=>e*e*e*(e*(e*6-15)+10);function Zn(e,s,n,r,o){const l=Math.floor(n),i=Math.floor(r),u=Math.floor(o),h=n-l,m=r-i,f=o-u,g=ba(h),c=ba(m),x=ba(f);let v=0;for(let w=0;w<8;w++){const P=w&1,p=w>>1&1,j=w>>2&1,T=(l+P)%s,S=(i+p)%s,C=(((u+j)%s*s+S)*s+T)*3,I=e[C]*(h-P)+e[C+1]*(m-p)+e[C+2]*(f-j);v+=I*(P?g:1-g)*(p?c:1-c)*(j?x:1-x)}return v}const Jn=(e,s,n,r,o)=>r+(e-s)/(n-s)*(o-r),Ft=e=>e<0?0:e>1?1:e;function eo(e,s=7,n=new Uint8Array(e*e*e),r=0,o=e){const l=Ua(s),i=[4,8,16],u=[4,8,16],h=i.map(f=>Qn(f,l)),m=u.map(f=>Fs(f,l));for(let f=r;f<o;f++)for(let g=0;g<e;g++)for(let c=0;c<e;c++){const x=c/e,v=g/e,w=f/e;let P=0,p=1,j=0;for(let q=0;q<3;q++)P+=p*Zn(h[q],i[q],x*i[q],v*i[q],w*i[q]),j+=p,p*=.5;P=Ft(P/j*1.4+.5);const T=1-ea(m[0],u[0],x*u[0],v*u[0],w*u[0]),S=1-ea(m[1],u[1],x*u[1],v*u[1],w*u[1]),k=1-ea(m[2],u[2],x*u[2],v*u[2],w*u[2]),C=Ft(T*.625+S*.25+k*.125),I=Ft(Jn(P,C-1,1,0,1));n[(f*e+g)*e+c]=Math.round(Ft(I*.85+C*.15)*255)}return n}function to(e,s=11){const n=Ua(s),r=[4,8,16],o=r.map(i=>Fs(i,n)),l=new Uint8Array(e*e*e);for(let i=0;i<e;i++)for(let u=0;u<e;u++)for(let h=0;h<e;h++){const m=h/e,f=u/e,g=i/e;let c=0;const x=[.625,.25,.125];for(let v=0;v<3;v++)c+=x[v]*(1-ea(o[v],r[v],m*r[v],f*r[v],g*r[v]));l[(i*e+u)*e+h]=Math.round(Ft(c)*255)}return l}function ao(e=64,s=3){const n=Ua(s),r=new Uint8Array(e*e);for(let o=0;o<e;o++)for(let l=0;l<e;l++){const i=52.9829189*((.06711056*l+.00583715*o)%1)%1;r[o*e+l]=Math.floor((i+n()*.15)%1*255)}return r}const ss=[128,128,112,96,96],Ma=32;function Dt(e,s,n,r=new J){const o=Math.hypot(e,s),l=Ye+n;if(o<1e-9)return r.set(0,l,0);const i=o/Ye,u=Math.sin(i)/o;return r.set(l*u*e,l*Math.cos(i),-l*u*s)}function Ds(e){const s=e.clone().normalize(),n=new J(1,0,0).addScaledVector(s,-s.x).normalize(),r=new J().crossVectors(s,n).normalize();return{east:n,north:r,up:s}}function ns(e,s=3){const n=1/Math.max(Math.sin(e)+.15*Math.pow(Math.max(e,0)*57.3+3.885,-1.253),.05),r=[.005802,.013558,.0331],o=[65e-5,.001881,85e-6];return r.map((l,i)=>22*Math.exp(-(l*8*Math.exp(-s/8)+.00444*1.2*Math.exp(-s/1.2)+o[i]*15*Math.min(1,Math.exp(-(s-25)/15)))*n))}function os(e,s){let n=1,r=0;for(;e>0;)n/=s,r+=n*(e%s),e=Math.floor(e/s);return r}function jt(e,s,n={}){return new Pa({glslVersion:Fa,vertexShader:Rn,fragmentShader:e,uniforms:s,defines:n,depthTest:!1,depthWrite:!1})}function so(e,s={}){const n=new Zs({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!s.preserve});if(!n.capabilities.isWebGL2)throw n.dispose(),new Error("webgl2");const r=n.getContext(),l=!!r.getExtension("EXT_color_buffer_float")||!!r.getExtension("EXT_color_buffer_half_float")?tn:$t;n.autoClear=!1;const i=(()=>{const b=r.getExtension("WEBGL_debug_renderer_info");return b?String(r.getParameter(b.UNMASKED_RENDERER_WEBGL)):""})();let u=s.tier??1,h=Zt[u],m=1,f=1,g=1,c=1,x=!1;const v=new Set,w=b=>(v.add(b),b),P=w(new zt);P.setAttribute("position",new wt([-1,-1,0,3,-1,0,-1,3,0],3));const p=new La(P);p.frustumCulled=!1;const j=new Ea;j.add(p);const T=new Js(-1,1,1,-1,0,1);function S(b,N){p.material=b,n.setRenderTarget(N),n.render(j,T)}const k=w(new va(ao(64),64,64,Ya,$t));k.wrapS=k.wrapT=ya,k.needsUpdate=!0;const C=(b,N)=>{const E=new sn(b,N,N,N);return E.format=Ya,E.type=$t,E.wrapS=E.wrapT=E.wrapR=ya,E.magFilter=At,E.minFilter=nn,E.generateMipmaps=!0,E.unpackAlignment=1,E.needsUpdate=!0,w(E)};let I=C(new Uint8Array(8).fill(128),2),q=C(new Uint8Array(8).fill(128),2),ee=!1;const G=(b,[N,E])=>{const H=new va(b,N,E,ga,$t);return H.wrapS=ya,H.wrapT=on,H.magFilter=H.minFilter=At,H.needsUpdate=!0,w(H)};let d=G(new Uint8Array(4),[1,1]),A=d,F=0,U=0;const W=b=>{const N=new va(new Uint8Array(b),1,1,ga);return N.needsUpdate=!0,w(N)},Z={day:W([10,30,60,255]),night:W([0,0,0,255]),water:W([255,255,255,255]),clouds:W([0,0,0,255]),sky:W([0,0,0,255]),loading:null},re={type:l,format:ga,depthBuffer:!1,minFilter:At,magFilter:At},R=w(new en(1,1,2,re));for(const b of R.texture)b.type=l,b.minFilter=b.magFilter=At;const K=[w(new pt(1,1,re)),w(new pt(1,1,re))];let we=0;const Te=w(new pt(1,1,{...re,depthBuffer:!1})),ue=[w(new pt(1,1,re)),w(new pt(1,1,re))],Me=[w(new pt(1,1,re)),w(new pt(1,1,re))],pe={uMacro:{value:d},uMacroB:{value:A},uMacroMix:{value:0},uStorm:{value:new Lt(22.5,.7,1,1)},uStorm2:{value:new Lt(30,15.5,55,1)},uHol:{value:new Lt(1.86,0,30,qt)},uPat:{value:0},uLand:{value:0}},Ne=new J,Ee=new Xa,Ie=new Ge(1,1),xe=w(jt(An,{...pe,uShape:{value:I},uDetail:{value:q},uBlue:{value:k},uCamPos:{value:new J},uCamRot:{value:Ee},uTanHalf:{value:Ie},uRes:{value:new Ge},uSun:{value:Ne},uSunCol:{value:new J(18,17,15)},uSkyAmb:{value:new J(.35,.45,.65)},uGroundAmb:{value:new J(.02,.03,.035)},uAdv:{value:new Lt},uFrame:{value:0},uTime:{value:0},uSigma:{value:6},uDetailFar:{value:40},uMaxDist:{value:320},uFarNoise:{value:160},uPixAng:{value:.003},uLightScale:{value:1},uRelief:{value:1},uJit:{value:new Ge},uSteps:{value:56},uLightSteps:{value:4}})),Re=w(xe.clone());Re.defines={SHELL:1},Re.uniforms=xe.uniforms;const De=new kt,Se=new J,le=w(jt(Ln,{uCur:{value:R.texture[0]},uDepth:{value:R.texture[1]},uHist:{value:null},uCamRot:{value:Ee},uTanHalf:{value:Ie},uTexel:{value:new Ge},uPrevVP:{value:De},uCamDelta:{value:Se},uBlend:{value:.12},uReset:{value:1}})),oe=w(jt(En,{...pe,uCloud:{value:null},uDepth:{value:R.texture[1]},uDay:{value:Z.day},uNight:{value:Z.night},uWater:{value:Z.water},uClouds:{value:Z.clouds},uSky:{value:Z.sky},uSkyReady:{value:0},uSid:{value:1.3},uShape:{value:I},uCamPos:xe.uniforms.uCamPos,uCamRot:{value:Ee},uGeo:{value:new Xa},uTanHalf:{value:Ie},uCloudRes:{value:new Ge},uSun:{value:Ne},uSunCol:xe.uniforms.uSunCol,uAirLit:{value:1},uFog:{value:0},uFogCol:{value:new J(.1,.11,.12)},uTime:{value:0},uFlash:{value:0},uFlashUv:{value:new Ge(.5,.6)},uFlashCol:{value:new Lt(.8,.85,1,1)},uEarthReady:{value:0},uGlobalClouds:{value:0},uCloudsOn:{value:0},uCamLocal:{value:new J},uPixFull:{value:.001},uCamTheta:{value:0},uCamEast:{value:new J(1,0,0)},uCamNorth:{value:new J(0,0,-1)}})),ke=w(jt(Pn,{uSrc:{value:null},uTexel:{value:new Ge},uThreshold:{value:2.2}})),ve=w(jt(Fn,{uSrc:{value:null},uDir:{value:new Ge}})),ze=w(jt(Dn,{uScene:{value:Te.texture},uBloomA:{value:ue[0].texture},uBloomB:{value:Me[0].texture},uRes:{value:new Ge},uExposure:{value:.5},uBloom:{value:.35},uDrops:{value:0},uTime:{value:0},uVignette:{value:.25},uFade:{value:1}})),We=no();v.add(We);const Xe=new Ea,X=new an(55,1,.01,6e4);X.position.set(0,Ye+3,0);let je=null;const Oe=new Map;let rt=0,ct=null,ge=as;try{je=new Worker(new URL("/assets/bake.worker-C6cMzYBC.js","../../../../site/assets/Page-B2uCIVQN.js"),{type:"module"}),je.onmessage=b=>{if(x)return;const N=b.data;if(N.type==="noise")Ke(N.shape,N.detail);else if(N.type==="macro"){const E=Oe.get(N.id);Oe.delete(N.id),E?.(N.data,N.size)}},je.onerror=()=>{je?.terminate(),je=null,ee||Qe();for(const[b,N]of Oe)N(null,null,b);Oe.clear()}}catch{je=null}function Ke(b,N){const E=Math.round(Math.cbrt(b.length));I.dispose(),q.dispose(),v.delete(I),v.delete(q),I=C(b,E),q=C(N,Ma),xe.uniforms.uShape.value=I,xe.uniforms.uDetail.value=q,oe.uniforms.uShape.value=I,ee=!0,Mt(),be?.()}function Qe(){const b=ss[u],N=new Uint8Array(b*b*b);let E=0;const H=()=>{if(x)return;const me=Math.min(b,E+6);eo(b,7,N,E,me),E=me,E<b?setTimeout(H,0):Ke(N,to(Ma))};setTimeout(H,0)}let be=null;const ut=new Promise(b=>be=b);je?je.postMessage({type:"noise",shape:ss[u],detail:Ma}):Qe();let Ze=null,Je=!1;function Ce(b,N,E){Ze={st:{V:b.V,Rm:b.Rm,lat:b.lat},size:N,opts:E},et()}function et(){if(Je||!Ze||x)return;const b=Ze;Ze=null,Je=!0;const N=(E,H)=>{Je=!1,!x&&(E||(E=Xn(b.st,b.size,b.opts),H=b.size),Pe(E,H),et())};if(je){const E=++rt;Oe.set(E,N),je.postMessage({type:"macro",id:E,storm:b.st,size:b.size,opts:b.opts})}else setTimeout(()=>N(null,null),0)}function Pe(b,N){ct=b,ge=N;const E=G(b,N);d.image.width===1?(lt(d),d=A=E,F=0):(A!==d&&lt(A),A=E,U=1,F=0),pe.uMacro.value=d,pe.uMacroB.value=A}function lt(b){b&&(b.dispose(),v.delete(b))}let ye={V:55,Rm:30,lat:18};function bt(b,{land:N=0,quality:E="hi"}={}){ye={V:b.V,Rm:b.Rm,lat:b.lat};const H=Vt(ye),me=H.E*(1-Math.min(1,N*1.2));pe.uStorm.value.set(H.rin0,H.tanA,me,H.s),pe.uStorm2.value.set(H.Rm,H.wallTop,b.V,H.org),pe.uHol.value.set(da(Math.max(b.V,1)),ha(Math.max(b.V,1))*100/Ha,H.Rm,qt),pe.uLand.value=N;const ne=E==="lo"||h.macro==="lo"?as:Ps;Ce(ye,ne,{land:N})}function L(b,N){const E=b*Math.PI/180,H=N*Math.PI/180,me=[Math.cos(E)*Math.cos(H),Math.cos(E)*Math.sin(H),Math.sin(E)],ne=[-Math.sin(H),Math.cos(H),0],Ve=[-Math.sin(E)*Math.cos(H),-Math.sin(E)*Math.sin(H),Math.cos(E)];oe.uniforms.uGeo.value.fromArray([...ne,...me,...Ve.map(Fe=>-Fe)])}L(18,130);async function z(){if(Z.loading||x)return Z.loading;const b=yn[u],N=()=>!x,E=(H,me,ne)=>{ne&&(w(ne),oe.uniforms[me].value=ne)};return Z.loading=(async()=>{try{const[H,me]=await Promise.all([Wt("day",b.day,N),Wt("water",b.water,N)]);H&&me&&(E("day","uDay",H),E("water","uWater",me),oe.uniforms.uEarthReady.value=1);const[ne,Ve,Fe]=await Promise.all([Wt("clouds",b.clouds,N),Wt("night",b.night,N),gn(N,u<=1?4096:2048)]);ne&&(E("clouds","uClouds",ne),oe.uniforms.uGlobalClouds.value=1),E("night","uNight",Ve),Fe&&(E("sky","uSky",Fe),oe.uniforms.uSkyReady.value=1)}catch{}})(),Z.loading}function O(b){u=Math.max(0,Math.min(Zt.length-1,b)),h=Zt[u];const N=xe.uniforms;N.uSteps.value=h.steps,N.uLightSteps.value=h.light,N.uDetailFar.value=h.detailFar,N.uFarNoise.value=h.farNoise,N.uRelief.value=u<=2?1:0,de()}function de(){const b=e.getBoundingClientRect(),N=Math.min(window.devicePixelRatio||1,h.dprMax);m=Math.max(2,Math.round(b.width*N)),f=Math.max(2,Math.round(b.height*N)),n.setPixelRatio(1),n.setSize(m,f,!1);const E=h.scale*Math.min(1,1080/Math.max(1,Math.min(m,f)*(16/9)*(9/16)));g=Math.max(16,Math.round(m*E)),c=Math.max(16,Math.round(f*E)),R.setSize(g,c),K[0].setSize(g,c),K[1].setSize(g,c),Te.setSize(m,f);const H=[Math.max(1,m>>2),Math.max(1,f>>2)],me=[Math.max(1,m>>3),Math.max(1,f>>3)];ue.forEach(ne=>ne.setSize(...H)),Me.forEach(ne=>ne.setSize(...me)),X.aspect=m/f,X.updateProjectionMatrix(),xe.uniforms.uRes.value.set(g,c),le.uniforms.uTexel.value.set(1/g,1/c),oe.uniforms.uCloudRes.value.set(g,c),ze.uniforms.uRes.value.set(m,f),We.resize(m,f),Mt()}const he=new ResizeObserver(()=>de());he.observe(e);function Mt(){le.uniforms.uReset.value=1}const ie={exposure:.5,bloom:.35,drops:0,flash:0,flashUv:[.5,.6],fog:0,fogCol:null,airLit:1,rain:0,wisp:0,light:1,vignette:.25,fade:1,clouds:!0,sigma:6,maxDist:320,relWind:[0,0,-100]};let dt=0,Tt=0,it=0,Nt=0;const y=new J,V=new ks;let D=!1;const B=new kt;function te(b,N){const E=b*Math.PI/180,H=N*Math.PI/180;Ne.set(Math.sin(H)*Math.cos(E),Math.sin(E),-Math.cos(H)*Math.cos(E)).normalize()}te(35,225);function _(b){it+=b;const N=ye,E=N.V*Math.pow(1/2.5,.5);Nt+=E/(2.5*N.Rm*1e3)*b}function Y(b){if(x)return;dt+=b,Tt++,U>0&&(F=Math.min(1,F+b/.35),F>=1&&(lt(d),d=A,F=0,U=0),pe.uMacro.value=d,pe.uMacroB.value=A),pe.uMacroMix.value=F,pe.uPat.value=Nt;const N=ye,H=.9/(N.V/(N.Rm*1e3)||1e-4),me=it%H,ne=(it+H/2)%H,Ve=h.dual?Math.abs(it/H%1-.5)*2:0;xe.uniforms.uAdv.value.set(h.dual?me:it,ne,1-Ve,h.dual?1:0),X.updateMatrixWorld(),Ee.setFromMatrix4(X.matrixWorld);const Fe=Math.tan(X.fov*Math.PI/360);Ie.set(Fe*X.aspect,Fe);const Be=xe.uniforms;Be.uCamPos.value.copy(X.position),Be.uFrame.value=Tt%4096,Be.uTime.value=dt,Be.uSigma.value=ie.sigma,Be.uMaxDist.value=ie.maxDist,Be.uPixAng.value=2*Fe/c,Be.uLightScale.value=Math.min(9,Math.max(1,(X.position.length()-Ye)/140));const ht=Tt%16+1;Be.uJit.value.set((os(ht,2)-.5)*(2/g),(os(ht,3)-.5)*(2/c));const mt=X.position.length()-Ye;ns(Math.asin(Math.max(-1,Math.min(1,Ne.dot(X.position.clone().normalize()))))||.6,Math.max(mt,2));const pa=ns(Math.asin(Ne.y),8);Be.uSunCol.value.set(pa[0],pa[1],pa[2]);const xa=ie.airLit;if(Be.uSkyAmb.value.set(.42*xa+.05,.52*xa+.06,.72*xa+.07),n.setClearColor(0,1),ie.clouds&&ee&&d.image.width>1){S(h.shell&&mt>30?Re:xe,R);const _e=K[we],Gt=K[1-we],Rt=D?2*Math.acos(Math.min(1,Math.abs(V.dot(X.quaternion)))):1,St=le.uniforms;Se.copy(X.position).sub(y),B.makeRotationFromQuaternion(V).invert(),De.multiplyMatrices(ae,B),St.uHist.value=_e.texture,St.uBlend.value=Math.min(.55,(h.shell?.3:.1)+Rt*6+Math.min(.3,Se.length()*.02)),D||(St.uReset.value=1),S(le,Gt),St.uReset.value=0,we=1-we,oe.uniforms.uCloud.value=Gt.texture,oe.uniforms.uCloudsOn.value=1}else oe.uniforms.uCloudsOn.value=0;y.copy(X.position),V.copy(X.quaternion),ae.copy(X.projectionMatrix),D=!0;const qe=oe.uniforms;{const _e=X.position,Gt=_e.length(),Rt=Math.hypot(_e.x,_e.z),St=Ye*Math.atan2(Rt,_e.y),Wa=Rt>1e-9?St/Rt:1;qe.uCamLocal.value.set(_e.x*Wa,-_e.z*Wa,Gt-Ye),qe.uCamTheta.value=Math.atan2(-_e.z,_e.x),qe.uPixFull.value=2*Math.tan(X.fov*Math.PI/360)/f;const Ka=Ds(_e);qe.uCamEast.value.copy(Ka.east),qe.uCamNorth.value.copy(Ka.north)}qe.uAirLit.value=ie.airLit,qe.uFog.value=ie.fog,ie.fogCol?qe.uFogCol.value.set(...ie.fogCol):qe.uFogCol.value.set(.25,.29,.34).multiplyScalar(.3+.7*ie.airLit),qe.uTime.value=dt,qe.uFlash.value=ie.flash,qe.uFlashUv.value.set(...ie.flashUv),S(oe,Te),n.setRenderTarget(Te),We.render(n,X,b,ie),Xe.children.length&&n.render(Xe,X);const ft=ze.uniforms;h.bloom&&ie.bloom>0?(ke.uniforms.uSrc.value=Te.texture,ke.uniforms.uTexel.value.set(1/m,1/f),ke.uniforms.uThreshold.value=1.2/Math.max(ie.exposure,.05),S(ke,ue[0]),$(ue,m>>2,f>>2),ke.uniforms.uSrc.value=ue[0].texture,ke.uniforms.uTexel.value.set(4/m,4/f),ke.uniforms.uThreshold.value=0,S(ke,Me[0]),$(Me,m>>3,f>>3),ft.uBloom.value=ie.bloom):ft.uBloom.value=0,ft.uExposure.value=ie.exposure,ft.uDrops.value=ie.drops,ft.uTime.value=dt,ft.uVignette.value=ie.vignette,ft.uFade.value=ie.fade,S(ze,null)}const ae=new kt;function $(b,N,E){ve.uniforms.uSrc.value=b[0].texture,ve.uniforms.uDir.value.set(1/Math.max(1,N),0),S(ve,b[1]),ve.uniforms.uSrc.value=b[1].texture,ve.uniforms.uDir.value.set(0,1/Math.max(1,E)),S(ve,b[0])}const ce=new J;function se(b){ce.copy(b).project(X);const N=e.getBoundingClientRect();return{x:(ce.x*.5+.5)*N.width,y:(-ce.y*.5+.5)*N.height,behind:ce.z>1||ce.z<-1}}const Ae=b=>{b.preventDefault(),s.onContextLost?.()};e.addEventListener("webglcontextlost",Ae),de(),O(u);function Ue(){if(!x){x=!0,he.disconnect(),e.removeEventListener("webglcontextlost",Ae),je?.terminate(),je=null,Xe.traverse(b=>{b.geometry?.dispose(),b.material?.dispose?.()});for(const b of v)b.dispose?.();v.clear();for(const b of[d,A])b?.dispose();n.dispose()}}return{renderer:n,camera:X,overlay:Xe,ready:ut,gpuName:i,get tier(){return u},get noiseReady(){return ee},macro:()=>({data:ct,size:ge}),setTier:O,setStorm:bt,setGeo:L,setSun:te,sun:Ne,advance:_,fx:ie,render:Y,resize:de,project:se,loadEarth:z,cut:Mt,destroy:Ue,size:()=>[m,f],_debug:()=>({cloudRT:R,hist:K,cloudMat:xe,compMat:oe,CW:g,CH:c,W:m,H:f})}}function no(){const n=new zt;n.setAttribute("position",new wt([0,-1,0,1,-1,0,1,1,0,0,1,0],3)),n.setIndex([0,1,2,0,2,3]);const r=(j,T)=>{const S=new hn;S.index=n.index,S.setAttribute("position",n.getAttribute("position"));const k=new Float32Array(j*4);for(let C=0;C<k.length;C++)k[C]=Math.random()*T;return S.setAttribute("seed",new mn(k,4)),S.instanceCount=j,S},o=r(1100,1),l=r(300,1),i={uVel:{value:new J},uDrift:{value:new J},uBox:{value:40},uAmt:{value:0},uLight:{value:1},uRes:{value:new Ge(1,1)},uProj:{value:new kt}},u=new Pa({glslVersion:Fa,uniforms:i,vertexShader:`
      in vec4 seed;
      uniform vec3 uVel, uDrift;
      uniform float uBox, uAmt;
      uniform vec2 uRes;
      uniform mat4 uProj;
      out float vA;
      out float vU;
      void main() {
        vec3 p = (fract(seed.xyz - uDrift / uBox) - 0.5) * uBox;
        p.z -= uBox * 0.5 + 1.0; // keep the box in front of the camera
        vec3 tail = p - uVel * (0.012 + 0.012 * seed.w);
        vec4 a = uProj * vec4(p, 1.0), b = uProj * vec4(tail, 1.0);
        vec2 sa = a.xy / a.w, sb = b.xy / b.w;
        vec2 dir = sb - sa;
        float len = length(dir * uRes);
        vec2 nrm = normalize(vec2(-dir.y, dir.x) * uRes + 1e-5) / uRes * 1.2;
        float k = position.x;
        vec4 c = mix(a, b, k);
        c.xy += nrm * position.y * c.w;
        vU = k;
        vA = uAmt * (0.25 + 0.75 * seed.w) * smoothstep(0.0, 6.0, len) * smoothstep(-0.5, -6.0, p.z) * (a.w > 0.0 && b.w > 0.0 ? 1.0 : 0.0);
        gl_Position = c;
      }`,fragmentShader:`
      precision highp float;
      in float vA;
      in float vU;
      uniform float uLight;
      out vec4 oColor;
      void main() {
        float a = vA * sin(3.14159 * vU);
        oColor = vec4(vec3(0.7, 0.75, 0.82) * (0.3 + uLight) * a * 0.42, 1.0);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:rn}),h={uDrift:{value:new J},uBox:{value:1500},uAmt:{value:0},uCol:{value:new J(.3,.32,.35)},uProj:{value:new kt},uTime:{value:0}},m=new Pa({glslVersion:Fa,uniforms:h,vertexShader:`
      in vec4 seed;
      uniform vec3 uDrift;
      uniform float uBox, uTime;
      uniform mat4 uProj;
      out vec2 vQ;
      out float vA;
      out float vS;
      void main() {
        vec3 p = (fract(seed.xyz - uDrift / uBox) - 0.5) * uBox;
        float size = 60.0 + 180.0 * seed.w;
        float d = length(p);
        vec2 corner = vec2(position.x * 2.0 - 1.0, position.y);
        vec3 c = p + vec3(corner * size, 0.0);
        vQ = corner;
        vS = seed.w;
        vA = smoothstep(uBox * 0.5, uBox * 0.25, d) * smoothstep(20.0, 120.0, d) * step(p.z, -10.0);
        gl_Position = uProj * vec4(c, 1.0);
      }`,fragmentShader:`
      precision highp float;
      in vec2 vQ;
      in float vA;
      in float vS;
      uniform float uAmt;
      uniform vec3 uCol;
      out vec4 oColor;
      void main() {
        float r = length(vQ);
        float a = smoothstep(1.0, 0.15, r) * (0.7 + 0.3 * sin(vQ.x * 5.0 + vS * 20.0) * sin(vQ.y * 4.0 - vS * 9.0));
        a *= vA * uAmt * 0.6;
        // some wisps are darker rain-soaked scud, some lighter
        vec3 c = uCol * mix(0.55, 1.6, fract(vS * 7.31));
        oColor = vec4(c * a, a);
      }`,transparent:!0,depthTest:!1,depthWrite:!1,blending:un,blendSrc:cn,blendDst:ln}),f=new La(o,u),g=new La(l,m);f.frustumCulled=g.frustumCulled=!1;const c=new Ea;c.add(g,f);const x=new dn,v=new J,w=new J,P=new J,p=new ks;return{resize(j,T){i.uRes.value.set(j,T)},render(j,T,S,k){k.rain<=.001&&k.wisp<=.001||(p.copy(T.quaternion).invert(),P.set(...k.relWind).applyQuaternion(p),v.addScaledVector(P,S),w.addScaledVector(P,S*1),i.uVel.value.copy(P),i.uDrift.value.copy(v),i.uAmt.value=k.rain,i.uLight.value=k.light,i.uProj.value.copy(T.projectionMatrix),h.uDrift.value.copy(w),h.uAmt.value=k.wisp,h.uCol.value.set(.25*k.light,.27*k.light,.3*k.light),h.uProj.value.copy(T.projectionMatrix),f.visible=k.rain>.001,g.visible=k.wisp>.001,j.render(c,x))},dispose(){o.dispose(),l.dispose(),n.dispose(),u.dispose(),m.dispose()}}}const Bt=Math.PI/180,Et=new J,Xt=new J,Sa=new J,ja=new J,rs=new kt;function oo(e,s){Dt(s.e,s.n,s.h,e.position);const n=Ds(e.position),r=s.yaw*Bt,o=s.pitch*Bt,l=(s.roll||0)*Bt;ja.copy(n.north).multiplyScalar(Math.cos(r)).addScaledVector(n.east,Math.sin(r)),Et.copy(ja).multiplyScalar(Math.cos(o)).addScaledVector(n.up,Math.sin(o)).normalize(),Xt.crossVectors(ja,n.up).normalize(),Sa.crossVectors(Xt,Et).normalize(),l&&(Xt.applyAxisAngle(Et,-l),Sa.applyAxisAngle(Et,-l)),rs.makeBasis(Xt,Sa,Et.clone().negate()),e.quaternion.setFromRotationMatrix(rs),s.fov&&e.fov!==s.fov&&(e.fov=s.fov,e.updateProjectionMatrix()),e.updateMatrixWorld()}function ls({e=0,n:s=0,d:n,yaw:r=0,pitch:o=-60,fov:l=45}){const i=o*Bt,u=r*Bt,h=n*Math.cos(i);return{e:e-Math.sin(u)*h,n:s-Math.cos(u)*h,h:8-n*Math.sin(i),yaw:r,pitch:o,roll:0,fov:l}}const It=(e,s,n)=>Math.min(n,Math.max(s,e)),Q=(e,s,n)=>{const r=It((n-e)/(s-e),0,1);return r*r*(3-2*r)},yt=(e,s,n)=>e+(s-e)*n;function _t(e){const s=e.length,n=e.map(i=>i[0]),r=e.map(i=>i[1]),o=[],l=new Array(s).fill(0);for(let i=0;i<s-1;i++)o.push((r[i+1]-r[i])/(n[i+1]-n[i]));l[0]=o[0],l[s-1]=o[s-2];for(let i=1;i<s-1;i++)l[i]=o[i-1]*o[i]<=0?0:3*(o[i-1]+o[i])/((2*o[i]+o[i-1])/o[i-1]+(o[i]+2*o[i-1])/o[i]);return i=>{if(i<=n[0])return r[0];if(i>=n[s-1])return r[s-1];let u=0;for(;i>n[u+1];)u++;const h=n[u+1]-n[u],m=(i-n[u])/h,f=2*m**3-3*m**2+1,g=m**3-2*m**2+m,c=-2*m**3+3*m**2,x=m**3-m**2;return f*r[u]+g*h*l[u]+c*r[u+1]+x*h*l[u+1]}}const $e={S2:12,S3:27,S4:41,S5:45,S6:70},Ct=70,ta=30,Ba=_t([[0,120],[12,70],[27,36],[41,26],[45,23],[58,13],[70,4]]),ro=_t([[0,0],[12,.3],[24,1.6],[34,2.5],[41,2.6],[42.2,2.5],[45.5,.15],[50,0],[70,0]]),lo=_t([[0,.05],[12,.12],[24,.45],[30,.9],[40,1],[41.6,.7],[42.6,.05],[45,0],[70,0]]),io=[{t:31.2,uv:[.32,.66],k:1},{t:36.6,uv:[.71,.58],k:1.25}],co=[{t:19.5,k:.35},{t:33,k:.7},{t:37.4,k:1}];function uo(e){return e<$e.S2?"S1":e<$e.S3?"S2":e<$e.S4?"S3":e<$e.S5?"S4":e<$e.S6?"S5":"S6"}function ho(e,s){const n=(r,o)=>Math.sin(e*r+o);return{yaw:s*(.55*n(7.3,.2)+.3*n(13.1,1.1)+.15*n(23.7,2.3)),pitch:s*(.6*n(8.9,.7)+.3*n(15.7,2.9)+.2*n(29.3,.4)),roll:s*(.7*n(5.1,1.9)+.3*n(11.3,.3))}}function mo(e,s=1,n=!1,r={yaw:0,pitch:0}){const o=It(e,0,1e9),l=uo(o);let i=Ba(Math.min(o,Ct))*s,u=0,h=-i,m=0,f=0,g=0,c=3;const x=Q(45,70,o);if(u=5.5*s*Math.sin(Math.PI*x)*(o<70?1:0),o>=45&&o<70&&(m=yt(0,78,Q(46,54,o))*(1-Q(57,64,o))-18*Q(60,66,o)*(1-Q(66,70,o)),f=yt(3,20,Q(47,55,o))*(1-Q(57,62,o))+12*Q(58,63,o)+38*Q(64,69,o)*(1-Q(69.5,70,o)),g=n?0:20*Q(45.5,50,o)*(1-Q(54,60,o))),o>=70){const C=(o-70)*.035;u=5*s*Math.sin(C),h=-5*s*Math.cos(C),i=5*s,m=C*180/Math.PI+90,f=12}m+=r.yaw,f=It(f+r.pitch,-60,80);const v=n?0:lo(Math.min(o,Ct)),w=ho(o,v);n||(m+=w.yaw*.8,f+=w.pitch*.9,g+=It(w.roll*4,-4,4));const P=n?60:o<12?55:o<27?yt(55,58,Q(12,27,o)):o<41?yt(58,60,Q(27,32,o)):yt(60,68,Q(41.5,46,o));let p=ro(Math.min(o,Ct));n&&(p=Math.min(p,1.6));const j=Q(52,40,i/s)*(1-Q(25.5,23,i/s)),T=Q(95,72,i/s)*.5*Q(28,38,i/s),S=Math.max(j,T*.6),k=n?0:fo(o);return{phase:l,t:o,e:u,n:h,h:c,r:i,yaw:m,pitch:f,roll:g,fov:P,ev:p,shake:v,rain:S,wisp:j,drops:o<41?S*.9:Math.max(0,.9*(1-(o-41)/2))*(o<43?1:0),fog:.004+.05*j+.012*T,airLit:yt(1,.18,Math.max(j,T*.7))*(1-Q(23,18,i/s))+Q(23,18,i/s),flash:k.k,flashUv:k.uv,lock:o>=$e.S3+10&&o<$e.S6,sound:{wind:j*.9+T*.35+.05,rain:S,creak:v,engine:1}}}function fo(e){for(const s of io){const n=e-s.t;if(n>=0&&n<.9)return{k:(Math.exp(-n*9)+.6*(n>.32?Math.exp(-(n-.32)*10):0))*s.k,uv:s.uv}}return{k:0,uv:[.5,.6]}}const po=_t([[0,Math.log(3)],[5,Math.log(16)],[12,Math.log(120)],[22,Math.log(1500)],[30,Math.log(5e3)]]),xo=_t([[0,6],[4,14],[6,0],[12,-40],[22,-86],[30,-80]]);function is(e,s=!1){const n=It(e,0,ta),r=Math.exp(po(n)),o=xo(n),l=30*Q(22,30,n),i=Math.max(-o,4),u=Q(4,9,n)*Math.max(0,r-10)/Math.tan(i*Math.PI/180),h=l*Math.PI/180,m=-Math.sin(h)*u,f=-6*(1-Q(4,9,n))-Math.cos(h)*u,g=s?55:yt(66,46,Q(6,22,n));return{phase:n<5?"P1":n<12?"P2":n<22?"P3":"P4",t:n,e:m,n:f,h:r,yaw:l,pitch:o,roll:0,fov:g,ev:0,shake:0,rain:0,wisp:0,drops:0,fog:.004*(1-Q(0,5,n)),airLit:1,flash:0,flashUv:[.5,.5],lock:!0,sound:{wind:.05*(1-Q(0,6,n)),rain:0,creak:0,engine:1-Q(0,5,n),drone:Q(4,16,n)*(1-Q(22,30,n)*.9)}}}function cs(e,s=1){if(e>=$e.S6)return 1;const n=Math.abs(Ba(Math.min(e+.25,Ct))-Ba(Math.max(e-.25,0)))*s/.5;return Math.max(1,Math.round(n*1e3/100))}const us="wedulab:typhoon:sfx";function vo(){let e=null,s=null,n=null,r=null,o=!0;try{o=localStorage.getItem(us)!=="0"}catch{}const l={wind:0,rain:0,engine:0,creak:0,drone:0};let i=0;function u(){if(!o)return null;if(!e){const c=window.AudioContext||window.webkitAudioContext;if(!c)return null;e=new c,s=e.createGain(),s.gain.value=.55;const x=e.createDynamicsCompressor();x.threshold.value=-6,x.knee.value=0,x.ratio.value=20,x.attack.value=.002,x.release.value=.15,s.connect(x).connect(e.destination),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);const v=n.getChannelData(0);for(let w=0;w<v.length;w++)v[w]=Math.random()*2-1;r=m()}return e.state==="suspended"&&e.resume(),e}function h(){const c=e.createBufferSource();return c.buffer=n,c.loop=!0,c.start(0,Math.random()*1.5),c}function m(){const c=h(),x=e.createBiquadFilter();x.type="bandpass",x.Q.value=.8,x.frequency.value=300;const v=e.createGain();v.gain.value=0,c.connect(x).connect(v).connect(s);const w=h(),P=e.createBiquadFilter();P.type="highpass",P.frequency.value=3200;const p=e.createGain();p.gain.value=0,w.connect(P).connect(p).connect(s);const j=e.createGain();j.gain.value=0;const T=e.createBiquadFilter();T.type="lowpass",T.frequency.value=420;const S=e.createOscillator(),k=e.createOscillator();S.type=k.type="sawtooth",S.frequency.value=72,k.frequency.value=72.9,S.connect(T),k.connect(T),T.connect(j).connect(s),S.start(),k.start();const C=e.createGain();C.gain.value=0;const I=e.createOscillator(),q=e.createOscillator();return I.frequency.value=55,q.frequency.value=55.35,I.connect(C),q.connect(C),C.connect(s),I.start(),q.start(),{wbp:x,wg:v,rg:p,eg:j,elp:T,o1:S,o2:k,dg:C,srcs:[c,w,S,k,I,q]}}function f({f:c,q:x=1,type:v="bandpass",peak:w=.3,attack:P=.01,decay:p=.4,at:j=0}){const T=e.currentTime+j,S=e.createBufferSource();S.buffer=n;const k=e.createBiquadFilter();k.type=v,k.frequency.value=c,k.Q.value=x;const C=e.createGain();C.gain.setValueAtTime(1e-4,T),C.gain.exponentialRampToValueAtTime(w,T+P),C.gain.exponentialRampToValueAtTime(1e-4,T+P+p),S.connect(k).connect(C).connect(s),S.start(T,Math.random()),S.stop(T+P+p+.1)}function g(c,x,v,w=.12,P=0){const p=e.currentTime+P,j=e.createOscillator();j.frequency.setValueAtTime(c,p),j.frequency.exponentialRampToValueAtTime(x,p+v);const T=e.createGain();T.gain.setValueAtTime(1e-4,p),T.gain.exponentialRampToValueAtTime(w,p+.01),T.gain.exponentialRampToValueAtTime(1e-4,p+v),j.connect(T).connect(s),j.start(p),j.stop(p+v+.05)}return{on:()=>o,set(c){o=!!c;try{localStorage.setItem(us,o?"1":"0")}catch{}!o&&e&&e.suspend(),o&&u()},unlock:()=>u(),targets(c){if(Object.assign(l,c),!e||!r||!o)return;const x=e.currentTime,v=.25;r.wg.gain.setTargetAtTime(.5*l.wind**1.4,x,v),r.wbp.frequency.setTargetAtTime(200+1e3*l.wind,x,v),r.rg.gain.setTargetAtTime(.22*l.rain,x,v),r.eg.gain.setTargetAtTime(.05*l.engine*(1+.3*l.creak),x,.4),r.elp.frequency.setTargetAtTime(380+160*l.creak,x,.3),r.dg.gain.setTargetAtTime(.09*l.drone,x,.8)},tick(c){!e||!o||l.creak<.3||(i-=c,i<=0&&(i=.35+Math.random()*1.4/l.creak,f({f:900+Math.random()*1400,q:18,peak:.08*l.creak,attack:.005,decay:.12+Math.random()*.2})))},thunder(c=1,x=1.5){u()&&(f({f:140,q:.7,type:"lowpass",peak:.55*c,attack:.03,decay:3.2,at:x}),f({f:70,q:.5,type:"lowpass",peak:.4*c,attack:.25,decay:4.5,at:x+.2}))},sonde(){u()&&(f({f:2400,q:6,peak:.12,attack:.002,decay:.05}),g(880,440,.25,.06,.05))},ping(c=!0){u()&&g(c?660:330,c?990:300,.18,.06)},stopAll(){this.targets({wind:0,rain:0,engine:0,creak:0,drone:0})},destroy(){try{r?.srcs.forEach(c=>c.stop()),e?.close()}catch{}e=null,r=null}}}const ds={genesis:{d:3600,yaw:0,pitch:-88,fov:45},spin:{d:3e3,yaw:0,pitch:-87,fov:45},structure:{d:2300,yaw:25,pitch:-64,fov:45},track:{d:3400,yaw:0,pitch:-80,fov:45},quiz:{d:5200,yaw:10,pitch:-82,fov:45}},Qt=.95,ka=Math.PI/180,yo=e=>e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,go=e=>((e+180)%360+360)%360-180;function wo(e,s){return s<ua(e.Rm,3)?"eye":s<1.6*e.Rm?"wall":"band"}function bo({host:e,onFrame:s,onCaption:n,onTier:r,onPhase:o,onError:l,onFlightEnd:i,onAscentEnd:u}={}){const h=document.createElement("canvas");h.className="typhoon-canvas",h.tabIndex=0,h.setAttribute("aria-label","3D"),e.appendChild(h);const m=new URLSearchParams(window.location.search);let f=wn();const g=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);let c;try{c=so(h,{tier:1,onContextLost:()=>l?.("lost"),preserve:m.has("shot")})}catch(y){throw h.remove(),y}const x=m.has("tier")?+m.get("tier"):bn(c.gpuName,g);let[v,w,P]=Za(f,x);m.has("tier")&&(w=P=v=Math.max(0,Math.min(4,x)));let p=Ja(v,w,P);c.setTier(v),r?.(v);const j=vo(),T=window.matchMedia?.("(prefers-reduced-motion: reduce)");let S=!!T?.matches,k=!1,C={V:55,Rm:30,lat:18},I=0,q=null;function ee(y,{land:V=0,live:D=!1}={}){C={V:y.V,Rm:y.Rm,lat:y.lat};const B=performance.now();D?(q={st:C,land:V},B-I>160&&(c.setStorm(C,{land:V,quality:"lo"}),I=B),clearTimeout(ee.hiTimer),ee.hiTimer=setTimeout(()=>c.setStorm(q.st,{land:q.land}),450)):c.setStorm(C,{land:V})}ee(C),c.setGeo(18,130);let G="orbit",d={...ds.genesis},A=ls(d),F=null,U=0,W=0,Z=!1,re=0;const R={yaw:0,pitch:0};let K=600,we=!1;const Te=new Set;let ue="";function Me(y,V,D){const B=Math.exp(Math.log(Math.max(y.h,.5))+(Math.log(Math.max(V.h,.5))-Math.log(Math.max(y.h,.5)))*D);return{e:y.e+(V.e-y.e)*D,n:y.n+(V.n-y.n)*D,h:B,yaw:y.yaw+go(V.yaw-y.yaw)*D,pitch:y.pitch+(V.pitch-y.pitch)*D,roll:(y.roll||0)*(1-D),fov:y.fov+(V.fov-y.fov)*D}}function pe(y,V=2.2){G="orbit",Z=!1,d={...d,...typeof y=="string"?ds[y]:y},F={from:{...A},k:0,dur:S?.01:V},j.stopAll()}function Ne(){j.unlock(),G="flight",U=m.has("t")?+m.get("t"):0,Z=!0,re=0,R.yaw=R.pitch=0,Te.clear(),F=null,c.cut(),ue=""}function Ee(){G==="flight"&&U<$e.S6&&(U=$e.S6,c.cut())}function Ie(){j.unlock(),G="ascent",W=0,Z=!0,we=!1,c.loadEarth(),c.cut()}function xe(){G==="ascent"&&(W=ta)}function Re(){if(G!=="flight")return null;const y=Math.max(.5,Math.hypot(A.e,A.n));return j.sonde(),{r:y,wind:nt(C,y),p:za(C,y),rain:As(C,y),zone:wo(C,y),t:U}}const De=48,Se=28,le={on:!1,pts:[],lat:18,arrows:!1},oe=new zt;oe.setAttribute("position",new wt(new Float32Array(De*(Se-1)*2*3),3)),oe.setAttribute("color",new wt(new Float32Array(De*(Se-1)*2*3),3));const ke=new Qa(oe,new wa({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1}));ke.frustumCulled=!1,ke.visible=!1;const ve=new zt;ve.setAttribute("position",new wt(new Float32Array(54),3)),ve.setAttribute("color",new wt(new Float32Array(54),3));const ze=new Qa(ve,new wa({vertexColors:!0,transparent:!0,depthTest:!1,depthWrite:!1}));ze.frustumCulled=!1,ze.visible=!1,c.overlay.add(ke,ze);function We(y){le.lat=y,le.on=!0,le.pts=[];for(let V=0;V<De;V++){const D=V/De*Math.PI*2,B=820+120*Math.sin(V*2.7),te={x:B*Math.cos(D),y:B*Math.sin(D),vx:0,vy:0,trail:[],done:!1};for(let _=0;_<Se;_++)te.trail.push([te.x,te.y]);le.pts.push(te)}ke.visible=!0}const Xe=y=>(Math.sign(y)||1)*Math.min(2.6,1.25*Math.abs(Math.sin(y*ka))/Math.sin(20*ka));function X(){if(!le.on)return;const y=Math.abs(le.lat)<.5?0:Xe(le.lat),V=6,D=.012;for(const $ of le.pts)if(!$.done){for(let ce=0;ce<V;ce++){const se=Math.hypot($.x,$.y);if(se<35){$.done=!0;break}const Ae=900/(1+se/600),Ue=-Ae*$.x/se-.25*$.vx+y*$.vy,b=-Ae*$.y/se-.25*$.vy-y*$.vx;$.vx+=Ue*D,$.vy+=b*D,$.x+=$.vx*D,$.y+=$.vy*D}$.trail.push([$.x,$.y]),$.trail.length>Se&&$.trail.shift()}const B=oe.attributes.position.array,te=oe.attributes.color.array;let _=0;const Y=new J;for(const $ of le.pts)for(let ce=0;ce<Se-1;ce++)for(const se of[ce,ce+1]){Dt($.trail[se][0],$.trail[se][1],20,Y),B[_]=Y.x,B[_+1]=Y.y,B[_+2]=Y.z;const Ae=se/Se*($.done?.35:1)*2.4;te[_]=.55*Ae,te[_+1]=.85*Ae,te[_+2]=1.2*Ae,_+=3}oe.attributes.position.needsUpdate=!0,oe.attributes.color.needsUpdate=!0;const ae=le.pts.find($=>!$.done)||le.pts[0];if(ze.visible=le.arrows&&!!ae,ze.visible){const $=Math.hypot(ae.x,ae.y)||1,ce=Math.hypot(ae.vx,ae.vy)||1,se=170,Ae=[[-ae.x/$*se,-ae.y/$*se,[3,.6,.5]],[(y>=0?ae.vy:-ae.vy)/ce*se*Math.min(1,Math.abs(y)),(y>=0?-ae.vx:ae.vx)/ce*se*Math.min(1,Math.abs(y)),[3,2,.4]],[ae.vx/ce*se,ae.vy/ce*se,[2.6,2.6,2.6]]],Ue=ve.attributes.position.array,b=ve.attributes.color.array;let N=0;const E=(H,me,ne)=>{Dt(H,me,22,Y),Ue[N]=Y.x,Ue[N+1]=Y.y,Ue[N+2]=Y.z,b[N]=ne[0],b[N+1]=ne[1],b[N+2]=ne[2],N+=3};for(const[H,me,ne]of Ae){const Ve=ae.x+H,Fe=ae.y+me,Be=Math.hypot(H,me)||1,ht=H/Be,mt=me/Be;E(ae.x,ae.y,ne),E(Ve,Fe,ne),E(Ve,Fe,ne),E(Ve-ht*40-mt*25,Fe-mt*40+ht*25,ne),E(Ve,Fe,ne),E(Ve-ht*40+mt*25,Fe-mt*40-ht*25,ne)}ve.attributes.position.needsUpdate=!0,ve.attributes.color.needsUpdate=!0}}function je(){le.on=!1,ke.visible=ze.visible=!1}const Oe=new zt;Oe.setAttribute("position",new wt(new Float32Array(192),3));const rt=new fn(Oe,new wa({color:new pn(3,2,.6),transparent:!0,depthTest:!1,depthWrite:!1}));rt.frustumCulled=!1,rt.visible=!1,c.overlay.add(rt);function ct(y,V=0,D=700){if(rt.visible=y,!y)return;const B=V*ka,te=Oe.attributes.position.array,_=new J;for(let Y=0;Y<64;Y++){const ae=-D+2*D*Y/63;Dt(ae*Math.cos(B),ae*Math.sin(B),18,_),te.set([_.x,_.y,_.z],Y*3)}Oe.attributes.position.needsUpdate=!0}const ge=new xn,Ke=new Ge;function Qe(y,V){const D=h.getBoundingClientRect();Ke.set((y-D.left)/D.width*2-1,-((V-D.top)/D.height)*2+1),ge.setFromCamera(Ke,c.camera);const B=ge.ray.origin,te=ge.ray.direction,_=Ye+12,Y=B.dot(te),ae=B.lengthSq()-_*_,$=Y*Y-ae;if($<0)return null;const ce=-Y-Math.sqrt($);if(ce<0)return null;const se=B.clone().addScaledVector(te,ce),Ae=Math.hypot(se.x,se.z),Ue=Ye*Math.atan2(Ae,se.y);return{e:se.x/(Ae||1)*Ue,n:-se.z/(Ae||1)*Ue,r:Ue,world:se}}function be(y,V){const{data:D,size:B}=c.macro();if(!D)return 0;const[te,_]=B,Y=(V/(2*Math.PI)%1+1)%1*te,ae=Math.log(Math.max(y,1))/Es*_,$=Math.min(te-1,Math.floor(Y)),se=(Math.min(_-1,Math.max(0,Math.floor(ae)))*te+$)*4;return{cov:D[se]/255,canopy:D[se+2]/255}}function ut(y,V){const D=Qe(y,V);if(!D||D.r>Ls*.6)return null;const B=Vt(C),te=Math.atan2(D.n,D.e)-B.s*Je(),_=be(D.r,te);let Y="clear";return D.r<ua(C.Rm,12)&&B.E>.5?Y="eye":D.r<1.9*C.Rm?Y="eyewall":_.cov>.3&&D.r>B.moat[0]?Y="band":_.canopy>.35?Y="outflow":_.cov>.25&&(Y="band"),{id:Y,r:D.r,e:D.e,n:D.n,world:D.world}}let Ze=0;const Je=()=>Ze;let Ce=null;const et=y=>{j.unlock(),Ce={x:y.clientX,y:y.clientY,x0:y.clientX,y0:y.clientY,moved:!1},h.setPointerCapture?.(y.pointerId)},Pe=y=>{if(!Ce)return;const V=y.clientX-Ce.x,D=y.clientY-Ce.y;Ce.x=y.clientX,Ce.y=y.clientY,Math.hypot(y.clientX-Ce.x0,y.clientY-Ce.y0)>4&&(Ce.moved=!0),G==="orbit"&&!F?(d.yaw-=V*.25,d.pitch=Math.max(-89.5,Math.min(-12,d.pitch-D*.2))):G==="flight"&&U>=$e.S5+20&&(R.yaw-=V*.2,R.pitch=Math.max(-40,Math.min(60,R.pitch+D*.15)))},lt=y=>{Ce&&!Ce.moved&&Nt.onClick?.(y.clientX,y.clientY),Ce=null},ye=y=>{G==="orbit"&&(y.preventDefault(),d.d=Math.max(600,Math.min(9e3,d.d*Math.exp(y.deltaY*.0012))))};h.addEventListener("pointerdown",et),window.addEventListener("pointermove",Pe),window.addEventListener("pointerup",lt),h.addEventListener("wheel",ye,{passive:!1});const bt=y=>S=y.matches;T?.addEventListener?.("change",bt);let L=0,z=performance.now(),O=!1,de=0,he=1,Mt=1,ie=-.9;function dt(y){L=requestAnimationFrame(dt);const V=y-z;z=y;const D=Math.min(.1,V/1e3);let B,te={};if(G==="flight"){Z&&(U+=D);const _=C.Rm/30;U>Ct&&U-D<=Ct&&i?.(),B=mo(U,_,S,R),B.e+=re;for(const Y of co)U>=Y.t&&!Te.has(Y.t)&&(Te.add(Y.t),j.thunder(Y.k,S?.4:1+Math.random()),n?.(Y.k>.8?"thunderNear":"thunder"));B.phase!==ue&&(ue=B.phase,o?.(B.phase)),j.targets(B.sound),j.tick(D),c.advance(D*Math.max(8,cs(U,_))),te={exposure:Qt*Math.pow(2,B.ev),drops:B.drops,rain:B.rain,wisp:B.wisp,fog:B.fog,airLit:B.airLit,light:B.airLit,flash:k?B.flash*.35:B.flash,flashUv:B.flashUv,maxDist:320,relWind:[(Math.sign(C.lat)||1)*nt(C,Math.max(B.r,.5))*1.1,-4,100]}}else G==="ascent"&&(Z&&!we&&(W+=D),W>=ta&&Z&&(Z=!1,d={d:5100,yaw:30,pitch:-80,fov:46},G="orbit",F={from:{...is(ta,S)},k:0,dur:1.2},K=1800,u?.()),B=is(W,S),j.targets(B.sound),c.advance(D*60),te={exposure:Qt*Math.pow(2,-.15*Math.min(1,W/10)),airLit:1,fog:B.fog,maxDist:2500});if(G==="orbit"){const _=ls(d);F?(F.k=Math.min(1,F.k+D/F.dur),B=Me(F.from,_,yo(F.k)),F.k>=1&&(F=null)):B=_,c.advance(D*K),te={exposure:Qt*Math.pow(2,ie),airLit:1,fog:0,maxDist:2500}}if(A=B,oo(c.camera,B),X(),he+=(Mt-he)*Math.min(1,D*3),Object.assign(c.fx,{exposure:Qt,drops:0,rain:0,wisp:0,fog:0,airLit:1,light:1,flash:0,flashUv:[.5,.5],maxDist:320,relWind:[0,0,-100]},te,{fade:he}),c.render(D),B.lock&&p.hold(.6),!m.has("tier")){const _=p.update(V);_!==null&&_!==c.tier&&(c.setTier(_),r?.(_))}if(de+=D,de>.12&&s){de=0;const _=Math.hypot(B.e,B.n);s({mode:G,phase:B.phase||null,t:G==="flight"?U:W,r:_,wind:nt(C,Math.max(_,.5)),p:za(C,Math.max(_,.5)),comp:G==="flight"?cs(U,C.Rm/30):null,h:B.h,tier:c.tier})}}L=requestAnimationFrame(dt);const Tt=c.advance;c.advance=y=>{const V=C.V*Math.pow(.4,.5);Ze+=V/(2.5*C.Rm*1e3)*y,Tt(y)};const it=()=>{document.hidden&&p.hold(2)};document.addEventListener("visibilitychange",it);const Nt={renderer:c,onClick:null,get mode(){return G},get storm(){return C},get qualityMode(){return f},gpuName:c.gpuName,ready:c.ready,setStorm:ee,setGeo:(y,V)=>c.setGeo(y,V),goOrbit:pe,setSpinRate:y=>K=y,setOrbitEv:y=>ie=y,dim:y=>Mt=y,startFlight:Ne,skipFlight:Ee,startAscent:Ie,skipAscent:xe,dropSonde:Re,steer:y=>re=Math.max(-4,Math.min(4,re+y)),holdAscent:y=>we=y,get flightT(){return U},releaseTracers:We,clearTracers:je,setArrows:y=>le.arrows=y,setTracerLat:y=>le.lat=y,setSection:ct,pickStructure:ut,loadEarth:()=>c.loadEarth(),project:y=>c.project(y),localPoint:(y,V,D)=>Dt(y,V,D,new J),setReduced:y=>S=y,__setT:y=>{U=y,c.cut()},setLessFlash:y=>k=y,sound:j,setQualityMode(y){f=y,Mn(y),[v,w,P]=Za(y,x),p=Ja(Math.min(P,Math.max(w,c.tier)),w,P),c.setTier(p.tier),r?.(p.tier)},tiers:Zt,destroy(){O||(O=!0,cancelAnimationFrame(L),clearTimeout(ee.hiTimer),h.removeEventListener("pointerdown",et),window.removeEventListener("pointermove",Pe),window.removeEventListener("pointerup",lt),h.removeEventListener("wheel",ye),T?.removeEventListener?.("change",bt),document.removeEventListener("visibilitychange",it),j.destroy(),c.destroy(),h.remove())}};return Nt}const Mo=a("飞进风眼");a("拓展");const tt=[{id:"grow",title:a("养一场台风"),body:a("<p>台风是在热带海洋上发展起来的强烈<b>热带气旋</b>。它要长起来，需要三样东西：<b>温暖的海水</b>供给能量，上下层风差（<b>垂直风切变</b>）要小，还要有足够的<b>地转偏向力</b>让气流转起来。</p><p>先判断三组条件的结局，再逐组运行 72 小时延时，看强度曲线。最后自己调出一场台风。</p>"),view:"genesis",tasks:[{id:"grow-predict",text:a("提交三张条件卡的预测"),event:"predict:cards"},{id:"grow-sst",text:a("看到一次因海温不足而夭折"),event:"fail:sst"},{id:"grow-shear",text:a("看到一次因风切变太强而夭折"),event:"fail:shear"},{id:"grow-lat",text:a("看到一次因纬度太低而夭折"),event:"fail:lat"},{id:"grow-ty",text:a("养出一场台风（≥ 32.7 m/s）"),event:"grow:ty"}],conclusion:a("暖海供能量，弱切变保结构，地转偏向力让它转起来，缺一不可。")},{id:"spin",title:a("为什么会转"),body:a("<p>空气从四周流向中心的低压。在北半球，运动的空气受<b>地转偏向力</b>（科氏力）作用向<b>右</b>偏。</p><p>先预测从太空看台风往哪个方向转，再释放示踪粒子，打开受力箭头看一看。然后把台风拖到南半球，再拖到赤道附近。</p>"),view:"spin",tasks:[{id:"spin-predict",text:a("提交旋转方向的预测"),event:"spin:predict"},{id:"spin-n",text:a("在北半球释放粒子"),event:"spin:n"},{id:"spin-s",text:a("在南半球释放粒子"),event:"spin:s"},{id:"spin-eq",text:a("在赤道附近（纬度 < 3°）试一次"),event:"spin:eq"}],conclusion:a("每一股流入的空气都向右偏，合起来就绕着低压中心逆时针转；南半球相反，赤道附近转不起来。")},{id:"fly",title:a("飞进风眼"),body:a("<p>你将搭乘气象侦察机，在 3 km 高度从台风外围一直飞到中心。</p><p>起飞前先画出你认为的风速和气压曲线。飞行中按<kbd>空格</kbd>投放探空仪，在雨带、眼墙和风眼各投一枚。落地后，在曲线上点出风最大的位置。</p>"),view:"fly",tasks:[{id:"fly-predict",text:a("画出风速和气压的预测曲线"),event:"predict:curve"},{id:"fly-band",text:a("在雨带投放探空仪"),event:"sonde:band"},{id:"fly-wall",text:a("在眼墙投放探空仪"),event:"sonde:wall"},{id:"fly-eye",text:a("在风眼投放探空仪"),event:"sonde:eye"},{id:"fly-rmax",text:a("在实测曲线上点出最大风半径"),event:"rmax:ok"}],conclusion:a("风最大的地方不在中心，而在眼墙；中心气压最低，却是风最小的地方。")},{id:"rise",title:a("升到太空"),body:a("<p>从风眼一路拉升到 5000 km 高空，看清这场台风的全貌。</p><p>到太空后，点击台风的各个部分：风眼、眼墙、螺旋雨带、高层外流云。再打开剖面，看空气在台风里怎样上升、下沉和流出。</p>"),view:"rise",tasks:[{id:"rise-predict",text:a("提交拉升前的预测"),event:"ascent:predict"},{id:"rise-eye",text:a("点中风眼"),event:"select:eye"},{id:"rise-wall",text:a("点中眼墙"),event:"select:eyewall"},{id:"rise-band",text:a("点中螺旋雨带"),event:"select:band"},{id:"rise-section",text:a("打开一次垂直剖面"),event:"section:open"}],conclusion:a("低层空气逆时针旋转着流入，在眼墙里猛烈上升，到高空再顺时针流出；风眼里的空气缓慢下沉、增温，所以晴朗。")},{id:"track",title:a("追路径"),body:a("<p>选一个真实台风和一座城市，拖动时间轴，看城市里的风速和风向怎样变化。</p><p>先预测：城市什么时候风最大？风向会怎样转？然后播放验证。分别试路径右侧、左侧和正中的城市。</p>"),view:"track",tasks:[{id:"track-predict",text:a("提交并验证一次预测"),event:"track:predict"},{id:"track-right",text:a("路径右侧的城市：答对风向转变"),event:"veer:right"},{id:"track-left",text:a("路径左侧的城市：答对风向转变"),event:"veer:left"},{id:"track-eye",text:a("看一次风眼正面过境并回答情景题"),event:"eye:pass"}],conclusion:a("北半球路径右侧风向顺时针转、风更大，左侧逆时针转；风眼过境时风会突然停，随后从相反方向猛烈刮来。")},{id:"land",title:a("登陆之后"),body:a("<p>台风登陆后，失去了暖海的水汽和热量，地面摩擦又大，风速很快减弱。但风弱了，雨不一定小。</p><p>先预测，再比较“继续在海上”和“登陆”两条曲线，最后对照真实案例。</p>"),view:"land",tasks:[{id:"land-predict",text:a("提交登陆后的预测"),event:"land:predict"},{id:"land-compare",text:a("比较海上与登陆两条曲线"),event:"land:compare"},{id:"land-case",text:a("看完一个真实案例"),event:"land:case"}],conclusion:a("登陆后风速迅速减弱，但移动缓慢的台风仍可能带来长时间的强降水，防灾不能只看风。")}],aa=a("随堂小测"),sa=[{q:a("某热带海域海温 29 °C、位于 15°N，但高层和低层的风相差很大。这里的热带扰动最可能："),opts:[a("迅速发展成台风"),a("难以发展，云柱被吹歪"),a("立即向陆地移动"),a("变成温带气旋")],a:1,why:a("垂直风切变太强，热量和水汽聚不到同一根云柱里。")},{q:a("赤道附近（约 5° 以内）很少生成台风，主要因为："),opts:[a("海温太低"),a("地转偏向力太弱"),a("风切变太强"),a("空气太干燥")],a:1,why:a("赤道上地转偏向力几乎为零，流入的空气不偏转，转不起来。")},{q:a("从太空俯视，南半球热带气旋低层的空气："),opts:[a("顺时针旋转着流入中心"),a("逆时针旋转着流入中心"),a("顺时针旋转着向外流出"),a("径直流向中心")],a:0,why:a("南半球地转偏向力向左，流入的空气合起来顺时针转。")},{q:a("图为某台风近地面风速随离中心距离的变化。风速最大处位于："),fig:"profile",opts:[a("台风中心"),a("离中心约 30 km 的眼墙"),a("离中心约 150 km 处"),a("台风外缘")],a:1,why:a("风最大在眼墙，中心（风眼）风反而很小。")},{q:a("台风眼里的天气通常是："),opts:[a("狂风暴雨"),a("风小、云少，甚至能看到蓝天"),a("持续的雷暴"),a("大雾弥漫")],a:1,why:a("风眼里空气下沉增温，云消散，风也小。")},{q:a("图中北半球台风向北移动，城市 A 在路径右侧。台风经过时，A 地的风向："),fig:"right",opts:[a("顺时针转"),a("逆时针转"),a("始终不变"),a("先停再反向")],a:0,why:a("北半球路径右侧风向顺时针转（东南风 → 南风 → 西南风）。")},{q:a("图中台风中心正好经过城市 B。B 地会经历："),fig:"centre",opts:[a("风一直增大直到台风离开"),a("风突然停下，随后从相反方向猛烈刮来"),a("风向始终不变"),a("只有降雨，没有大风")],a:1,why:a("风眼过境时短暂平静，后半场风向相反，同样猛烈。")},{q:a("图为某台风登陆前后的风速与雨强。登陆 12 小时后风已明显减弱，此时："),fig:"landfall",opts:[a("可以解除一切防范"),a("暴雨、山洪和内涝仍可能严重，要继续防范"),a("风速会马上回升到登陆前"),a("只需防范风暴潮")],a:1,why:a("登陆后风减弱，但水汽仍在，移动慢的台风降雨时间更长。")}],Ia=(e,s)=>s.has(e.event),na=(e,s)=>e.tasks.every(n=>Ia(n,s)),So=e=>sa.reduce((s,n,r)=>s+(e[r]===n.a?1:0),0),jo=a("飞进风眼"),ko=a("亲手养出一场台风，穿过眼墙，到它宁静的中心看一看。"),Co=a("飞进风眼 · TyphoonLab"),Ca=a("这是参数化示意，不是真实气象模拟，也不能用于预报。"),To=[a("风场和气压用轴对称的 Holland 模型，加上移动速度的一部分；没有地形、双眼墙和眼墙置换。"),a("强度只由海温、垂直风切变和纬度决定（DeMaria 型增长方程，加一个摩擦项给出发展门槛）；不含海洋混合冷却和干空气。"),a("登陆衰减系数用中国气象局 2005 年以来的登陆记录重新拟合。"),a("云是按结构模型画出来的，不是模拟出来的，没有水汽和潜热的计算。"),a("城市风速、风向是示意值，不含地形、边界层和本地效应。")],No=a("路径数据：IBTrACS v04r01（NOAA NCEI），西太平洋案例为中国气象局 2 分钟平均风速；Winston 为斐济 RSMC Nadi 10 分钟平均。地球影像：NASA。"),Ro=a("尺度为真实数值：眼墙高约 15 km，风眼宽几十公里。"),gt={none:a("热带扰动"),td:a("热带低压"),ts:a("热带风暴"),sts:a("强热带风暴"),ty:a("台风"),sty:a("强台风"),superty:a("超强台风")},Ao=a("等级按中国国家标准，2 分钟平均风速。"),Lo={sst:a("海水不够暖，蒸发上来的水汽和热量不够，扰动撑不起来。"),shear:a("暖海有了，但上下层风差太大，把云柱吹歪了，热量聚不起来。"),lat:a("这里地转偏向力太弱，气流径直流进中心，转不起来。")},hs={sst:a("海温"),shear:a("风切变"),lat:a("纬度（地转偏向力）")},ms={eye:{name:a("风眼"),body:a("台风中心直径几十公里的区域。空气缓慢下沉、增温，云消散，风小，有时能看到蓝天。中心气压最低。")},eyewall:{name:a("眼墙"),body:a("环绕风眼的一圈高耸云墙，高约 15 km，向外倾斜。空气在这里猛烈上升，风最大、雨最强。")},band:{name:a("螺旋雨带"),body:a("从中心向外旋出的对流云带，带来阵性强降水。北半球沿雨带向中心走是逆时针方向。")},outflow:{name:a("高层外流云"),body:a("上升的空气在 12–16 km 高空向外流出，形成卷云盖。高层外流的旋转方向与低层相反。")},clear:{name:a("晴空与散云"),body:a("台风外围的晴空区和零散积云。")}},Ta={thunder:a("[远处雷声]"),thunderNear:a("[近处雷声]"),eye:a("这里是风眼。云壁在四周转，头顶是天。"),eyeNumbers:a("你在风眼里，风速从 {0} m/s 降到不足 {1} m/s。"),rise:a("[引擎声渐弱，只剩低沉的长音]")},zs={S1:a("雨带外缘"),S2:a("进入云区"),S3:a("眼墙核心"),S4:a("破云"),S5:a("体育场"),S6:a("自由环视"),P1:a("升出风眼"),P2:a("掠过云顶"),P3:a("全貌出现"),P4:a("定格")},Eo={band:a("雨带"),wall:a("眼墙"),eye:a("风眼")},Bs={lekima:a("利奇马（2019）"),mangkhut:a("山竹（2018）"),yagi:a("摩羯（2024）"),infa:a("烟花（2021）"),winston:a("温斯顿（2016，南太平洋）")},Oa={lekima:[{id:"wenling",name:a("温岭"),lat:28.37,lon:121.37},{id:"ningbo",name:a("宁波"),lat:29.87,lon:121.55},{id:"lishui",name:a("丽水"),lat:28.45,lon:119.92},{id:"shanghai",name:a("上海"),lat:31.23,lon:121.47},{id:"hangzhou",name:a("杭州"),lat:30.27,lon:120.15}],mangkhut:[{id:"taishan",name:a("台山"),lat:22.25,lon:112.79},{id:"hongkong",name:a("香港"),lat:22.3,lon:114.17},{id:"yangjiang",name:a("阳江"),lat:21.86,lon:111.98},{id:"zhanjiang",name:a("湛江"),lat:21.27,lon:110.36},{id:"guangzhou",name:a("广州"),lat:23.13,lon:113.26}],yagi:[{id:"wenchang",name:a("文昌"),lat:19.54,lon:110.8},{id:"haikou",name:a("海口"),lat:20.04,lon:110.32},{id:"zhanjiang",name:a("湛江"),lat:21.27,lon:110.36},{id:"sanya",name:a("三亚"),lat:18.25,lon:109.51},{id:"beihai",name:a("北海"),lat:21.48,lon:109.12}],infa:[{id:"zhoushan",name:a("舟山"),lat:30,lon:122.1},{id:"jiaxing",name:a("嘉兴"),lat:30.75,lon:120.76},{id:"shanghai",name:a("上海"),lat:31.23,lon:121.47},{id:"ningbo",name:a("宁波"),lat:29.87,lon:121.55}],winston:[{id:"suva",name:a("苏瓦"),lat:-18.14,lon:178.44},{id:"nadi",name:a("楠迪"),lat:-17.8,lon:177.42},{id:"labasa",name:a("兰巴萨"),lat:-16.43,lon:179.36},{id:"savusavu",name:a("萨武萨武"),lat:-16.78,lon:179.33}]},Is={right:a("路径右侧"),left:a("路径左侧"),centre:a("路径正中")},fs={cw:a("顺时针转"),ccw:a("逆时针转"),reverse:a("先静后反向")},Po=a("城市曲线是用路径和 Holland 模型算出的示意值，不是当地观测记录。"),Fo=a("路径数据中的记录，可能与官方公报的登陆时刻和强度略有不同。"),Do=a("窗外的风突然停了，太阳也出来了。现在可以出门吗？"),zo=[a("可以，台风已经过去了"),a("不可以，这是风眼，后半场马上到来")],Bo=a("不可以。这是风眼。后半场马上到来，风向相反，同样猛烈。"),Io=[{color:"#2f6fd6",name:a("蓝色预警"),text:a("24 小时内可能受热带气旋影响，平均风力可达 6 级以上，或阵风 8 级以上。")},{color:"#e6b422",name:a("黄色预警"),text:a("24 小时内可能受影响，平均风力可达 8 级以上，或阵风 10 级以上。")},{color:"#e8782a",name:a("橙色预警"),text:a("12 小时内可能受影响，平均风力可达 10 级以上，或阵风 12 级以上。")},{color:"#d23a2e",name:a("红色预警"),text:a("6 小时内可能受影响，平均风力可达 12 级以上，或阵风达 14 级以上。")}],Oo=[a("听从预警，留在坚固的建筑里，远离门窗、广告牌和临时搭建物。"),a("风眼过境时的平静只是暂时的，不要外出。"),a("风减弱后仍要防范暴雨、山洪、内涝和地质灾害，不进入积水和低洼处。")],qo={lekima:a("利奇马在浙江温岭登陆后，沿海岸北上，经过黄海后再次在山东登陆，减弱得比“完全在陆地上”的模型慢。"),infa:a("烟花风力不算极强，但移动非常缓慢，在陆地上长时间滞留，带来持续多日的强降水。")},xt=320,Ho=180,fe={l:40,r:10,t:20,b:28};function ps(e,s,n=5){const r=s-e,o=r/n,l=Math.pow(10,Math.floor(Math.log10(o))),i=[1,2,2.5,5,10].map(h=>h*l).find(h=>r/h<=n)||10*l,u=[];for(let h=Math.ceil(e/i)*i;h<=s+1e-9;h+=i)u.push(+h.toFixed(6));return u}function ot({x:e,y:s,xLabel:n,yLabel:r,series:o=[],hlines:l=[],vmarks:i=[],nodes:u=null,onNodes:h,onPick:m,cursor:f=null,reverseX:g=!1,title:c,desc:x,height:v=Ho,xTick:w,yTick:P}){const p=M.useRef(null),j=xt-fe.l-fe.r,T=v-fe.t-fe.b,S=d=>fe.l+(g?e[1]-d:d-e[0])/(e[1]-e[0])*j,k=d=>fe.t+(1-(d-s[0])/(s[1]-s[0]))*T,C=(d,A)=>{const F=(d-fe.l)/j,U=1-(A-fe.t)/T;return[g?e[1]-F*(e[1]-e[0]):e[0]+F*(e[1]-e[0]),s[0]+U*(s[1]-s[0])]},I=d=>{const A=p.current.getBoundingClientRect();return C((d.clientX-A.left)/A.width*xt,(d.clientY-A.top)/A.height*v)},q=M.useRef(null),ee=d=>d.filter(A=>Number.isFinite(A[1])).map((A,F)=>`${F?"L":"M"}${S(A[0]).toFixed(1)},${k(Math.max(s[0],Math.min(s[1],A[1]))).toFixed(1)}`).join(""),G=d=>Math.max(s[0],Math.min(s[1],d));return t.jsxs("svg",{ref:p,className:"ty-chart",viewBox:`0 0 ${xt} ${v}`,role:"img","aria-label":c,onPointerDown:d=>{if(u||!m)return;const[A,F]=I(d);A>=Math.min(...e)&&A<=Math.max(...e)&&m(A,F)},onPointerMove:d=>{if(!q.current||!u)return;const[,A]=I(d),F=u.map((U,W)=>W===q.current.i?[U[0],G(A)]:U);h?.(F)},onPointerUp:()=>q.current=null,onPointerLeave:()=>q.current=null,children:[x&&t.jsx("desc",{children:x}),t.jsxs("g",{className:"ty-grid",children:[(P||ps(s[0],s[1],4)).map(d=>t.jsxs("g",{children:[t.jsx("line",{x1:fe.l,x2:xt-fe.r,y1:k(d),y2:k(d)}),t.jsx("text",{x:fe.l-5,y:k(d)+3.5,textAnchor:"end",children:d})]},`y${d}`)),(w||ps(Math.min(...e),Math.max(...e),5)).map(d=>t.jsx("text",{x:S(d),y:v-fe.b+13,textAnchor:"middle",children:d},`x${d}`))]}),t.jsx("text",{className:"ty-axis",x:xt-fe.r,y:v-3,textAnchor:"end",children:n}),t.jsx("text",{className:"ty-axis",x:4,y:10,children:r}),l.map(d=>t.jsxs("g",{className:"ty-hline",children:[t.jsx("line",{x1:fe.l,x2:xt-fe.r,y1:k(d.v),y2:k(d.v),style:{stroke:d.color}}),t.jsx("text",{x:xt-fe.r-2,y:k(d.v)-3,textAnchor:"end",style:{fill:d.color},children:d.label})]},`h${d.v}`)),i.map((d,A)=>t.jsxs("g",{className:"ty-vmark",children:[t.jsx("line",{x1:S(d.x),x2:S(d.x),y1:fe.t,y2:v-fe.b,style:{stroke:d.color},strokeDasharray:d.dash||"3 3"}),d.label&&t.jsx("text",{x:S(d.x)+3,y:fe.t+9+A%2*11,style:{fill:d.color},children:d.label})]},`v${A}`)),o.map((d,A)=>t.jsxs("g",{children:[t.jsx("path",{d:ee(d.pts),className:"ty-line",style:{stroke:d.color,strokeWidth:d.width||2},strokeDasharray:d.dash||void 0}),d.dots&&d.pts.filter(F=>F[2]).map((F,U)=>t.jsx("circle",{cx:S(F[0]),cy:k(G(F[1])),r:"2.2",style:{fill:d.color}},U))]},d.id||A)),f!==null&&t.jsx("line",{className:"ty-cursor",x1:S(f),x2:S(f),y1:fe.t,y2:v-fe.b}),u&&t.jsxs(t.Fragment,{children:[t.jsx("path",{d:ee(u),className:"ty-line ty-pred"}),u.map((d,A)=>t.jsx("circle",{className:"ty-node",cx:S(d[0]),cy:k(d[1]),r:"6",tabIndex:0,role:"slider","aria-valuenow":Math.round(d[1]),"aria-valuemin":s[0],"aria-valuemax":s[1],"aria-label":`${n} ${d[0]}`,onPointerDown:F=>{F.stopPropagation(),F.currentTarget.ownerSVGElement.setPointerCapture?.(F.pointerId),q.current={i:A}},onKeyDown:F=>{const U=(s[1]-s[0])/40;(F.key==="ArrowUp"||F.key==="ArrowDown")&&(F.preventDefault(),h?.(u.map((W,Z)=>Z===A?[W[0],G(W[1]+(F.key==="ArrowUp"?U:-U))]:W)))}},A))]})]})}const Os=(e,s,n)=>{const r=Math.min(1,Math.max(0,(n-e)/(s-e)));return r*r*(3-2*r)},Uo=1/24,qs=2.5,Ht=.25,Vo=10,ma=.5,Hs={R:.9,alpha:.08,Vb:12},Va=e=>Os(25,28,e),_a=e=>Math.max(0,1-(e/15)**2),Ga=e=>Os(2,8,Math.abs(e)),fa=e=>Va(e.T)*_a(e.S)*Ga(e.lat),Us=e=>28.2+55.8*Math.exp(.1813*(e-30));function _o(e){const s=fa(e);return s>Ht?Us(e.T)*(s-Ht)**(1/qs):0}function Go(e){if(fa(e)>Ht)return null;const s=[["sst",Va(e.T)],["shear",_a(e.S)],["lat",Ga(e.lat)]];return s.sort((n,r)=>n[1]-r[1]),s[0][0]}function Vs(e,s,n=ma){const r=fa(s),o=Uo*e*(r-Ht-(e/Us(s.T))**qs);return Math.max(0,e+o*n)}function $o(e,s=72,n=Vo,r=ma){const o=[{t:0,V:n}];for(let l=r;l<=s+1e-9;l+=r)n=Vs(n,e,r),o.push({t:+l.toFixed(3),V:n});return o}const Wo=(e,s)=>e.find(n=>n.V>=s)?.t??null;function Ko(e,s,n=ma,{alpha:r,Vb:o}=Hs){return o+(e-o)*Math.exp(-r*s*n)}const Yo=e=>e*Hs.R;function _s(e,s,n=48,r=1,o=ma){const l=[],i=[];let u=e,h=Yo(e);for(let m=0;m<=n+1e-9;m+=o)l.push({t:m,V:u}),i.push({t:m,V:h}),u=Vs(u,s,o),h=Ko(h,r,o);return{sea:l,land:i}}function ra(e){let s="none";for(const n of Ns)e>=n.min-1e-9&&(s=n.id);return s}const Xo=[{id:"A",T:29,S:5,lat:18,truth:"grow"},{id:"B",T:29,S:14,lat:18,truth:"die"},{id:"C",T:29,S:5,lat:2,truth:"die"}],xs={grow:a("发展增强"),hold:a("勉强维持"),die:a("夭折")},Qo=20;function Na(e){const s=_o(e);return s>=Da?"grow":s>0?"hold":"die"}function Zo({app:e,note:s,onStorm:n}){const[r,o]=M.useState({T:29,S:5,lat:18}),[l,i]=M.useState([]),[u,h]=M.useState(0),[m,f]=M.useState(!1),[g,c]=M.useState(null),[x,v]=M.useState({}),[w,P]=M.useState(!1),[p,j]=M.useState(null),T=M.useRef(0);M.useEffect(()=>{m||e?.setStorm({V:10,Rm:Jt(17,r.lat),lat:r.lat||.1},{live:!0})},[e,r,m]),M.useEffect(()=>()=>cancelAnimationFrame(T.current),[]);function S(d=r,A=null){cancelAnimationFrame(T.current);const F=$o(d,72);i(F),f(!0),c(null),j(A),e?.setSpinRate(1800);const U=performance.now(),W=Z=>{const re=Math.min(1,(Z-U)/1e3/Qo),R=72*re;h(R);const K=F[Math.min(F.length-1,Math.round(R/.5))];e?.setStorm({V:K.V,Rm:Jt(Math.max(K.V,17),d.lat),lat:d.lat||.1},{live:!0}),re<1?T.current=requestAnimationFrame(W):k(d,F)};T.current=requestAnimationFrame(W)}function k(d,A){f(!1),e?.setSpinRate(600);const F=A[A.length-1].V,U=Go(d);U&&s(`fail:${U}`),F>=Da&&(s("grow:ty"),n?.({V:F,Rm:Jt(F,d.lat),lat:d.lat,preset:!1})),c({f:U,vEnd:F,g:fa(d),cond:d})}const C=(d,A)=>{m||(o(F=>({...F,[d]:A})),i([]),c(null))},I=l.filter(d=>d.t<=u+1e-6).map(d=>[d.t,d.V]),q=I.length?I[I.length-1][1]:10,ee=l.length?Ns.filter(d=>d.min>=17).map(d=>({g:d,t:Wo(l,d.min)})).filter(d=>d.t!==null&&d.t<=u).map(d=>({x:d.t,label:gt[d.g.id],color:d.g.min>=51?"var(--ty-red)":"var(--ty-amber)"})):[],G=[["sst",Va(r.T)],["shear",_a(r.S)],["lat",Ga(r.lat)]];return t.jsxs("div",{className:"ty-stack",children:[t.jsxs("section",{className:"ty-card","aria-label":a("条件卡预测"),children:[t.jsx("h3",{children:a("这三组条件，哪一组能长成台风？先选，再试。")}),t.jsx("div",{className:"ty-cards",children:Xo.map(d=>t.jsxs("div",{className:"ty-cond",children:[t.jsx("b",{children:d.id}),t.jsx("span",{children:a("海温 {0} °C · 切变 {1} m/s · {2}°N",[d.T,d.S,d.lat])}),t.jsx("div",{className:"ty-seg",role:"radiogroup","aria-label":d.id,children:["grow","hold","die"].map(A=>t.jsx("button",{role:"radio","aria-checked":x[d.id]===A,className:x[d.id]===A?"on":"",disabled:w,onClick:()=>v(F=>({...F,[d.id]:A})),children:xs[A]},A))}),w&&t.jsxs("div",{className:"ty-cond-run",children:[t.jsx("button",{className:"ty-btn",disabled:m,onClick:()=>{const A={T:d.T,S:d.S,lat:d.lat};o(A),S(A,d.id)},children:a("运行 {0}",[d.id])}),g&&p===d.id&&!m&&t.jsxs("span",{className:x[d.id]===Na(d)?"ty-ok":"ty-no",children:[x[d.id]===Na(d)?"✓ ":"✗ ",a("结果：{0}",[xs[Na(d)]])]})]})]},d.id))}),!w&&t.jsx("button",{className:"ty-btn ty-primary",disabled:Object.keys(x).length<3,onClick:()=>{P(!0),s("predict:cards")},children:a("提交预测")})]}),t.jsxs("section",{className:"ty-card","aria-label":a("发展条件"),children:[t.jsx(Ot,{label:a("海表温度"),unit:"°C",min:22,max:31,step:.5,value:r.T,onChange:d=>C("T",d)}),t.jsx(Ot,{label:a("垂直风切变"),unit:"m/s",min:0,max:20,step:1,value:r.S,onChange:d=>C("S",d),badge:a("拓展")}),t.jsx(Ot,{label:a("纬度"),unit:"°",min:-30,max:30,step:1,value:r.lat,onChange:d=>C("lat",d),fmt:d=>d>=0?`${d}°N`:`${-d}°S`}),t.jsx("div",{className:"ty-factors","aria-label":a("三个条件的满足程度"),children:G.map(([d,A])=>t.jsxs("div",{className:"ty-factor",children:[t.jsx("span",{children:hs[d]}),t.jsx("i",{style:{"--k":A}}),t.jsxs("b",{children:[Math.round(A*100),"%"]})]},d))}),t.jsx("p",{className:"ty-small",children:a("三项相乘大于 {0} 才能发展。",[Ht])}),t.jsx("button",{className:"ty-btn ty-primary",disabled:m,onClick:()=>S(),children:m?a("延时中… {0} h",[Math.round(u)]):a("开始 72 小时延时")}),t.jsx(ot,{title:a("强度曲线"),x:[0,72],y:[0,75],xLabel:a("时间 h"),yLabel:a("最大风速 m/s"),hlines:[{v:17.2,label:gt.ts,color:"var(--ty-dim)"},{v:32.7,label:gt.ty,color:"var(--ty-amber)"},{v:51,label:gt.superty,color:"var(--ty-red)"}],vmarks:ee,series:[{id:"v",pts:I,color:"var(--ty-ink)",width:2.4}]}),t.jsxs("p",{className:"ty-readline","aria-live":"polite",children:[t.jsx("span",{children:gt[ra(q)]})," ",t.jsxs("b",{children:[q.toFixed(1)," m/s"]})]}),t.jsx("p",{className:"ty-small",children:Ao}),g&&t.jsx("div",{className:`ty-result ${g.f?"is-fail":"is-ok"}`,role:"status",children:g.f?t.jsxs(t.Fragment,{children:[t.jsx("b",{children:a("夭折：{0}不足",[hs[g.f]])}),t.jsx("p",{children:Lo[g.f]})]}):g.vEnd>=Da?t.jsx("b",{children:a("72 小时后达到 {0}（{1} m/s）。这场台风会带进后面的课。",[gt[ra(g.vEnd)],g.vEnd.toFixed(1)])}):t.jsx("b",{children:a("勉强维持：72 小时后只有 {0} m/s。",[g.vEnd.toFixed(1)])})})]})]})}function Ot({label:e,unit:s,min:n,max:r,step:o,value:l,onChange:i,fmt:u,badge:h}){return t.jsxs("label",{className:"ty-slider",children:[t.jsxs("span",{className:"ty-slider-head",children:[t.jsxs("span",{children:[e,h&&t.jsx("em",{className:"ty-tag",children:h})]}),t.jsx("b",{children:u?u(l):`${l} ${s}`})]}),t.jsx("input",{type:"range",min:n,max:r,step:o,value:l,style:{"--k":(l-n)/(r-n)},onChange:m=>i(Number(m.target.value))})]})}const vs={cw:a("顺时针"),ccw:a("逆时针"),none:a("不转")};function Jo({app:e,note:s}){const[n,r]=M.useState(18),[o,l]=M.useState(!1),[i,u]=M.useState({}),[h,m]=M.useState(!1),[f,g]=M.useState(null);M.useEffect(()=>{const v=Math.abs(n)<3;e?.setStorm({V:v?12:50,Rm:32,lat:n===0?.1:n},{live:!0}),e?.setTracerLat(n)},[e,n]),M.useEffect(()=>()=>e?.clearTracers(),[e]);const c=()=>{e?.releaseTracers(n),e?.setArrows(o),g(n),Math.abs(n)<3?s("spin:eq"):n>0?s("spin:n"):s("spin:s")},x=v=>v==="n"?"ccw":"cw";return t.jsxs("div",{className:"ty-stack",children:[t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("北半球向中心流入的空气向右偏。从太空看，整个台风往哪个方向转？")}),["n","s"].map(v=>t.jsxs("div",{className:"ty-q",children:[t.jsx("span",{children:v==="n"?a("北半球"):a("南半球")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:Object.keys(vs).map(w=>t.jsx("button",{role:"radio","aria-checked":i[v]===w,className:`${i[v]===w?"on":""} ${h&&w===x(v)?"is-right":""} ${h&&i[v]===w&&w!==x(v)?"is-wrong":""}`,disabled:h,onClick:()=>u(P=>({...P,[v]:w})),children:vs[w]},w))})]},v)),h?t.jsx("p",{className:"ty-small",children:a("释放粒子验证：北半球逆时针，南半球顺时针。")}):t.jsx("button",{className:"ty-btn ty-primary",disabled:!i.n||!i.s,onClick:()=>(m(!0),s("spin:predict")),children:a("提交预测")})]}),t.jsxs("section",{className:"ty-card",children:[t.jsx(Ot,{label:a("台风所在纬度"),min:-30,max:30,step:1,value:n,onChange:r,fmt:v=>v>0?`${v}°N`:v<0?`${-v}°S`:"0°"}),t.jsxs("div",{className:"ty-row",children:[t.jsx("button",{className:"ty-btn ty-primary",onClick:c,children:a("释放示踪粒子")}),t.jsx("button",{className:"ty-btn","aria-pressed":o,onClick:()=>(l(!o),e?.setArrows(!o)),children:a("受力箭头")})]}),o&&t.jsxs("ul",{className:"ty-legend",children:[t.jsxs("li",{children:[t.jsx("i",{style:{background:"#ff8a7a"}}),a("气压梯度力：指向低压中心")]}),t.jsxs("li",{children:[t.jsx("i",{style:{background:"#ffc14d"}}),a("地转偏向力：垂直于运动方向（北半球向右）")]}),t.jsxs("li",{children:[t.jsx("i",{style:{background:"#f1ede4"}}),a("运动方向")]})]}),f!==null&&t.jsx("p",{className:"ty-result is-ok",role:"status",children:Math.abs(f)<3?a("赤道附近地转偏向力几乎为零：粒子径直流进中心，转不起来，台风组织不起来。"):f>0?a("北半球：每个粒子都向右偏，合起来绕中心逆时针旋转。"):a("南半球：粒子向左偏，合起来绕中心顺时针旋转。")}),t.jsx("p",{className:"ty-small",children:a("小注：“洗手池的漩涡方向由地转偏向力决定”是流言，这个尺度上地转偏向力太弱。赤道附近也有极罕见的例外：2001 年的台风“画眉”路径最低到 1.4°N。")})]})]})}const ys=[150,112.5,75,37.5,0],er=()=>({wind:ys.map(e=>[e,20]),p:ys.map(e=>[e,990]),rmax:null});function tr({pred:e,setPred:s,submitted:n,onSubmit:r,onTakeoff:o,storm:l}){return t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("从外面飞向中心，风速和气压会怎么变？把你想的画出来。")}),t.jsx("p",{className:"ty-small",children:a("拖动圆点（或用方向键），再点击下方横轴标出你认为风最大的位置。")}),t.jsx(ot,{title:a("预测：风速"),x:[0,150],reverseX:!0,y:[0,80],xLabel:a("离中心 km"),yLabel:a("风速 m/s"),nodes:e.wind,onNodes:i=>!n&&s({...e,wind:i}),vmarks:e.rmax!==null?[{x:e.rmax,label:a("我认为风最大"),color:"var(--ty-amber)"}]:[]}),t.jsxs("div",{className:"ty-axis-pick",children:[t.jsx("input",{type:"range",min:0,max:150,step:1,value:e.rmax??75,disabled:n,"aria-label":a("风最大的位置"),onChange:i=>s({...e,rmax:Number(i.target.value)}),style:{direction:"rtl"}}),t.jsx("span",{children:e.rmax===null?a("拖动滑块标出风最大的位置"):a("风最大：离中心 {0} km",[e.rmax])})]}),t.jsx(ot,{title:a("预测：气压"),x:[0,150],reverseX:!0,y:[900,1015],xLabel:a("离中心 km"),yLabel:a("气压 hPa"),nodes:e.p,onNodes:i=>!n&&s({...e,p:i})}),n?t.jsx("button",{className:"ty-btn ty-primary ty-big",onClick:o,children:a("起飞")}):t.jsx("button",{className:"ty-btn ty-primary",disabled:e.rmax===null,onClick:r,children:a("提交预测")}),t.jsx("p",{className:"ty-small",children:l.preset?a("这是预设台风：V = {0} m/s，Rm = {1} km，{2}°N。",[l.V,l.Rm,l.lat]):a("这是你在第 1 课养出的台风：V = {0} m/s。",[l.V.toFixed(0)])})]})}function ar({frame:e,sondes:s,phase:n,onSonde:r,onSkip:o}){return e?t.jsxs(t.Fragment,{children:[t.jsxs("div",{className:"ty-hud","aria-hidden":n==="S4",children:[t.jsxs("div",{className:"ty-hud-row",children:[t.jsx("span",{children:a("风")}),t.jsx("b",{children:e.wind.toFixed(0)}),t.jsx("i",{children:"m/s"})]}),t.jsxs("div",{className:"ty-hud-row",children:[t.jsx("span",{children:a("气压")}),t.jsx("b",{children:e.p.toFixed(0)}),t.jsx("i",{children:"hPa"})]}),t.jsxs("div",{className:"ty-hud-row",children:[t.jsx("span",{children:a("离中心")}),t.jsx("b",{children:e.r.toFixed(1)}),t.jsx("i",{children:"km"})]}),t.jsxs("div",{className:"ty-hud-row ty-hud-minor",children:[t.jsx("span",{children:a("时间压缩")}),t.jsxs("b",{children:["×",e.comp]}),t.jsx("i",{children:zs[e.phase]||""})]})]}),t.jsxs("div",{className:"ty-sondes",children:[t.jsxs("button",{className:"ty-btn ty-primary",onClick:r,children:[a("投放探空仪")," ",t.jsx("kbd",{children:"Space"})]}),t.jsxs("button",{className:"ty-btn",onClick:o,children:[a("跳过镜头")," ",t.jsx("kbd",{children:"Esc"})]}),s.length>0&&t.jsx("ol",{className:"ty-sonde-log",children:s.map((l,i)=>t.jsxs("li",{children:[t.jsx("b",{children:Eo[l.zone]})," ",a("风 {0} m/s · 气压 {1} hPa",[l.wind.toFixed(0),l.p.toFixed(0)])," ",t.jsxs("i",{children:["r = ",l.r.toFixed(0)," km"]})]},i))})]})]}):null}function sr({pred:e,track:s,storm:n,note:r,done:o,onNext:l}){const[i,u]=M.useState(null),h=_n(n),m=Math.max(15,.5*h.r),f=[];for(let c=150;c>=.5;c-=1.5)f.push([c,nt(n,c),za(n,c)]);const g=i!==null&&Math.abs(i-h.r)<=m;return t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("实测与预测")}),t.jsx(ot,{title:a("风速：实测与预测"),x:[0,150],reverseX:!0,y:[0,80],xLabel:a("离中心 km"),yLabel:a("风速 m/s"),series:[{id:"pred",pts:e.wind,color:"var(--ty-dim)",dash:"5 4"},{id:"meas",pts:s.map(c=>[c.r,c.wind]),color:"var(--ty-amber)",width:2.6}],vmarks:[...e.rmax!==null?[{x:e.rmax,label:a("预测"),color:"var(--ty-dim)"}]:[],...i!==null?[{x:i,label:a("你点的"),color:g?"var(--ty-green)":"var(--ty-red)",dash:"0"}]:[],...o?[{x:h.r,label:a("实测"),color:"var(--ty-amber)"}]:[]],onPick:c=>{u(Math.round(c)),Math.abs(c-h.r)<=m&&r("rmax:ok")}}),t.jsx(ot,{title:a("气压：实测与预测"),x:[0,150],reverseX:!0,y:[900,1015],xLabel:a("离中心 km"),yLabel:a("气压 hPa"),series:[{id:"pred",pts:e.p,color:"var(--ty-dim)",dash:"5 4"},{id:"meas",pts:(s.length?s:f).map(c=>Array.isArray(c)?[c[0],c[2]]:[c.r,c.p]),color:"var(--ty-sky)",width:2.6}]}),t.jsx("p",{className:"ty-small",children:a("点击风速曲线，点出风最大的位置。")}),i!==null&&t.jsx("p",{className:`ty-result ${g?"is-ok":"is-fail"}`,role:"status",children:g?a("✓ 对了。你预测风最大在 r = {0} km，实测在 r = {1} km 的眼墙。",[e.rmax,h.r.toFixed(0)]):a("✗ 再看看：风最大的地方不在中心，而在一圈云墙里。实测曲线的峰值在哪？")}),l&&t.jsx("button",{className:"ty-btn ty-primary",onClick:l,children:a("继续：升到太空")})]})}const nr=[{id:"half",label:a("约一半")},{id:"fifth",label:a("约五分之一")},{id:"twentieth",label:a("约二十分之一")}];function or({storm:e,pred:s,setPred:n,submitted:r,onSubmit:o,onStart:l}){const i=e.lat>=0?"ccw":"cw";return t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("你现在在风眼里。到太空俯看时，低层的云是顺时针还是逆时针旋转？")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:[["cw",a("顺时针")],["ccw",a("逆时针")]].map(([u,h])=>t.jsx("button",{role:"radio","aria-checked":s.dir===u,disabled:r,className:`${s.dir===u?"on":""} ${r&&u===i?"is-right":""}`,onClick:()=>n({...s,dir:u}),children:h},u))}),t.jsx("h3",{children:a("风眼的直径大约占整个台风云系直径的多少？")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:nr.map(u=>t.jsx("button",{role:"radio","aria-checked":s.ratio===u.id,disabled:r,className:`${s.ratio===u.id?"on":""} ${r&&u.id==="twentieth"?"is-right":""}`,onClick:()=>n({...s,ratio:u.id}),children:u.label},u.id))}),r?t.jsx("button",{className:"ty-btn ty-primary ty-big",onClick:l,children:a("开始拉升")}):t.jsx("button",{className:"ty-btn ty-primary",disabled:!s.dir||!s.ratio,onClick:o,children:a("提交预测")})]})}function rr({app:e,storm:s,note:n,selected:r,timelapse:o,setTimelapse:l}){const[i,u]=M.useState(!1),[h,m]=M.useState(0);M.useEffect(()=>(e?.setSection(i,h),()=>e?.setSection(!1)),[e,i,h]);const f=Vt(s),g=2*ua(s.Rm,3),c=2*f.bandR;return t.jsxs("div",{className:"ty-stack",children:[t.jsxs("section",{className:"ty-card","aria-live":"polite",children:[t.jsx("h3",{children:r?ms[r.id].name:a("点击台风的各个部分")}),t.jsx("p",{children:r?ms[r.id].body:a("风眼、眼墙、螺旋雨带、高层外流云。拖动画面可以转动视角，滚轮缩放。")}),r&&t.jsx("p",{className:"ty-small",children:a("离中心约 {0} km",[Math.round(r.r)])})]}),t.jsxs("section",{className:"ty-card",children:[t.jsx("p",{children:a("尺寸对比：风眼直径约 {0} km，整个云系直径约 {1} km，大约是二十分之一。",[Math.round(g),Math.round(c)])}),t.jsxs("div",{className:"ty-row",children:[t.jsx("button",{className:"ty-btn","aria-pressed":o,onClick:()=>l(!o),children:a("延时 ×1800")}),t.jsx("button",{className:"ty-btn","aria-pressed":i,onClick:()=>{u(!i),i||n("section:open")},children:a("垂直剖面")})]}),o&&t.jsx("p",{className:"ty-small",children:s.lat>=0?a("云系逆时针转动（北半球）。"):a("云系顺时针转动（南半球）。")}),i&&t.jsxs(t.Fragment,{children:[t.jsx(Ot,{label:a("剖切方向"),min:0,max:179,step:1,value:h,onChange:m,fmt:x=>`${x}°`}),t.jsx(lr,{storm:s})]})]})]})}function lr({storm:e}){const s=Vt(e),n=320,r=170,o=f=>n/2+f/600*(n/2-6),l=f=>r-16-f/18*(r-26),i=f=>ua(e.Rm,f),u=f=>{const g=[];for(let c=.8;c<=s.wallTop;c+=1)g.push([i(c),c]);return g.push([i(s.wallTop)+8,s.wallTop+.4],[s.cdoR*.5,s.cdoTop+.4],[s.cdoR,s.cdoTop-1.5],[s.cdoR*1.2,10],[s.cdoR*1.15,1.2],[i(1)+30,1]),g.map(([c,x])=>`${o(f*c).toFixed(1)},${l(x).toFixed(1)}`).join(" ")},h=(f,g,c)=>`${o(f-g)},${l(1)} ${o(f-g*.6)},${l(c)} ${o(f+g*.6)},${l(c)} ${o(f+g)},${l(1)}`,m=(f,g,c,x,v)=>t.jsx("path",{className:v,d:`M${f},${g}L${c},${x}`,markerEnd:"url(#tyArrow)"});return t.jsxs("svg",{className:"ty-section",viewBox:`0 0 ${n} ${r}`,role:"img","aria-label":a("台风垂直剖面示意"),children:[t.jsx("defs",{children:t.jsx("marker",{id:"tyArrow",viewBox:"0 0 8 8",refX:"6",refY:"4",markerWidth:"6",markerHeight:"6",orient:"auto-start-reverse",children:t.jsx("path",{d:"M0,0L8,4L0,8z",fill:"currentColor"})})}),t.jsx("rect",{x:"0",y:l(0),width:n,height:"16",className:"ty-sec-sea"}),t.jsx("polygon",{points:u(1),className:"ty-sec-cloud"}),t.jsx("polygon",{points:u(-1),className:"ty-sec-cloud"}),t.jsx("polygon",{points:h(380,30,9),className:"ty-sec-cloud ty-sec-band"}),t.jsx("polygon",{points:h(-460,35,8),className:"ty-sec-cloud ty-sec-band"}),t.jsxs("g",{className:"ty-sec-up",children:[m(o(i(1)+12),l(1.5),o(i(13)+10),l(13),""),m(o(-i(1)-12),l(1.5),o(-i(13)-10),l(13),"")]}),t.jsx("g",{className:"ty-sec-down",children:m(o(0),l(14),o(0),l(3),"")}),t.jsxs("g",{className:"ty-sec-out",children:[m(o(60),l(15),o(330),l(14.5),""),m(o(-60),l(15),o(-330),l(14.5),"")]}),t.jsxs("g",{className:"ty-sec-in",children:[m(o(560),l(.6),o(i(0)+30),l(.6),""),m(o(-560),l(.6),o(-i(0)-30),l(.6),"")]}),t.jsx("text",{x:o(0),y:l(16.4),textAnchor:"middle",className:"ty-sec-label",children:a("风眼：下沉增温")}),t.jsx("text",{x:o(i(8)+30),y:l(7),className:"ty-sec-label",children:a("眼墙：强烈上升")}),t.jsx("text",{x:o(330),y:l(16.4),className:"ty-sec-label",children:a("高层外流")}),t.jsx("text",{x:o(380),y:l(2.2),className:"ty-sec-label",children:a("低层流入")}),t.jsx("text",{x:n-4,y:12,textAnchor:"end",className:"ty-sec-note",children:a("纵向放大约 30 倍")}),t.jsx("text",{x:4,y:l(es)+3,className:"ty-sec-note",children:`${es} km`})]})}const ir=JSON.parse('[{"id":"lekima","sid":"2019214N15134","name":"LEKIMA","agency":"CMA","start":"2019-08-03T18:00:00Z","pts":[[0,15.8,131.5,13,1002,0,278,1],[3,16,131.1,13,1002,0,278,0],[6,16.3,130.8,13,1002,0,278,1],[9,16.6,130.6,14,1001,0,213,0],[12,16.9,130.4,15,1000,0,148,1],[15,17.2,130.3,16,999,0,130,0],[18,17.5,130.3,17,998,0,111,1],[21,17.6,130.2,19,997,0,111,0],[24,17.7,130.2,20,995,0,111,1],[27,17.8,130.2,20,995,0,111,0],[30,17.9,130.1,20,995,0,111,1],[33,18,130,21,993,0,111,0],[36,18.1,129.9,23,990,0,111,1],[39,18.2,129.9,23,990,0,111,0],[42,18.3,129.8,23,990,0,111,1],[45,18.5,129.7,24,988,0,98,0],[48,18.6,129.5,25,985,0,83,1],[51,18.7,129.3,25,985,0,83,0],[54,18.8,129.2,25,985,0,56,1],[57,19,129.1,26,984,0,46,0],[60,19.2,128.9,28,982,0,37,1],[63,19.4,128.7,29,981,0,43,0],[66,19.5,128.6,30,980,0,46,1],[69,19.7,128.5,31,978,0,43,0],[72,19.9,128.4,33,975,0,37,1],[75,20.1,128.3,35,968,0,33,0],[78,20.4,128.1,38,960,0,28,1],[81,20.6,127.9,39,955,0,19,0],[84,20.9,127.7,40,950,0,9,1],[87,21.3,127.4,45,945,0,9,0],[90,21.6,127,50,940,0,9,1],[93,21.9,126.7,52,933,0,9,0],[96,22.1,126.4,55,925,0,9,1],[99,22.4,126.1,55,925,0,9,0],[102,22.7,125.9,55,925,0,9,1],[105,23.2,125.6,55,925,0,9,0],[108,23.7,125.4,55,925,0,9,1],[111,24,125.2,58,920,0.01,9,0],[114,24.4,125,62,915,0.02,9,1],[117,24.9,124.8,60,918,0.01,9,0],[120,25.5,124.5,58,920,0,9,1],[123,26.1,124,55,925,0,9,1],[126,26.5,123.4,55,925,0,9,1],[129,26.8,122.9,52,930,0,9,1],[132,27,122.5,48,940,0,9,1],[135,27.3,122.2,48,940,0,9,1],[138,27.5,122,48,940,0,9,1],[141,27.9,121.7,50,935,0.14,11,1],[144,28.3,121.4,52,930,0.43,13,1],[147,28.6,121,40,960,0.69,20,1],[150,28.9,120.8,33,970,0.87,28,1],[153,29.4,120.6,28,975,0.94,20,1],[156,29.9,120.3,28,975,0.96,13,1],[159,30.3,120.2,25,978,0.93,11,1],[162,30.7,120.2,23,980,0.91,9,1],[165,31.2,120.3,23,980,0.94,28,1],[168,31.7,120.5,23,980,0.93,46,1],[171,32.6,120.6,23,980,0.72,56,1],[174,33.6,120.2,23,980,0.66,65,1],[177,34.3,119.8,23,980,0.59,65,1],[180,34.8,119.9,23,980,0.43,65,1],[183,35.2,120,23,980,0.36,52,1],[186,35.8,120.2,23,982,0.46,37,1],[189,36.5,119.9,23,984,0.78,37,1],[192,36.9,119.7,23,984,0.79,37,1],[195,37.2,119.4,23,984,0.71,0,1],[198,37.3,119.1,23,984,0.7,0,1],[201,37.2,119.1,23,984,0.73,0,1],[204,37.1,119.1,23,984,0.78,0,1],[207,37,119.1,20,988,0.8,0,1],[210,36.9,119.2,20,990,0.84,0,1],[213,36.8,119.4,20,990,0.85,0,1],[216,36.8,119.6,17,992,0.82,0,1],[219,36.9,119.8,17,992,0.76,0,1],[222,37.3,120,15,994,0.63,0,1],[225,37.7,120.3,15,996,0.36,0,1],[228,38.2,120.6,15,998,0.16,0,1],[231,38.4,120.9,14,999,0.1,0,0],[234,38.3,121.1,13,1000,0.15,0,1],[237,38.3,121.3,13,1000,0.16,0,0],[240,38.2,121.5,13,1000,0.16,0,1],[243,38.1,121.7,13,1000,0.2,0,0],[246,38,121.9,13,1000,0.2,0,1],[249,37.8,122.1,13,1000,0.23,0,0],[252,37.7,122.3,13,1000,0.21,0,1],[255,37.6,122.6,13,1000,0.15,0,0],[258,37.5,122.9,13,1000,0.1,0,1]]},{"id":"mangkhut","sid":"2018250N12170","name":"MANGKHUT","agency":"CMA","start":"2018-09-07T00:00:00Z","pts":[[0,12.1,167.8,13,1002,0,65,1],[3,12.2,167.2,14,1001,0,65,0],[6,12.4,166.6,15,1000,0,65,1],[9,12.7,166,16,999,0,65,0],[12,12.9,165.3,17,998,0,65,1],[15,12.9,164.6,17,998,0,61,0],[18,13,163.8,17,998,0,56,1],[21,13.2,163.1,17,998,0,56,0],[24,13.6,162.4,17,998,0,56,1],[27,14,161.7,19,997,0,56,0],[30,14.4,160.9,20,995,0,56,1],[33,14.5,160.1,21,993,0,56,0],[36,14.6,159.2,23,990,0,56,1],[39,14.7,158.2,25,986,0,52,0],[42,14.8,157.1,28,982,0,46,1],[45,14.8,156.1,30,979,0,46,0],[48,14.9,155.2,33,975,0,46,1],[51,15.1,154.2,33,975,0,52,0],[54,15.3,153.1,33,975,0,56,1],[57,15.3,152.1,34,973,0,56,0],[60,15.2,151.2,35,970,0,56,1],[63,14.9,150.2,37,968,0,46,0],[66,14.6,149.2,38,965,0,37,1],[69,14.6,148.4,38,965,0,37,0],[72,14.6,147.6,38,965,0,37,1],[75,14.5,146.7,40,963,0,37,0],[78,14.4,145.8,42,960,0.01,37,1],[81,14.2,145,43,955,0.01,24,0],[84,14.1,144.3,45,950,0.02,9,1],[87,14,143.4,46,948,0,9,0],[90,14,142.6,48,945,0,9,1],[93,14,141.9,50,940,0,9,0],[96,14,141.2,52,935,0,9,1],[99,14,140.5,55,930,0,19,0],[102,14,139.9,58,925,0,28,1],[105,13.8,139.3,61,918,0,30,0],[108,13.7,138.7,65,910,0,31,1],[111,13.8,138,65,910,0,31,0],[114,14,137.4,65,910,0,31,1],[117,14,136.8,65,910,0,31,0],[120,13.9,136.3,65,910,0,31,1],[123,13.9,135.8,65,910,0,35,0],[126,14,135.2,65,910,0,37,1],[129,14.1,134.6,65,910,0,43,0],[132,14.3,134,65,910,0,46,1],[135,14.4,133.2,65,910,0,39,0],[138,14.4,132.5,65,910,0,31,1],[141,14.4,131.9,65,910,0,31,0],[144,14.5,131.4,65,910,0,31,1],[147,14.6,130.7,65,910,0,31,0],[150,14.7,130.1,65,910,0,31,1],[153,14.8,129.5,65,910,0,31,0],[156,15,129,65,910,0,31,1],[159,15.1,128.4,65,910,0,37,0],[162,15.2,127.9,65,910,0,41,1],[165,15.5,127.4,65,910,0,41,0],[168,15.9,126.9,65,910,0,41,1],[171,16.3,126.2,65,910,0,41,0],[174,16.7,125.5,65,910,0,41,1],[177,17.1,124.9,65,910,0,41,0],[180,17.4,124.2,65,910,0,41,1],[183,17.7,123.3,65,910,0.01,31,0],[186,18,122.4,65,910,0.3,22,1],[189,18.1,121.5,59,923,0.63,22,0],[192,18.1,120.7,52,935,0.47,22,1],[195,18.2,120.2,50,940,0.26,30,0],[198,18.5,119.7,48,945,0.04,37,1],[201,18.9,119,48,945,0,37,1],[204,19.2,118.3,48,945,0,37,1],[207,19.5,117.6,48,945,0,37,1],[210,19.8,116.9,48,945,0,37,1],[213,20.3,116.1,48,945,0,37,1],[216,20.6,115.4,48,945,0,37,1],[217,20.7,115.1,48,945,0,35,0],[218,20.9,114.8,48,945,0,33,0],[219,21,114.5,48,945,0,33,1],[220,21.2,114.2,48,947,0,31,0],[221,21.3,113.8,48,948,0.01,30,0],[222,21.5,113.5,48,950,0.12,28,1],[223,21.7,113.2,46,953,0.24,30,0],[224,21.8,112.8,44,957,0.39,31,0],[225,21.9,112.5,42,960,0.52,33,1],[226,22,112.2,40,962,0.66,33,0],[227,22,111.8,39,963,0.72,35,0],[228,22,111.5,38,965,0.74,37,1],[231,22.2,110.6,33,975,0.96,37,1],[234,22.3,109.9,33,975,0.97,37,1],[237,22.5,109.2,30,980,0.97,37,1],[240,22.8,108.7,20,992,0.99,37,1],[243,23.1,108.1,17,995,1,37,1],[246,23.6,107.5,15,998,1,37,1],[249,24,106.8,13,1002,1,37,1],[252,24,105.9,13,1002,1,37,1]]},{"id":"yagi","sid":"2024244N09137","name":"YAGI","agency":"CMA","start":"2024-09-01T00:00:00Z","pts":[[0,12.2,126.2,13,1004,0.07,93,1],[3,12.6,125.7,14,1003,0.13,93,0],[6,13,125.3,15,1002,0.12,93,1],[9,13.5,124.9,15,1002,0.04,70,0],[12,13.9,124.5,15,1002,0.09,46,1],[15,14.2,123.9,16,1000,0.16,46,0],[18,14.5,123.3,17,998,0.18,46,1],[21,14.8,123,19,997,0.11,43,0],[24,15.2,122.8,20,995,0.02,37,1],[27,15.7,122.6,20,995,0.06,37,0],[30,16.3,122.3,20,995,0.35,37,1],[33,16.8,122,20,995,0.61,37,0],[36,17.3,121.7,20,995,0.86,37,1],[39,17.8,121.3,20,995,0.79,43,0],[42,18.1,120.8,20,995,0.53,46,1],[45,18.2,120.2,21,993,0.26,43,0],[48,18.2,119.7,23,990,0.06,37,1],[51,18.3,119.4,23,990,0,37,0],[54,18.5,119.1,23,990,0,37,1],[57,18.6,118.8,24,988,0,46,0],[60,18.7,118.6,25,985,0,56,1],[63,18.8,118.4,27,983,0,56,0],[66,18.9,118.2,30,980,0,56,1],[69,19,117.9,34,973,0,52,0],[72,19,117.7,38,965,0,46,1],[75,19,117.5,41,958,0,39,0],[78,19.1,117.4,45,950,0,31,1],[81,19.2,117.2,48,943,0,35,0],[84,19.2,116.9,52,935,0,37,1],[87,19.2,116.6,55,930,0,37,0],[90,19.1,116.3,58,925,0,37,1],[93,19,116,60,920,0,37,0],[96,19,115.7,62,915,0,22,1],[99,19.2,115.4,60,920,0,22,0],[102,19.3,115.1,58,925,0,22,1],[105,19.3,114.7,58,925,0,26,1],[108,19.3,114.2,58,925,0,28,1],[111,19.3,113.5,62,915,0,26,1],[114,19.2,113,62,915,0,22,1],[117,19.2,112.6,62,915,0,22,1],[120,19.2,112.3,62,915,0,22,1],[123,19.5,111.8,62,915,0.02,22,1],[126,19.7,111.3,62,915,0.15,22,1],[129,19.8,110.8,60,920,0.35,26,1],[132,20,110.3,58,925,0.51,28,1],[135,20.2,109.7,55,930,0.46,28,0],[138,20.3,109,52,935,0.18,28,1],[141,20.4,108.5,54,933,0.01,28,0],[144,20.5,108.1,55,930,0.01,28,1],[147,20.7,107.6,56,928,0.2,28,0],[150,20.9,107,58,925,0.51,28,1],[153,21,106.5,49,943,0.76,37,0],[156,21,106,40,960,0.93,46,1],[159,21,105.7,35,970,0.99,46,0],[162,21,105.4,30,980,1,46,1],[165,21,105.1,24,989,1,46,0],[168,21.1,104.8,17,998,1,46,1],[171,21.2,104.5,16,999,1,46,0],[174,21.4,104.2,15,1000,1,46,1],[177,21.6,103.9,14,1001,1,46,0],[180,21.9,103.6,13,1002,1,46,1]]},{"id":"infa","sid":"2021197N17135","name":"IN-FA","agency":"CMA","start":"2021-07-16T12:00:00Z","pts":[[0,18.8,134.8,13,1002,0,93,1],[3,19.3,134.4,13,1002,0,93,0],[6,19.8,134.1,13,1002,0,93,1],[9,20.2,133.8,14,1001,0,93,0],[12,20.5,133.5,15,1000,0,93,1],[15,20.8,133.3,15,1000,0,93,0],[18,21.1,133.1,15,1000,0,93,1],[21,21.3,132.9,15,1000,0,102,0],[24,21.6,132.8,15,1000,0,111,1],[27,21.9,132.6,16,999,0,111,0],[30,22.2,132.5,17,998,0,111,1],[33,22.4,132.4,17,998,0,111,0],[36,22.5,132.4,17,998,0,111,1],[39,22.6,132.4,19,997,0,111,0],[42,22.8,132.3,20,995,0,111,1],[45,23.1,132.2,20,995,0,93,0],[48,23.3,132.1,20,995,0,74,1],[51,23.5,132,21,993,0,74,0],[54,23.6,131.9,23,990,0,74,1],[57,23.8,131.8,24,988,0,65,0],[60,23.9,131.8,25,985,0,56,1],[63,24,131.8,26,984,0,52,0],[66,24,131.7,28,982,0,46,1],[69,24,131.6,28,982,0,46,0],[72,24,131.5,28,982,0,46,1],[75,24,131.4,28,982,0,46,0],[78,24.1,131.2,28,982,0,46,1],[81,24.3,131.1,29,981,0,46,0],[84,24.5,130.8,30,980,0,46,1],[87,24.6,130.3,31,978,0,44,0],[90,24.7,129.8,33,975,0,41,1],[93,24.6,129.4,34,973,0,31,0],[96,24.5,129,35,970,0,22,1],[99,24.3,128.6,37,968,0,22,0],[102,24.1,128.2,38,965,0,22,1],[105,24.1,128,40,960,0,28,0],[108,24.1,127.9,42,955,0,31,1],[111,24.2,127.6,42,955,0,31,0],[114,24.2,127.2,42,955,0,31,1],[117,24.1,126.9,42,955,0,35,0],[120,24,126.6,42,955,0,37,1],[123,23.9,126.4,42,955,0,37,0],[126,23.7,126.2,42,955,0,37,1],[129,23.5,126.1,42,955,0,43,0],[132,23.4,126,42,955,0,46,1],[135,23.4,125.9,42,955,0,46,0],[138,23.5,125.9,42,955,0,46,1],[141,23.5,125.9,42,955,0,54,0],[144,23.6,125.8,42,955,0,59,1],[147,23.6,125.6,42,955,0,63,0],[150,23.7,125.5,42,955,0,65,1],[153,23.9,125.4,40,960,0,65,0],[156,24.2,125.4,38,965,0.01,65,1],[159,24.4,125.3,38,965,0.01,65,0],[162,24.6,125.1,38,965,0.02,65,1],[165,24.7,125,38,965,0,63,0],[168,24.8,125,38,965,0.01,59,1],[171,25.1,125,38,965,0.01,54,0],[174,25.5,124.9,38,965,0.01,46,1],[177,25.9,124.8,38,965,0,39,0],[180,26.4,124.6,38,965,0,31,1],[183,26.8,124.4,38,965,0,35,0],[186,27.2,124.3,38,965,0,37,1],[189,27.5,124.2,38,965,0,39,1],[192,27.9,124.1,38,965,0,41,1],[195,28.3,123.9,38,965,0,41,1],[198,28.6,123.7,35,968,0,41,1],[201,29.2,123.4,35,968,0,54,1],[204,29.7,123,35,968,0.03,65,1],[207,29.9,122.7,35,968,0.06,65,1],[210,30,122.2,33,970,0.2,65,1],[213,30,122.1,30,972,0.25,65,1],[216,30.1,121.9,30,972,0.33,65,1],[219,30.2,121.7,30,972,0.43,61,1],[222,30.4,121.5,28,975,0.54,56,1],[225,30.5,121.4,28,975,0.55,56,1],[228,30.6,121.2,25,978,0.64,56,1],[231,30.7,121,25,978,0.7,46,1],[234,30.8,120.9,25,978,0.77,37,1],[237,30.9,120.7,23,980,0.8,37,1],[240,31,120.4,23,980,0.91,37,1],[243,31.1,120.2,20,985,0.94,37,1],[246,31.2,120,20,985,0.98,37,1],[249,31.3,119.7,20,985,0.99,37,1],[252,31.3,119.4,20,985,1,37,1],[255,31.3,119.1,20,985,1,37,1],[258,31.2,119,17,985,1,37,1],[261,31.2,119.1,17,985,1,37,1],[264,31.5,119,17,985,1,37,1],[267,31.9,118.7,17,985,1,37,1],[270,32.3,118.2,17,985,1,37,1],[273,32.4,117.9,17,985,1,37,1],[276,32.7,117.6,15,985,1,37,1],[279,33.1,117.1,15,985,1,37,1],[282,33.1,116.7,15,985,1,37,1],[285,32.8,116.6,15,985,1,37,1],[288,32.8,116.9,15,985,1,37,1],[291,33.3,116.9,15,988,1,37,1],[294,34,116.8,15,988,1,37,1],[297,34.5,116.7,15,988,1,37,1],[300,34.9,116.7,15,990,1,37,1],[303,35.3,116.9,15,990,1,37,1],[306,35.8,117.1,15,990,1,37,1],[309,36.3,117.2,15,990,1,37,1],[312,37.1,117.4,15,992,1,37,1],[315,37.8,117.5,15,992,0.89,37,1],[318,38.5,117.6,15,992,0.7,37,1],[321,38.7,117.9,15,992,0.63,37,0],[324,38.5,118.2,15,992,0.55,37,1],[327,38.5,118.5,15,992,0.42,0,0],[330,38.4,118.7,15,992,0.34,0,1],[333,38.3,118.9,15,992,0.27,0,0],[336,38.3,119.1,15,992,0.2,0,1],[339,38.6,119.6,14,993,0.05,0,0],[342,39,120.1,13,994,0.05,0,1],[345,39.5,120.6,13,995,0.2,0,0],[348,40.1,121,13,995,0.35,0,1]]},{"id":"winston","sid":"2016041S14170","name":"WINSTON","agency":"WMO","start":"2016-02-10T00:00:00Z","pts":[[0,-14.2,169.8,13,1000,0,74,1],[6,-14.6,170.2,13,999,0,74,1],[12,-15.1,170.8,13,998,0,74,1],[18,-15.4,171,15,997,0,56,1],[24,-15.7,171.2,18,995,0,56,1],[30,-16.2,171.4,21,990,0,74,1],[36,-16.7,171.5,26,985,0,46,1],[42,-17.2,171.6,26,985,0,46,1],[48,-17.8,171.5,31,978,0,46,1],[54,-18.7,171.5,41,960,0,37,1],[60,-19.7,171.4,46,950,0,22,1],[66,-20.7,171.5,49,947,0,22,1],[72,-22,171.7,49,947,0,22,1],[78,-23.3,172.1,49,947,0,19,1],[84,-24.2,172.8,46,950,0,22,1],[90,-24.8,173.9,46,950,0,22,1],[114,-24.1,178.7,33,972,0,56,1],[120,-22.8,179.7,31,975,0,65,1],[126,-21.8,180.6,28,980,0,56,1],[132,-20.7,181.9,26,985,0,46,1],[138,-20,183.1,26,987,0,56,1],[144,-19.1,184.5,26,986,0,74,1],[150,-18.6,185.4,26,987,0.01,37,1],[156,-18,186.4,31,975,0,28,1],[162,-17.7,187.5,33,970,0,28,1],[168,-17.6,188.4,36,968,0,28,1],[174,-17.3,188.9,41,960,0,28,1],[180,-17.2,189,41,960,0,28,1],[186,-17.1,189.3,44,957,0,28,1],[192,-17.1,188.9,46,953,0,28,1],[198,-17.2,188.4,46,950,0,28,1],[204,-17.2,187.6,51,940,0,31,1],[210,-17.3,186.5,59,929,0,28,1],[216,-17.4,185.4,64,915,0,22,1],[222,-17.5,184,69,902,0,22,1],[228,-17.3,182.6,75,890,0,22,1],[234,-17.1,181.2,75,890,0.01,22,1],[240,-17.1,180,77,884,0.08,22,1],[243,-17.3,179.3,77,884,0.21,22,0],[246,-17.4,178.7,77,886,0.25,22,1],[252,-17.5,177,67,910,0.13,22,1],[258,-17.5,175.7,57,928,0,22,1],[264,-17.4,174.7,57,928,0,22,1],[270,-17.5,174,57,931,0,22,1],[276,-17.6,173.2,54,935,0,22,1],[282,-17.6,172.8,49,945,0,22,1],[288,-17.8,172.6,49,945,0,22,1],[294,-18,172.3,44,950,0,22,1],[300,-18.3,172.3,44,950,0,28,1],[306,-18.7,172.5,44,960,0,28,1],[312,-19.2,172.9,44,960,0,46,1],[318,-19.9,173.5,39,965,0,46,1],[324,-20.8,174,33,970,0,46,1],[330,-21.9,174.5,31,975,0,65,1],[336,-22.9,174.8,28,975,0,83,1],[342,-23.7,174.4,26,985,0,83,1],[348,-24.4,173.6,23,987,0,83,1],[354,-24.7,172.4,23,982,0,111,1],[360,-25.4,171.3,23,992,0,111,1],[366,-26.3,169.6,23,995,0,185,1],[372,-26.9,167.7,21,992,0,185,1],[378,-27.4,165.3,21,992,0,185,1],[384,-27.4,163.2,21,990,0,185,1],[390,-27.3,161.5,21,993,0,185,1],[396,-26.8,160.5,21,989,0,185,1]]}]'),Gs={storms:ir},la=Math.PI*Ye/180,Le=0,at=1,st=2,ia=3,cr=4,ca=5,gs=6,ur=7;function dr(e,s){if(s<=e[0][Le])return[0,0];const n=e.length;if(s>=e[n-1][Le])return[n-2,1];let r=0;for(;e[r+1][Le]<s;)r++;return[r,(s-e[r][Le])/(e[r+1][Le]-e[r][Le])]}const ws=(e,s,n,r,o)=>.5*(2*s+(-e+n)*o+(2*e-5*s+4*n-r)*o*o+(-e+3*s-3*n+r)*o*o*o),$s=e=>[e.pts[0][Le],e.pts[e.pts.length-1][Le]];function Ut(e,s){const n=e.pts,r=n.length,[o,l]=dr(n,s),i=(j,T)=>n[Math.min(r-1,Math.max(0,T))][j],u=ws(i(at,o-1),i(at,o),i(at,o+1),i(at,o+2),l),h=ws(i(st,o-1),i(st,o),i(st,o+1),i(st,o+2),l),m=j=>i(j,o)+(i(j,o+1)-i(j,o))*l,f=m(ia),g=n[o+1][Le]-n[o][Le],c=(i(at,o+1)-i(at,o))/g,v=[(i(st,o+1)-i(st,o))/g*la*Math.cos(u*Math.PI/180)*1e3/3600,c*la*1e3/3600],w=i(gs,o),P=i(gs,o+1),p=w&&P?w+(P-w)*l:w||P||0;return{lat:u,lon:h,V:f,p:m(cr),F:m(ca),Rm:p||Jt(Math.max(f,17),u),motion:v}}function Ws(e,s,n,r){const o=Math.cos((n+e)/2*Math.PI/180);return[(r-s)*la*o,(n-e)*la]}const hr=(e,s)=>e+360*Math.round((s-e)/360);function bs(e){for(let s=1;s<e.pts.length;s++)if(e.pts[s-1][ca]<.5&&e.pts[s][ca]>=.5)return s;return-1}const mr=(e,s)=>(Math.atan2(-e,-s)*180/Math.PI+360)%360;function fr(e,s,n){const r=Ut(e,n),[o,l]=Ws(r.lat,r.lon,s.lat,hr(s.lon,r.lon)),i={V:Math.max(0,r.V),Rm:r.Rm,lat:r.lat},[u,h]=Gn(i,o,l,r.motion,r.F>.5?qn:Rs);return{t:n,speed:Math.hypot(u,h),dir:mr(u,h),dist:Math.hypot(o,l),Rm:r.Rm,dx:o,dz:l,motion:r.motion}}function Ms(e,s,n=.5){const[r,o]=$s(e),l=[];for(let i=r;i<=o+1e-9;i+=n)l.push(fr(e,s,i));return l}function $a(e){let s=e[0];for(const n of e)n.speed>s.speed&&(s=n);return s}function qa(e){let s=e[0];for(const r of e)r.dist<s.dist&&(s=r);return s.dist<.8*s.Rm?{side:"centre",closest:s}:{side:s.motion[0]*s.dz-s.motion[1]*s.dx<0?"right":"left",closest:s}}function pr(e){const s=$a(e).speed,n=e.filter(o=>o.speed>.35*s);if(n.length<2)return{kind:"none",turn:0};let r=0;for(let o=1;o<n.length;o++){let l=n[o].dir-n[o-1].dir;l=(l+540)%360-180,r+=l}return qa(e).side==="centre"?{kind:"reverse",turn:r}:{kind:r>=0?"cw":"ccw",turn:r}}function xr(e){const s=$a(e).speed,n=e.filter(r=>r.dist<.6*r.Rm&&r.speed<.4*s);return n.length?[n[0].t,n[n.length-1].t]:null}const oa=e=>Gs.storms.find(s=>s.id===e);let Ra=null;function vr(){return Ra||(Ra=Ys(()=>import("../../../../site/assets/land-50m-fTrrQOwI.js"),__VITE_PRELOAD__).then(e=>Cn(e.default,"land"))),Ra}function Ss(e,s){if(e.V<s)return 0;for(let n=e.Rm;n<900;n+=4)if(nt(e,n)<s)return n;return 900}function yr(){const[e,s]=M.useState(null);return M.useEffect(()=>{let n=!0;return vr().then(r=>n&&s(r)),()=>n=!1},[]),e}function gr({storm:e,t:s,cities:n=[],city:r,onCity:o,showSides:l=!1,sides:i={}}){const u=yr(),h=360,m=300,f=M.useMemo(()=>{const S=e.pts.map(q=>[(q[st]+540)%360-180,q[at]]),k=n.map(q=>[q.lon,q.lat]),C={type:"MultiPoint",coordinates:[...S,...k]},I=e.pts[0][st]>150?-180:0;return Tn().rotate([I,0]).fitExtent([[14,14],[h-14,m-14]],C)},[e,n]),g=kn(f),c=Ut(e,s),[x,v]=f([(c.lon+540)%360-180,c.lat]),w=(()=>{const[S]=f([(c.lon+540)%360-180,c.lat]),[k]=f([(c.lon+1+540)%360-180,c.lat]);return Math.abs(k-S)/(111.2*Math.cos(c.lat*Math.PI/180))})(),P={V:c.V,Rm:c.Rm,lat:c.lat},p=Ss(P,13.9),j=Ss(P,24.5),T=e.pts.map(S=>f([(S[st]+540)%360-180,S[at]]));return t.jsxs("svg",{className:"ty-map",viewBox:`0 0 ${h} ${m}`,role:"img","aria-label":a("台风路径图"),children:[t.jsx("rect",{width:h,height:m,className:"ty-map-sea"}),u&&t.jsx("path",{d:g(u),className:"ty-map-land"}),t.jsx("polyline",{points:T.map(S=>S.join(",")).join(" "),className:"ty-map-track"}),e.pts.map((S,k)=>S[ur]?t.jsx("circle",{cx:T[k][0],cy:T[k][1],r:"1.6",className:`ty-map-pt g-${ra(S[ia])}`},k):null),t.jsx("circle",{cx:x,cy:v,r:p*w,className:"ty-map-r7"}),t.jsx("circle",{cx:x,cy:v,r:j*w,className:"ty-map-r10"}),t.jsxs("g",{transform:`translate(${x},${v})`,className:"ty-map-storm",children:[t.jsx("path",{d:"M0,-7 C5,-7 7,-2 4,1 M0,7 C-5,7 -7,2 -4,-1",transform:e.pts[0][at]<0?"scale(-1,1)":""}),t.jsx("circle",{r:"2.4"})]}),n.map(S=>{const[k,C]=f([S.lon,S.lat]);return t.jsxs("g",{className:`ty-map-city ${r===S.id?"is-on":""}`,transform:`translate(${k},${C})`,onClick:()=>o?.(S.id),role:"button",tabIndex:0,onKeyDown:I=>I.key==="Enter"&&o?.(S.id),"aria-label":S.name,children:[t.jsx("rect",{x:"-4",y:"-4",width:"8",height:"8"}),t.jsxs("text",{x:"7",y:"4",children:[S.name,l&&i[S.id]?` · ${Is[i[S.id]]}`:""]})]},S.id)}),t.jsx("text",{x:h-6,y:m-6,textAnchor:"end",className:"ty-map-note",children:a("圆圈：7 级 / 10 级风圈（模型）")})]})}const wr=(e,s)=>{const n=new Date(Date.parse(e.start)+s*36e5),r=e.agency==="CMA"?8:0,o=new Date(n.getTime()+r*36e5);return`${o.getUTCMonth()+1}-${String(o.getUTCDate()).padStart(2,"0")} ${String(o.getUTCHours()).padStart(2,"0")}:00 ${r?a("北京时间"):"UTC"}`};function br({app:e,note:s}){const[n,r]=M.useState("lekima"),o=oa(n),l=Oa[n],[i,u]=M.useState(l[0].id),h=l.find(R=>R.id===i)||l[0],[m,f]=$s(o),[g,c]=M.useState(m+(f-m)*.5),[x,v]=M.useState(!1),[w,P]=M.useState({t:null,shift:null}),[p,j]=M.useState("predict"),[T,S]=M.useState(null),k=M.useMemo(()=>Ms(o,h,.5),[o,h]),C=M.useMemo(()=>qa(k),[k]),I=M.useMemo(()=>pr(k),[k]),q=M.useMemo(()=>$a(k),[k]),ee=M.useMemo(()=>xr(k),[k]),G=M.useMemo(()=>Object.fromEntries(l.map(R=>[R.id,qa(Ms(o,R,1)).side])),[o,l]),d=M.useRef(0);M.useEffect(()=>{const R=Ut(o,g);e?.setGeo(R.lat,R.lon),e?.setStorm({V:Math.max(R.V,12),Rm:R.Rm,lat:R.lat},{land:Math.min(1,R.F*1.2),live:!0})},[e,o,g]),M.useEffect(()=>{if(!x)return;let R=performance.now();const K=we=>{const Te=(we-R)/1e3;R=we,c(ue=>{const Me=Math.min(f,ue+Te*14);return Me>=f&&v(!1),Me}),d.current=requestAnimationFrame(K)};return d.current=requestAnimationFrame(K),()=>cancelAnimationFrame(d.current)},[x,f]),M.useEffect(()=>{p==="play"&&!x&&g>=f-1e-6&&j("done")},[p,x,g,f]);const A=(R,K=n)=>{u(R),r(K),P({t:null,shift:null}),j("predict"),S(null),v(!1)},F=()=>{j("play"),c(m),v(!0),s("track:predict")};M.useEffect(()=>{if(p!=="done")return;const R=w.shift===I.kind;R&&C.side==="right"&&s("veer:right"),R&&C.side==="left"&&s("veer:left")},[p]);const U=p==="predict"?[]:k.filter(R=>R.t<=g),W=k.reduce((R,K)=>Math.abs(K.t-g)<Math.abs(R.t-g)?K:R,k[0]),Z=Ut(o,g),re=Math.max(30,Math.ceil((q.speed+8)/10)*10);return t.jsxs("div",{className:"ty-track",children:[t.jsxs("section",{className:"ty-card ty-map-card",children:[t.jsx("div",{className:"ty-row ty-wrap",children:Gs.storms.map(R=>t.jsx("button",{className:`ty-chip ${n===R.id?"on":""}`,onClick:()=>A(Oa[R.id][0].id,R.id),children:Bs[R.id]},R.id))}),t.jsx(gr,{storm:o,t:g,cities:l,city:i,onCity:R=>A(R),showSides:p==="done",sides:G}),t.jsxs("label",{className:"ty-slider",children:[t.jsxs("span",{className:"ty-slider-head",children:[t.jsx("span",{children:wr(o,g)}),t.jsxs("b",{children:[gt[ra(Z.V)]," ",Z.V.toFixed(0)," m/s"]})]}),t.jsx("input",{type:"range",min:m,max:f,step:.5,value:g,style:{"--k":(g-m)/(f-m)},onChange:R=>(v(!1),c(Number(R.target.value))),"aria-label":a("时间轴")})]}),t.jsxs("p",{className:"ty-small",children:[o.agency==="CMA"?a("风速为中国气象局 2 分钟平均（路径数据记录）。"):a("风速为 RSMC Nadi 10 分钟平均，不与西太案例混用。")," ",Fo]})]}),t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("观测城市：{0}",[h.name])}),p==="predict"&&t.jsxs(t.Fragment,{children:[t.jsx("p",{children:a("1. 在下面的时间轴图上点出你认为风最大的时刻。")}),t.jsx("p",{children:a("2. 台风经过时，这里的风向会怎样变？")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:["cw","ccw","reverse"].map(R=>t.jsx("button",{role:"radio","aria-checked":w.shift===R,className:w.shift===R?"on":"",onClick:()=>P({...w,shift:R}),children:fs[R]},R))})]}),t.jsx(ot,{title:a("城市风速随时间"),x:[m,f],y:[0,re],xLabel:a("小时"),yLabel:a("风速 m/s"),series:[{id:"w",pts:U.map(R=>[R.t,R.speed]),color:"var(--ty-amber)",width:2.4}],vmarks:[...w.t!==null?[{x:w.t,label:a("预测"),color:"var(--ty-dim)"}]:[],...p==="done"?[{x:q.t,label:a("实际最大"),color:"var(--ty-amber)",dash:"0"}]:[],...p==="done"&&ee?[{x:ee[0],label:a("风眼"),color:"var(--ty-sky)"}]:[]],cursor:p==="predict"?null:g,onPick:p==="predict"?R=>P({...w,t:Math.round(R)}):null}),p!=="predict"&&t.jsxs("div",{className:"ty-vane","aria-live":"off",children:[t.jsxs("svg",{viewBox:"-20 -20 40 40","aria-hidden":"true",children:[t.jsx("circle",{r:"17"}),t.jsx("text",{y:"-11",textAnchor:"middle",children:"N"}),t.jsx("g",{transform:`rotate(${W.dir})`,children:t.jsx("path",{d:"M0,-14L0,12M-4,-8L0,-14L4,-8",transform:"rotate(180)"})})]}),t.jsx("span",{children:a("风向 {0}° · 风速 {1} m/s",[Math.round(W.dir),W.speed.toFixed(0)])})]}),p==="predict"?t.jsx("button",{className:"ty-btn ty-primary",disabled:w.t===null||!w.shift,onClick:F,children:a("提交并播放验证")}):p==="play"?t.jsx("button",{className:"ty-btn",onClick:()=>(v(!1),c(f)),children:a("跳到结尾")}):t.jsxs("div",{className:"ty-result is-ok",role:"status",children:[t.jsx("p",{children:a("这座城市在{0}。",[Is[C.side]])}),t.jsx("p",{children:a("风最大在第 {0} 小时，你预测的相差 {1} 小时。",[q.t,Math.abs(q.t-w.t).toFixed(0)])}),t.jsxs("p",{className:w.shift===I.kind?"ty-ok":"ty-no",children:[w.shift===I.kind?"✓ ":"✗ ",a("风向：{0}（累计转过 {1}°）。",[fs[I.kind],Math.round(Math.abs(I.turn))])]}),C.side==="centre"&&ee&&t.jsxs("div",{className:"ty-eyeq",children:[t.jsx("b",{children:Do}),t.jsx("div",{className:"ty-seg",children:zo.map((R,K)=>t.jsx("button",{className:T===K?K===1?"is-right":"is-wrong":"",onClick:()=>{S(K),K===1&&s("eye:pass")},children:R},R))}),T!==null&&t.jsx("p",{children:Bo})]}),C.side==="centre"&&!ee&&t.jsx("p",{className:"ty-small",children:a("中心从附近经过，但模型里风眼没有正好罩住城市。试试温岭（利奇马）、海口（摩羯）或舟山（烟花）。")}),t.jsx("button",{className:"ty-btn",onClick:()=>A(i),children:a("换一座城市再试")})]}),t.jsx("p",{className:"ty-small",children:Po})]})]})}const Mr=[{id:"90",label:a("约 90%")},{id:"40",label:a("约 40%")},{id:"10",label:a("约 10%")}],Sr=[{id:"stop",label:a("会，风小了雨也停")},{id:"keep",label:a("不一定，雨可能还很大")}];function js(e,s){let n=0;const[r,o]=[e.pts[0][Le],e.pts[e.pts.length-1][Le]];for(let l=r;l<=o;l+=1){const i=Ut(e,l),[u,h]=Ws(i.lat,i.lon,s.lat,s.lon);Math.hypot(u,h)<150&&n++}return n}function jr({app:e,note:s,done:n}){const[r,o]=M.useState({v:null,rain:null}),[l,i]=M.useState(!1),[u,h]=M.useState({sea:!1,land:!1}),[m,f]=M.useState(null),g=52,c=M.useMemo(()=>_s(g,{T:29,S:5,lat:25},48,1),[]),x=m?oa(m):null,v=M.useMemo(()=>{if(!x)return[];const p=bs(x);if(p<0)return[];const j=x.pts[p][Le];return x.pts.slice(p).filter(T=>T[Le]-j<=48).map(T=>[T[Le]-j,T[ia],1])},[x]);M.useEffect(()=>{u.sea&&u.land&&s("land:compare")},[u,s]),M.useEffect(()=>{if(x){const p=bs(x),j=x.pts[Math.max(0,p)];e?.setGeo(j[1],j[2]),e?.setStorm({V:j[ia],Rm:30,lat:j[1]},{land:Math.min(1,j[ca]*1.2)})}else e?.setStorm({V:g,Rm:28,lat:25},{land:u.land&&!u.sea?.9:0}),e?.setGeo(26,123)},[e,x,u]);const w=c.land.find(p=>p.t===24).V/g,P=Oa.infa.find(p=>p.id==="shanghai");return t.jsxs("div",{className:"ty-stack",children:[t.jsxs("section",{className:"ty-card",children:[t.jsx("h3",{children:a("登陆后 24 小时，风速大约还剩多少？")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:Mr.map(p=>t.jsx("button",{role:"radio","aria-checked":r.v===p.id,disabled:l,className:`${r.v===p.id?"on":""} ${l&&p.id==="40"?"is-right":""}`,onClick:()=>o({...r,v:p.id}),children:p.label},p.id))}),t.jsx("h3",{children:a("风减弱以后，暴雨会不会也立刻结束？")}),t.jsx("div",{className:"ty-seg",role:"radiogroup",children:Sr.map(p=>t.jsx("button",{role:"radio","aria-checked":r.rain===p.id,disabled:l,className:`${r.rain===p.id?"on":""} ${l&&p.id==="keep"?"is-right":""}`,onClick:()=>o({...r,rain:p.id}),children:p.label},p.id))}),!l&&t.jsx("button",{className:"ty-btn ty-primary",disabled:!r.v||!r.rain,onClick:()=>(i(!0),s("land:predict")),children:a("提交预测")})]}),l&&t.jsxs("section",{className:"ty-card",children:[t.jsxs("div",{className:"ty-row",children:[t.jsx("button",{className:"ty-btn","aria-pressed":u.sea,onClick:()=>h({...u,sea:!u.sea}),children:a("继续在海上")}),t.jsx("button",{className:"ty-btn","aria-pressed":u.land,onClick:()=>h({...u,land:!u.land}),children:a("登陆")})]}),t.jsx(ot,{title:a("登陆后的风速"),x:[0,48],y:[0,70],xLabel:a("登陆后 h"),yLabel:a("风速 m/s"),hlines:[{v:17.2,label:a("热带风暴"),color:"var(--ty-dim)"}],series:[...u.sea?[{id:"sea",pts:c.sea.map(p=>[p.t,p.V]),color:"var(--ty-sky)",dash:"6 3"}]:[],...u.land?[{id:"land",pts:c.land.map(p=>[p.t,p.V]),color:"var(--ty-amber)",width:2.6}]:[],...v.length?[{id:"cma",pts:v,color:"var(--ty-ink)",dots:!0,dash:"2 3"}]:[]]}),t.jsx("p",{className:"ty-small",children:a("模型：登陆时 {0} m/s，24 小时后约剩 {1}%。实线为模型登陆，虚线为模型海上，点为中国气象局记录。",[g,Math.round(w*100)])}),t.jsx("h3",{children:a("真实案例")}),t.jsx("div",{className:"ty-row",children:["lekima","infa"].map(p=>t.jsx("button",{className:`ty-chip ${m===p?"on":""}`,onClick:()=>{f(p),s("land:case")},children:Bs[p]},p))}),x&&t.jsxs("div",{className:"ty-result is-ok",role:"status",children:[t.jsx("p",{children:qo[m]}),t.jsx("p",{children:a("中心在上海 150 km 以内停留：利奇马约 {0} 小时，烟花约 {1} 小时。停得越久，雨下得越久。",[js(oa("lekima"),P),js(oa("infa"),P)])}),t.jsx("p",{className:"ty-small",children:a("模型与实际有差距：实际路径沿海岸、经过海面时减弱更慢。")})]})]}),n&&t.jsxs("section",{className:"ty-card ty-safety",children:[t.jsx("h3",{children:a("台风预警信号与避险")}),t.jsx("ul",{className:"ty-warn",children:Io.map(p=>t.jsxs("li",{children:[t.jsx("i",{style:{background:p.color},"aria-hidden":"true"}),t.jsx("b",{children:p.name}),t.jsx("span",{children:p.text})]},p.name))}),t.jsx("ul",{children:Oo.map(p=>t.jsx("li",{children:p},p))})]})]})}function kr({kind:e}){if(e==="profile"){const n={V:48,Rm:30,lat:20},r=[];for(let o=.5;o<=300;o+=2)r.push([o,nt(n,o)]);return t.jsx(ot,{title:a("风速随离中心距离的变化"),x:[0,300],y:[0,60],xLabel:a("离中心 km"),yLabel:"m/s",series:[{id:"p",pts:r,color:"var(--ty-amber)",width:2.4}],height:150})}if(e==="landfall"){const r=_s(45,{T:29,S:5,lat:25},36,1).land.map(i=>[i.t-12,i.V]),o=[];for(let i=-12;i<=0;i+=1)o.push([i,45+i*.1]);const l=[];for(let i=-12;i<=36;i+=1)l.push([i,22+12*Math.exp(-((i-6)**2)/300)]);return t.jsx(ot,{title:a("登陆前后的风速与雨强（示意）"),x:[-12,36],y:[0,50],xLabel:a("登陆后 h"),yLabel:a("风 m/s · 雨 mm/h"),vmarks:[{x:0,label:a("登陆"),color:"var(--ty-dim)"},{x:12,label:"12 h",color:"var(--ty-dim)"}],series:[{id:"w",pts:[...o,...r],color:"var(--ty-amber)",width:2.4},{id:"r",pts:l,color:"var(--ty-sky)",dash:"5 3",width:2.2}],height:150})}const s=e==="centre";return t.jsxs("svg",{className:"ty-qfig",viewBox:"0 0 220 130",role:"img","aria-label":a("台风路径示意"),children:[t.jsx("rect",{width:"220",height:"130",className:"ty-map-sea"}),t.jsx("path",{d:"M70,0 C90,30 100,60 104,130 L220,130 L220,0 Z",className:"ty-map-land",opacity:"0"}),t.jsx("path",{d:"M110,122 C108,90 110,50 116,8",className:"ty-map-track",markerEnd:"url(#tyArrowQ)"}),t.jsx("defs",{children:t.jsx("marker",{id:"tyArrowQ",viewBox:"0 0 8 8",refX:"6",refY:"4",markerWidth:"6",markerHeight:"6",orient:"auto",children:t.jsx("path",{d:"M0,0L8,4L0,8z",className:"ty-qarrow"})})}),t.jsxs("g",{transform:"translate(110,104)",className:"ty-map-storm",children:[t.jsx("path",{d:"M0,-7 C5,-7 7,-2 4,1 M0,7 C-5,7 -7,2 -4,-1"}),t.jsx("circle",{r:"2.4"})]}),t.jsx("text",{x:"60",y:"20",className:"ty-map-note",children:"N ↑"}),t.jsxs("g",{className:"ty-map-city is-on",transform:s?"translate(112,56)":"translate(160,56)",children:[t.jsx("rect",{x:"-4",y:"-4",width:"8",height:"8"}),t.jsx("text",{x:"7",y:"4",children:s?"B":"A"})]})]})}function Cr(){const[e,s]=M.useState({});return t.jsxs("div",{className:"ty-stack",children:[t.jsx("h3",{children:aa}),sa.map((n,r)=>t.jsxs("fieldset",{className:"ty-quiz",children:[t.jsx("legend",{children:`${r+1}. ${n.q}`}),n.fig&&t.jsx(kr,{kind:n.fig}),n.opts.map((o,l)=>{const i=e[r]===l,u=e[r]===void 0?"":l===n.a?"is-right":i?"is-wrong":"";return t.jsxs("button",{className:u,disabled:e[r]!==void 0,onClick:()=>s(h=>({...h,[r]:l})),children:[u==="is-right"?"✓ ":u==="is-wrong"?"✗ ":"",o]},o)}),e[r]!==void 0&&t.jsx("p",{className:"ty-why",children:n.why})]},n.q)),Object.keys(e).length===sa.length&&t.jsx("p",{className:"ty-score",role:"status",children:a("答对 {0} / {1} 题",[So(e),sa.length])})]})}const Tr=()=>window.innerWidth>900&&window.innerHeight>560,Nr={auto:a("自动"),quality:a("画质优先"),smooth:a("流畅优先")},Ks="wedulab:typhoon:prefs",Aa=()=>{try{return{captions:!0,reduced:!1,lessFlash:!1,...JSON.parse(localStorage.getItem(Ks)||"{}")}}catch{return{captions:!0,reduced:!1,lessFlash:!1}}},Rr={sound:"M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12",quality:"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4",captions:"M3 6h18v12H3zM7 11h4M13 11h4M7 14h6M15 14h2",motion:"M4 12h4l2-5 4 10 2-5h4",flash:"M13 3 6 13h5l-1 8 7-10h-5z",classroom:"M3 5h18v11H3zM8 20h8M12 16v4",info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6M12 7.5v.5"};function vt({name:e}){return t.jsx("svg",{className:"ty-ico",viewBox:"0 0 24 24","aria-hidden":"true",children:t.jsx("path",{d:Rr[e]})})}function Ar(){return t.jsxs("svg",{className:"ty-glyph",viewBox:"0 0 32 32","aria-hidden":"true",children:[t.jsx("circle",{cx:"16",cy:"16",r:"3.2"}),t.jsx("path",{d:"M16 6.5c6 0 9.5 4 9.5 8.6M16 25.5c-6 0-9.5-4-9.5-8.6M19.4 16a3.4 3.4 0 0 0-3.4-3.4M12.6 16a3.4 3.4 0 0 0 3.4 3.4"}),t.jsx("path",{d:"M25.5 15.1c0 6.4-4.8 9.9-9.5 9.9M6.5 16.9C6.5 10.5 11.3 6.5 16 6.5",opacity:".35"})]})}function Lr({step:e,go:s,events:n,open:r,setOpen:o}){const l=e>=tt.length,i=tt[e];return t.jsxs("section",{className:`ty-panel ty-lesson${r?"":" is-closed"}`,"aria-label":Mo,children:[t.jsxs("header",{className:"ty-panel-head",children:[t.jsxs("div",{className:"ty-head-text",children:[t.jsx("span",{className:"ty-kicker",children:l?"QUIZ":`LESSON ${String(e+1).padStart(2,"0")}`}),t.jsx("h2",{children:l?aa:i.title})]}),t.jsx("button",{className:"ty-collapse","aria-expanded":r,onClick:()=>o(!r),children:r?a("收起"):a("展开")})]}),t.jsx("div",{className:"ty-progress","aria-hidden":"true",children:t.jsx("i",{style:{"--k":[...tt].filter(u=>na(u,n)).length/tt.length}})}),r&&t.jsxs("div",{className:"ty-lesson-body",children:[t.jsx("ol",{className:"ty-steps",children:[...tt,null].map((u,h)=>t.jsx("li",{children:t.jsx("button",{className:`${h===e?"is-now":""} ${u&&na(u,n)?"is-done":""}`,"aria-current":h===e?"step":void 0,"aria-label":u?u.title:aa,title:u?u.title:aa,onClick:()=>s(h),children:h<tt.length?h+1:a("测")})},u?u.id:"quiz"))}),t.jsxs("div",{className:"ty-lesson-scroll",tabIndex:0,children:[t.jsx("p",{className:"ty-eyebrow",children:t.jsx("span",{children:a("第 {0} 步，共 {1} 步",[e+1,tt.length+1])})}),l?null:t.jsxs(t.Fragment,{children:[t.jsx("div",{className:"ty-copy",dangerouslySetInnerHTML:{__html:i.body}}),t.jsx("ul",{className:"ty-tasks",children:i.tasks.map(u=>t.jsxs("li",{className:Ia(u,n)?"is-done":"",children:[t.jsx("i",{"aria-hidden":"true",children:Ia(u,n)?"✓":"○"}),u.text]},u.id))}),na(i,n)&&t.jsx("p",{className:"ty-conclusion",children:i.conclusion})]})]},e),t.jsxs("nav",{className:"ty-lesson-nav",children:[t.jsx("button",{className:"ty-btn",disabled:e===0,onClick:()=>s(e-1),children:a("上一步")}),t.jsx("button",{className:"ty-btn",disabled:l,onClick:()=>s(e+1),children:a("下一步")})]})]})]})}function _r(){const e=M.useRef(null),[s,n]=M.useState(null),[r,o]=M.useState(null),[l,i]=M.useState(0),[u,h]=M.useState(()=>new Set),[m,f]=M.useState(Tr),[g,c]=M.useState({...On}),[x,v]=M.useState(null),[w,P]=M.useState(null),[p,j]=M.useState(1),[T,S]=M.useState(!0),[k,C]=M.useState("auto"),[I,q]=M.useState(Aa),[ee,G]=M.useState([]),[d,A]=M.useState(!1),[F,U]=M.useState(!1),[W,Z]=M.useState(er),[re,R]=M.useState(!1),[K,we]=M.useState("prep"),[Te,ue]=M.useState([]),[Me,pe]=M.useState([]),[Ne,Ee]=M.useState({}),[Ie,xe]=M.useState(!1),[Re,De]=M.useState("prep"),[Se,le]=M.useState(null),[oe,ke]=M.useState(!0),[ve,ze]=M.useState(null),We=M.useRef(null),Xe=M.useRef(0),X=M.useRef("prep"),je=M.useRef(0),[Oe,rt]=M.useState(""),ct=M.useRef(null);M.useEffect(()=>{const L=()=>{const z=document.querySelector(".feedback-trigger");z&&ct.current?.style.setProperty("--ty-corner",`${window.innerWidth-z.getBoundingClientRect().left+8}px`)};return L(),window.addEventListener("resize",L),document.fonts?.ready.then(L),()=>window.removeEventListener("resize",L)},[]);const ge=M.useCallback(L=>h(z=>z.has(L)?z:new Set(z).add(L)),[]),Ke=M.useCallback((L,z)=>{const O=`${L}-${performance.now()}`;G(de=>[...de.slice(-2),{key:O,text:z}]),setTimeout(()=>G(de=>de.filter(he=>he.key!==O)),4200)},[]);M.useEffect(()=>{document.title=Co,jn(O=>document.getElementById(O));let L;try{L=bo({host:e.current,onFrame(O){v(O),O.mode==="flight"&&X.current==="flying"&&pe(he=>he.length&&Math.abs(he[he.length-1].r-O.r)<.8?he:[...he,{r:O.r,wind:O.wind,p:O.p}]);const de=performance.now();O.mode==="flight"&&de-je.current>3500&&(je.current=de,rt(a("风 {0} m/s，气压 {1} hPa，离中心 {2} km",[O.wind.toFixed(0),O.p.toFixed(0),O.r.toFixed(0)])))},onCaption:O=>Ke(O,Ta[O]),onTier:j,onPhase:O=>{P(O),O==="S5"&&setTimeout(()=>X.current==="flying"&&Ke("eye",Ta.eye),3500)},onError:()=>o("lost"),onFlightEnd:()=>{},onAscentEnd:()=>De("done")})}catch{o("webgl");return}We.current=L,L.onClick=(O,de)=>{if(Xe.current!==3||L.mode!=="orbit")return;const he=L.pickStructure(O,de);he&&(le(he),ze({e:he.e,n:he.n}),he.id!=="clear"&&ge(`select:${he.id}`))},L.ready.then(()=>{U(!0),L.loadEarth()}),S(L.sound.on()),C(L.qualityMode),L.setReduced(Aa().reduced||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches),L.setLessFlash(Aa().lessFlash),n(L),new URLSearchParams(window.location.search).has("debug")&&(window.__typhoonApp=L);const z=O=>O.persisted&&window.location.reload();return window.addEventListener("pageshow",z),()=>{window.removeEventListener("pageshow",z),L.destroy()}},[Ke,ge]),M.useEffect(()=>{try{localStorage.setItem(Ks,JSON.stringify(I))}catch{}s?.setReduced(I.reduced),s?.setLessFlash(I.lessFlash)},[s,I]);const Qe=M.useRef(null);M.useEffect(()=>{if(!s||!ve)return;let L;const z=s.localPoint(ve.e,ve.n,16),O=()=>{const de=s.project(z);Qe.current&&(Qe.current.style.transform=`translate(${de.x}px, ${de.y}px)`,Qe.current.hidden=de.behind),L=requestAnimationFrame(O)};return O(),()=>cancelAnimationFrame(L)},[s,ve]);const be=g,ut=L=>{Xe.current=L,i(L),le(null),ze(null);const z=We.current;if(!z)return;z.dim(1),z.setSpinRate(600),z.setSection(!1),z.clearTracers(),z.setOrbitEv(-.9);const O=tt[L]?.id;O==="grow"?z.goOrbit("genesis"):O==="spin"?z.goOrbit("spin"):O==="fly"?(z.setStorm(be),z.setGeo(be.lat,130),z.goOrbit({d:1100,yaw:0,pitch:-38,fov:50}),we(X.current==="done"?"done":"prep"),X.current==="flying"&&(X.current="prep")):O==="rise"?(z.setStorm(be),z.setGeo(be.lat,130),Re==="done"?(z.setSpinRate(oe?1800:120),z.goOrbit("structure")):(z.startFlight(),z.skipFlight(),De("prep"))):O==="track"||O==="land"?(z.goOrbit("track"),z.dim(.8)):(z.setStorm(be),z.setGeo(be.lat,130),z.goOrbit("quiz"),z.loadEarth())};M.useEffect(()=>{s&&ut(0)},[s]);const Ze=()=>{if(!s){const L=[];for(let z=120;z>=1;z-=2)L.push({r:z,wind:nt(be,z),p:0});pe(L),we("done");return}f(!1),ue([]),pe([]),X.current="flying",we("flying"),s.setStorm(be),s.startFlight(),e.current?.querySelector("canvas")?.focus()},Je=M.useCallback(()=>{const L=We.current?.dropSonde();L&&(ue(z=>[...z.slice(-5),L]),ge(`sonde:${L.zone}`))},[ge]),Ce=()=>{f(!1),De("rising"),s?.startAscent(),Ke("rise",Ta.rise)};M.useEffect(()=>{Re==="done"&&l===3&&s?.setSpinRate(oe?1800:120)},[Re,oe,s,l]),M.useEffect(()=>{const L=z=>{if(z.target.closest?.("input, textarea, select"))return;const O=We.current;O&&(z.code==="Space"&&O.mode==="flight"?(z.preventDefault(),Je()):z.key==="Escape"?(O.mode==="flight"&&O.skipFlight(),O.mode==="ascent"&&O.skipAscent()):O.mode==="flight"&&(z.key==="ArrowLeft"||z.key==="ArrowRight")&&O.steer(z.key==="ArrowLeft"?-.5:.5))};return window.addEventListener("keydown",L),()=>window.removeEventListener("keydown",L)},[Je]);const et=l===2&&K==="flying"||l===3&&Re==="rising",Pe=tt[l],lt=x&&w==="S5"&&x.t>52&&x.t<66;let ye=null;Pe?.id==="grow"?ye=t.jsx(Zo,{app:s,note:ge,onStorm:L=>c(L)}):Pe?.id==="spin"?ye=t.jsx(Jo,{app:s,note:ge}):Pe?.id==="fly"?K==="prep"?ye=t.jsx(tr,{pred:W,setPred:Z,submitted:re,storm:be,onSubmit:()=>(R(!0),ge("predict:curve")),onTakeoff:Ze}):K==="done"&&(ye=t.jsx(sr,{pred:W,track:Me,storm:be,note:ge,done:!0,onNext:()=>ut(3)})):Pe?.id==="rise"?Re==="prep"?ye=t.jsx(or,{storm:be,pred:Ne,setPred:Ee,submitted:Ie,onSubmit:()=>(xe(!0),ge("ascent:predict")),onStart:Ce}):Re==="done"&&(ye=t.jsx(rr,{app:s,storm:be,note:ge,selected:Se,timelapse:oe,setTimelapse:ke})):Pe?.id==="track"?ye=t.jsx(br,{app:s,note:ge}):Pe?.id==="land"?ye=t.jsx(jr,{app:s,note:ge,done:na(Pe,u)}):Pe||(ye=t.jsx(Cr,{}));const bt=Pe?.id==="track";return t.jsxs("div",{ref:ct,className:`typhoon-app${et?" is-flying":""}${I.reduced?" is-reduced":""}${p>=3||r?" is-lite":""}`,children:[t.jsx("div",{ref:e,className:"ty-host"}),!F&&!r&&t.jsx("div",{className:"ty-loading",children:a("正在生成云的噪声纹理……")}),r&&t.jsx("div",{className:"ty-panel ty-notice",role:"alert",children:r==="webgl"?a("此浏览器不支持 WebGL2，无法显示三维云。课程的预测、图表和小测都可以照常完成。"):a("显卡上下文丢失了。请刷新页面。")}),ve&&Se&&t.jsx("div",{className:"ty-pin",ref:Qe,hidden:!0,children:t.jsx("span",{children:Se.id&&(Se.id==="clear"?"·":"●")})}),t.jsxs("nav",{className:"ty-top",children:[t.jsx("a",{className:"ty-back",href:Xs("/"),children:"← WEDULAB"}),t.jsxs("div",{className:"ty-brand",children:[t.jsx(Ar,{}),t.jsxs("div",{className:"ty-title",children:[t.jsxs("span",{className:"ty-kicker",children:["TYPHOONLAB · ",a("地理")]}),t.jsx("h1",{children:jo}),t.jsx("p",{children:ko})]})]}),t.jsxs("p",{className:"ty-model-note",title:Ca,children:[t.jsx("i",{"aria-hidden":"true"}),Ca]}),t.jsx(Qs,{className:"ty-lang"})]}),t.jsx(Lr,{step:l,go:ut,events:u,open:m&&!et,setOpen:f}),ye&&!et&&t.jsx("aside",{className:`ty-side${bt?" is-wide":""}`,children:ye}),l===2&&K==="flying"&&t.jsx(ar,{frame:x,sondes:w==="S4"?[]:Te,phase:w,onSonde:Je,onSkip:()=>s?.skipFlight()}),l===2&&K==="flying"&&x&&x.t>=70&&t.jsxs("div",{className:"ty-continue",children:[t.jsx("p",{children:a("拖动画面环视风眼。投完三枚探空仪后，降落查看结果。")}),t.jsx("button",{className:"ty-btn ty-primary",onClick:()=>(X.current="done",we("done")),children:a("结束飞行，查看曲线")})]}),l===3&&Re==="rising"&&t.jsxs("div",{className:"ty-continue",children:[t.jsx("p",{children:x?`${zs[x.phase]||""} · ${a("高度 {0} km",[Math.round(x.h)])}`:""}),t.jsxs("button",{className:"ty-btn",onClick:()=>s?.skipAscent(),children:[a("跳过镜头")," ",t.jsx("kbd",{children:"Esc"})]})]}),I.captions&&t.jsxs("div",{className:"ty-captions","aria-live":"polite",children:[lt&&t.jsx("p",{children:a("你在风眼里，风速从 {0} m/s 降到不足 {1} m/s。",[Math.round(be.V*.92),10])}),ee.map(L=>t.jsx("p",{children:L.text},L.key))]}),t.jsx("div",{className:"ty-sr","aria-live":"polite",children:Oe}),t.jsxs("footer",{className:"ty-dock",role:"toolbar","aria-label":a("设置"),children:[t.jsxs("button",{className:"ty-dock-btn","aria-pressed":T,onClick:()=>{const L=!T;S(L),s?.sound.set(L)},children:[t.jsx(vt,{name:"sound"}),t.jsx("span",{children:a("音效")})]}),t.jsxs("label",{className:"ty-dock-btn ty-dock-select",children:[t.jsx(vt,{name:"quality"}),t.jsx("span",{className:"ty-sr",children:a("画质")}),t.jsx("select",{value:k,onChange:L=>{C(L.target.value),s?.setQualityMode(L.target.value)},children:Sn.map(L=>t.jsx("option",{value:L,children:Nr[L]},L))}),t.jsx("b",{className:"ty-tier",children:s?`T${p}`:"—"})]}),t.jsx("span",{className:"ty-dock-sep","aria-hidden":"true"}),t.jsxs("button",{className:"ty-dock-btn","aria-pressed":I.captions,onClick:()=>q({...I,captions:!I.captions}),children:[t.jsx(vt,{name:"captions"}),t.jsx("span",{children:a("字幕")})]}),t.jsxs("button",{className:"ty-dock-btn","aria-pressed":I.reduced,onClick:()=>q({...I,reduced:!I.reduced}),children:[t.jsx(vt,{name:"motion"}),t.jsx("span",{children:a("减少动态")})]}),t.jsxs("button",{className:"ty-dock-btn","aria-pressed":I.lessFlash,onClick:()=>q({...I,lessFlash:!I.lessFlash}),children:[t.jsx(vt,{name:"flash"}),t.jsx("span",{children:a("减少闪光")})]}),t.jsxs("button",{className:"ty-dock-btn",id:"bClassroom",children:[t.jsx(vt,{name:"classroom"}),t.jsx("span",{children:a("课堂模式")})]}),t.jsx("span",{className:"ty-dock-sep","aria-hidden":"true"}),t.jsxs("button",{className:"ty-dock-btn",onClick:()=>A(!0),children:[t.jsx(vt,{name:"info"}),t.jsx("span",{children:a("模型说明")})]})]}),d&&t.jsx("div",{className:"ty-modal",role:"dialog","aria-modal":"true","aria-label":a("模型说明"),onClick:()=>A(!1),children:t.jsxs("div",{className:"ty-panel",onClick:L=>L.stopPropagation(),children:[t.jsx("h2",{children:a("模型说明")}),t.jsx("p",{children:t.jsx("b",{children:Ca})}),t.jsx("ul",{children:To.map(L=>t.jsx("li",{children:L},L))}),t.jsx("p",{children:Ro}),t.jsx("p",{className:"ty-small",children:No}),t.jsx("p",{className:"ty-small",children:a("显卡：{0}；当前档位 T{1}。",[s?.gpuName||"—",p])}),t.jsx("button",{className:"ty-btn ty-primary",onClick:()=>A(!1),autoFocus:!0,children:a("关闭")})]})})]})}export{_r as default};
