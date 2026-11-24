/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
const t=`
#ifndef PI
#define PI 3.141592653589793
#endif
const float PR = 6371.0;
const float AR = 6471.0;
const vec3 BR = vec3(5.802e-3, 13.558e-3, 33.1e-3);
const float BMS = 3.996e-3;
const float BME = 4.44e-3;
const vec3 BOZ = vec3(0.650e-3, 1.881e-3, 0.085e-3);
const float SUN_I = 22.0;
vec2 raySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd), c = dot(ro, ro) - r * r, d = b * b - c;
  if (d < 0.0) return vec2(1e9, -1e9);
  d = sqrt(d);
  return vec2(-b - d, -b + d);
}
vec3 atmoDens(float h) { return vec3(exp(-h / 8.0), exp(-h / 1.2), max(0.0, 1.0 - abs(h - 25.0) / 15.0)); }
vec3 atmoExt(vec3 d) { return BR * d.x + BME * d.y + BOZ * d.z; }
// p 点朝太阳方向的透过率（被地球挡住为 0，地平线附近用软过渡避免硬边）
vec3 sunTrans(vec3 p, vec3 s, int n) {
  float r = length(p);
  float mu = dot(p / r, s);
  float horizon = -sqrt(max(0.0, 1.0 - (PR / r) * (PR / r)));
  float lit = smoothstep(horizon - 0.01, horizon + 0.004, mu);
  if (lit <= 0.0) return vec3(0.0);
  vec2 t = raySphere(p, s, AR);
  float L = max(t.y, 0.0), stp = L / float(n);
  vec3 od = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    if (i >= n) break;
    vec3 q = p + s * (stp * (float(i) + 0.5));
    od += atmoExt(atmoDens(length(q) - PR)) * stp;
  }
  return exp(-od) * lit;
}
float phaseR(float mu) { return 3.0 / (16.0 * PI) * (1.0 + mu * mu); }
float phaseM(float mu) {
  float g = 0.76;
  return 3.0 / (8.0 * PI) * ((1.0 - g * g) * (1.0 + mu * mu)) / ((2.0 + g * g) * pow(max(1e-4, 1.0 + g * g - 2.0 * g * mu), 1.5));
}
// 沿视线 ro + rd·t（t ∈ [0, tMax]）的内散射；trans 输出整段透过率
vec3 scatter(vec3 ro, vec3 rd, float tMax, vec3 sun, int n, int nl, out vec3 trans) {
  trans = vec3(1.0);
  vec2 a = raySphere(ro, rd, AR);
  float t0 = max(a.x, 0.0), t1 = min(a.y, tMax);
  if (t1 <= t0) return vec3(0.0);
  float stp = (t1 - t0) / float(n);
  vec3 sR = vec3(0.0), sM = vec3(0.0), od = vec3(0.0);
  for (int i = 0; i < 24; i++) {
    if (i >= n) break;
    vec3 p = ro + rd * (t0 + stp * (float(i) + 0.5));
    vec3 dn = atmoDens(length(p) - PR);
    vec3 ext = atmoExt(dn) * stp;
    vec3 T = exp(-(od + ext * 0.5)) * sunTrans(p, sun, nl);
    sR += T * dn.x * stp;
    sM += T * dn.y * stp;
    od += ext;
  }
  trans = exp(-od);
  float mu = dot(rd, sun);
  return SUN_I * (sR * BR * phaseR(mu) + sM * BMS * phaseM(mu));
}
`;export{t as A};
