// WeduLab 实验组件源码 · Page-D7kSJ2M_
// 由 _work/decrypt_all.py 从加密构建产物还原，原样保留；@@WLB@@ 已替换为本地 site 相对路径。
/*! WeduLab © WY. 本站免费，未授权任何商业使用，禁止转卖与改名发布 · Free to use, not licensed for commercial use. https://wedulab.com/LICENSE.txt */
import{t as n,a as yt,r as Zt,j as z}from"../../../../site/assets/index-Ch3WoReZ.js";import{L as en}from"../../../../site/assets/LanguageSwitcher-C48tRXL7.js";import{i as tn}from"../../../../site/assets/classroom-DZbhOgYV.js";import{d as nn,a as mt,M as Dt}from"../../../../site/assets/three.module-LqKx5YLA.js";import{O as an}from"../../../../site/assets/OrbitControls-CDIEoLUA.js";import{c as on,L as sn,P as rn,Q as lt}from"../../../../site/assets/quality-Cr2yAoWJ.js";const ln=["N","dx","dt","g","manning","rain","evap","sea","seaSides","openSides","wallSides","maxVel","Kc","Kf","Ke","settleC","settleF","rockFine","hardLo","hardHi","hardFactor","talusRock","talusSed","thermal","vegGrow","vegKill","uplift","morph","minSlope","time","relax","inflowC","inflowF","inflowQ","vegProtect","depth0","rainLo","rainHi","maxConc","uc"],Ct=40,Ye=`
struct P { v: array<vec4f, 10> };
@group(0) @binding(0) var<uniform> P_: P;
fn pf(i: u32) -> f32 { return P_.v[i / 4u][i % 4u]; }
fn Nn() -> i32 { return i32(pf(0u)); }
fn idx(x: i32, y: i32) -> u32 { return u32(clamp(y, 0, Nn() - 1) * Nn() + clamp(x, 0, Nn() - 1)); }
fn inside(x: i32, y: i32) -> bool { return x >= 0 && y >= 0 && x < Nn() && y < Nn(); }
// Sides: 0 = west (x<0), 1 = east, 2 = south (y<0), 3 = north
fn side(x: i32, y: i32) -> u32 {
  if (x < 0) { return 0u; } if (x >= Nn()) { return 1u; } if (y < 0) { return 2u; } return 3u;
}
fn hasBit(mask: f32, s: u32) -> bool { return ((u32(mask) >> s) & 1u) == 1u; }
`,cn=`
${Ye}
@group(0) @binding(1) var<storage, read> T: array<vec4f>;
@group(0) @binding(2) var<storage, read> Win: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> Wout: array<vec4f>;
@group(0) @binding(4) var<storage, read> X: array<vec4f>;

struct Cell { z: f32, h: f32, qx: f32, qy: f32 };

fn bed(i: u32) -> f32 { let t = T[i]; return t.x + t.y + t.z; }
// Neighbour fetch; out of bounds, build a ghost cell by boundary type: sea (fixed level), wall (reflective), open (transmissive)
fn cell(x: i32, y: i32, ix: i32, iy: i32) -> Cell {
  if (inside(x, y)) { let i = idx(x, y); let w = Win[i]; return Cell(bed(i), w.x, w.y, w.z); }
  let i = idx(ix, iy); let w = Win[i]; let z = bed(i); let s = side(x, y);
  if (hasBit(pf(8u), s)) { return Cell(z, max(0.0, pf(7u) - z), 0.0, 0.0); }
  if (hasBit(pf(10u), s)) {
    if (s < 2u) { return Cell(z, w.x, -w.y, w.z); }
    return Cell(z, w.x, w.y, -w.z);
  }
  // Open boundary: transmissive, but never lets water flow in from outside
  var c = Cell(z, w.x, w.y, w.z);
  if (s == 0u) { c.qx = min(c.qx, 0.0); } if (s == 1u) { c.qx = max(c.qx, 0.0); }
  if (s == 2u) { c.qy = min(c.qy, 0.0); } if (s == 3u) { c.qy = max(c.qy, 0.0); }
  return c;
}
fn vel(h: f32, q: f32) -> f32 {
  // Desingularised velocity (Kurganov–Petrova): stays finite in very shallow water
  let h4 = h * h * h * h; let eps = 1e-6;
  return q * h * 1.41421356 / sqrt(h4 + max(h4, eps));
}
// Normal HLL flux with hydrostatic reconstruction. L, R: (z, h, qn, qt). Returns (Fh, Fqn, Fqt), hL* and hR*
struct Flux { f: vec3f, hl: f32, hr: f32 };
fn hll(zL: f32, hL: f32, qnL: f32, qtL: f32, zR: f32, hR: f32, qnR: f32, qtR: f32) -> Flux {
  let g = pf(3u);
  let zf = max(zL, zR);
  let hl = max(0.0, hL + zL - zf);
  let hr = max(0.0, hR + zR - zf);
  var out = Flux(vec3f(0.0), hl, hr);
  if (hl < 1e-6 && hr < 1e-6) { return out; }
  let uL = vel(hL, qnL); let vL = vel(hL, qtL);
  let uR = vel(hR, qnR); let vR = vel(hR, qtR);
  let cL = sqrt(g * hl); let cR = sqrt(g * hr);
  let sL = min(uL - cL, uR - cR);
  let sR = max(uL + cL, uR + cR);
  let FL = vec2f(hl * uL, hl * uL * uL + 0.5 * g * hl * hl);
  let FR = vec2f(hr * uR, hr * uR * uR + 0.5 * g * hr * hr);
  var F: vec2f;
  if (sL >= 0.0) { F = FL; } else if (sR <= 0.0) { F = FR; } else {
    F = (sR * FL - sL * FR + sL * sR * (vec2f(hr, hr * uR) - vec2f(hl, hl * uL))) / (sR - sL);
  }
  // Tangential momentum is upwinded
  let ft = select(F.x * vR, F.x * vL, F.x > 0.0);
  out.f = vec3f(F.x, F.y, ft);
  return out;
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= Nn() || y >= Nn()) { return; }
  let i = idx(x, y);
  let g = pf(3u); let dt = pf(2u); let dx = pf(1u);
  let C = cell(x, y, x, y);
  let E = cell(x + 1, y, x, y); let Wc = cell(x - 1, y, x, y);
  let Nc = cell(x, y + 1, x, y); let Sc = cell(x, y - 1, x, y);
  // x direction: east face (this cell on the left), west face (this cell on the right)
  let fe = hll(C.z, C.h, C.qx, C.qy, E.z, E.h, E.qx, E.qy);
  let fw = hll(Wc.z, Wc.h, Wc.qx, Wc.qy, C.z, C.h, C.qx, C.qy);
  // y direction: north and south faces (normal = qy, tangential = qx)
  let fn_ = hll(C.z, C.h, C.qy, C.qx, Nc.z, Nc.h, Nc.qy, Nc.qx);
  let fs = hll(Sc.z, Sc.h, Sc.qy, Sc.qx, C.z, C.h, C.qy, C.qx);
  let k = dt / dx;
  let hc2 = 0.5 * g * C.h * C.h;
  var h = C.h - k * (fe.f.x - fw.f.x + fn_.f.x - fs.f.x);
  var qx = C.qx - k * ((fe.f.y + (hc2 - 0.5 * g * fe.hl * fe.hl)) - (fw.f.y + (hc2 - 0.5 * g * fw.hr * fw.hr)) + fn_.f.z - fs.f.z);
  var qy = C.qy - k * ((fn_.f.y + (hc2 - 0.5 * g * fn_.hl * fn_.hl)) - (fs.f.y + (hc2 - 0.5 * g * fs.hr * fs.hr)) + fe.f.z - fw.f.z);
  // Rain (rainLo..rainHi is the rain band's extent in y, 0..1) and evaporation
  let fy = (f32(y) + 0.5) / f32(Nn());
  if (fy >= pf(36u) && fy <= pf(37u)) { h += pf(5u) * dt; }
  h = max(0.0, h - pf(6u) * dt);
  // Inflow: cells with X.z > 0 hold the given depth, flowing in the direction X.w (radians)
  let xi = X[i];
  if (xi.z > 0.0) {
    h = max(h, xi.z);
    let dir = vec2f(cos(xi.w), sin(xi.w));
    qx = h * pf(33u) * dir.x; qy = h * pf(33u) * dir.y;
  }
  // Manning friction (implicit)
  if (h > 1e-4) {
    let u = vel(h, qx); let v = vel(h, qy);
    let sp = sqrt(u * u + v * v);
    let n = pf(4u);
    let cf = g * n * n / pow(max(h, 1e-3), 1.0 / 3.0);
    let k2 = 1.0 + dt * cf * sp / max(h, 1e-3);
    qx = qx / k2; qy = qy / k2;
    // Speed limit
    let u2 = qx / h; let v2 = qy / h; let s2 = sqrt(u2 * u2 + v2 * v2);
    if (s2 > pf(11u)) { let r = pf(11u) / s2; qx *= r; qy *= r; }
  } else { qx = 0.0; qy = 0.0; }
  // Wetness: 1 while flooded, then slowly dries
  let wet = select(Win[i].w * exp(-dt * 0.02), 1.0, h > 0.01);
  Wout[i] = vec4f(h, qx, qy, wet);
}
`,fn=`
${Ye}
@group(0) @binding(1) var<storage, read> Tin: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> Tout: array<vec4f>;
@group(0) @binding(3) var<storage, read> W: array<vec4f>;
@group(0) @binding(4) var<storage, read> Sin: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> Sout: array<vec4f>;
@group(0) @binding(6) var<storage, read> X: array<vec4f>;

fn z(x: i32, y: i32) -> f32 { let t = Tin[idx(x, y)]; return t.x + t.y + t.z; }
fn hardness(zr: f32) -> f32 {
  // Horizontal strata: a hard layer between hardLo..hardHi (erodes slowly), smooth edges
  let lo = pf(18u); let hi = pf(19u);
  let m = smoothstep(lo - 0.6, lo + 0.2, zr) * (1.0 - smoothstep(hi - 0.2, hi + 0.6, zr));
  return mix(1.0, pf(20u), m);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= Nn() || y >= Nn()) { return; }
  let i = idx(x, y);
  let dt = pf(2u); let dx = pf(1u); let morph = pf(27u);
  var t = Tin[i];
  var s = Sin[i];
  let w = W[i];
  let h = w.x;
  let z0 = t.x + t.y + t.z;
  // Slope (central differences) and flow speed
  // Steepest-descent slope to the 8 neighbours (a central difference ignores this cell and lets odd/even cells decouple)
  var down = 0.0; var zmin = z0;
  for (var k = 0; k < 8; k++) {
    let ox = array<i32, 8>(1, -1, 0, 0, 1, 1, -1, -1)[k];
    let oy = array<i32, 8>(0, 0, 1, -1, 1, -1, 1, -1)[k];
    let dist = dx * select(1.0, 1.41421356, ox != 0 && oy != 0);
    let zn = z(x + ox, y + oy);
    down = max(down, (z0 - zn) / dist);
    zmin = min(zmin, zn);
  }
  // A cell may not erode below its lowest neighbour in one step: erosion must not dig closed pits
  var budget = max(0.0, z0 - zmin) * 0.5 / morph;
  let slope = max(down, pf(28u));
  var sp = 0.0;
  if (h > 1e-3) { sp = sqrt(w.y * w.y + w.z * w.z) / h; }
  let hf = clamp(h / pf(35u), 0.0, 1.0);
  // Sediment carried in by the inflow
  let xi = X[i];
  if (xi.z > 0.0) { s.x = max(s.x, pf(31u) * h); s.y = max(s.y, pf(32u) * h); }
  // Transport capacity per grain class (as suspended thickness per unit area)
  // Excess flow speed over a critical value: thin sheet flow on hillslopes does not erode, concentrated flow does
  let ex = max(sp - pf(39u), 0.0);
  // Quadratic in excess speed (≈ bed shear stress): concentrated flow erodes disproportionately, which channelises runoff
  let capC = pf(12u) * ex * ex * slope * hf * h;
  let capF = pf(13u) * ex * ex * slope * hf * h;
  let veg = t.w;
  let protect = 1.0 - pf(34u) * veg;
  let hard = hardness(t.x);
  let ke = pf(14u) * dt;
  var dC = 0.0; var dF = 0.0; // bed change (positive = deposition)
  if (h < 0.004) {
    // Dry: all suspended sediment settles
    dC = s.x; dF = s.y; s.x = 0.0; s.y = 0.0;
  } else {
    // Coarse
    if (s.x < capC) {
      var e = min(ke * (capC - s.x) * protect, budget);
      budget -= e;
      let fromSed = min(e, t.y / morph);
      let fromRock = min((e - fromSed) * hard, t.x / morph);
      e = fromSed + fromRock * (1.0 - pf(17u));
      t.y -= fromSed * morph; t.x -= fromRock * morph * (1.0 - pf(17u));
      s.x += e;
    } else {
      let dpos = min(s.x - capC, s.x) * clamp(pf(15u) * dt, 0.0, 1.0);
      s.x -= dpos; dC += dpos;
    }
    // Fine
    if (s.y < capF) {
      let e = min(ke * (capF - s.y) * protect, budget);
      let fromSed = min(e, t.z / morph);
      let fromRock = min((e - fromSed) * hard * pf(17u) * 2.0, t.x / morph);
      t.z -= fromSed * morph; t.x -= fromRock * morph;
      s.y += fromSed + fromRock;
    } else {
      let dpos = min(s.y - capF, s.y) * clamp(pf(16u) * dt, 0.0, 1.0);
      s.y -= dpos; dF += dpos;
    }
  }
  t.y += dC * morph; t.z += dF * morph;
  // Target bed from the meander model: relax the bed towards it (weight X.y); the difference counts as erosion / deposition
  if (xi.y > 0.0) {
    let zc = t.x + t.y + t.z;
    let dz = (xi.x - zc) * clamp(pf(30u) * xi.y * dt, 0.0, 1.0);
    if (dz > 0.0) { t.z += dz * 0.6; t.y += dz * 0.4; }
    else {
      var rem = -dz;
      let a = min(rem, t.z); t.z -= a; rem -= a;
      let b = min(rem, t.y); t.y -= b; rem -= b;
      t.x -= rem;
    }
  }
  // Tectonic uplift (X.w on non-inflow cells is the uplift multiplier: 0 = default 1×, negative = no uplift)
  if (xi.z <= 0.0) { t.x += pf(26u) * dt * morph * select(1.0, max(xi.w, 0.0), xi.w != 0.0); }
  // Vegetation: grows on stable, dry ground; dies under strong flow or fast bed change
  let z1 = t.x + t.y + t.z;
  let rateNow = (z1 - z0) / dt;
  if (h < 0.03 && abs(s.z) < 2e-4) { t.w = min(1.0, t.w + pf(24u) * dt * morph * (1.0 - t.w)); }
  if (h > 0.05 || abs(rateNow) > 4e-4) { t.w = max(0.0, t.w - pf(25u) * dt * (1.0 + sp)); }
  // Bed-change rate for display (exponential average)
  s.z = mix(s.z, rateNow, 0.02);
  Tout[i] = t;
  Sout[i] = s;
}
`,un=`
${Ye}
@group(0) @binding(1) var<storage, read> W: array<vec4f>;
@group(0) @binding(2) var<storage, read> Sin: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> Sout: array<vec4f>;

fn sampleS(p: vec2f) -> vec2f {
  let q = p - 0.5;
  let x0 = i32(floor(q.x)); let y0 = i32(floor(q.y));
  let f = fract(q);
  let a = Sin[idx(x0, y0)].xy; let b = Sin[idx(x0 + 1, y0)].xy;
  let c = Sin[idx(x0, y0 + 1)].xy; let d = Sin[idx(x0 + 1, y0 + 1)].xy;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
fn sampleH(p: vec2f) -> f32 {
  let q = p - 0.5;
  let x0 = i32(floor(q.x)); let y0 = i32(floor(q.y));
  let f = fract(q);
  return mix(mix(W[idx(x0, y0)].x, W[idx(x0 + 1, y0)].x, f.x), mix(W[idx(x0, y0 + 1)].x, W[idx(x0 + 1, y0 + 1)].x, f.x), f.y);
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= Nn() || y >= Nn()) { return; }
  let i = idx(x, y);
  let w = W[i];
  var s = Sin[i];
  if (w.x > 1e-3) {
    // Semi-Lagrangian: trace back along the velocity, advect concentration (suspended / depth), multiply back by this cell's depth
    let u = vec2f(w.y, w.z) / w.x;
    let back = vec2f(f32(x) + 0.5, f32(y) + 0.5) - u * pf(2u) / pf(1u);
    // Concentration is capped: sampling a nearly dry upstream point must not amplify the load
    let hb = max(sampleH(back), 0.02);
    let conc = min(sampleS(back) / hb, vec2f(pf(38u)));
    s.x = conc.x * w.x; s.y = conc.y * w.x;
  }
  Sout[i] = s;
}
`,dn=`
${Ye}
@group(0) @binding(1) var<storage, read> Tin: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> Tout: array<vec4f>;

fn top(t: vec4f) -> f32 { return t.x + t.y + t.z; }
// Collapse volume from a to b (positive only when a is higher than b beyond the angle of repose); both sides use the same formula, so it conserves volume
fn slide(a: vec4f, b: vec4f, dist: f32) -> f32 {
  let dh = top(a) - top(b);
  let sed = a.y + a.z;
  let tanA = select(pf(21u), pf(22u), sed > 0.05);
  let ex = dh - tanA * dist;
  if (ex <= 0.0) { return 0.0; }
  return ex * pf(23u) * 0.125;
}

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= Nn() || y >= Nn()) { return; }
  let i = idx(x, y);
  var t = Tin[i];
  let dx = pf(1u);
  var outAmt = 0.0; var inAmt = 0.0;
  for (var k = 0; k < 8; k++) {
    let ox = array<i32, 8>(1, -1, 0, 0, 1, 1, -1, -1)[k];
    let oy = array<i32, 8>(0, 0, 1, -1, 1, -1, 1, -1)[k];
    let nx = x + ox; let ny = y + oy;
    if (!inside(nx, ny)) { continue; }
    let n = Tin[idx(nx, ny)];
    let dist = dx * select(1.0, 1.41421356, ox != 0 && oy != 0);
    outAmt += slide(t, n, dist);
    inAmt += slide(n, t, dist);
  }
  // Loss: fine sand first, then coarse, then bedrock; everything received counts as coarse (fallen debris)
  var rem = outAmt;
  let a = min(rem, t.z); t.z -= a; rem -= a;
  let b = min(rem, t.y); t.y -= b; rem -= b;
  t.x -= rem;
  t.y += inAmt;
  if (outAmt + inAmt > 1e-5) { t.w *= 0.9; }
  Tout[i] = t;
}
`,pn=`
${Ye}
@group(0) @binding(1) var<storage, read> L: array<vec4f>;        // polyline: (x, y, curvature, segment id); segment boundaries break the line
@group(0) @binding(2) var<storage, read_write> X: array<vec4f>;
// CU[0] = (points, width, depth, floodplain height); CU[1] = (buffer band, tilt x, tilt y, unused)
@group(0) @binding(3) var<uniform> CU: array<vec4f, 2>;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= Nn() || y >= Nn()) { return; }
  let i = idx(x, y);
  let n = i32(CU[0].x); let width = CU[0].y; let depth = CU[0].z; let plain = CU[0].w;
  let p = vec2f(f32(x) + 0.5, f32(y) + 0.5) * pf(1u);
  var best = 1e9; var bestK = 0.0; var bestSide = 0.0; var bestFill = 0.0;
  for (var k = 0; k < n - 1; k++) {
    let a = L[k]; let b = L[k + 1];
    // segment id is the integer part (0 = main channel, ≥ 1 = oxbow); oxbows carry their infill in the fractional part (id + fill/2)
    if (floor(a.w) != floor(b.w)) { continue; }
    let ab = b.xy - a.xy; let len2 = max(dot(ab, ab), 1e-6);
    let tt = clamp(dot(p - a.xy, ab) / len2, 0.0, 1.0);
    let c = a.xy + tt * ab;
    let dd = distance(p, c);
    if (dd < best) {
      best = dd;
      bestK = mix(a.z, b.z, tt);
      let nrm = vec2f(-ab.y, ab.x);
      bestSide = sign(dot(p - c, nrm));
      bestFill = select(0.0, fract(a.w) * 2.0, a.w >= 1.0);
    }
  }
  let half = width * 0.5;
  // Lateral coordinate s ∈ [-1, 1]; positive on the side the curvature points to (inner, convex bank)
  let s = clamp(best / half, 0.0, 1.5) * bestSide * sign(bestK + 1e-9);
  let curv = clamp(abs(bestK) * width * 1.5, 0.0, 1.0);
  // Cross-section: symmetric parabola, tilted towards the outer bank in bends
  var d = 0.0;
  if (best < half) {
    let sym = 1.0 - s * s;
    let skew = 1.0 - curv * 0.8 * s; // the outer bank (s<0) is deeper
    d = depth * max(0.0, sym * skew) * (1.0 - bestFill);
  }
  let tilt = (p.x * CU[1].y + p.y * CU[1].z);
  let tgt = plain + tilt - d;
  let wgt = select(0.0, 1.0, best < half + CU[1].x);
  X[i] = vec4f(tgt, wgt, X[i].z, X[i].w);
}
`,mn=`
${Ye}
@group(0) @binding(1) var<storage, read> T: array<vec4f>;
@group(0) @binding(2) var<storage, read> W: array<vec4f>;
@group(0) @binding(3) var<storage, read> S: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> O: array<vec4f>;
@group(0) @binding(5) var<uniform> M: vec4f;

@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let m = i32(M.x);
  let x = i32(gid.x); let y = i32(gid.y);
  if (x >= m || y >= m) { return; }
  let sx = i32((f32(x) + 0.5) / f32(m) * f32(Nn())); let sy = i32((f32(y) + 0.5) / f32(m) * f32(Nn()));
  let i = idx(sx, sy);
  let t = T[i]; let w = W[i]; let s = S[i];
  var sp = 0.0; if (w.x > 1e-3) { sp = length(w.yz) / w.x; }
  let o = u32(y * m + x) * 2u;
  O[o] = vec4f(t.x + t.y + t.z, w.x, sp, s.z);
  O[o + 1u] = vec4f(t.y, t.z, t.w, s.x + s.y);
}
`,hn={g:9.81,manning:.035,rain:0,rainLo:0,rainHi:1,evap:0,sea:-1e4,seaSides:0,openSides:0,wallSides:15,maxVel:9,hmax:6,inflowQ:1.2,inflowC:0,inflowF:0,uc:.25,Kc:.6,Kf:2.4,Ke:.8,settleC:1.6,settleF:.25,maxConc:.12,depth0:.6,minSlope:.004,rockFine:.55,hardLo:-1e4,hardHi:-1e4,hardFactor:.12,talusRock:1.1,talusSed:.6,thermal:.25,vegGrow:.004,vegKill:.4,vegProtect:.7,uplift:0,morph:40,relax:.4,time:0},Tt=[["rain",0,3e-4,2e-6],["uplift",0,3e-5,5e-7],["morph",1,600,1],["uc",0,1,.01],["Kc",0,10,.05],["Kf",0,40,.1],["Ke",0,3,.01],["settleC",0,5,.01],["settleF",0,2,.01],["thermal",0,1,.01],["talusRock",.3,2.5,.01],["talusSed",.2,1.5,.01],["hardFactor",.01,1,.01],["manning",.01,.1,.001],["inflowQ",0,4,.05],["inflowC",0,.12,.002],["inflowF",0,.12,.002],["vegGrow",0,.03,5e-4],["vegProtect",0,1,.01],["sea",-5,20,.05],["relax",0,3,.01]],ct={valley:{seaSides:4,wallSides:11,rain:6e-5,rainLo:.1,rainHi:1,hardLo:46,hardHi:50,hardFactor:.08,uplift:4e-6,morph:200,uc:.12,Kc:4,Kf:16,thermal:.5,hmax:6},fan:{openSides:7,wallSides:8,rain:0,inflowQ:2.2,inflowC:.05,inflowF:.06,uc:.15,Kc:2,Kf:8,morph:50,evap:2e-4,hmax:4},meander:{openSides:2,wallSides:13,rain:0,inflowQ:1.4,uc:.3,Kc:.3,Kf:1.2,morph:20,relax:.6,evap:5e-5,hmax:5},delta:{seaSides:7,wallSides:8,rain:0,inflowQ:1.6,inflowC:.03,inflowF:.09,uc:.12,Kc:2,Kf:8,morph:60,hmax:11}},At=(e,o)=>.4*e/(o.maxVel+Math.sqrt(o.g*(o.hmax??6))),vn=2.5;async function xn(){if(!navigator.gpu)return null;const e=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(!e)return null;const o=["float32-filterable"].filter(c=>e.features.has(c)),i=await e.requestDevice({requiredFeatures:o,requiredLimits:{maxStorageBufferBindingSize:e.limits.maxStorageBufferBindingSize,maxBufferSize:e.limits.maxBufferSize,maxStorageBuffersPerShaderStage:Math.min(10,e.limits.maxStorageBuffersPerShaderStage)}});return{adapter:e,device:i}}function gn(e,{N:o=1024,L:i=1024,summaryM:c=128,lineCap:m=1024}={}){const p=o*o,b=i/o,f=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,y=(G,W=f)=>e.createBuffer({size:G,usage:W}),x=[y(p*16),y(p*16)],d=[y(p*16),y(p*16)],k=[y(p*16),y(p*16)],g=y(p*16),l=y(Ct*4,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),t=y(m*16),S=y(32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),P=c,O=y(P*P*32),U=y(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),B=y(P*P*32,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST);e.queue.writeBuffer(U,0,new Float32Array([P,0,0,0]));const Q=G=>e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({code:G}),entryPoint:"main"}}),K={flow:Q(cn),erode:Q(fn),advect:Q(un),thermal:Q(dn),channel:Q(pn),summary:Q(mn)},L=(G,W)=>e.createBindGroup({layout:G.getBindGroupLayout(0),entries:W.map((re,se)=>({binding:se,resource:{buffer:re}}))}),H=[0,1].map(G=>({flow:L(K.flow,[l,x[0],d[G],d[1-G],g]),erode:L(K.erode,[l,x[0],x[1],d[1-G],k[0],k[1],g]),advect:L(K.advect,[l,d[1-G],k[1],k[0]]),thermal:L(K.thermal,[l,x[1],x[0]]),summary:L(K.summary,[l,x[0],d[G],k[0],O,U])})),A=L(K.channel,[l,t,g,S]),C={...hn,N:o,dx:b};C.dt=At(b,C);const N=new Float32Array(Ct);let E=0,Y=0;const _=Math.ceil(o/16);function j(){ln.forEach((G,W)=>N[W]=C[G]??0),e.queue.writeBuffer(l,0,N)}function he({rock:G,sC:W,sF:re,veg:se,water:we,extra:ce}){const ee=new Float32Array(p*4),Ae=new Float32Array(p*4),ge=new Float32Array(p*4);for(let D=0;D<p;D++)ee[D*4]=G[D],ee[D*4+1]=W?W[D]:0,ee[D*4+2]=re?re[D]:0,ee[D*4+3]=se?se[D]:0,Ae[D*4]=we?we[D]:0,ce&&(ge[D*4]=ce[D*4],ge[D*4+1]=ce[D*4+1],ge[D*4+2]=ce[D*4+2],ge[D*4+3]=ce[D*4+3]);for(const D of x)e.queue.writeBuffer(D,0,ee);for(const D of d)e.queue.writeBuffer(D,0,Ae);const ye=new Float32Array(p*4);for(const D of k)e.queue.writeBuffer(D,0,ye);e.queue.writeBuffer(g,0,ge),E=0,Y=0,C.time=0,C.dt=At(b,C)}function be(G){e.queue.writeBuffer(g,0,G)}function Le(G=1){j();const W=e.createCommandEncoder();for(let re=0;re<G;re++){const se=H[E],we=W.beginComputePass();for(const[ce,ee]of[[K.flow,se.flow],[K.erode,se.erode],[K.advect,se.advect],[K.thermal,se.thermal]])we.setPipeline(ce),we.setBindGroup(0,ee),we.dispatchWorkgroups(_,_);we.end(),E=1-E,Y++,C.time+=C.dt}e.queue.submit([W.finish()])}function ve(G,{width:W=14,depth:re=2.4,plain:se=10,band:we=18,tiltX:ce=0,tiltY:ee=0,fill:Ae=0}={}){const ge=Math.min(G.length,m),ye=new Float32Array(ge*4);for(let fe=0;fe<ge;fe++){const ze=G[fe];ye[fe*4]=ze.x,ye[fe*4+1]=ze.y,ye[fe*4+2]=ze.k||0,ye[fe*4+3]=ze.seg||0}e.queue.writeBuffer(t,0,ye),e.queue.writeBuffer(S,0,new Float32Array([ge,W,re,se,we,ce,ee,Ae])),j();const D=e.createCommandEncoder(),pe=D.beginComputePass();pe.setPipeline(K.channel),pe.setBindGroup(0,A),pe.dispatchWorkgroups(_,_),pe.end(),e.queue.submit([D.finish()])}let xe=null;function Me(){if(xe)return xe;j();const G=e.createCommandEncoder(),W=G.beginComputePass();return W.setPipeline(K.summary),W.setBindGroup(0,H[E].summary),W.dispatchWorkgroups(Math.ceil(P/16),Math.ceil(P/16)),W.end(),G.copyBufferToBuffer(O,0,B,0,P*P*32),e.queue.submit([G.finish()]),xe=B.mapAsync(GPUMapMode.READ).then(()=>{const re=new Float32Array(B.getMappedRange().slice(0));return B.unmap(),xe=null,re}),xe}const De=()=>({T:x[0],W:d[E],S:k[0],X:g});function Ve(){for(const G of[...x,...d,...k,g,l,t,S,O,U,B])G.destroy()}return{N:o,L:i,dx:b,M:P,params:C,load:he,setExtra:be,step:Le,setChannel:ve,summary:Me,current:De,steps:()=>Y,destroy:Ve,writeParams:j,U:l}}function yn(e=1){let o=e>>>0||1;return()=>(o=Math.imul(o^o>>>15,2246822507)^Math.imul(o^o>>>13,3266489909),((o^=o>>>16)>>>0)/4294967296)}function bn(e){const o=yn(e),i=new Uint8Array(512),c=[...Array(256).keys()];for(let f=255;f>0;f--){const y=Math.floor(o()*(f+1));[c[f],c[y]]=[c[y],c[f]]}for(let f=0;f<512;f++)i[f]=c[f&255];const m=new Float32Array(256),p=new Float32Array(256);for(let f=0;f<256;f++){const y=o()*Math.PI*2;m[f]=Math.cos(y),p[f]=Math.sin(y)}const b=f=>f*f*f*(f*(f*6-15)+10);return(f,y)=>{const x=Math.floor(f),d=Math.floor(y),k=f-x,g=y-d,l=(B,Q)=>i[i[x+B&255]+d+Q&255],t=(B,Q)=>{const K=l(B,Q);return m[K]*(k-B)+p[K]*(g-Q)},S=b(k),P=b(g),O=t(0,0)+S*(t(1,0)-t(0,0)),U=t(0,1)+S*(t(1,1)-t(0,1));return O+P*(U-O)}}function Ke(e,{oct:o=6,lac:i=2,gain:c=.5,ridge:m=0}={}){const p=bn(e);return(b,f)=>{let y=0,x=1,d=1,k=0;for(let g=0;g<o;g++){let l=p(b*d+g*17.3,f*d+g*9.1);m&&(l=(1-Math.abs(l)*2)*m+l*(1-m)),y+=l*x,k+=x,x*=c,d*=i}return y/k}}const Te=(e,o,i)=>{const c=Math.max(0,Math.min(1,(i-e)/(o-e)));return c*c*(3-2*c)},ft={valley(e,o){const i=Ke(11,{oct:7}),c=Ke(23,{oct:3}),m=new Float32Array(e*e),p=new Float32Array(e*e),b=new Float32Array(e*e),f=new Float32Array(e*e*4),y=new Float32Array(e*e),x=4;for(let d=0;d<e;d++)for(let k=0;k<e;k++){const g=(k+.5)/e,l=(d+.5)/e,t=d*e+k,S=.1+.025*c(g*2.5,.3),P=.5+.08*Math.sin(l*5)+.05*c(l*2,7),O=6+52*Math.pow(Te(S,1,l),.8)+26*Math.pow(Math.abs(g-P)*2,1.25)*Te(S,S+.25,l),U=i(g*3,l*3)*1.6+c(g*1.5,l*1.5)*3;let B=O+U*Te(S+.08,S+.35,l);l<S&&(B=x-3.5+l/S*3),m[t]=B,p[t]=.4,b[t]=B>x+1?.75:0,y[t]=Math.max(0,x-B),f[t*4+3]=l<S?-1:0}return{rock:m,sF:p,veg:b,water:y,extra:f,sea:x,params:{...ct.valley,sea:x}}},fan(e,o,{steep:i=1}={}){const c=Ke(31,{oct:6,ridge:.6}),m=Ke(37,{oct:5}),p=new Float32Array(e*e),b=new Float32Array(e*e),f=new Float32Array(e*e),y=new Float32Array(e*e),x=new Float32Array(e*e*4);for(let d=0;d<e;d++)for(let k=0;k<e;k++){const g=(k+.5)/e,l=(d+.5)/e,t=d*e+k,S=.62+.03*m(g*3,0),P=6+10*l+m(g*4,l*4)*.6,O=40*i+26*Te(S,1,l)+c(g*4,l*4)*14,U=.5+.03*Math.sin(l*9),B=.025+.05*Te(.95,S,l),Q=1-Te(0,B,Math.abs(g-U)),K=P+(l-S)*30*i+2;let L=l<S?P:Math.max(K,O-(O-K)*Q);L=l<S?P:L*Te(S-.01,S+.02,l)+P*(1-Te(S-.01,S+.02,l)),p[t]=L-1.2,f[t]=1,b[t]=.2,y[t]=l<S?.85:.5,d>=e-3&&Math.abs(g-(.5+.03*Math.sin(9)))<.02&&(x[t*4+2]=1.2,x[t*4+3]=-Math.PI/2)}return{rock:p,sC:b,sF:f,veg:y,extra:x,params:{...ct.fan}}},meander(e,o){const i=Ke(41,{oct:5}),c=new Float32Array(e*e),m=new Float32Array(e*e),p=new Float32Array(e*e),b=new Float32Array(e*e),f=new Float32Array(e*e*4);for(let y=0;y<e;y++)for(let x=0;x<e;x++){const d=(x+.5)/e,k=(y+.5)/e,g=y*e+x,l=10-d*2+i(d*6,k*6)*.35;c[g]=l-3,m[g]=.8,p[g]=2.2,b[g]=.9}return{rock:c,sC:m,sF:p,veg:b,extra:f,params:{...ct.meander}}},delta(e,o){const i=Ke(53,{oct:6}),c=new Float32Array(e*e),m=new Float32Array(e*e),p=new Float32Array(e*e),b=new Float32Array(e*e),f=new Float32Array(e*e*4),y=new Float32Array(e*e),x=6;for(let d=0;d<e;d++)for(let k=0;k<e;k++){const g=(k+.5)/e,l=(d+.5)/e,t=d*e+k,S=.55+.02*i(g*3,0);let P=l>S?x+.8+(l-S)*8:x-.5-(S-l)*18;P+=i(g*5,l*5)*.6;const O=.5+.04*Math.sin(l*7),U=1-Te(0,.035,Math.abs(g-O));l>S-.02&&(P-=U*2.2*Te(S-.02,S+.1,l)),c[t]=P-2,p[t]=1.6,m[t]=.4,b[t]=P>x+.6?.8:0,y[t]=Math.max(0,x-P),d>=e-3&&Math.abs(g-(.5+.04*Math.sin(7)))<.018&&(f[t*4+2]=1.6,f[t*4+3]=-Math.PI/2)}return{rock:c,sC:m,sF:p,veg:b,water:y,extra:f,sea:x,params:{...ct.delta,sea:x}}}};function wn({L:e=1024,width:o=16,start:i=null,seed:c=7}={}){let m=c;const p=()=>(m=m*16807%2147483647)/2147483647,b=o*.9,f=-1,y=2.5,x=o*6;let d=i?i.map(L=>({x:L.x,y:L.y})):null;if(!d){d=[];for(let L=0;L<=e;L+=b)d.push({x:L,y:e*.5+Math.sin(L/e*Math.PI*3)*o*1.5+(p()-.5)*o*.4})}const k=[];let g=0,l=0;function t(){const L=[d[0]];let H=0;for(let C=1;C<d.length;C++){const N=d[C-1],E=d[C];let Y=Math.hypot(E.x-N.x,E.y-N.y),_=0;for(;H+Y-_>=b;){const j=_+(b-H),he=j/Y;L.push({x:N.x+(E.x-N.x)*he,y:N.y+(E.y-N.y)*he}),_=j,H=0}H+=Y-_}const A=d[d.length-1];Math.hypot(A.x-L[L.length-1].x,A.y-L[L.length-1].y)>b*.3?L.push({...A}):L[L.length-1]={...A},d=L}function S(L){const H=new Float64Array(L.length);for(let C=1;C<L.length-1;C++){const N=L[C].x-L[C-1].x,E=L[C].y-L[C-1].y,Y=L[C+1].x-L[C].x,_=L[C+1].y-L[C].y,j=Math.atan2(N*_-E*Y,N*Y+E*_);H[C]=j/(.5*(Math.hypot(N,E)+Math.hypot(Y,_)))}const A=new Float64Array(L.length);for(let C=1;C<L.length-1;C++)A[C]=.25*H[C-1]+.5*H[C]+.25*H[C+1];return A}function P(L,{E:H=1,flood:A=1}={}){l+=L;const C=S(d),N=Math.min(d.length,Math.ceil(x*4/b)),E=[];for(let j=0;j<d.length;j++){let he=0,be=0;for(let ve=1;ve<=N&&j-ve>=0;ve++){const xe=Math.exp(-(ve*b)/x);he+=C[j-ve]*xe,be+=xe}const Le=f*C[j]+(be>0?y*he/be:0);E.push(Le*o*o*2.5)}const Y=d.map(j=>({...j}));for(let j=3;j<d.length-3;j++){const he=d[j+1].x-d[j-1].x,be=d[j+1].y-d[j-1].y,Le=Math.hypot(he,be)||1,ve=-be/Le,xe=he/Le,Me=-E[j]*H*A*L;Y[j].x+=ve*Me,Y[j].y+=xe*Me,Y[j].y=Math.min(e-o*3,Math.max(o*3,Y[j].y))}d=Y,t();const _=O();for(const j of k)j.age+=L,j.fill=Math.min(.95,j.fill+L*.02);return _}function O(){const L=o*1.15,H=Math.ceil(o*6/b);for(let A=3;A<d.length-H;A++)for(let C=A+H;C<d.length-3;C++)if(Math.hypot(d[A].x-d[C].x,d[A].y-d[C].y)<L){const N=d.slice(A,C+1);return d=[...d.slice(0,A+1),...d.slice(C)],t(),k.push({pts:N,age:0,fill:0}),g++,[{code:"cutoff",length:N.length*b}]}return[]}const U=()=>d.reduce((L,H,A)=>A?L+Math.hypot(H.x-d[A-1].x,H.y-d[A-1].y):0,0),B=()=>U()/Math.hypot(d[d.length-1].x-d[0].x,d[d.length-1].y-d[0].y);function Q(){const L=S(d),H=d.map((A,C)=>({x:A.x,y:A.y,k:L[C],seg:0}));return k.slice(-6).forEach((A,C)=>{const N=S(A.pts);for(let E=0;E<A.pts.length;E++)H.push({x:A.pts[E].x,y:A.pts[E].y,k:N[E],seg:C+1+A.fill*.5})}),H}function K(L,H){let A=1e9,C=0;for(let N=0;N<d.length;N++){const E=Math.hypot(d[N].x-L,d[N].y-H);E<A&&(A=E,C=N)}return{d:A,i:C,k:S(d)[C]}}return{step:P,polyline:Q,sinuosity:B,nearest:K,get pts(){return d},get oxbows(){return k},get cutoffs(){return g},get time(){return l},width:o}}const kn=[122,81,95,55,5,49,53],Mn=[90,81,95,55,37,49,53,112,6,3,30],qt=e=>String.fromCharCode(...e.map((o,i)=>o^i*7+45&127)),Vt=3.2,Pt={dark:{top:"#3a3f47",bottom:"#1a1d22",rim:"#9aa1ab",text:"#f4f6f8",sub:"#c3c9d1",rule:"#e2a336",screw:"#7d848e"},light:{top:"#f4f5f7",bottom:"#d5d9de",rim:"#8d949d",text:"#16191d",sub:"#3d434b",rule:"#c27a12",screw:"#9aa1aa"}};function zn(e,o,i,c,m="dark"){const p=Pt[m]||Pt.dark,b=c,f=c/Vt,y=f*.12;e.save(),e.translate(o,i);const x=e.createLinearGradient(0,0,0,f);x.addColorStop(0,p.top),x.addColorStop(1,p.bottom),e.beginPath(),e.roundRect(0,0,b,f,y),e.fillStyle=x,e.fill(),e.lineWidth=f*.035,e.strokeStyle=p.rim,e.beginPath(),e.roundRect(f*.05,f*.05,b-f*.1,f-f*.1,y*.7),e.stroke(),e.fillStyle=p.screw;for(const[d,k]of[[.11,.2],[.11,.8]])for(const g of[d*f,b-d*f])e.beginPath(),e.arc(g,k*f,f*.045,0,Math.PI*2),e.fill();e.textAlign="center",e.textBaseline="alphabetic",e.fillStyle=p.text,e.font=`800 ${f*.46}px "Arial Black", "Helvetica Neue", Arial, sans-serif`,e.fillText(qt(kn),b/2,f*.58),e.fillStyle=p.rule,e.fillRect(b*.3,f*.66,b*.4,f*.025),e.fillStyle=p.sub,e.font=`600 ${f*.2}px "Helvetica Neue", Arial, sans-serif`,e.fillText(qt(Mn),b/2,f*.88),e.restore()}function Ln(e="dark",o=1024){const i=document.createElement("canvas");return i.width=o,i.height=Math.round(o/Vt),zn(i.getContext("2d"),0,0,o,e),i}const Ht=32,Be=.522,Fn=.027,Ge={x:.3,z:.7,hw:.1,h:.06};function Et({L:e,baseY:o,exag:i,top:c,plateYaw:m=0,plate:p=!0}){const b=o*i,f=b-Fn*e,y={min:[-Be*e,f,-Be*e],max:[Be*e,Math.max(c*i,b+.01*e),Be*e],L:e,ty:f,by:b};if(p){const x=Math.cos(m),d=Math.sin(m);for(const[k,g]of[[Ge.x-Ge.hw,Ge.z],[Ge.x+Ge.hw,Ge.z]]){const l=(k*x+g*d)*e,t=(-k*d+g*x)*e;y.min[0]=Math.min(y.min[0],l),y.max[0]=Math.max(y.max[0],l),y.min[2]=Math.min(y.min[2],t),y.max[2]=Math.max(y.max[2],t)}y.max[1]=Math.max(y.max[1],f+Ge.h*e)}return y}const Sn=(e,o)=>[e[0]-o[0],e[1]-o[1],e[2]-o[2]],ht=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],Rt=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],bt=e=>{const o=Math.hypot(...e)||1;return[e[0]/o,e[1]/o,e[2]/o]},Cn=e=>[0,1,2,3,4,5,6,7].map(o=>[o&1?e.max[0]:e.min[0],o&2?e.max[1]:e.min[1],o&4?e.max[2]:e.min[2]]);function Tn(e,o,i,{fovY:c=Ht,aspect:m=16/9,margin:p=1.15}={}){const b=bt(i),f=bt(Rt([0,1,0],b)),y=Rt(b,f),x=Math.tan(c*Math.PI/360),d=x*m;let k=0;for(const g of Cn(e)){const l=Sn(g,o),t=ht(l,b),S=ht(l,f),P=ht(l,y);k=Math.max(k,t+Math.abs(S)*p/d,t+Math.abs(P)*p/x)}return k}function An(e,o,i={}){const c=[(e.min[0]+e.max[0])/2,e.min[1]+(e.max[1]-e.min[1])*.4,(e.min[2]+e.max[2])/2],m=bt(o),p=Tn(e,c,m,i);return{pos:[c[0]+m[0]*p,c[1]+m[1]*p,c[2]+m[2]*p],target:c,distance:p}}function $t(e,o,i){const c=new Float32Array(i*i).fill(-1e9),m=o/i;for(let p=0;p<o;p++){const b=Math.min(i-1,Math.floor(p/m))*i;for(let f=0;f<o;f++){const y=b+Math.min(i-1,Math.floor(f/m));e[p*o+f]>c[y]&&(c[y]=e[p*o+f])}}return c}function Wt(e,o,i){if(!e)return-1/0;const{M:c,data:m,L:p,exag:b}=e,f=o/p+.5,y=.5-i/p;if(f<-.02||y<-.02||f>1.02||y>1.02)return-1/0;const x=Math.floor(f*c),d=Math.floor(y*c);let k=-1/0;for(let g=-1;g<=1;g++)for(let l=-1;l<=1;l++){const t=Math.min(c-1,Math.max(0,x+l)),S=Math.min(c-1,Math.max(0,d+g));k=Math.max(k,m[S*c+t])}return k*b}function qn(e,o,i){const c=e.L,m=.012*c,[p,b,f]=i;let y=e.ty+.01*c;Math.abs(p)<=Be*c+m&&Math.abs(f)<=Be*c+m&&(y=Math.max(y,e.by+m));const x=Wt(o,p,f);x>-1/0&&(y=Math.max(y,x+m));const d=Math.max(Math.abs(p)-Be*c,0),k=Math.max(Math.abs(f)-Be*c,0),l=d===0&&k===0?b-Math.max(x,e.by):Math.hypot(d,k,Math.max(b-e.max[1],0)),t=Math.max(Math.min(l,b-e.ty),0);return{minY:y,near:t}}const Bt=80,qe=`
struct Frame {
  viewProj: mat4x4f,
  invViewProj: mat4x4f,
  cam: vec4f,        // xyz, time
  sun: vec4f,        // dir xyz, exag
  grid: vec4f,       // N, L, dx, sea
  view: vec4f,       // overlay, cutV, hardLo, hardHi
  skyTop: vec4f,     // rgb, exposure
  skyHor: vec4f,     // rgb, fog
  sunCol: vec4f,     // rgb, showWater
  mesh: vec4f,       // M, baseY, rain, dyeOn
  size: vec4f,       // width, height, highlightX, highlightY
  extra: vec4f,      // cloud, detail normals (0 = off), vegScale, palette (0 = sim, 1..3 = dem)
  qual: vec4f,       // light-map size LM, shadow steps, AO taps, water detail (0 = cheap ripples)
  table: vec4f,      // diorama: top of the terrain block (world y, for its shadow on the table), nameplate yaw (rad), nameplate on, -
};
@group(0) @binding(0) var<uniform> F: Frame;
@group(0) @binding(1) var<storage, read> T: array<vec4f>;
@group(0) @binding(2) var<storage, read> W: array<vec4f>;
@group(0) @binding(3) var<storage, read> S: array<vec4f>;

fn N_() -> i32 { return i32(F.grid.x); }
fn at(x: i32, y: i32) -> u32 { return u32(clamp(y, 0, N_() - 1) * N_() + clamp(x, 0, N_() - 1)); }
// uv ∈ [0,1]² → bilinear sampling
fn bil4T(uv: vec2f) -> vec4f {
  let p = uv * F.grid.x - 0.5; let i = vec2i(floor(p)); let f = fract(p);
  return mix(mix(T[at(i.x, i.y)], T[at(i.x + 1, i.y)], f.x), mix(T[at(i.x, i.y + 1)], T[at(i.x + 1, i.y + 1)], f.x), f.y);
}
fn bil4W(uv: vec2f) -> vec4f {
  let p = uv * F.grid.x - 0.5; let i = vec2i(floor(p)); let f = fract(p);
  return mix(mix(W[at(i.x, i.y)], W[at(i.x + 1, i.y)], f.x), mix(W[at(i.x, i.y + 1)], W[at(i.x + 1, i.y + 1)], f.x), f.y);
}
fn bil4S(uv: vec2f) -> vec4f {
  let p = uv * F.grid.x - 0.5; let i = vec2i(floor(p)); let f = fract(p);
  return mix(mix(S[at(i.x, i.y)], S[at(i.x + 1, i.y)], f.x), mix(S[at(i.x, i.y + 1)], S[at(i.x + 1, i.y + 1)], f.x), f.y);
}
fn bedOf(t: vec4f) -> f32 { return t.x + t.y + t.z; }
fn bed(uv: vec2f) -> f32 { return bedOf(bil4T(uv)); }
fn world(uv: vec2f, h: f32) -> vec3f { return vec3f((uv.x - 0.5) * F.grid.y, h * F.sun.w, (0.5 - uv.y) * F.grid.y); }

fn hash2(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn vnoise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2f(1.0, 0.0)), u.x), mix(hash2(i + vec2f(0.0, 1.0)), hash2(i + vec2f(1.0, 1.0)), u.x), u.y);
}
fn fbm3(p: vec2f) -> f32 { return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.3 + vnoise(p * 4.37 + 3.3) * 0.15; }
// Value noise with its analytic gradient: (value, d/dx, d/dy)
fn vnoiseD(p: vec2f) -> vec3f {
  let i = floor(p); let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f); let du = 6.0 * f * (1.0 - f);
  let a = hash2(i); let b = hash2(i + vec2f(1.0, 0.0)); let c = hash2(i + vec2f(0.0, 1.0)); let d = hash2(i + vec2f(1.0, 1.0));
  let k = a - b - c + d;
  return vec3f(a + (b - a) * u.x + (c - a) * u.y + k * u.x * u.y, du * vec2f(b - a + k * u.y, c - a + k * u.x));
}
// Procedural "mipmapping": weight of a noise octave given its frequency (cycles per metre) and the pixel footprint (metres
// per pixel). Octaves finer than ~0.3 cycles per pixel fade out instead of aliasing into shimmer and mush.
fn octW(freq: f32, fp: f32) -> f32 { return 1.0 - smoothstep(0.18, 0.45, freq * fp); }
// Footprint-filtered fbm gradient in metres: 0.6, 1.28, 2.62 cycles/m plus a 7 cycles/m micro octave for close-ups
fn detailGrad(p: vec2f, fp: f32) -> vec2f {
  var g = vec2f(0.0);
  var fr = array<f32, 4>(0.6, 1.28, 2.62, 7.0);
  var am = array<f32, 4>(0.55, 0.3, 0.15, 0.08);
  for (var k = 0; k < 4; k++) {
    let w = octW(fr[k], fp);
    if (w <= 0.0) { break; }
    g += vnoiseD(p * fr[k] + f32(k) * 7.31).yz * fr[k] * am[k] * w;
  }
  return g;
}
// Catmull-Rom bicubic bed height with its analytic gradient (per cell): smooth, crisp shading at any magnification
// (bilinear heights give flat-shaded cells and a soft, faceted look). 16 texel reads, the same as the old central differences.
fn crw(t: f32) -> vec4f { let t2 = t * t; let t3 = t2 * t; return vec4f(-0.5 * t3 + t2 - 0.5 * t, 1.5 * t3 - 2.5 * t2 + 1.0, -1.5 * t3 + 2.0 * t2 + 0.5 * t, 0.5 * t3 - 0.5 * t2); }
fn crd(t: f32) -> vec4f { let t2 = t * t; return vec4f(-1.5 * t2 + 2.0 * t - 0.5, 4.5 * t2 - 5.0 * t, -4.5 * t2 + 4.0 * t + 0.5, 1.5 * t2 - t); }
fn bedGrad(uv: vec2f) -> vec3f {
  let p = uv * F.grid.x - 0.5; let i = vec2i(floor(p)); let f = fract(p);
  let wx = crw(f.x); let wy = crw(f.y); let dx = crd(f.x); let dy = crd(f.y);
  var h = 0.0; var gx = 0.0; var gy = 0.0;
  for (var y = 0; y < 4; y++) {
    var rh = 0.0; var rd = 0.0;
    for (var x = 0; x < 4; x++) {
      let b = bedOf(T[at(i.x + x - 1, i.y + y - 1)]);
      rh += b * wx[x]; rd += b * dx[x];
    }
    h += rh * wy[y]; gx += rd * wy[y]; gy += rh * dy[y];
  }
  return vec3f(h, gx, gy);
}

// Sky colour (simplified single scattering: bright horizon, deep zenith, warm glow around the sun)
// Saturated zenith falling to a clear (not milky) horizon, a warm glow and a small sun disk.
fn sky(dir: vec3f) -> vec3f {
  let up = clamp(dir.y, -0.2, 1.0);
  var c = mix(F.skyHor.rgb, F.skyTop.rgb, pow(max(up, 0.0), 0.42));
  let sd = max(dot(dir, normalize(F.sun.xyz)), 0.0);
  c += F.sunCol.rgb * (pow(sd, 6.0) * 0.08 + pow(sd, 48.0) * 0.3 + pow(sd, 1800.0) * 6.0);
  if (dir.y < 0.0) { c = mix(c, F.skyHor.rgb * vec3f(0.55, 0.6, 0.66), clamp(-dir.y * 4.0, 0.0, 1.0)); }
  return c;
}
// Aerial perspective: a light, blue-tinted haze that never fully washes out the land (capped at 70 %), warmer towards the sun
fn fog(c: vec3f, p: vec3f) -> vec3f {
  let d = distance(p, F.cam.xyz);
  let k = (1.0 - exp(-d * F.skyHor.w)) * 0.7;
  let dir = normalize(p - F.cam.xyz);
  let sunward = pow(max(dot(dir, normalize(F.sun.xyz)), 0.0), 6.0);
  let haze = mix(mix(F.skyHor.rgb, F.skyTop.rgb, 0.3), F.sunCol.rgb * 0.3, sunward * 0.4);
  return mix(c, haze, k);
}
// Natural palette for real elevation data: 1 = Himalayan gorge (forest, rock, snow), 2 = Loess Plateau, 3 = delta lowland
fn demColor(pal: i32, z: f32, steep: f32, uv: vec2f) -> vec3f {
  let nz = fbm3(uv * 300.0);
  if (pal == 1) {
    let forest = mix(vec3f(0.05, 0.13, 0.035), vec3f(0.11, 0.2, 0.06), nz);
    let rock = mix(vec3f(0.4, 0.34, 0.28), vec3f(0.56, 0.48, 0.4), nz);
    let snow = vec3f(0.92, 0.94, 0.97);
    var c = mix(forest, rock, smoothstep(3600.0, 4400.0, z + nz * 300.0) + smoothstep(0.55, 0.8, steep) * 0.6);
    c = mix(c, snow, smoothstep(4700.0, 5100.0, z + nz * 250.0) * (1.0 - smoothstep(0.7, 0.9, steep)));
    return c;
  }
  if (pal == 2) {
    let loess = mix(vec3f(0.8, 0.56, 0.3), vec3f(0.68, 0.45, 0.24), nz);
    let crop = mix(vec3f(0.28, 0.4, 0.12), vec3f(0.5, 0.5, 0.2), nz);
    return mix(crop, loess, smoothstep(0.08, 0.3, steep) + 0.3);
  }
  let field = mix(vec3f(0.22, 0.38, 0.1), vec3f(0.55, 0.5, 0.24), step(0.5, fract(uv.x * 140.0 + nz * 0.4)) * 0.6 + nz * 0.4);
  let marsh = mix(vec3f(0.3, 0.38, 0.16), vec3f(0.58, 0.52, 0.34), nz);
  return mix(marsh, field, smoothstep(1.5, 4.0, z));
}
// Strata colour: horizontal layers banded by (unexaggerated) elevation; the hard layer is pale grey limestone
fn strata(z: f32, uv: vec2f) -> vec3f {
  // Bed thickness scales with the block: 5.3 m on the 1 km lessons, ~230 m on the 44 km real sites. Fixed 5.3 m beds
  // packed >1000 random-coloured bands into a few hundred pixels on real terrain and shimmered (aliasing) as it moved.
  let s = max(1.0, F.grid.y / 1024.0);
  let H = 5.3 * s;
  let wob = (fbm3(uv * 40.0) - 0.5) * 0.9 * s;
  let zz = z + wob;
  let band = fract(zz / H);
  let k = floor(zz / H);
  // Five sandstone / mudstone tones picked per bed: ochre, rust, cream, buff and a cool grey-violet shale
  let pick = hash2(vec2f(k, 3.0)) * 5.0;
  var c = vec3f(0.66, 0.42, 0.2);
  if (pick > 1.0) { c = vec3f(0.6, 0.27, 0.13); }
  if (pick > 2.0) { c = vec3f(0.84, 0.68, 0.45); }
  if (pick > 3.0) { c = vec3f(0.74, 0.54, 0.31); }
  if (pick > 4.0) { c = vec3f(0.44, 0.35, 0.36); }
  c *= 0.9 + 0.2 * hash2(vec2f(k, 9.0));
  // thin darker partings between beds
  c *= 0.82 + 0.18 * smoothstep(0.0, 0.07, band) * smoothstep(1.0, 0.94, band);
  let hard = smoothstep(F.view.z - 0.4 * s, F.view.z + 0.2 * s, zz) * (1.0 - smoothstep(F.view.w - 0.2 * s, F.view.w + 0.4 * s, zz));
  c = mix(c, vec3f(0.86, 0.84, 0.76), hard);
  return c;
}

/* ---------- Diorama: studio room and display table (sizes relative to the block width L, so 1 km lessons and 20–44 km
   real terrain sit on the same table) ---------- */
// Studio environment: an airy blue-grey cyclorama above, a warm ivory band at eye level, a darker warm floor below, a large
// overhead softbox (a soft streak in glossy reflections) and a warm glow towards the key light. Used for the backdrop, the
// table's ambient light and reflections, and the side walls' fill.
fn studio(dir: vec3f) -> vec3f {
  let y = dir.y;
  let up = vec3f(0.36, 0.45, 0.6); let mid = vec3f(0.9, 0.87, 0.82); let flo = vec3f(0.3, 0.26, 0.23);
  var c = select(mix(mid, flo, smoothstep(0.0, -0.4, y)), mix(mid, up, smoothstep(0.0, 0.8, y)), y >= 0.0);
  c += vec3f(1.5, 1.45, 1.38) * smoothstep(0.84, 0.97, y);
  c += F.sunCol.rgb * pow(max(dot(dir, normalize(F.sun.xyz)), 0.0), 10.0) * 0.1;
  return c;
}
struct Box { c: vec3f, h: vec3f, m: f32 };
// Materials: 1 lacquered dark walnut, 2 brushed brass, 3 walnut tabletop, 4 floor
fn tableTopY() -> f32 { return F.mesh.y * F.sun.w - 0.027 * F.grid.y; }
fn boxAt(i: u32) -> Box {
  let L = F.grid.y; let by = F.mesh.y * F.sun.w; let e = 0.5 * L;
  let ty = tableTopY();
  let tz = 0.04 * L; // the table is a little deeper towards the default (south) viewer
  switch i {
    // plinth body: reaches 0.0015 L down into the (wider) foot, so the two never share a plane
    case 0u: { return Box(vec3f(0.0, by - 0.01075 * L, 0.0), vec3f(e + 0.012 * L, 0.01075 * L, e + 0.012 * L), 1.0); }
    case 1u: { return Box(vec3f(0.0, by - 0.004 * L, 0.0), vec3f(e + 0.0135 * L, 0.0016 * L, e + 0.0135 * L), 2.0); }   // brass band
    case 2u: { return Box(vec3f(0.0, ty + 0.0035 * L, 0.0), vec3f(e + 0.022 * L, 0.0035 * L, e + 0.022 * L), 1.0); }    // plinth foot
    case 3u: { return Box(vec3f(0.0, ty - 0.03 * L, tz), vec3f(1.0 * L, 0.03 * L, 0.84 * L), 3.0); }                     // tabletop
    // apron and legs tuck 0.002 L up into the tabletop (no shared plane with its underside)
    case 4u: { return Box(vec3f(0.0, ty - 0.093 * L, tz), vec3f(0.9 * L, 0.035 * L, 0.74 * L), 1.0); }
    // floor: only its top face is ever drawn (see the face culling in TABLE)
    case 9u: { return Box(vec3f(0.0, ty - 0.8 * L - 0.01 * L, tz), vec3f(8.0 * L, 0.01 * L, 8.0 * L), 4.0); }
    default: {                                                                                                         // legs
      let k = i - 5u;
      let sx = select(-1.0, 1.0, (k & 1u) == 1u); let sz = select(-1.0, 1.0, (k & 2u) == 2u);
      return Box(vec3f(sx * 0.88 * L, ty - 0.058 * L - 0.371 * L, tz + sz * 0.72 * L), vec3f(0.032 * L, 0.371 * L, 0.032 * L), 1.0);
    }
  }
}
fn sdRect(p: vec2f, h: vec2f) -> f32 { let d = abs(p) - h; return length(max(d, vec2f(0.0))) + min(max(d.x, d.y), 0.0); }
// Soft shadow of an upright box (footprint half-size h around c, from yLo to yHi) on a point p: the footprint is swept
// along the sun direction; the penumbra widens with the distance along the ray
fn sweptShadow(p: vec3f, c: vec2f, h: vec2f, yLo: f32, yHi: f32, soft: f32) -> f32 {
  let sd = normalize(F.sun.xyz);
  if (sd.y < 0.02) { return 1.0; }
  var res = 1e9;
  for (var k = 0; k < 8; k++) {
    let hy = mix(max(yLo, p.y), yHi, (f32(k) + 0.5) / 8.0);
    if (hy <= p.y) { continue; }
    let r = (hy - p.y) / sd.y;
    let q = p.xz + sd.xz * r;
    res = min(res, sdRect(q - c, h) / (soft + 0.03 * r));
  }
  return clamp(res * 0.5 + 0.5, 0.0, 1.0);
}
`,Pn=`
${qe}
struct VO { @builtin(position) pos: vec4f, @location(0) ndc: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];
  return VO(vec4f(p, 0.0, 1.0), p);
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  let a = F.invViewProj * vec4f(v.ndc, 1.0, 1.0);
  let dir = normalize(a.xyz / a.w - F.cam.xyz);
  let c = studio(dir) * (1.0 - 0.18 * smoothstep(0.5, 0.95, F.extra.x));
  return vec4f(c, 1.0);
}
`,En=`
${qe}
struct VO { @builtin(position) pos: vec4f, @location(0) wp: vec3f, @location(1) n: vec3f, @location(2) @interpolate(flat) id: u32 };
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO {
  var NF = array<vec3f, 6>(vec3f(1.0, 0.0, 0.0), vec3f(-1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, -1.0, 0.0), vec3f(0.0, 0.0, 1.0), vec3f(0.0, 0.0, -1.0));
  var AF = array<vec3f, 6>(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), vec3f(0.0, 0.0, 1.0), vec3f(1.0, 0.0, 0.0), vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0));
  var QF = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let f = vi / 6u; let q = QF[vi % 6u];
  let n = NF[f]; let a = AF[f]; let b = cross(n, a);
  let bx = boxAt(ii);
  let wp = bx.c + (n + a * q.x + b * q.y) * bx.h;
  // Draw only faces that face the camera, and never undersides (the camera stays above the table). Two-sided boxes let
  // a thin box's dark underside z-fight with its top: the jagged flickering bars on the floor.
  let facePt = bx.c + n * bx.h;
  if (dot(F.cam.xyz - facePt, n) <= 0.0 || n.y < -0.5) { return VO(vec4f(2.0, 2.0, 2.0, 1.0), wp, n, ii); }
  return VO(F.viewProj * vec4f(wp, 1.0), wp, n, ii);
}
fn walnut(p: vec2f, fp: f32) -> vec3f {
  let L = F.grid.y; let q = p / L;
  let pk = (q.y + 1.0) * 7.0; let plank = floor(pk);
  let base = mix(vec3f(0.11, 0.05, 0.022), vec3f(0.23, 0.115, 0.05), hash2(vec2f(plank, 4.0)));
  // grain noise: 90 cells per L across the boards (its finest octave ≈ 390 per L), faded with the footprint like the rings
  let gw = octW(390.0 / L, fp);
  let g = mix(0.5, fbm3(vec2f(q.x * 3.0 + plank * 1.7, q.y * 90.0 + plank * 17.0)), gw);
  // growth rings along the boards; faded where they would be finer than a pixel
  let ringF = 780.0 / (6.2832 * L);
  let rings = 0.5 + 0.5 * sin((q.y * 260.0 + g * 9.0 + sin(q.x * 4.0 + plank) * 2.0) * 3.0);
  var c = mix(base * 0.72, base * 1.25, mix(0.5, smoothstep(0.2, 0.9, rings), octW(ringF, fp)) * 0.7 + g * 0.3);
  let edge = min(fract(pk), 1.0 - fract(pk)) / 7.0 * L; // metres to the nearest board seam
  // seams: a dark line 0.0012 L wide, widened to at least a pixel and faded by its coverage, so it never flickers
  let sw = max(0.0012 * L, fp);
  c *= 1.0 - 0.55 * min(1.0, 0.0012 * L / sw) * (1.0 - smoothstep(0.0, sw, edge));
  return c;
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  let bx = boxAt(v.id);
  let L = F.grid.y; let m = bx.m;
  let lp = v.wp - bx.c;
  // Rounded edges: tilt the normal towards the nearest edge within a small bevel
  let bev = min(0.004 * L, min(bx.h.x, min(bx.h.y, bx.h.z)) * 0.6);
  let t = (vec3f(1.0) - clamp((bx.h - abs(lp)) / bev, vec3f(0.0), vec3f(1.0))) * (vec3f(1.0) - abs(v.n));
  let n = normalize(v.n + sign(lp) * t * 0.9);
  let vd = normalize(F.cam.xyz - v.wp);
  let Ls = normalize(F.sun.xyz);
  let ndl = max(dot(n, Ls), 0.0);
  // Pixel footprint (metres), widened at grazing angles so the wood grain and seams are filtered before CAS sharpening
  let fp = distance(F.cam.xyz, v.wp) * 0.5735 / F.size.y / max(abs(dot(v.n, normalize(F.cam.xyz - v.wp))), 0.12);
  // Shadows on upward faces: the terrain block (plinth footprint, up to the block top) and, on the floor, the tabletop
  let ty = tableTopY(); let by = F.mesh.y * F.sun.w; let e = 0.5 * L;
  var sh = 1.0;
  if (n.y > 0.5 && v.wp.y < by - 0.001 * L) { sh = sweptShadow(v.wp, vec2f(0.0), vec2f(e + 0.012 * L), ty, max(F.table.x, by), 0.004 * L); }
  if (m == 4.0) { sh = min(sh, sweptShadow(v.wp, vec2f(0.0, 0.04 * L), vec2f(1.0 * L, 0.84 * L), ty - 0.06 * L, ty, 0.03 * L)); }
  // Contact occlusion: tabletop around the plinth foot, plinth sides just above the table, floor under the table
  var ao = 1.0;
  if (m == 3.0 && n.y > 0.5) { ao *= 1.0 - 0.55 * exp(-max(sdRect(v.wp.xz, vec2f(e + 0.022 * L)), 0.0) / (0.012 * L)); }
  if (m == 1.0 && abs(n.y) < 0.5) { ao *= 1.0 - 0.45 * exp(-max(v.wp.y - ty, 0.0) / (0.006 * L)); }
  if (m == 4.0) { ao *= 1.0 - 0.6 * exp(-max(sdRect(v.wp.xz - vec2f(0.0, 0.04 * L), vec2f(0.9 * L, 0.74 * L)), 0.0) / (0.2 * L)); }
  let amb = studio(n) * 0.5 * ao;
  let r = reflect(-vd, n);
  let env = studio(r) * ao;
  let hv = normalize(Ls + vd);
  let cosv = max(dot(n, vd), 0.0);
  let rim = vec3f(0.6, 0.75, 1.0) * pow(1.0 - cosv, 4.0) * 0.18 * ao;
  var c: vec3f;
  if (m == 2.0) {
    // brushed brass: coloured reflections
    let br = vec3f(0.95, 0.68, 0.32);
    c = br * env * 0.85 + br * F.sunCol.rgb * (ndl * 0.25 + pow(max(dot(n, hv), 0.0), 60.0) * 2.0) * sh;
  } else {
    var alb = vec3f(0.035, 0.024, 0.02);
    var gloss = 0.9; var pw = 140.0;
    if (m == 3.0) { alb = walnut(v.wp.xz, fp); gloss = 0.75; pw = 90.0; }
    if (m == 4.0) { alb = vec3f(0.22, 0.19, 0.17); gloss = 0.08; pw = 12.0; }
    let fres = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
    c = alb * (F.sunCol.rgb * ndl * sh + amb) + env * fres * gloss + F.sunCol.rgb * pow(max(dot(n, hv), 0.0), pw) * gloss * 0.6 * sh + rim;
    // the floor dissolves into the studio cyclorama
    if (m == 4.0) { c = mix(c, studio(-vd), smoothstep(1.3, 3.4, length(v.wp.xz) / L)); }
  }
  return vec4f(c, 1.0);
}
`,Rn=`
${qe}
@group(0) @binding(6) var plateTex: texture_2d<f32>;
@group(0) @binding(7) var plateSmp: sampler;
struct VO { @builtin(position) pos: vec4f, @location(0) wp: vec3f, @location(1) n: vec3f, @location(2) uv: vec2f, @location(3) @interpolate(flat) front: f32 };
const TILT = 0.42;
fn yaw(p: vec3f) -> vec3f { let c = cos(F.table.y); let s = sin(F.table.y); return vec3f(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO {
  var NF = array<vec3f, 6>(vec3f(1.0, 0.0, 0.0), vec3f(-1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), vec3f(0.0, -1.0, 0.0), vec3f(0.0, 0.0, 1.0), vec3f(0.0, 0.0, -1.0));
  var AF = array<vec3f, 6>(vec3f(0.0, 1.0, 0.0), vec3f(0.0, 0.0, 1.0), vec3f(0.0, 0.0, 1.0), vec3f(1.0, 0.0, 0.0), vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0));
  var QF = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0));
  let f = vi / 6u; let q = QF[vi % 6u];
  let n0 = NF[f]; let a = AF[f]; let b = cross(n0, a);
  let L = F.grid.y;
  let pw = 0.09 * L; let ph = 0.92 * pw / 3.2 * 1.16; let pt = 0.0035 * L; let fh = 0.003 * L;
  var lp = (n0 + a * q.x + b * q.y);
  var n = n0;
  var p: vec3f;
  if (ii == 0u) {
    lp *= vec3f(pw, ph, pt);
    // tilt back about x: the top leans away from the viewer (who stands on +z of this local frame)
    let c = cos(TILT); let s = sin(TILT);
    p = vec3f(lp.x, lp.y * c + lp.z * s, -lp.y * s + lp.z * c) + vec3f(0.0, fh * 2.0 + ph * c, 0.0);
    n = vec3f(n0.x, n0.y * c + n0.z * s, -n0.y * s + n0.z * c);
  } else {
    p = lp * vec3f(pw * 0.92, fh, 0.018 * L) + vec3f(0.0, fh * 0.999, ph * sin(TILT) * 0.6);
  }
  // in front of the plinth, right of centre, on the viewer's side of the table
  p += vec3f(0.3 * L, tableTopY(), 0.7 * L);
  let wp = yaw(p); let wn = yaw(n);
  let front = select(0.0, 1.0, ii == 0u && f == 4u);
  let uv = vec2f(q.x * 0.5 + 0.5, 0.5 - q.y * 0.5);
  // camera-facing faces only, no undersides (as for the table)
  if (dot(F.cam.xyz - wp, wn) <= 0.0 || wn.y < -0.5 || F.table.z < 0.5) { return VO(vec4f(2.0, 2.0, 2.0, 1.0), wp, wn, uv, front); }
  return VO(F.viewProj * vec4f(wp, 1.0), wp, wn, uv, front);
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  // The plate image sits inside a brass frame: 4 % side margins, the plate's 3.2 : 1 aspect inside (1/1.16 of the height)
  let my = (1.0 - 1.0 / 1.16) * 0.5;
  let pu = (v.uv - vec2f(0.04, my)) / (vec2f(1.0) - 2.0 * vec2f(0.04, my));
  let tex = textureSample(plateTex, plateSmp, clamp(pu, vec2f(0.0), vec2f(1.0))); // premultiplied
  let inside = v.front > 0.5 && all(pu >= vec2f(0.0)) && all(pu <= vec2f(1.0));
  let L = F.grid.y; let e = 0.5 * L; let by = F.mesh.y * F.sun.w;
  let n = normalize(v.n);
  let vd = normalize(F.cam.xyz - v.wp);
  let Ls = normalize(F.sun.xyz);
  let ndl = max(dot(n, Ls), 0.0);
  let hv = normalize(Ls + vd);
  let sh = sweptShadow(v.wp, vec2f(0.0), vec2f(e + 0.012 * L), tableTopY(), max(F.table.x, by), 0.004 * L);
  let env = studio(reflect(-vd, n));
  let br = vec3f(0.95, 0.68, 0.32);
  let brass = br * env * 0.85 + br * F.sunCol.rgb * (ndl * 0.25 + pow(max(dot(n, hv), 0.0), 60.0) * 2.0) * sh;
  var c = brass;
  if (inside) {
    let a = tex.a;
    let fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, vd), 0.0), 5.0);
    // the plate: lit by the scene, a lacquer sheen, and a touch of self-illumination so it stays readable in shadow
    let plate = tex.rgb * (F.sunCol.rgb * ndl * sh + studio(n) * 0.55 + vec3f(0.12)) + env * fres * 0.35 + F.sunCol.rgb * pow(max(dot(n, hv), 0.0), 120.0) * 0.4 * sh;
    c = brass * (1.0 - a) + plate;
  }
  return vec4f(c, 1.0);
}
`,$n=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];
  return VO(vec4f(p, 0.0, 1.0), vec2f(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5));
}
@fragment fn fs(v: VO) -> @location(0) vec4f { return textureSampleLevel(src, smp, v.uv, 0.0); }
`,Bn=`
${qe}
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) wp: vec3f };
@vertex fn vs(@builtin(vertex_index) vi: u32) -> VO {
  let M = u32(F.mesh.x);
  let ix = vi % M; let iy = vi / M;
  let uv = vec2f(f32(ix), f32(iy)) / f32(M - 1u);
  let p = world(uv, bed(uv));
  return VO(F.viewProj * vec4f(p, 1.0), uv, p);
}
// Baked lighting (LIGHT below): soft shadow and ambient occlusion per light-map texel, bilinearly filtered here
@group(0) @binding(5) var<storage, read> Lt: array<vec2f>;
fn lightAt(uv: vec2f) -> vec2f {
  let LM = i32(F.qual.x);
  let p = uv * f32(LM) - 0.5; let i = vec2i(floor(p)); let f = fract(p);
  let x0 = clamp(i.x, 0, LM - 1); let x1 = clamp(i.x + 1, 0, LM - 1);
  let y0 = clamp(i.y, 0, LM - 1); let y1 = clamp(i.y + 1, 0, LM - 1);
  return mix(mix(Lt[y0 * LM + x0], Lt[y0 * LM + x1], f.x), mix(Lt[y1 * LM + x0], Lt[y1 * LM + x1], f.x), f.y);
}
struct FO { @location(0) c: vec4f };
@fragment fn fs(v: VO) -> FO {
  if (v.uv.y > F.view.y) { discard; }
  let dx = F.grid.z;
  let t = bil4T(v.uv);
  let hg = bedGrad(v.uv);
  let h = bedOf(t);
  var n = normalize(vec3f(-hg.y * F.sun.w / dx, 1.0, hg.z * F.sun.w / dx));
  let slope = 1.0 - n.y;
  // Pixel footprint in metres (vertical FOV 32°: 2·tan 16° = 0.5735), wider at grazing angles
  let vd0 = normalize(F.cam.xyz - v.wp);
  let fp = distance(F.cam.xyz, v.wp) * 0.5735 / F.size.y / max(abs(dot(n, vd0)), 0.3);
  let wm = vec3f(v.wp.x, v.wp.y / F.sun.w, v.wp.z); // world position in true (unexaggerated) metres
  // Detail normals, triplanar: the ground plane on gentle slopes, the vertical plane facing the normal on cliffs, so
  // walls are not stretched; octaves finer than the pixel fade out (no shimmer far away, crisp grain close up)
  if (F.extra.y > 0.01) {
    let gTop = detailGrad(wm.xz, fp);
    let sidePlane = select(vec2f(wm.z, wm.y), vec2f(wm.x, wm.y), abs(n.z) > abs(n.x));
    let gSide = detailGrad(sidePlane + 17.0, fp);
    let pTop = vec3f(-gTop.x, 0.0, -gTop.y);
    let pSide = select(vec3f(0.0, -gSide.y, -gSide.x), vec3f(-gSide.x, -gSide.y, 0.0), abs(n.z) > abs(n.x));
    n = normalize(n + mix(pSide, pTop, smoothstep(0.45, 0.85, n.y)) * 0.55 * F.extra.y);
  }
  let w = bil4W(v.uv);
  let s = bil4S(v.uv);
  // Material: bedrock (strata) / coarse gravel / fine sand / vegetation; less sediment on steep slopes
  let rockC = strata(t.x, v.uv);
  let sed = t.y + t.z;
  let cover = smoothstep(0.02, 0.35, sed) * (1.0 - smoothstep(0.35, 0.75, slope));
  let coarse = t.y / max(sed, 1e-4);
  let grit = mix(0.5, vnoise(wm.xz * 2.2), octW(2.2, fp));
  let sand = mix(vec3f(0.86, 0.7, 0.46), vec3f(0.74, 0.58, 0.38), fbm3(v.uv * 90.0));
  let gravel = mix(vec3f(0.44, 0.39, 0.33), vec3f(0.66, 0.58, 0.48), grit) * (0.85 + 0.3 * step(0.7, grit));
  var alb = mix(rockC, mix(sand, gravel, smoothstep(0.25, 0.75, coarse)), cover);
  // Real terrain (lesson 6): natural colours by elevation and slope instead of strata bands
  let pal = i32(F.extra.w);
  if (pal > 0) { alb = demColor(pal, h, 1.0 - n.y, v.uv); }
  // Vegetation: clumpy grass and shrubs
  let vegN = fbm3(v.uv * F.grid.y * 0.18 * F.extra.z);
  let veg = clamp(t.w * (0.6 + 0.8 * vegN) - slope * 1.6, 0.0, 1.0);
  // Deep, saturated greens with patches of sunlit meadow and darker shrubs
  let gv = mix(0.5, vnoise(wm.xz * 0.9), octW(0.9, fp));
  var grass = mix(vec3f(0.17, 0.33, 0.05), vec3f(0.07, 0.19, 0.03), gv);
  grass = mix(grass, vec3f(0.36, 0.42, 0.1), smoothstep(0.62, 0.9, vegN) * 0.6);
  alb = mix(alb, grass, smoothstep(0.15, 0.7, veg));
  // Wet: darker, glossier
  let wet = clamp(w.w, 0.0, 1.0);
  alb *= mix(1.0, 0.65, wet);
  // Lighting
  let L = normalize(F.sun.xyz);
  let lm = lightAt(v.uv);
  let sh = lm.x;
  let occ = lm.y;
  let ndl = max(dot(n, L), 0.0);
  let vdir = normalize(F.cam.xyz - v.wp);
  let hv = normalize(L + vdir);
  let spec = pow(max(dot(n, hv), 0.0), mix(12.0, 80.0, wet)) * mix(0.04, 0.35, wet);
  // Sky fill is bluer and weaker than before so sunlit and shaded faces separate (more contrast, crisper shadows)
  let amb = mix(F.skyHor.rgb * 0.3, F.skyTop.rgb * 0.85, n.y * 0.5 + 0.5) * occ;
  let bounce = vec3f(0.4, 0.3, 0.18) * max(-n.y * 0.5 + 0.2, 0.0) * 0.35;
  var c = alb * (F.sunCol.rgb * ndl * sh + amb * 0.62 + bounce) + F.sunCol.rgb * spec * sh;
  // Under water: per-channel absorption along the light path (red goes first) so shallows read turquoise and depth reads blue;
  // muddy water absorbs strongly and browns the bed
  if (F.sunCol.w > 0.5 && w.x > 0.004) {
    let conc = clamp((s.x + s.y) / max(w.x, 0.02) * 6.0, 0.0, 1.0);
    let k = mix(vec3f(0.62, 0.16, 0.11), vec3f(2.0, 2.4, 3.0), conc);
    c *= exp(-w.x * 1.6 * k);
  }
  // Overlays: 0 none; 1 erosion (red) / deposition (blue); 2 flow speed; 3 grain size (gravel / sand)
  let mode = i32(F.view.x);
  if (mode == 1) {
    let r = s.z * 4000.0;
    let ov = select(vec3f(0.15, 0.45, 1.0), vec3f(1.0, 0.25, 0.12), r < 0.0);
    c = mix(c, ov * (0.4 + ndl * 0.7), clamp(abs(r), 0.0, 0.85));
  } else if (mode == 2) {
    let sp = select(0.0, length(w.yz) / w.x, w.x > 0.01);
    let ramp = mix(mix(vec3f(0.1, 0.25, 0.9), vec3f(0.1, 0.9, 0.7), clamp(sp / 1.5, 0.0, 1.0)), vec3f(1.0, 0.85, 0.2), clamp((sp - 1.5) / 2.0, 0.0, 1.0));
    c = mix(c, ramp * (0.5 + 0.6 * ndl), clamp(w.x * 4.0, 0.0, 0.85));
  } else if (mode == 3) {
    let gs = mix(vec3f(0.95, 0.85, 0.35), vec3f(0.55, 0.25, 0.1), smoothstep(0.2, 0.8, coarse));
    c = mix(c, gs * (0.45 + 0.7 * ndl), cover * 0.85);
  }
  // Highlighted position (e.g. the section line)
  if (F.mesh.w < 0.5 && F.size.z >= 0.0 && abs(v.uv.y - F.size.z) < 0.0015) { c = mix(c, vec3f(1.0, 0.9, 0.6) * 3.0, 0.7); }
  return FO(vec4f(fog(c, v.wp), 1.0));
}
`,On=`
${qe}
@group(0) @binding(5) var<storage, read_write> Lt: array<vec2f>;
// Heightfield soft shadow: march from the surface towards the sun (step base = one light-map texel)
fn shadow(uv: vec2f, h: f32, steps: i32, texel: f32) -> f32 {
  let sd = normalize(F.sun.xyz);
  let horiz = length(sd.xz);
  if (horiz < 1e-3) { return 1.0; }
  let dirUV = vec2f(sd.x, -sd.z) / horiz;
  let rise = sd.y / horiz / F.sun.w; // rise per metre of horizontal distance (unexaggerated metres)
  var res = 1.0; var t = texel * 1.5;
  for (var k = 0; k < steps; k++) {
    let q = uv + dirUV * t / F.grid.y;
    if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) { break; }
    let dh = (h + rise * t) - bed(q);
    res = min(res, clamp(dh / (t * 0.022) + 0.5, 0.0, 1.0));
    if (res <= 0.0) { break; }
    t *= 1.13; t += texel * 0.5;
  }
  return res;
}
fn ao(uv: vec2f, h: f32, taps: i32) -> f32 {
  var occ = 0.0;
  for (var k = 0; k < taps; k++) {
    let a = f32(k) * 6.283185 / f32(taps) + 0.3;
    let r = F.grid.z * (3.0 + f32(k % 3) * 6.0) / F.grid.y;
    let q = uv + vec2f(cos(a), sin(a)) * r;
    occ += clamp((bed(q) - h) / (r * F.grid.y * 0.6), 0.0, 1.0);
  }
  return 1.0 - occ / f32(max(taps, 1)) * 0.85;
}
@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) g: vec3u) {
  let LM = u32(F.qual.x);
  if (g.x >= LM || g.y >= LM) { return; }
  let uv = (vec2f(g.xy) + 0.5) / f32(LM);
  let h = bed(uv);
  let texel = F.grid.y / f32(LM);
  Lt[g.y * LM + g.x] = vec2f(shadow(uv, h, i32(F.qual.y), texel), ao(uv, h, i32(F.qual.z)));
}
`,jn=`
${qe}
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) wp: vec3f, @location(2) d: f32 };
@vertex fn vs(@builtin(vertex_index) vi: u32) -> VO {
  let M = u32(F.mesh.x);
  let ix = vi % M; let iy = vi / M;
  let uv = vec2f(f32(ix), f32(iy)) / f32(M - 1u);
  let b = bed(uv);
  let d = bil4W(uv).x;
  // Dry cells push the 'water surface' below ground so the terrain hides it
  let h = select(b - 0.25, b + d, d > 0.004);
  let p = world(uv, h);
  return VO(F.viewProj * vec4f(p, 1.0), uv, p, d);
}
fn ripples(p: vec2f, vel: vec2f, t: f32) -> vec2f {
  // Two-phase flow map: noise advected along the velocity, two layers cross-fading to hide stretching
  let ph0 = fract(t * 0.25); let ph1 = fract(t * 0.25 + 0.5);
  let w0 = 1.0 - abs(ph0 * 2.0 - 1.0);
  let o0 = vel * ph0 * 6.0; let o1 = vel * ph1 * 6.0;
  let e = 0.08;
  var g = vec2f(0.0);
  let layers = select(1, 2, F.qual.w > 0.5);
  for (var k = 0; k < layers; k++) {
    // cheap mode: one layer drifting at a constant rate (no phase reset to hide)
    let o = select(select(o1, o0, k == 0), vec2f(t * 0.4, t * 0.23), layers == 1);
    let wt = select(select(1.0 - w0, w0, k == 0), 1.0, layers == 1);
    let q = p - o;
    let a = fbm3(q * 0.9) + 0.5 * fbm3(q * 2.7);
    let ax = fbm3((q + vec2f(e, 0.0)) * 0.9) + 0.5 * fbm3((q + vec2f(e, 0.0)) * 2.7);
    let ay = fbm3((q + vec2f(0.0, e)) * 0.9) + 0.5 * fbm3((q + vec2f(0.0, e)) * 2.7);
    g += vec2f(ax - a, ay - a) / e * wt;
  }
  return g;
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  if (v.d <= 0.004 || F.sunCol.w < 0.5) { discard; }
  if (v.uv.y > F.view.y) { discard; }
  let w = bil4W(v.uv);
  let d = max(w.x, 0.0);
  let s = bil4S(v.uv);
  let e = 1.0 / F.grid.x; let dx = F.grid.z;
  let eta = d + bed(v.uv);
  let ex = (bil4W(v.uv + vec2f(e, 0.0)).x + bed(v.uv + vec2f(e, 0.0))) - (bil4W(v.uv - vec2f(e, 0.0)).x + bed(v.uv - vec2f(e, 0.0)));
  let ey = (bil4W(v.uv + vec2f(0.0, e)).x + bed(v.uv + vec2f(0.0, e))) - (bil4W(v.uv - vec2f(0.0, e)).x + bed(v.uv - vec2f(0.0, e)));
  let vel = select(vec2f(0.0), w.yz / max(d, 1e-3), d > 0.01);
  let sp = length(vel);
  let wp = v.uv * F.grid.y;
  let rg = ripples(wp * 0.35, vel * 0.35, F.cam.w) * (0.08 + min(sp, 3.0) * 0.12);
  var n = normalize(vec3f(-ex * F.sun.w / (2.0 * dx) - rg.x, 1.0, ey * F.sun.w / (2.0 * dx) + rg.y));
  let vdir = normalize(F.cam.xyz - v.wp);
  let L = normalize(F.sun.xyz);
  // Fresnel reflection
  let cosv = max(dot(n, vdir), 0.0);
  let fres = 0.02 + 0.98 * pow(1.0 - cosv, 5.0);
  let refl = sky(reflect(-vdir, n));
  let hv = normalize(L + vdir);
  let spec = pow(max(dot(n, hv), 0.0), 380.0) * 6.0 + pow(max(dot(n, hv), 0.0), 40.0) * 0.12;
  // Turbidity: suspended concentration (suspended thickness / depth)
  let conc = clamp((s.x + s.y) / max(d, 0.02) * 6.0, 0.0, 1.0);
  // Clear water: turquoise in the shallows deepening to blue; muddy water: warm ochre
  let clear = mix(vec3f(0.02, 0.2, 0.2), vec3f(0.01, 0.08, 0.2), smoothstep(0.8, 6.0, d));
  let muddy = vec3f(0.5, 0.33, 0.15);
  let body = mix(clear, muddy, conc);
  let scatter = body * (F.sunCol.rgb * max(L.y, 0.0) * 0.9 + F.skyTop.rgb * 0.45);
  // Transmittance: clear water stays see-through over the first metre or so (the bed below is tinted in TERRAIN);
  // muddy water turns opaque quickly
  let absorb = mix(0.55, 6.0, conc);
  let trans = exp(-d * absorb);
  // Foam: supercritical flow (Froude > 1), steep surface (falls), shoreline
  let fr = sp / sqrt(9.81 * max(d, 0.01));
  let steep = length(vec2f(ex, ey)) / (2.0 * dx);
  let fnoise = fbm3(wp * 1.2 - vel * F.cam.w * 0.8);
  let foam = clamp(smoothstep(0.9, 1.8, fr) * 0.8 + smoothstep(0.08, 0.3, steep) + smoothstep(0.05, 0.0, d) * 0.4, 0.0, 1.0) * smoothstep(0.35, 0.75, fnoise + 0.25);
  var col = scatter * (1.0 - trans) + refl * fres + F.sunCol.rgb * spec;
  col = mix(col, vec3f(0.95, 0.96, 0.95) * (F.sunCol.rgb * max(L.y, 0.2) * 0.9 + F.skyTop.rgb * 0.5), foam);
  // Fade the water when an overlay is on, so the bed shows
  let ov = select(1.0, 0.45, F.view.x > 0.5);
  let alpha = clamp((1.0 - trans * (1.0 - fres)) * ov + foam * 0.6, 0.0, 1.0);
  return vec4f(fog(col, v.wp) * alpha, alpha);
}
`,Un=`
${qe}
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f, @location(1) z: f32, @location(2) wp: vec3f, @location(3) face: f32 };
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) wi: u32) -> VO {
  let M = u32(F.mesh.x);
  let seg = vi / 2u; let top = vi % 2u;
  let t = f32(seg) / f32(M - 1u);
  let cut = F.view.y;
  var uv: vec2f;
  if (wi == 0u) { uv = vec2f(t, 0.0); }
  else if (wi == 1u) { uv = vec2f(t, min(cut, 1.0)); }
  else if (wi == 2u) { uv = vec2f(0.0, t * min(cut, 1.0)); }
  else { uv = vec2f(1.0, t * min(cut, 1.0)); }
  let b = bed(uv);
  let d = bil4W(uv).x;
  let surf = max(b, b + d);
  let z = select(F.mesh.y, surf, top == 1u);
  let p = world(uv, z);
  return VO(F.viewProj * vec4f(p, 1.0), uv, z, p, f32(wi));
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  let t = bil4T(v.uv);
  let w = bil4W(v.uv);
  let r = t.x; let c = r + t.y; let b = c + t.z;
  var col: vec3f;
  if (v.z <= r) { col = strata(v.z, v.uv * 0.3 + vec2f(v.z * 0.01, 0.0)); }
  else if (v.z <= c) { col = mix(vec3f(0.45, 0.42, 0.38), vec3f(0.6, 0.56, 0.5), vnoise(v.uv * 3000.0 + v.z * 30.0)); }
  else if (v.z <= b) { col = mix(vec3f(0.78, 0.68, 0.5), vec3f(0.7, 0.6, 0.44), vnoise(vec2f(v.uv.x * 900.0, v.z * 40.0))); }
  else {
    // Water body in the section, like the glass side of an aquarium: lighter just under the surface, deeper teal below
    let s = bil4S(v.uv);
    let conc = clamp((s.x + s.y) / max(w.x, 0.02) * 6.0, 0.0, 1.0);
    let k = clamp((b + w.x - v.z) / max(w.x, 0.1), 0.0, 1.0);
    col = mix(mix(vec3f(0.1, 0.42, 0.5), vec3f(0.02, 0.13, 0.26), k), vec3f(0.5, 0.33, 0.15), conc) * 1.2;
  }
  // Face normals: 0 south (+z), 1 north / section (−z), 2 west (−x), 3 east (+x)
  var NW = array<vec3f, 4>(vec3f(0.0, 0.0, 1.0), vec3f(0.0, 0.0, -1.0), vec3f(-1.0, 0.0, 0.0), vec3f(1.0, 0.0, 0.0));
  let n = NW[u32(v.face)];
  let ndl = max(dot(n, normalize(F.sun.xyz)), 0.0);
  var outc = col * (F.sunCol.rgb * ndl * 0.8 + studio(n) * 0.42 + F.skyTop.rgb * 0.12);
  let mpu = F.grid.y / F.sun.w; // block metres per unit of L, for screen-stable line widths
  // A crisp edge where the land or water surface meets the wall: a fine highlight (bevel) and, for water, a meniscus line
  let top = max(b, b + w.x);
  let edge = 1.0 - smoothstep(0.0, 0.0011 * mpu, top - v.z);
  outc *= 1.0 + 0.3 * edge;
  if (w.x > 0.004 && v.z > b) { outc += vec3f(0.55, 0.7, 0.75) * edge * 0.6; }
  // Contact shadow where the block sits on the plinth
  outc *= 1.0 - 0.35 * exp(-(v.z - F.mesh.y) / (0.005 * mpu));
  return vec4f(fog(outc, v.wp), 1.0);
}
`,_n=`
${qe}
@group(0) @binding(4) var<storage, read_write> Pt: array<vec4f>;
fn rnd(i: u32, s: f32) -> f32 { return hash2(vec2f(f32(i) * 0.137 + s, s * 1.31 + f32(i) * 0.011)); }
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= arrayLength(&Pt)) { return; }
  var p = Pt[i];
  let dt = 1.0 / 60.0;
  if (p.w < 0.5) {
    // Rain: falls from above, respawns at a random spot after landing
    p.z -= dt;
    if (p.z <= 0.0) { p = vec4f(rnd(i, F.cam.w), rnd(i, F.cam.w + 3.1), 1.0, 0.0); }
  } else {
    // Dye: drifts with the flow; respawns near the release point when it leaves the water or ages out
    let w = bil4W(p.xy);
    if (w.x > 0.01) { p.x += w.y / w.x * dt * 6.0 / F.grid.y; p.y += w.z / w.x * dt * 6.0 / F.grid.y; }
    p.z -= dt * 0.12;
    if (p.z <= 0.0 || w.x <= 0.01 || p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) {
      p = vec4f(F.size.z + (rnd(i, F.cam.w) - 0.5) * 0.02, F.size.w + (rnd(i, F.cam.w + 1.7) - 0.5) * 0.02, 0.7 + rnd(i, 2.0) * 0.3, 1.0);
    }
  }
  Pt[i] = p;
}
`,Gn=`
${qe}
@group(0) @binding(4) var<storage, read> Pt: array<vec4f>;
struct VO { @builtin(position) pos: vec4f, @location(0) k: f32, @location(1) a: f32, @location(2) q: vec2f };
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO {
  let p = Pt[ii];
  let corner = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, -1.0), vec2f(1.0, 1.0), vec2f(-1.0, 1.0))[vi];
  var wp: vec3f; var size: vec2f;
  if (p.w < 0.5) {
    // Rain streak: a thin vertical strip falling from p.z × height above ground
    let g = bed(p.xy);
    wp = world(p.xy, g) + vec3f(0.0, p.z * F.grid.y * 0.25, 0.0);
    size = vec2f(F.grid.y * 0.0006, F.grid.y * 0.012);
    let right = normalize(cross(vec3f(0.0, 1.0, 0.0), F.cam.xyz - wp));
    let pos = wp + right * corner.x * size.x + vec3f(0.0, corner.y * size.y, 0.0);
    return VO(F.viewProj * vec4f(pos, 1.0), 0.0, F.mesh.z * 0.35, corner);
  }
  let w = bil4W(p.xy);
  wp = world(p.xy, bed(p.xy) + w.x) + vec3f(0.0, 0.05, 0.0);
  let s = F.grid.y * 0.0022;
  let pos = wp + vec3f(corner.x * s, 0.0, corner.y * s);
  return VO(F.viewProj * vec4f(pos, 1.0), 1.0, p.z * F.mesh.w, corner);
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  if (v.k < 0.5) {
    let a = v.a * (1.0 - abs(v.q.x)) * (1.0 - abs(v.q.y));
    return vec4f(vec3f(0.75, 0.8, 0.88) * a, a);
  }
  let r = length(v.q);
  if (r > 1.0) { discard; }
  let a = v.a * (1.0 - r * r);
  return vec4f(vec3f(1.0, 0.18, 0.55) * 1.6 * a, a);
}
`,Dn=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var<uniform> E: array<vec4f, 2>; // [exposure, vignette, bloom, time], [saturation, contrast, tone (0 AgX, 1 ACES), vibrance]
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];
  return VO(vec4f(p, 0.0, 1.0), vec2f(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5));
}
fn aces(x: vec3f) -> vec3f {
  let a = 2.51; let b = 0.03; let c = 2.43; let d = 0.59; let e = 0.14;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), vec3f(0.0), vec3f(1.0));
}
// AgX (Troy Sobotka; polynomial fit by Benjamin Wrensch): keeps hue and handles bright saturated colours better than the ACES fit
fn agxCurve(x: vec3f) -> vec3f {
  let x2 = x * x; let x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
fn agx(c: vec3f, sat: f32, power: f32) -> vec3f {
  let inM = mat3x3f(vec3f(0.842479062253094, 0.0423282422610123, 0.0423756549057051), vec3f(0.0784335999999992, 0.878468636469772, 0.0784336), vec3f(0.0792237451477643, 0.0791661274605434, 0.879142973793104));
  let outM = mat3x3f(vec3f(1.19687900512017, -0.0528968517574562, -0.0529716355144438), vec3f(-0.0980208811401368, 1.15190312990417, -0.0980434501171241), vec3f(-0.0990297440797205, -0.0989611768448433, 1.15107367264116));
  var v = inM * max(c, vec3f(1e-10));
  v = clamp(log2(v), vec3f(-12.47393), vec3f(4.026069));
  v = agxCurve((v + 12.47393) / 16.499999);
  // "Punchy"-style look: power (contrast) and saturation in the AgX display space
  v = pow(max(v, vec3f(0.0)), vec3f(power));
  let l = dot(v, vec3f(0.2126, 0.7152, 0.0722));
  v = l + sat * (v - l);
  return pow(max(outM * v, vec3f(0.0)), vec3f(2.2));
}
fn lum(c: vec3f) -> f32 { return dot(c, vec3f(0.2126, 0.7152, 0.0722)); }
@fragment fn fs(v: VO) -> @location(0) vec4f {
  // Same resolution as the scene: exact texel loads (no resampling here; scaling and sharpening happen in OUTPUT)
  let dim = vec2i(textureDimensions(src));
  let px = vec2i(v.pos.xy);
  var c = textureLoad(src, px, 0).rgb;
  // Bloom, kept tight and faint so it never softens edges: only true highlights (> 1.3) spill, 4 px ring
  var glow = vec3f(0.0);
  for (var k = 0; k < 8; k++) {
    let a = f32(k) * 0.785398;
    let o = vec2i(vec2f(cos(a), sin(a)) * 4.0);
    glow += max(textureLoad(src, clamp(px + o, vec2i(0), dim - 1), 0).rgb - 1.3, vec3f(0.0));
  }
  c += glow / 8.0 * E[0].z;
  let G = E[1];
  if (G.z > 0.5) { c = aces(c * E[0].x); } else { c = agx(c * E[0].x, G.x, G.y); }
  // Vibrance: lift the saturation of muted colours more than already vivid ones
  let mx = max(c.r, max(c.g, c.b)); let mn = min(c.r, min(c.g, c.b));
  let satNow = (mx - mn) / max(mx, 1e-4);
  c = max(mix(vec3f(lum(c)), c, 1.0 + G.w * (1.0 - satNow)), vec3f(0.0));
  // Grade: slightly cool shadows, slightly warm highlights
  let l = lum(c);
  c += vec3f(0.014, 0.006, -0.01) * smoothstep(0.45, 0.95, l) + vec3f(-0.006, 0.0, 0.01) * (1.0 - smoothstep(0.0, 0.3, l));
  let d = v.uv - 0.5;
  c *= 1.0 - E[0].y * smoothstep(0.25, 0.9, dot(d, d) * 2.2);
  c = pow(clamp(c, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  return vec4f(c, 1.0);
}
`,Vn=`
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;
@group(0) @binding(2) var<uniform> U: array<vec4f, 2>; // [cas strength 0..1, grain, time, -], [canvas w, canvas h, -, -]
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VO {
  let p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0))[i];
  return VO(vec4f(p, 0.0, 1.0), vec2f(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5));
}
fn tap(uv: vec2f) -> vec3f { return textureSampleLevel(src, smp, uv, 0.0).rgb; }
// Catmull-Rom bicubic with 9 bilinear taps (the weights of the middle two texels are folded into one filtered tap)
fn bicubic(uv: vec2f, dim: vec2f) -> vec3f {
  let sp = uv * dim;
  let t1 = floor(sp - 0.5) + 0.5;
  let f = sp - t1;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  let t0 = (t1 - 1.0) / dim; let t3 = (t1 + 2.0) / dim; let t12 = (t1 + w2 / w12) / dim;
  var c = vec3f(0.0);
  c += (tap(vec2f(t0.x, t0.y)) * w0.x + tap(vec2f(t12.x, t0.y)) * w12.x + tap(vec2f(t3.x, t0.y)) * w3.x) * w0.y;
  c += (tap(vec2f(t0.x, t12.y)) * w0.x + tap(vec2f(t12.x, t12.y)) * w12.x + tap(vec2f(t3.x, t12.y)) * w3.x) * w12.y;
  c += (tap(vec2f(t0.x, t3.y)) * w0.x + tap(vec2f(t12.x, t3.y)) * w12.x + tap(vec2f(t3.x, t3.y)) * w3.x) * w3.y;
  return max(c, vec3f(0.0));
}
@fragment fn fs(v: VO) -> @location(0) vec4f {
  let sdim = vec2f(textureDimensions(src));
  let odim = U[1].xy;
  let native = all(abs(sdim - odim) < vec2f(0.5));
  var c: vec3f; var n: vec3f; var s: vec3f; var w: vec3f; var e: vec3f;
  if (native) {
    let px = vec2i(v.pos.xy); let mx = vec2i(sdim) - 1;
    c = textureLoad(src, px, 0).rgb;
    n = textureLoad(src, clamp(px + vec2i(0, -1), vec2i(0), mx), 0).rgb;
    s = textureLoad(src, clamp(px + vec2i(0, 1), vec2i(0), mx), 0).rgb;
    w = textureLoad(src, clamp(px + vec2i(-1, 0), vec2i(0), mx), 0).rgb;
    e = textureLoad(src, clamp(px + vec2i(1, 0), vec2i(0), mx), 0).rgb;
  } else {
    let uv = v.pos.xy / odim;
    let o = 1.0 / odim;
    c = bicubic(uv, sdim);
    n = tap(uv + vec2f(0.0, -o.y)); s = tap(uv + vec2f(0.0, o.y));
    w = tap(uv + vec2f(-o.x, 0.0)); e = tap(uv + vec2f(o.x, 0.0));
  }
  var outc = c;
  let k = U[0].x;
  if (k > 0.001) {
    let mn = min(c, min(min(n, s), min(w, e)));
    let mx = max(c, max(max(n, s), max(w, e)));
    let amp = sqrt(clamp(min(mn, 1.0 - mx) / max(mx, vec3f(1e-4)), vec3f(0.0), vec3f(1.0)));
    // AMD range: peak −1/8 (k = 0) … −1/5 (k = 1); keeps 1 + 4·wt ≥ 0.2
    let wt = amp * (-1.0 / mix(8.0, 5.0, k));
    outc = clamp((c + (n + s + w + e) * wt) / (1.0 + 4.0 * wt), vec3f(0.0), vec3f(1.0));
  }
  // Optional film grain (off by default: it reads as softness)
  if (U[0].y > 0.0) {
    let gr = fract(sin(dot(v.pos.xy + U[0].z, vec2f(12.9898, 78.233))) * 43758.5453) - 0.5;
    outc += gr * U[0].y;
  }
  return vec4f(outc, 1.0);
}
`,vt="rgba16float",xt=1024,Hn=new Dt().set(1,0,0,0,0,1,0,0,0,0,-.5,.5,0,0,0,1),Ot={dprMax:3,scale:1,samples:4,mesh:1024,light:1024,shadowSteps:40,aoTaps:8,lightEvery:2,detail:1,water:1};function Wn(e,o,{meshMax:i=1024,particles:c=24e3,present:m="canvas"}={}){const p=m==="copy",b=p?o.getContext("2d"):o.getContext("webgpu"),f=p?"rgba8unorm":navigator.gpu.getPreferredCanvasFormat();p||b.configure({device:e,format:f,alphaMode:"opaque"});let y=null,x=null,d=0,k=!1;const g={...Ot,mesh:Math.min(Ot.mesh,i)},l=new nn(Ht,1,1,2e4),t=new an(l,o);t.enableDamping=!0,t.dampingFactor=.07,t.maxPolarAngle=Math.PI*.47;let S=0;t.addEventListener("change",()=>S=performance.now());let P=0;t.addEventListener("start",()=>{P=performance.now(),ue=null});const O=e.createBuffer({size:Bt*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),U=new Float32Array(Bt),B=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),Q=e.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),K=e.createBuffer({size:xt*xt*8,usage:GPUBufferUsage.STORAGE}),L=e.createBuffer({size:c*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});{const h=new Float32Array(c*4);for(let v=0;v<c;v++)h[v*4]=Math.random(),h[v*4+1]=Math.random(),h[v*4+2]=Math.random(),h[v*4+3]=v<c*.7?0:1;e.queue.writeBuffer(L,0,h)}const H={},A=h=>H[h]??=e.createShaderModule({code:h}),C=(h=!0)=>({format:"depth32float",depthWriteEnabled:h,depthCompare:"greater"}),N={color:{srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}},E={};function Y(h){if(E[h])return E[h];const v=(F,{topology:T="triangle-list",depth:I=!0,depthWrite:ne=!0,blended:R=!1}={})=>{const oe=A(F);return e.createRenderPipeline({layout:"auto",vertex:{module:oe,entryPoint:"vs"},fragment:{module:oe,entryPoint:"fs",targets:[{format:vt,...R?{blend:N}:{}}]},primitive:{topology:T,cullMode:"none"},depthStencil:I?C(ne):{format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"},multisample:{count:h}})};return E[h]={sky:v(Pn,{depthWrite:!1,depth:!1}),table:v(En),plate:v(Rn),terrain:v(Bn),walls:v(Un,{topology:"triangle-strip"}),water:v(jn,{blended:!0,depthWrite:!1}),parts:v(Gn,{blended:!0,depthWrite:!1})}}let _=Y(g.samples);const j=e.createComputePipeline({layout:"auto",compute:{module:A(_n),entryPoint:"main"}}),he=e.createComputePipeline({layout:"auto",compute:{module:A(On),entryPoint:"main"}}),be=A(Dn),Le=e.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),ve=e.createSampler({magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:16,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),xe=(()=>{const h=Ln("dark",1024),v=[h.width,h.height],F=Math.floor(Math.log2(Math.max(...v)))+1,T="rgba8unorm-srgb",I=e.createTexture({size:v,format:T,mipLevelCount:F,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});e.queue.copyExternalImageToTexture({source:h},{texture:I,premultipliedAlpha:!0},v);const ne=A($n),R=e.createRenderPipeline({layout:"auto",vertex:{module:ne,entryPoint:"vs"},fragment:{module:ne,entryPoint:"fs",targets:[{format:T}]},primitive:{topology:"triangle-list"}}),oe=e.createCommandEncoder();for(let ke=1;ke<F;ke++){const me=e.createBindGroup({layout:R.getBindGroupLayout(0),entries:[{binding:0,resource:I.createView({baseMipLevel:ke-1,mipLevelCount:1})},{binding:1,resource:Le}]}),_e=oe.beginRenderPass({colorAttachments:[{view:I.createView({baseMipLevel:ke,mipLevelCount:1}),loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});_e.setPipeline(R),_e.setBindGroup(0,me),_e.draw(3),_e.end()}return e.queue.submit([oe.finish()]),I})(),Me="rgba8unorm",De=e.createRenderPipeline({layout:"auto",vertex:{module:be,entryPoint:"vs"},fragment:{module:be,entryPoint:"fs",targets:[{format:Me}]},primitive:{topology:"triangle-list"}}),Ve=A(Vn),G=e.createRenderPipeline({layout:"auto",vertex:{module:Ve,entryPoint:"vs"},fragment:{module:Ve,entryPoint:"fs",targets:[{format:f}]},primitive:{topology:"triangle-list"}});let W=0,re=null,se=0;function we(h){if(h===W)return;W=h,re?.destroy();const v=new Uint32Array((W-1)*(W-1)*6);let F=0;for(let T=0;T<W-1;T++)for(let I=0;I<W-1;I++){const ne=T*W+I,R=ne+1,oe=ne+W,ke=oe+1;v[F++]=ne,v[F++]=oe,v[F++]=R,v[F++]=R,v[F++]=oe,v[F++]=ke}se=F,re=e.createBuffer({size:v.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST}),e.queue.writeBuffer(re,0,v)}let ce=null,ee=null;function Ae(h){ce=h;const v=T=>({buffer:T}),F=(T,I=[])=>e.createBindGroup({layout:T.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)},{binding:1,resource:v(h.T)},{binding:2,resource:v(h.W)},{binding:3,resource:v(h.S)},...I]});ee={sky:e.createBindGroup({layout:_.sky.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)}]}),table:e.createBindGroup({layout:_.table.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)}]}),plate:e.createBindGroup({layout:_.plate.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)},{binding:6,resource:xe.createView()},{binding:7,resource:ve}]}),terrain:F(_.terrain,[{binding:5,resource:v(K)}]),walls:F(_.walls),water:F(_.water),parts:e.createBindGroup({layout:_.parts.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)},{binding:1,resource:v(h.T)},{binding:2,resource:v(h.W)},{binding:4,resource:v(L)}]}),partCS:e.createBindGroup({layout:j.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)},{binding:2,resource:v(h.W)},{binding:4,resource:v(L)}]}),light:e.createBindGroup({layout:he.getBindGroupLayout(0),entries:[{binding:0,resource:v(O)},{binding:1,resource:v(h.T)},{binding:5,resource:v(K)}]})},u=""}let ge=0,ye=0;try{new ResizeObserver(h=>{const v=h[0],F=v.devicePixelContentBoxSize?.[0];F&&(ge=F.inlineSize,ye=F.blockSize)}).observe(o,{box:"device-pixel-content-box"})}catch{}function D(){const h=window.devicePixelRatio||1,v=ge||Math.round(o.clientWidth*h),F=ye||Math.round(o.clientHeight*h),T=Math.min(1,g.dprMax/h);return[Math.max(2,Math.round(v*T)),Math.max(2,Math.round(F*T))]}let pe=0,fe=0,ze=0,He=0,Se=0,Je=null,We=null,Oe=null,Ne=null,je=null,Ie=null;function Ze(){const h=Math.min(window.devicePixelRatio||1,g.dprMax),[v,F]=D(),T=Math.max(2,Math.round(v*g.scale)),I=Math.max(2,Math.round(F*g.scale));if(v===pe&&F===fe&&T===ze&&I===He&&Se===g.samples)return;(v!==pe||F!==fe)&&(o.width=v,o.height=F),pe=v,fe=F,ze=T,He=I,Se!==g.samples&&(Se=g.samples,_=Y(Se),ce=null);for(const oe of[Je,We,Oe,Ne])oe?.destroy();const ne=Se>1;Oe=e.createTexture({size:[T,I],format:vt,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),Je=ne?e.createTexture({size:[T,I],format:vt,sampleCount:Se,usage:GPUTextureUsage.RENDER_ATTACHMENT}):null,We=e.createTexture({size:[T,I],format:"depth32float",sampleCount:Se,usage:GPUTextureUsage.RENDER_ATTACHMENT}),p&&(y?.destroy(),x?.destroy(),y=e.createTexture({size:[v,F],format:f,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.COPY_SRC}),d=Math.ceil(v*4/256)*256,x=e.createBuffer({size:d*F,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})),Ne=e.createTexture({size:[T,I],format:Me,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),je=e.createBindGroup({layout:De.getBindGroupLayout(0),entries:[{binding:0,resource:Oe.createView()},{binding:1,resource:{buffer:B}}]}),Ie=e.createBindGroup({layout:G.getBindGroupLayout(0),entries:[{binding:0,resource:Ne.createView()},{binding:1,resource:Le},{binding:2,resource:{buffer:Q}}]});const R=2*Pe*h;l.aspect=(v+R)/F,Pe>0?l.setViewOffset(v+R,F,R,0,v,F):l.clearViewOffset(),l.updateProjectionMatrix()}let Pe=0;function et(h){Pe=h,pe=0,Ze()}function pt(h){Object.assign(g,h),g.mesh=Math.min(g.mesh,i),g.light=Math.min(g.light,xt),pe=0,u=""}const q={sunAz:2.4,sunEl:.42,sunColor:[1,.85,.66],sunPower:3.6,skyTop:[.1,.27,.62],skyHor:[.5,.66,.86],fog:6e-5,cloud:.5,exposure:1.25,vignette:.12,grain:0,bloom:.3,cas:.5,sat:1.2,contrast:1.12,vibrance:.3,tone:0,exag:2,overlay:0,cut:1.01,showWater:1,baseY:-12,blockTop:40,plateYaw:0,plate:1,rain:0,dye:0,dyeAt:[-1,-1],highlight:-1,detail:1,vegScale:1,palette:0};let a=0,s=0;function r(h){const v=Math.min(h.L/1e3,Math.max(h.L*2e-5,.4*ie)),F=Math.max(h.L*6,l.position.distanceTo(t.target)*4);(Math.abs(l.near-v)>v*.05||l.far!==F)&&(l.near=v,l.far=F,l.updateProjectionMatrix()),l.updateMatrixWorld();const T=new Dt().multiplyMatrices(Hn,l.projectionMatrix).multiply(l.matrixWorldInverse),I=T.clone().invert();U.set(T.elements,0),U.set(I.elements,16);const ne=l.position,R=[Math.cos(q.sunEl)*Math.sin(q.sunAz),Math.sin(q.sunEl),Math.cos(q.sunEl)*Math.cos(q.sunAz)],oe=q.sunColor.map(ke=>ke*q.sunPower);U.set([ne.x,ne.y,ne.z,a,...R,q.exag,h.N,h.L,h.dx,h.params.sea??-1e4,q.overlay,q.cut,h.params.hardLo??-1e4,h.params.hardHi??-1e4,...q.skyTop,q.exposure,...q.skyHor,q.fog,...oe,q.showWater,W,q.baseY,q.rain,q.dye,ze,He,q.highlight,q.dyeAt[1],q.cloud,q.detail*g.detail,q.vegScale,q.palette,s,g.shadowSteps,g.aoTaps,g.water,q.blockTop*q.exag,q.plateYaw,q.plate,0],32),q.dye>0&&(U[66]=q.dyeAt[0]),e.queue.writeBuffer(O,0,U),e.queue.writeBuffer(B,0,new Float32Array([q.exposure,q.vignette,q.bloom,a,q.sat,q.contrast,q.tone,q.vibrance])),e.queue.writeBuffer(Q,0,new Float32Array([q.cas,q.grain,a%100,0,pe,fe,0,0]))}let u="",M=0,w=-1;function V(h){const v=[q.sunAz,q.sunEl,q.exag,s,g.shadowSteps,g.aoTaps,h.N,h.L].join(),F=h.steps();return M++,v!==u?(u=v,w=F,M=0,!0):F!==w&&M>=g.lightEvery?(w=F,M=0,!0):!1}const Z=()=>u="";let $=null,J=null,ie=1e9;function te(){if(!$)return;const h=$.L;t.minDistance=.04*h,t.maxDistance=Math.max(3.2*h,(ae||0)*1.6)}let ae=0;function X(h){const v=$;if($=h,v&&Math.abs(v.L-h.L)>1e-6*h.L){const F=h.L/v.L;l.position.multiplyScalar(F),t.target.multiplyScalar(F),ue=null}te()}const le=h=>J=h;function Ee(h,{animate:v=!0,dur:F=1.6}={}){if(!$)return null;const T=An($,h,{aspect:o.clientWidth/Math.max(1,o.clientHeight)||16/9});return ae=T.distance,te(),v?Lt(T.pos,T.target,F):Ft(T.pos,T.target),T}function Ce(){if(!$)return;const h=$.L,v=t.target;v.y=Math.max(v.y,$.ty),v.x=Math.max(-.95*h,Math.min(.95*h,v.x)),v.z=Math.max(-.8*h,Math.min(.88*h,v.z));const F=l.position,T=qn($,J,[F.x,F.y,F.z]);F.y<T.minY&&(F.y=T.minY),ie=Math.max(T.near,F.y-T.minY+.012*h)}function Ue(h,v){Ze(),a+=v,t.update(),Ce(),we(Math.min(h.N,g.mesh)),s=Math.min(h.N,g.light);const F=h.current();(!ce||F.T!==ce.T||F.W!==ce.W)&&Ae(F),r(h);const T=e.createCommandEncoder(),I=V(h);if(I||q.rain>0||q.dye>0){const me=T.beginComputePass();I&&(me.setPipeline(he),me.setBindGroup(0,ee.light),me.dispatchWorkgroups(Math.ceil(s/8),Math.ceil(s/8))),(q.rain>0||q.dye>0)&&(me.setPipeline(j),me.setBindGroup(0,ee.partCS),me.dispatchWorkgroups(Math.ceil(c/64))),me.end()}const ne=Se>1,R=T.beginRenderPass({colorAttachments:[ne?{view:Je.createView(),resolveTarget:Oe.createView(),loadOp:"clear",storeOp:"discard",clearValue:{r:0,g:0,b:0,a:1}}:{view:Oe.createView(),loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}],depthStencilAttachment:{view:We.createView(),depthLoadOp:"clear",depthStoreOp:"discard",depthClearValue:0}});R.setPipeline(_.sky),R.setBindGroup(0,ee.sky),R.draw(3),R.setPipeline(_.table),R.setBindGroup(0,ee.table),R.draw(36,10),R.setPipeline(_.plate),R.setBindGroup(0,ee.plate),R.draw(36,2),R.setPipeline(_.terrain),R.setBindGroup(0,ee.terrain),R.setIndexBuffer(re,"uint32"),R.drawIndexed(se),R.setPipeline(_.walls),R.setBindGroup(0,ee.walls);for(let me=0;me<4;me++)R.draw(W*2,1,0,me);if(R.setPipeline(_.water),R.setBindGroup(0,ee.water),R.setIndexBuffer(re,"uint32"),R.drawIndexed(se),(q.rain>0||q.dye>0)&&(R.setPipeline(_.parts),R.setBindGroup(0,ee.parts),R.draw(6,c)),R.end(),p&&k){e.queue.submit([T.finish()]);return}const oe=T.beginRenderPass({colorAttachments:[{view:Ne.createView(),loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});oe.setPipeline(De),oe.setBindGroup(0,je),oe.draw(3),oe.end();const ke=T.beginRenderPass({colorAttachments:[{view:(p?y:b.getCurrentTexture()).createView(),loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]});if(ke.setPipeline(G),ke.setBindGroup(0,Ie),ke.draw(3),ke.end(),p&&T.copyTextureToBuffer({texture:y},{buffer:x,bytesPerRow:d},[pe,fe]),e.queue.submit([T.finish()]),p){k=!0;const me=pe,_e=fe;x.mapAsync(GPUMapMode.READ).then(()=>{const Jt=new Uint8Array(x.getMappedRange()),St=new ImageData(me,_e);for(let tt=0;tt<_e;tt++)St.data.set(Jt.subarray(tt*d,tt*d+me*4),tt*me*4);x.unmap(),b.putImageData(St,0,0),k=!1})}}const Yt=(h,v,F,T)=>new mt((v-.5)*h.L,T*q.exag,(.5-F)*h.L),Xt=h=>{const v=h.clone().project(l);return{x:(v.x*.5+.5)*o.clientWidth,y:(-v.y*.5+.5)*o.clientHeight,behind:v.z>1}};let ue=null;const zt=h=>({r:h.length(),az:Math.atan2(h.x,h.z),el:Math.asin(Math.max(-1,Math.min(1,h.y/(h.length()||1))))});function Lt(h,v,F=2.4){const T=t.target.clone(),I=new mt(...v),ne=zt(l.position.clone().sub(T)),R=zt(new mt(...h).sub(I));let oe=R.az-ne.az;oe-=Math.round(oe/(2*Math.PI))*2*Math.PI,ue={t0:T,t1:I,s0:ne,s1:{...R,az:ne.az+oe},k:0,dur:F}}function Ft(h,v){ue=null,l.position.set(...h),t.target.set(...v),t.update(),S=performance.now()}function Qt(h){if(!ue)return;ue.k=Math.min(1,ue.k+h/ue.dur);const v=ue.k<.5?4*ue.k**3:1-(-2*ue.k+2)**3/2,{s0:F,s1:T}=ue;t.target.lerpVectors(ue.t0,ue.t1,v);const I=Math.exp(Math.log(Math.max(F.r,1e-6))*(1-v)+Math.log(Math.max(T.r,1e-6))*v),ne=F.az+(T.az-F.az)*v,R=F.el+(T.el-F.el)*v;l.position.set(Math.sin(ne)*Math.cos(R)*I,Math.sin(R)*I,Math.cos(ne)*Math.cos(R)*I).add(t.target),S=performance.now(),ue.k>=1&&(ue=null)}return{camera:l,controls:t,look:q,render:Ue,fly:Lt,jump:Ft,tick:Qt,setScene:X,setHeights:le,frameModel:Ee,userMovedSince:h=>P>h,project:Xt,worldOf:Yt,setShift:et,setQuality:pt,invalidateLight:Z,moving:()=>!!ue||performance.now()-S<400,sizeChanged:()=>{const[h,v]=D();return h!==pe||v!==fe},quality:()=>({...g,internal:[ze,He],canvas:[pe,fe]}),flying:()=>!!ue,size:()=>[o.clientWidth,o.clientHeight]}}const dt="/river/dem";let gt=null;async function Mt(){return gt||(gt=await(await fetch(`${dt}/manifest.json`)).json()),gt}async function wt(e){const o=await(await fetch(e)).blob(),i=await createImageBitmap(o,{colorSpaceConversion:"none",premultiplyAlpha:"none"}),c=document.createElement("canvas");c.width=i.width,c.height=i.height;const m=c.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});return m.drawImage(i,0,0),i.close(),{w:c.width,h:c.height,data:m.getImageData(0,0,c.width,c.height).data}}const kt=(e,o,i,c)=>i+(e[o*4]*256+e[o*4+1])/65535*(c-i);async function Nn(e,o){const i=await Mt(),c=i.sites[e],m=i.full,p=i.tile,b=m/p,f=new Float32Array(m*m),y=await wt(`${dt}/${e}/preview.png`),x=m/y.w,d=(g,l)=>kt(y.data,Math.min(y.h-1,Math.max(0,l))*y.w+Math.min(y.w-1,Math.max(0,g)),c.min,c.max);for(let g=0;g<m;g++){const l=(m-1-g+.5)/x-.5,t=Math.floor(l),S=l-t;for(let P=0;P<m;P++){const O=(P+.5)/x-.5,U=Math.floor(O),B=O-U,Q=d(U,t)*(1-B)+d(U+1,t)*B,K=d(U,t+1)*(1-B)+d(U+1,t+1)*B;f[g*m+P]=Q*(1-S)+K*S}}o(f,!1);let k=b*b;return await Promise.all(Array.from({length:b*b},async(g,l)=>{const t=Math.floor(l/b),S=l%b,P=await wt(`${dt}/${e}/t_${t}_${S}.png`);for(let O=0;O<p;O++)for(let U=0;U<p;U++){const B=t*p+O;f[(m-1-B)*m+S*p+U]=kt(P.data,O*p+U,c.min,c.max)}k--,o(f,k===0)})),{site:c,N:m,heights:f}}const In={},jt={yarlung:(e,o)=>{const i=[38,74,32],c=[128,112,96],m=[236,240,246];let p=rt(i,c,st(3400,4300,e)+o*.5);return rt(p,m,st(4700,5200,e)*(1-st(.6,.9,o)))},qiankun:(e,o)=>rt([92,112,46],[206,152,92],Math.min(1,.35+o*2.2)),delta:e=>rt([78,116,52],[176,160,104],st(1.5,6,e))},Kn=[24,86,128];function st(e,o,i){const c=Math.max(0,Math.min(1,(i-e)/(o-e)));return c*c*(3-2*c)}function rt(e,o,i){return i=Math.max(0,Math.min(1,i)),[e[0]+(o[0]-e[0])*i,e[1]+(o[1]-e[1])*i,e[2]+(o[2]-e[2])*i]}function Yn(e,o=96){return In[e]??=(async()=>{const c=(await Mt()).sites[e],m=await wt(`${dt}/${e}/preview.png`),p=(g,l)=>kt(m.data,Math.min(m.h-1,Math.max(0,l))*m.w+Math.min(m.w-1,Math.max(0,g)),c.min,c.max),b=c.sizeKm*1e3/m.w,f=c.exag*1.6,y=[-.55,-.55,.63],x=document.createElement("canvas");x.width=x.height=o;const d=x.getContext("2d"),k=d.createImageData(o,o);for(let g=0;g<o;g++)for(let l=0;l<o;l++){const t=Math.floor((l+.5)/o*m.w),S=Math.floor((g+.5)/o*m.h),P=p(t,S),O=(p(t+1,S)-p(t-1,S))/(2*b)*f,U=(p(t,S+1)-p(t,S-1))/(2*b)*f,B=Math.hypot(O,U,1),Q=Math.max(0,(-O*y[0]-U*y[1]+y[2])/B),K=1-1/B;let L;c.sea!==null&&P<=c.sea+.3?L=rt(Kn,[52,128,150],st(c.sea-4,c.sea+.3,P)):L=jt[e]?jt[e](P,K):[140,140,130];const H=c.sea!==null&&P<=c.sea+.3?1:.42+.9*Q,A=(g*o+l)*4;k.data[A]=Math.min(255,L[0]*H),k.data[A+1]=Math.min(255,L[1]*H),k.data[A+2]=Math.min(255,L[2]*H),k.data[A+3]=255}return d.putImageData(k,0,0),x.toDataURL("image/png")})().catch(()=>null)}const Nt=e=>String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");function Xn(e,o,i){return`<div class="ctl"><label for="ctl-${e.key}">${e.label}<b data-v="${e.key}">${i}</b></label><div class="rng"><small>${e.lo}</small><input id="ctl-${e.key}" type="range" data-k="${e.key}" min="${e.min}" max="${e.max}" step="${e.step}" value="${o}"><small>${e.hi}</small></div></div>`}function It(e,o,i,c,m){const p=String(i)===String(o);return`<button type="button" role="radio" aria-checked="${p}" tabindex="${p?0:-1}" class="${m}${p?" on":""}" data-k="${e.key}" data-val="${Nt(o)}">${c}</button>`}function Qn(e,o){const i=`lbl-${e.key}`;return`<div class="ctl"><div class="ctl-l" id="${i}">${e.label}</div><div class="seg" role="radiogroup" aria-labelledby="${i}" data-k="${e.key}"><span class="seg-ind" aria-hidden="true"></span>`+e.opts.map(([c,m])=>It(e,c,o,`<span>${m}</span>`,"seg-o")).join("")+"</div></div>"}const Jn='<svg class="ck" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';function Zn(e,o){const i=`lbl-${e.key}`;return`<div class="ctl"><div class="ctl-l" id="${i}">${e.label}</div><div class="cards" role="radiogroup" aria-labelledby="${i}" data-k="${e.key}">`+e.opts.map(([c,m,p])=>It(e,c,o,`<span class="thumb" data-thumb="${Nt(c)}" aria-hidden="true"></span><span class="ct"><b>${m}</b>${p?`<small>${p}</small>`:""}</span>${Jn}`,"card-o")).join("")+"</div></div>"}function ea(e,o,i=""){return e.kind==="range"?Xn(e,o,i):e.kind==="cards"?Zn(e,o):Qn(e,o)}function ta(e,o=!0){if(!e.offsetParent)return;e.classList.remove("stack"),[...e.querySelectorAll(".seg-o")].reduce((m,p)=>m+p.firstElementChild.offsetWidth+26,0)+4>e.clientWidth+1&&e.classList.add("stack"),Kt(e,o)}function Kt(e,o=!0){const i=e.querySelector(".seg-ind"),c=e.querySelector(".seg-o.on");if(i){if(i.classList.toggle("still",!o),!c){i.style.opacity="0";return}i.style.opacity="1",i.style.width=`${c.offsetWidth}px`,i.style.height=`${c.offsetHeight}px`,i.style.transform=`translate(${c.offsetLeft}px, ${c.offsetTop}px)`}}function na(e,o){for(const i of e.querySelectorAll('[role="radio"]')){const c=i.dataset.val===String(o);i.classList.toggle("on",c),i.setAttribute("aria-checked",String(c)),i.tabIndex=c?0:-1}e.classList.contains("seg")&&Kt(e,!0)}function aa(e,o){const i=e.target.closest('[role="radio"]');if(!i)return;const c=i.parentElement,m=[...c.querySelectorAll('[role="radio"]')],p=m.indexOf(i),b=c.classList.contains("cards")||c.classList.contains("stack"),f=b?["ArrowUp","ArrowLeft"]:["ArrowLeft","ArrowUp"],y=b?["ArrowDown","ArrowRight"]:["ArrowRight","ArrowDown"];let x=-1;f.includes(e.key)?x=(p-1+m.length)%m.length:y.includes(e.key)?x=(p+1)%m.length:e.key==="Home"?x=0:e.key==="End"&&(x=m.length-1),!(x<0)&&(e.preventDefault(),m[x].focus(),o(m[x]))}const oa=[1,2,4,8],sa=32,ra=2;function ia(e,o=1){const i=Math.max(0,e*o),c=Math.min(Math.round(i),sa),m=c>0?Math.min(ra,Math.max(1,i/c)):1;return{steps:c,boost:m,effective:e>0?c*m/e:0}}function la(e,o,i,c=1/0){if(!(i>0))return e;const m=c-o;return m<=0?0:Math.min(e,Math.ceil(m/i))}function ca(e,o,i=1/0){const c=Math.min(i,e+o);return{years:c,ended:c>=i}}const fa=750,ua=.1;function da(e){if(!(e>0))return[];const o=Math.ceil(e/ua);return Array(o).fill(e/o)}const Xe=e=>o=>e.map(([i,c])=>({id:i,label:c,ok:!!o.done[i]})),de=(e,o,i="ok",c)=>e.said[o]?[]:(e.said[o]=!0,[{code:o,level:i,v:c}]),Qe=(e,o)=>(i={},c={})=>({exp:e,params:{speed:1,...o,...i},done:{...c},said:{},running:!0,years:0,t:0,m:{},flood:0,inflow:!0,seen:{}}),it=e=>e.ended?{id:"play",label:n("重新开始"),cls:"hero"}:{id:"play",label:e.running?n("暂停"):n("继续"),cls:e.running?"ghost":"hero"};function Ut(e,o,i,{sea:c=null,zone:m=null}={}){let p=0,b=0,f=0,y=0,x=0,d=0;for(let k=0;k<i;k++)for(let g=0;g<i;g++){const l=(k*i+g)*8;if(m&&!m((g+.5)/i,(k+.5)/i))continue;const t=e[l]-o[l];t<0?p=Math.max(p,-t):(b=Math.max(b,t),f+=t),c!==null&&(e[l]>c&&y++,o[l]>c&&x++),e[l+1]>.05&&d++}return{maxCut:p,maxDep:b,depVol:f,landGain:y-x,wet:d}}function pa(e,o,i,c,m){let p=0,b=0,f=0,y=0;for(let x=0;x<i;x++)for(let d=0;d<i;d++){const k=(x*i+d)*8;if(e[k]-o[k]<.15)continue;const l=Math.hypot((d+.5)/i-c[0],(x+.5)/i-c[1]),t=e[k+4]/Math.max(1e-4,e[k+4]+e[k+5]);l<m*.35?(p+=t,b++):l<m&&(f+=t,y++)}return{apex:b?p/b:0,toe:y?f/y:0,n:b+y}}const ma={createRun:Qe("valley",{rainK:1,upliftK:0,overlay:0,cut:1}),restart:[],checklist:Xe([["rain",n("让暴雨落在抬升的高地上")],["incise",n("河流下切：河谷加深超过 5 米")],["erosion",n("打开侵蚀 / 堆积图：看哪里在被侵蚀")],["cut",n("拖动剖面，把地形剖开看 V 形谷")]]),actions:e=>[it(e),...e.params.cut>.95?[{id:"cut",label:n("剖开地形"),cls:e.done.incise?"hero":""}]:[]],act(e,o){return o==="play"&&(e.running=!e.running),o==="cut"?(e.cutTo=.55,[{code:"v-cut",level:"info"}]):[]},tick(e,o){const i=[];return e.running&&e.params.rainK>.05&&e.t>2&&(e.done.rain=!0,i.push(...de(e,"v-rain","info"))),e.cutTo&&e.params.cut>e.cutTo&&(e.params.cut=Math.max(e.cutTo,e.params.cut-o*.12)),e.params.overlay===1&&e.done.incise&&(e.done.erosion=!0,i.push(...de(e,"v-erosion","ok"))),e.params.cut<.85&&e.done.incise&&(e.done.cut=!0,i.push(...de(e,"v-section","ok"))),i},observe(e,o){return o.maxCut>=5?(e.done.incise=!0,de(e,"v-incise","ok",[o.maxCut.toFixed(0)])):[]}},ut=[.5,.62],ha={createRun:Qe("fan",{supplyK:1,steep:1,overlay:0}),restart:["steep"],checklist:Xe([["flood",n("放一场山洪")],["fan",n("出山口堆出扇形的堆积体")],["dry",n("退水后看干了的扇面")],["grain",n("打开粒径图：扇顶粗、扇缘细")]]),actions:e=>[it(e),...e.inflow?[{id:"flood",label:n("山洪暴发"),cls:e.done.flood?"":"hero"}]:[],e.inflow?{id:"dry",label:n("退水"),cls:e.done.fan?"hero":"ghost"}:{id:"wet",label:n("重新来水"),cls:"ghost"}],act(e,o){return o==="play"&&(e.running=!e.running),o==="flood"?(e.flood=1,e.done.flood=!0,[{code:"f-flood",level:"info"}]):o==="dry"?(e.inflow=!1,e.flood=0,e.dryT=0,[{code:"f-dry",level:"info"}]):o==="wet"?(e.inflow=!0,[]):[]},tick(e,o){const i=[];return e.flood=Math.max(0,e.flood-o/25),e.inflow||(e.dryT=(e.dryT||0)+o,e.dryT>6&&e.done.fan&&(e.done.dry=!0,i.push(...de(e,"f-dried","ok")))),e.params.overlay===3&&e.done.fan&&(e.done.grain=!0,i.push(...de(e,"f-grain","ok",e.sort?[Math.round(e.sort.apex*100),Math.round(e.sort.toe*100)]:["—","—"]))),i},observe(e,o){return o.maxDep>=.8&&o.depVol>30?(e.done.fan=!0,de(e,"f-fan","ok")):[]}},va={createRun:Qe("bend",{overlay:0}),restart:[],checklist:Xe([["dye",n("在弯道上游放一股染料")],["speed",n("打开流速图：凹岸流速快")],["erosion",n("打开侵蚀 / 堆积图：凹岸侵蚀、凸岸堆积")],["sinuous",n("让河道越来越弯（弯曲度 ≥ 1.4）")]]),actions:e=>[it(e),{id:"dye",label:e.dye?n("收起染料"):n("放染料"),cls:e.done.dye?"ghost":"hero"}],act(e,o){return o==="play"&&(e.running=!e.running),o==="dye"&&(e.dye=!e.dye,e.dye)?(e.done.dye=!0,de(e,"b-dye","info")):[]},tick(e){const o=[];return e.params.overlay===2&&(e.done.speed=!0,o.push(...de(e,"b-speed","ok"))),e.params.overlay===1&&e.t>4&&(e.done.erosion=!0,o.push(...de(e,"b-erosion","ok"))),e.sinuosity>=1.4&&(e.done.sinuous=!0,o.push(...de(e,"b-sinuous","ok",[e.sinuosity.toFixed(2)]))),o},observe:()=>[]},xa={createRun:Qe("cutoff",{overlay:0}),restart:[],checklist:Xe([["flood",n("放一场洪水")],["cut",n("洪水冲开曲流颈，河道裁弯取直")],["oxbow",n("看旧河湾变成牛轭湖并慢慢淤积")]]),actions:e=>[it(e),{id:"flood",label:e.flood>0?n("洪水中……"):n("发洪水"),cls:e.done.flood?"":"hero"}],act(e,o){return o==="play"&&(e.running=!e.running),o==="flood"&&e.flood<=0?(e.flood=1,e.done.flood=!0,[{code:"c-flood",level:"info"}]):[]},tick(e,o){const i=[];return e.flood=Math.max(0,e.flood-o/30),e.cutoffs>0&&(e.done.cut=!0,i.push(...de(e,"c-cutoff","ok"))),e.oxbowFill>=.3&&(e.done.oxbow=!0,i.push(...de(e,"c-oxbow","ok"))),i},observe:()=>[]},ga={createRun:Qe("delta",{supplyK:1,seaK:0,overlay:0}),restart:[],checklist:Xe([["plume",n("看泥沙羽流伸进海里")],["advance",n("海岸线向海推进")],["lower",n("降低海平面")],["terrace",n("河流重新下切，留下阶地")]]),actions:e=>[it(e)],act(e,o){return o==="play"&&(e.running=!e.running),[]},tick(e){const o=[];return e.t>20&&e.params.supplyK>.2&&(e.done.plume=!0,o.push(...de(e,"d-plume","info"))),e.params.seaK<=-1.5&&(e.done.lower||(e.lowerAt=e.t),e.done.lower=!0,o.push(...de(e,"d-lower","info"))),o},observe(e,o){const i=[];return o.landGain>=60&&(e.done.advance=!0,i.push(...de(e,"d-advance","ok"))),e.done.lower&&e.t-e.lowerAt>15&&o.maxCutLand>=.8&&(e.done.terrace=!0,i.push(...de(e,"d-terrace","ok"))),i}},ya={createRun:Qe("real",{site:"yarlung",exagK:1}),restart:["site"],checklist:Xe([["yarlung",n("飞越雅鲁藏布大峡谷：对照 V 形谷")],["qiankun",n("看黄河乾坤湾的嵌入式河曲")],["delta",n("看黄河三角洲向海推进的海岸")]]),actions:e=>[{id:"fly",label:n("飞越"),cls:"hero"}],act(e,o){return o==="fly"?(e.flyNow=!0,[]):[]},tick(e){const o=[];return e.loaded&&e.t>4&&(e.done[e.params.site]=!0,o.push(...de(e,`r-${e.params.site}`,"ok"))),o},observe:()=>[]},ba={valley:ma,fan:ha,bend:va,cutoff:xa,delta:ga,real:ya},nt={key:"speed",kind:"seg",label:n("时间流速"),opts:oa.map(e=>[e,`×${e}`])},at={valley:[nt,{key:"rainK",kind:"range",label:n("降雨强度"),min:0,max:3,step:.05,lo:n("无雨"),hi:n("暴雨"),fmt:"x"},{key:"upliftK",kind:"range",label:n("地壳抬升"),min:0,max:3,step:.05,lo:"0",hi:n("快"),fmt:"x"},{key:"overlay",kind:"seg",label:n("叠加图"),opts:[[0,n("真实颜色")],[1,n("侵蚀 / 堆积")],[2,n("流速")]]},{key:"cut",kind:"range",label:n("剖面位置"),min:.25,max:1,step:.005,lo:n("南"),hi:n("不剖开"),fmt:"cut"}],fan:[nt,{key:"supplyK",kind:"range",label:n("河流带来的泥沙"),min:0,max:2,step:.05,lo:n("清水"),hi:n("很多"),fmt:"x"},{key:"steep",kind:"range",label:n("山前坡度"),min:.6,max:1.6,step:.05,lo:n("缓"),hi:n("陡"),fmt:"x",restart:!0},{key:"overlay",kind:"seg",label:n("叠加图"),opts:[[0,n("真实颜色")],[1,n("侵蚀 / 堆积")],[3,n("粒径")]]}],bend:[nt,{key:"overlay",kind:"seg",label:n("叠加图"),opts:[[0,n("真实颜色")],[1,n("侵蚀 / 堆积")],[2,n("流速")]]}],cutoff:[nt,{key:"overlay",kind:"seg",label:n("叠加图"),opts:[[0,n("真实颜色")],[1,n("侵蚀 / 堆积")]]}],delta:[nt,{key:"supplyK",kind:"range",label:n("河流带来的泥沙"),min:0,max:2,step:.05,lo:n("清水"),hi:n("很多"),fmt:"x"},{key:"seaK",kind:"range",label:n("海平面"),min:-4,max:1,step:.05,lo:n("下降"),hi:n("上升"),fmt:"m"},{key:"overlay",kind:"seg",label:n("叠加图"),opts:[[0,n("真实颜色")],[1,n("侵蚀 / 堆积")],[3,n("粒径")]]}],real:[{key:"site",kind:"cards",label:n("地点"),opts:[["yarlung",n("雅鲁藏布大峡谷"),n("喜马拉雅东段 · 深切峡谷")],["qiankun",n("黄河乾坤湾"),n("黄土高原 · 嵌入式河曲")],["delta",n("黄河三角洲"),n("渤海之滨 · 河口三角洲")]],restart:!0},{key:"exagK",kind:"range",label:n("垂直夸张"),min:.5,max:2,step:.05,lo:"×0.5",hi:"×2",fmt:"exag"}]},Re=[{id:"valley",maxYears:1e6,short:n("V 形谷"),title:n("流水侵蚀：V 形谷"),sub:"Fluvial erosion",cite:n("河流上游 · 下切侵蚀与溯源侵蚀"),stage:n("上游"),discovery:{head:n("流水向下切、向源头伸，在上游刻出 V 形谷；硬岩层撑起瀑布，并一点点向上游后退。"),next:n("河流冲出山口，坡度突然变缓，带来的泥沙会怎样？")},body:n('<p>地壳把一块高地抬升起来，雨水汇成细流，细流汇成河。河流的上游坡度大、水流急，以<b>下切侵蚀</b>为主，还会向源头方向<b>溯源侵蚀</b>，支流像树枝一样伸展开来。</p><p>河床越切越深，谷坡在重力作用下不断崩塌，于是形成横截面像字母“V”的<b>V 形谷</b>。坚硬的岩层不容易被侵蚀，河流流过时形成<b>瀑布</b>，瀑布下的软岩被掏空、上面的硬岩崩落，瀑布慢慢向上游后退。</p><p>打开降雨，看河谷网自己刻出来；用侵蚀 / 堆积叠加图看哪里在被侵蚀；拖动剖面，把地形像地质块状图一样剖开。等高线地形的读法见 <a href="/labs/contour">Contour 3D</a>。</p>')},{id:"fan",maxYears:2e5,short:n("冲积扇"),title:n("冲积扇：出山口"),sub:"Alluvial fan",cite:n("山前 · 流水堆积 · 分选"),stage:n("出山口"),discovery:{head:n("出山口地势变缓、河道展宽，流速骤降，泥沙堆成扇形：扇顶是粗大的砾石，扇缘是细沙。"),next:n("到了平原，河流开始左右摆动，弯道两岸为什么一边被冲刷、一边在堆积？")},body:n("<p>河流在山区挟带着大量泥沙。冲出<b>山口</b>后，地势突然变得平缓、河道不再受山谷约束而展宽，水流速度骤降，搬运能力减弱，泥沙便堆积下来。</p><p>河道在堆积体上不断改道，泥沙一层层铺开，形成以山口为顶点、向外展开的<b>冲积扇</b>。颗粒大的砾石最先沉积，留在<b>扇顶</b>；颗粒小的细沙被带得更远，沉积在<b>扇缘</b>——这叫流水堆积的<b>分选</b>。</p><p>放一场山洪，看扇面一瓣一瓣铺开；退水后打开粒径叠加图，看看粗细是怎样分布的。</p>")},{id:"bend",maxYears:1e5,short:n("凹岸与凸岸"),title:n("河流的弯曲：凹岸与凸岸"),sub:"Meander bends",cite:n("河流中下游 · 侧蚀"),stage:n("中下游"),discovery:{head:n("弯道里水流冲向凹岸：凹岸被侵蚀后退，凸岸堆积成边滩，河流越来越弯。"),next:n("河道弯到极点，两个河湾快要碰在一起时，会发生什么？")},body:n("<p>河流进入地势平坦的中下游，下切变弱，<b>侧蚀</b>增强。河道一旦有了弯曲，水流在弯道里受惯性作用冲向外侧，外侧的河岸叫<b>凹岸</b>，水深流急，不断被侵蚀后退；内侧的<b>凸岸</b>水浅流缓，泥沙堆积成<b>边滩</b>。</p><p>凹岸越冲越凹，凸岸越积越凸，河道就越来越弯曲，形成<b>河曲</b>（曲流）。所以在河流弯道处，港口一般建在凹岸（水深），挖沙一般在凸岸。</p><p>放一股染料，看它沿着凹岸快速流过；打开侵蚀 / 堆积叠加图，红色是凹岸，蓝色是凸岸。这里的河道由“河岸侵蚀—堆积模型”推动，水流是真实计算的。</p>")},{id:"cutoff",maxYears:5e4,short:n("牛轭湖"),title:n("河道裁弯与牛轭湖"),sub:"Cutoff and oxbow lake",cite:n("曲流 · 裁弯取直"),stage:n("千百年"),discovery:{head:n("洪水冲开狭窄的曲流颈，河道裁弯取直；被遗弃的旧河湾成为牛轭湖，并慢慢淤积。"),next:n("河流最终流进大海，那里的泥沙又会堆成什么？")},body:n("<p>河曲不断发展，相邻的两个河湾越靠越近，中间只剩一段狭窄的陆地——<b>曲流颈</b>。发生洪水时，河水漫过并冲开曲流颈，河道<b>裁弯取直</b>。</p><p>被遗弃的旧河湾与新河道隔开，成为形状像牛轭的湖泊——<b>牛轭湖</b>。没有了流水补给，牛轭湖慢慢被泥沙和植物填满，最后变成沼泽和洼地。</p><p>放一场洪水，看河道怎样裁弯；随着时间推移，看牛轭湖怎样淤积。</p>")},{id:"delta",maxYears:3e5,short:n("三角洲"),title:n("三角洲：河流入海"),sub:"Delta",cite:n("河口 · 流水堆积 · 海平面变化"),stage:n("河口"),discovery:{head:n("河水入海流速骤降，泥沙在河口堆积，海岸线向海推进，形成三角洲；海平面下降时，河流重新下切，留下阶地。"),next:n("这些地貌在真实的河流上是什么样子？")},body:n("<p>河流入海时，河口处地势平坦、水流受海水顶托，流速骤减，泥沙大量沉积。粗颗粒在河口附近形成拦门沙，细颗粒随水流扩散到更远的海里。</p><p>泥沙不断堆积，陆地向海延伸，河道分出多条<b>汊道</b>，形成平面形态近似三角形的<b>三角洲</b>。黄河携带泥沙极多，黄河三角洲是我国增长最快的陆地之一。</p><p>如果<b>海平面下降</b>，河流的侵蚀基准面降低，河流重新下切，原来的河漫滩被抬高到河床以上，形成<b>河流阶地</b>。拖动海平面滑块试试。</p>")},{id:"real",short:n("真实的河流"),title:n("真实的河流：从雅鲁藏布到黄河口"),sub:"Real rivers",cite:n("Copernicus DEM GLO-30 · 30 米高程数据"),stage:n("真实地形"),discovery:{head:n("从上游的深切峡谷、中游的嵌入式河曲，到河口的三角洲，一条河从山到海塑造了一连串地貌。"),next:n("去随堂检测回顾一遍。")},body:n("<p>这里是真实的地形，来自 Copernicus DEM GLO-30 的 30 米高程数据（只显示地形，不含边界和地名）。</p><p><b>雅鲁藏布大峡谷</b>：河流穿过喜马拉雅山东段，强烈下切，形成世界上最深的峡谷之一——对照第 1 课的 V 形谷。<b>黄河乾坤湾</b>：黄土高原上的黄河深深嵌入岩层，弯曲的河道被“刻”在峡谷里，叫<b>嵌入式河曲</b>——对照第 3、4 课。<b>黄河三角洲</b>：泥沙在河口堆积，海岸线向渤海推进——对照第 5 课。</p><p>画面有垂直夸张，可用滑块调整。</p>")},{id:"quiz",short:n("随堂检测"),title:n("随堂检测"),sub:"Quiz",cite:n("河流地貌"),body:n("<p>回顾六个课题，完成下面的选择题。</p>"),quiz:[{q:n("河流上游的河谷横截面多呈 V 形，主要原因是"),opts:[n("流水堆积作用强"),n("流水下切侵蚀作用强"),n("风力侵蚀作用强"),n("冰川侵蚀作用强")],a:1},{q:n("瀑布不断向上游后退，主要是由于"),opts:[n("瀑布下方软岩被掏蚀，上方硬岩崩落"),n("河流堆积作用"),n("海水侵蚀"),n("地壳下沉")],a:0},{q:n("冲积扇一般分布在"),opts:[n("河流入海口"),n("河流出山口"),n("河流弯道的凹岸"),n("河流上游的峡谷中")],a:1},{q:n("冲积扇从扇顶到扇缘，沉积物颗粒"),opts:[n("由细变粗"),n("由粗变细"),n("大小相同"),n("没有规律")],a:1},{q:n("河流弯道处，凹岸与凸岸的特点是"),opts:[n("凹岸堆积、凸岸侵蚀"),n("凹岸侵蚀、凸岸堆积"),n("两岸都侵蚀"),n("两岸都堆积")],a:1},{q:n("在弯曲河道上修建港口，一般应选在"),opts:[n("凸岸，因为水浅"),n("凹岸，因为水深"),n("凸岸，因为流速快"),n("任意一岸")],a:1},{q:n("牛轭湖是由下列哪种过程形成的？"),opts:[n("冰川融化"),n("河流裁弯取直后，旧河道被遗弃"),n("火山口积水"),n("海水入侵")],a:1},{q:n("三角洲形成的主要原因是"),opts:[n("河流入海处流速减慢，泥沙堆积"),n("海浪侵蚀海岸"),n("地壳抬升"),n("风力堆积")],a:0},{q:n("海平面下降后，河流重新下切，原来的河漫滩高出河床，形成"),opts:[n("冲积扇"),n("河流阶地"),n("牛轭湖"),n("三角洲")],a:1},{q:n("黄河乾坤湾的河道深深嵌在峡谷里，同时又很弯曲，这种地貌叫"),opts:[n("V 形谷"),n("嵌入式河曲"),n("冲积扇"),n("三角洲")],a:1}]}],wa={"v-rain":n("暴雨落在刚被抬升的高地上。雨水先在坡面上漫流，再汇进低处，细流汇成小河。"),"v-incise":e=>n("河流在下切：最深处已经切下约 {0} 米。支流向源头方向伸长，像树枝一样分叉（溯源侵蚀）。",e.v),"v-erosion":n("红色是正在被侵蚀的地方——河床和谷头；蓝色是泥沙堆积的地方——河口和低处。"),"v-cut":n("把地形剖开……"),"v-section":n("剖面上能看到水平的岩层被河流切穿，谷坡向两侧张开，横截面像字母 V。那层灰白的硬岩处，河床陡然跌落——这就是瀑布。"),"f-flood":n("山洪暴发：浑浊的洪水挟带大量泥沙冲出山口。"),"f-fan":n("出山口地势变缓、水流散开，流速骤降，泥沙堆积下来，扇面一瓣一瓣铺开。"),"f-dry":n("退水了……"),"f-dried":n("水退后露出干的扇面：河道在上面改过很多次道，留下一道道砾石滩。"),"f-grain":e=>n("粒径图：扇顶的堆积物里砾石约占 {0}%，扇缘只有约 {1}%——粗颗粒先沉积，细颗粒被带得更远。",e.v),"b-dye":n("染料顺着水流漂下去，注意它在弯道里贴着哪一岸走。"),"b-speed":n("流速图：弯道外侧（凹岸）水深流急，内侧（凸岸）水浅流缓。"),"b-erosion":n("红色的凹岸在被侵蚀后退，蓝色的凸岸在堆积成边滩。"),"b-sinuous":e=>n("河道的弯曲度达到 {0}：凹岸越冲越凹，凸岸越积越凸，河曲越来越明显。",e.v),"c-flood":n("洪水来了：水位上涨，河岸侵蚀加快。"),"c-cutoff":n("洪水冲开了狭窄的曲流颈，河道裁弯取直！被遗弃的旧河湾成了牛轭湖。"),"c-oxbow":n("没有了流水补给，牛轭湖正在被泥沙和植物慢慢填满。"),"d-plume":n("浑浊的河水入海后流速骤降，泥沙像一团羽毛一样在海里扩散——这是泥沙羽流。"),"d-advance":n("泥沙不断在河口堆积，海岸线向海推进，河道分出了汊道。"),"d-lower":n("海平面下降：河流的侵蚀基准面降低了。"),"d-terrace":n("河流重新向下切，原来的河漫滩被抬高到河床以上，成了河流阶地。"),"t-end":n("已到达本课的最长模拟时间，实验停在最终状态。点“重新开始”可从头再来。"),"r-yarlung":n("雅鲁藏布大峡谷：河流强烈下切，谷深数千米，横截面就是放大了的 V 形谷。"),"r-qiankun":n("黄河乾坤湾：河曲深深嵌在岩层里——河流一边弯曲、一边下切，形成嵌入式河曲。"),"r-delta":n("黄河三角洲：黄河每年带来大量泥沙，在河口堆积，海岸线不断向渤海推进。")},ot=["01","02","03","04","05","06","07"],Fe=1024,_t={valley:{sunAz:2.2,sunEl:.5,exag:2.2,cloud:.75,skyTop:[.1,.24,.52],skyHor:[.48,.6,.78],view:{pos:[40,760,1180],target:[0,40,-70]}},fan:{sunAz:2.6,sunEl:.55,exag:2.4,cloud:.4,view:{pos:[0,520,-980],target:[0,20,60]}},bend:{sunAz:1.9,sunEl:.62,exag:4,cloud:.35,view:{pos:[-60,520,760],target:[0,10,0]}},cutoff:{sunAz:1.9,sunEl:.55,exag:4,cloud:.4,view:{pos:[60,620,820],target:[0,10,0]}},delta:{sunAz:3.4,sunEl:.45,exag:4,cloud:.5,skyTop:[.07,.27,.68],view:{pos:[0,640,-1050],target:[0,0,140]}},real:{sunAz:2.4,sunEl:.55,exag:1,cloud:.3}},ka={yarlung:1,qiankun:2,delta:3},Ma=(e,o)=>e.map((i,c)=>i-o[c]);function za(e,o){const i=e[0]-o[0],c=e[2]-o[2];return Math.abs(i)>Math.abs(c)?i>0?Math.PI/2:-Math.PI/2:c>=0?0:Math.PI}const $e=128,Gt=[["exposure",.4,2.5,.01],["sat",.5,1.8,.01],["contrast",.7,1.6,.01],["vibrance",0,1,.01],["sunPower",1,7,.05],["fogK",0,.4,.005],["vignette",0,.6,.01],["cas",0,1,.01],["bloom",0,1,.01],["renderScale",.5,1,.05]];async function La(){const e=a=>document.getElementById(a),o=new URLSearchParams(location.search);tn(e);const i=await xn().catch(()=>null);if(!i){e("nogpu").hidden=!1,document.body.classList.add("ready");return}const{device:c}=i;c.lost.then(a=>{a.reason!=="destroyed"&&(e("nogpu").hidden=!1)});const m=Math.max(256,Math.min(2048,+(o.get("res")||1024)));let p=+(o.get("spf")||6),b=o.has("spf");const f=Wn(c,e("c3"),{meshMax:Math.min(m,1024),present:o.get("present")||"canvas"}),y="wedulab:river-quality";let x=o.get("quality")||(()=>{try{return localStorage.getItem(y)}catch{return null}})();lt.includes(x)||(x="auto");const d=on(),k={auto:n("画质：自动"),high:n("画质：高"),medium:n("画质：中"),low:n("画质：低")};function g(){const a=x==="auto"?sn[d.rung]:rn[x];f.setQuality(a),b||(p=a.spf);const s=e("bQuality");s&&(s.textContent=k[x])}e("bQuality")?.addEventListener("click",()=>{x=lt[(lt.indexOf(x)+1)%lt.length];try{localStorage.setItem(y,x)}catch{}d.hold(1.5),g()}),g();const l=f.look;o.get("tone")==="aces"&&(l.tone=1);const t={lesson:0,run:null,X:null,sim:null,scene:null,first:null,meander:null,extra:null,params:{},seen:{},quiz:{},log:[],clock:0,discAt:0,labels:!0,sumT:0,chT:0};for(const a of Re)t.params[a.id]={};const S=(a,s)=>{a.__html!==s&&(a.__html=s,a.innerHTML=s)},P=matchMedia("(max-width: 900px)"),O="wedulab:river-dock";function U(a,s=!0){if(e("dock").classList.toggle("min",a),e("bDock").setAttribute("aria-expanded",String(!a)),s)try{localStorage.setItem(O,a?"1":"0")}catch{}}{let a=null;try{a=localStorage.getItem(O)}catch{}U(a?a==="1":P.matches,!1),P.matches&&e("chapter").classList.add("fold")}e("bDock").onclick=()=>U(!e("dock").classList.contains("min")),new ResizeObserver(()=>document.documentElement.style.setProperty("--dockH",`${e("dock").offsetHeight}px`)).observe(e("dock"));function B(a,s,r=e(a).hidden){e(a).hidden=!r,e(s).setAttribute("aria-expanded",String(r))}e("stepsBtn").onclick=a=>{a.stopPropagation(),B("tasks","stepsBtn")},e("bLog").onclick=a=>{a.stopPropagation(),B("logPop","bLog")},document.addEventListener("click",a=>{!e("tasks").hidden&&!a.target.closest("#steps")&&!a.target.closest("#tasks")&&B("tasks","stepsBtn",!1),!e("logPop").hidden&&!a.target.closest("#logPop")&&!a.target.closest("#bLog")&&B("logPop","bLog",!1)});function Q(a,s="ok",r=6500){const u=e("toast");u.innerHTML=a,u.className=`on ${s}`,clearTimeout(Q.timer),Q.timer=setTimeout(()=>u.className=s,r)}const K=a=>a>=1e4?n("{0} 万年",[(a/1e4).toFixed(1)]):n("{0} 年",[Math.round(a)]),L=()=>K(t.run?.years||0);function H(){e("log").innerHTML=t.log.map(a=>`<li class="${a.level}"><em>${a.t}</em><span>${a.msg}</span></li>`).join("")||`<li class="dim">${n("还没有操作。")}</li>`,e("logN").textContent=t.log.length}function A(a){for(const s of a){const r=wa[s.code],u=typeof r=="function"?r(s):r;u&&(t.log.unshift({msg:u,level:s.level,t:L()}),t.log.length>30&&t.log.pop(),Q(u,s.level))}a.length&&(H(),se(!0),W())}function C(){const a=E();a.discovery&&(t.seen[a.id]=!0,e("discYear").textContent=a.stage,e("discHead").textContent=a.discovery.head,e("discNext").textContent=a.discovery.next,e("dNext").textContent=t.lesson>=Re.length-2?n("去随堂检测"):n("下一个课题 →"),e("disc").hidden=!1,requestAnimationFrame(()=>e("disc").classList.add("on")),document.body.classList.add("discmode"),e("bDisc").hidden=!1)}function N(){e("disc").classList.remove("on"),document.body.classList.remove("discmode"),setTimeout(()=>e("disc").hidden=!0,600)}e("dNext").onclick=()=>{N(),Y(t.lesson+1)},e("dStay").onclick=N,e("bDisc").onclick=C;const E=()=>Re[t.lesson];function Y(a){d.hold(2),t.lesson=(a+Re.length)%Re.length;const s=E();e("lNum").textContent=ot[t.lesson],e("lTitle").textContent=s.title,e("lTitle").classList.toggle("long",[...s.title].length>=9),e("lSub").textContent=s.sub,e("lCite").textContent=s.cite||"",e("lCount").textContent=`${ot[t.lesson]} / ${ot[Re.length-1]}`,e("lesson").innerHTML=s.body;for(const r of e("lesson").querySelectorAll("a[href^='/']"))r.href=yt(r.getAttribute("href"));document.body.classList.toggle("quizmode",!!s.quiz),e("disc").hidden=!0,document.body.classList.remove("discmode"),e("bDisc").hidden=!t.seen[s.id],t.discAt=0,G(),Ve(),_()}function _(a=null){const s=E(),r=s.quiz?"valley":s.id;t.X=ba[r],t.run=t.X.createRun(t.params[r],a||{}),t.first=null,t.log=[],H(),Le(r,s.quiz),Ae(),se(!0),W(),Se(),Oe()}function j(a,s,r,u,M,w,V){const Z=r*s,$=u*s,J=Math.max(1.5,M*s);for(let ie=Math.floor($-J-2);ie<=$+J+2;ie++)for(let te=Math.floor(Z-J-2);te<=Z+J+2;te++){if(te<0||ie<0||te>=s||ie>=s||Math.hypot(te+.5-Z,ie+.5-$)>J)continue;const ae=(ie*s+te)*4;a[ae+2]=w,a[ae+3]=V}}function he(a,s){return t.sim?.destroy(),t.sim=gn(c,{N:a,L:s,summaryM:128}),t.sim}function be(a,s={}){const r={..._t[a],...s};Object.assign(l,{sunAz:2.4,sunEl:.45,skyTop:[.1,.27,.62],skyHor:[.5,.66,.86],cloud:.5,exag:2,overlay:0,cut:1.01,rain:0,dye:0,palette:0,fog:.035/(t.sim?.L||1024),baseY:-12});for(const u of["sunAz","sunEl","skyTop","skyHor","cloud","exag"])r[u]!==void 0&&(l[u]=r[u]);l.palette=r.palette||0}function Le(a,s){t.meander=null;const r=t.run;if(a==="real")return Me(r.params.site);const u=he(m,Fe),M=u.N;let w;if(a==="valley"?w=ft.valley(M,Fe):a==="fan"?w=ft.fan(M,Fe,{steep:r.params.steep}):a==="delta"?w=ft.delta(M,Fe):w=ft.meander(M,Fe),t.scene=w,Object.assign(u.params,w.params),t.base={...w.params},a==="bend"||a==="cutoff"){const X=wn({L:Fe,width:18,seed:a==="cutoff"?5:7});if(a==="cutoff")for(let Ce=0;Ce<4e3&&X.sinuosity()<2.05&&!X.cutoffs;Ce++)X.step(.05);else for(let Ce=0;Ce<300;Ce++)X.step(.05);t.meander=X;const le=X.pts[0],Ee=X.pts[2];j(w.extra,M,le.x/Fe+.004,le.y/Fe,7/Fe,1.6,Math.atan2(Ee.y-le.y,Ee.x-le.x))}t.extra=w.extra,u.load(w),t.meander&&xe(),be(a),l.cut=1.01;const V=_t[a].view;let Z=0,$=-1e9;const J=new Float32Array(w.rock.length);for(let X=0;X<w.rock.length;X++){const le=w.rock[X]+(w.sC?.[X]||0)+(w.sF?.[X]||0);J[X]=le+(w.water?.[X]||0),Z+=le,$=Math.max($,J[X])}const ie=Z/w.rock.length;l.blockTop=ie+.5*($-ie);const[te,ae]=s?[[0,900,1500],[0,0,-200]]:[V.pos,V.target];l.plateYaw=za(te,ae),s&&(r.running=!1),ve(Fe,$,$t(J,M,$e)),f.frameModel(Ma(te,ae),{animate:t.framed}),t.framed=!0}function ve(a,s,r){t.top=s,t.hf={M:$e,data:r,L:a,exag:l.exag},f.setHeights(t.hf),f.setScene(Et({L:a,baseY:l.baseY,exag:l.exag,top:s,plateYaw:l.plateYaw}))}function xe(){const a=t.meander;t.sim.setChannel(a.polyline(),{width:a.width,depth:2.6,plain:10,band:a.width*1.2,tiltX:-2/Fe,tiltY:0})}async function Me(a){const s=await Mt(),r=s.sites[a];t.siteInfo=r;const u=r.sizeKm*1e3,M=he(s.full,u);Object.assign(M.params,{sea:r.sea??-1e4,seaSides:0,wallSides:15}),be("real",{palette:ka[a],exag:r.exag*(t.run.params.exagK||1)}),l.fog=.05/u,l.baseY=r.min-.03*u/l.exag,l.blockTop=(r.min+r.max)/2,l.plateYaw=0;const w=[0,.42,.85],V=Math.max(r.max,r.sea??-1e9);ve(u,V,new Float32Array($e*$e).fill(r.max));const Z=performance.now();f.frameModel(w,{animate:t.framed}),t.framed=!0;const $=Me.token=(Me.token||0)+1;t.run.loaded=!1,await Nn(a,(J,ie)=>{if($!==Me.token)return;const te=r.sea!==null?J.map(le=>Math.max(0,r.sea+.3-le)):null;M.load({rock:J,water:te}),f.invalidateLight(),t.run.loaded=!0;const ae=te?J.map((le,Ee)=>le+te[Ee]):J;let X=-1e9;for(let le=0;le<ae.length;le++)ae[le]>X&&(X=ae[le]);ve(u,X,$t(ae,s.full,$e)),ie&&Math.abs(X-V)>.03*(r.max-r.min)&&!f.userMovedSince(Z)&&f.frameModel(w,{dur:1.2})})}function De(){const a=t.sim,s=a.L,r=l.exag,u=t.run.params.site,M={yarlung:[[-s*.3,5200*r,s*.45],[0,3e3*r,-s*.05]],qiankun:[[s*.25,1700*r,s*.35],[0,700*r,0]],delta:[[-s*.35,25*r+s*.12,s*.3],[s*.15,0,-s*.15]]},[w,V]=M[u];w[1]=Math.max(w[1],Wt(t.hf,w[0],w[2])+.04*s),f.fly(w,V,7)}function Ve(){e("lMenu").innerHTML=Re.map((a,s)=>`<button data-i="${s}" class="${s===t.lesson?"on":""}"><em>${ot[s]}</em><span><b>${a.title}</b><small>${a.sub}</small></span></button>`).join(""),e("chapters").innerHTML=Re.map((a,s)=>`<button data-i="${s}" class="${s===t.lesson?"on":""}" title="${a.title}"><em>${ot[s]}</em><span>${a.short}</span></button>`).join("")}e("chapters").onclick=a=>{const s=a.target.closest("button[data-i]");s&&+s.dataset.i!==t.lesson&&Y(+s.dataset.i)},e("lPick").onclick=a=>{a.stopPropagation(),e("lMenu").hidden=!e("lMenu").hidden},e("lMenu").onclick=a=>{const s=a.target.closest("button[data-i]");s&&(e("lMenu").hidden=!0,Y(+s.dataset.i))},e("bPrev").onclick=()=>Y(t.lesson-1),e("bNext").onclick=()=>Y(t.lesson+1),e("bFold").onclick=()=>e("chapter").classList.toggle("fold"),e("bReset").onclick=()=>{_(),Q(n("实验已重置。"),"info",2400)},e("bLabels").onclick=()=>{t.labels=!t.labels,e("bLabels").classList.toggle("on",t.labels),e("labels").hidden=!t.labels},e("bLabels").classList.toggle("on",t.labels),document.addEventListener("click",a=>{!e("lMenu").hidden&&!a.target.closest("#lMenu")&&!a.target.closest("#lPick")&&(e("lMenu").hidden=!0)});function G(){const a=E().quiz;if(e("quiz").hidden=!a,!a)return;const s=t.quiz,r=a.filter((M,w)=>s[w]===M.a).length,u=Object.keys(s).length;e("quiz").innerHTML=a.map((M,w)=>`<div class="qcard"><h3><em>${w+1}</em>${M.q}</h3><div class="opts">${M.opts.map((V,Z)=>`<button class="opt ${s[w]===void 0?"":Z===M.a?"right":s[w]===Z?"wrong":"dim"}" data-q="${w}" data-o="${Z}" ${s[w]!==void 0?"disabled":""}><b>${"ABCD"[Z]}</b>${V}</button>`).join("")}</div></div>`).join("")+`<div class="score">${n("答对 {0} / {1} 题",[r,a.length])}${u===a.length?` · <button class="mini" id="qAgain">${n("重新作答")}</button>`:""}</div>`}e("quiz").onclick=a=>{if(a.target.id==="qAgain")return t.quiz={},G();const s=a.target.closest("button.opt");s&&(t.quiz[+s.dataset.q]=+s.dataset.o,G())};function W(){if(E().quiz)return;const a=t.X.checklist(t.run),s=a.findIndex(M=>!M.ok);S(e("tasks"),a.map((M,w)=>`<li class="${M.ok?"ok":w===s?"next":""}">${M.label}</li>`).join("")),S(e("segs"),a.map((M,w)=>`<i class="${M.ok?"ok":w===s?"next":""}"></i>`).join("")),e("prog").textContent=`${a.filter(M=>M.ok).length} / ${a.length}`;const r=e("stepNow"),u=s<0?n("全部完成"):a[s].label;r.textContent!==u&&(r.textContent=u),r.classList.toggle("done",s<0)}let re="";function se(a=!1){if(E().quiz)return e("opsRow").innerHTML="";const s=t.X.actions(t.run),r=s.map(u=>u.id+u.label+u.cls).join(",");!a&&r===re||(re=r,e("opsRow").innerHTML=s.map(u=>`<button class="op ${u.cls||""}" data-a="${u.id}">${u.label}</button>`).join(""))}e("opsRow").onclick=a=>{const s=a.target.closest("button[data-a]");s&&ce(s.dataset.a)};function we(){const a=t.run;a.running=!1,a.ended=!0,A([{code:"t-end",level:"info"}]),se(!0)}function ce(a){if(a==="play"&&t.run.ended){_(t.run.done),Q(n("实验已重置。"),"info",2400);return}const s=t.run.inflow;if(A(t.X.act(t.run,a)),t.run.flyNow&&(t.run.flyNow=!1,De()),t.run.exp==="fan"&&s!==t.run.inflow){const r=t.extra.slice();if(!t.run.inflow)for(let u=2;u<r.length;u+=4)r[u]=0;t.sim.setExtra(r)}se(!0)}const ee=(a,s)=>a.fmt==="x"?`×${(+s).toFixed(2)}`:a.fmt==="m"?`${s>0?"+":s<0?"−":""}${Math.abs(s).toFixed(1)} m`:a.fmt==="cut"?s>.99?n("关"):`${Math.round(s*100)}%`:a.fmt==="exag"?`×${(s*(t.sim?.L>5e3,1)).toFixed(2)}`:`${s}`;function Ae(){const a=t.run.exp,s=E().quiz?[]:at[a],r=document.activeElement?.closest?.("#controls [data-k]")?.dataset.k;e("controls").innerHTML=s.map(u=>ea(u,t.run.params[u.key],u.kind==="range"?ee(u,t.run.params[u.key]):"")).join(""),ge(!1);for(const u of e("controls").querySelectorAll(".thumb[data-thumb]"))Yn(u.dataset.thumb).then(M=>{M&&(u.style.backgroundImage=`url(${M})`)});r&&e("controls").querySelector(`[data-k="${r}"][aria-checked="true"], input[data-k="${r}"]`)?.focus()}function ge(a=!1){for(const s of e("controls").querySelectorAll(".seg"))ta(s,a)}new ResizeObserver(()=>ge(!1)).observe(e("controls"));function ye(a,s){t.run.params[a]=s,t.params[t.run.exp][a]=s,(at[t.run.exp].find(u=>u.key===a)?.restart||t.X.restart.includes(a))&&(_(t.run.done),Q(n("条件已改变，实验重新开始。"),"info",2600))}e("controls").oninput=a=>{const s=a.target.dataset.k;if(!s||a.target.type!=="range")return;const r=at[t.run.exp].find(M=>M.key===s);s==="cut"&&(t.run.cutTo=0),r.restart||ye(s,+a.target.value);const u=e("controls").querySelector(`b[data-v="${s}"]`);u&&(u.textContent=ee(r,+a.target.value))},e("controls").onchange=a=>{const s=a.target.dataset.k;(s&&at[t.run.exp].find(u=>u.key===s))?.restart&&ye(s,+a.target.value)};function D(a){const s=at[t.run.exp].find(u=>u.key===a.dataset.k),r=s.opts.find(([u])=>String(u)===a.dataset.val)[0];t.run.params[s.key]!==r&&(na(a.parentElement,r),ye(s.key,r))}e("controls").onclick=a=>{const s=a.target.closest('[role="radio"][data-k]');s&&D(s)},e("controls").onkeydown=a=>aa(a,D);function pe(){const a=t.run,s=a.m||{},r=[];if(a.exp==="real")return a.params.site,r.push([n("数据"),"Copernicus GLO-30"],[n("垂直夸张"),`×${l.exag.toFixed(1)}`]),r;const u=E().maxYears;return r.push([a.ended?n("模拟时间 · 已结束"):n("模拟时间"),u?`${L()}<small>/ ${K(u)}</small>`:L(),{progress:u?(a.years||0)/u:null,ended:!!a.ended}]),a.exp==="valley"&&r.push([n("最大下切"),`${(s.maxCut||0).toFixed(1)}<small>m</small>`],[n("降雨"),`×${a.params.rainK.toFixed(1)}`]),a.exp==="fan"&&r.push([n("最大堆积厚度"),`${(s.maxDep||0).toFixed(1)}<small>m</small>`],[n("扇顶 / 扇缘砾石"),a.sort?.n?`${Math.round(a.sort.apex*100)}<small>%</small> / ${Math.round(a.sort.toe*100)}<small>%</small>`:"—"]),(a.exp==="bend"||a.exp==="cutoff")&&r.push([n("弯曲度"),(a.sinuosity||1).toFixed(2)],[n("牛轭湖"),`${t.meander?.oxbows.length||0}`]),a.exp==="delta"&&r.push([n("新增陆地"),`${Math.max(0,Math.round((s.landGain||0)*(t.sim.L/t.sim.M)**2/1e4)/100)}<small>km²</small>`],[n("海平面"),ee({fmt:"m"},a.params.seaK)]),r}function fe(){S(e("readouts"),pe().map(([a,s,r])=>{const u=r?.progress!=null?`<i class="tp"><s style="width:${(Math.min(1,r.progress)*100).toFixed(1)}%"></s></i>`:"";return`<div class="ro${r?.ended?" ended":""}"><b>${s}</b><span>${a}</span>${u}</div>`}).join(""))}let ze=[];function He(){const a=t.run.exp,s=t.sim,r=(u,M,w=4)=>()=>{const V=Math.floor(M*s.M)*s.M+Math.floor(u*s.M),Z=t.sum?t.sum[V*8]+t.sum[V*8+1]:20;return f.worldOf(s,u,M,Z+w)};if(a==="valley")return[{text:n("海"),at:r(.5,.04,0)},{text:n("抬升的高地"),at:r(.85,.9,6)}];if(a==="fan")return[{text:n("出山口"),at:r(ut[0],ut[1]+.02,6)},{text:n("扇缘"),at:r(.5,.36,2),when:u=>u.done.fan}];if(a==="delta")return[{text:n("河口"),at:r(.5,.56,3)},{text:n("海"),at:r(.2,.25,1)}];if(a==="bend"||a==="cutoff"){const u=w=>()=>{const V=t.meander,Z=V.pts;let $=3,J=0;const ie=V.polyline();for(let Ue=5;Ue<Z.length-5;Ue++)Math.abs(ie[Ue].k)>Math.abs(J)&&(J=ie[Ue].k,$=Ue);const te=Z[$-1],ae=Z[$+1],X=Math.hypot(ae.x-te.x,ae.y-te.y)||1,le=-(ae.y-te.y)/X,Ee=(ae.x-te.x)/X,Ce=Math.sign(J)*(w?-1:1)*V.width*.8;return r((Z[$].x+le*Ce)/s.L,(Z[$].y+Ee*Ce)/s.L,3)()},M=[{text:n("凹岸（侵蚀）"),at:u(!0)},{text:n("凸岸（堆积）"),at:u(!1)}];return a==="cutoff"&&M.push({text:n("牛轭湖"),at:()=>{const w=t.meander.oxbows.at(-1);if(!w)return null;const V=w.pts[Math.floor(w.pts.length/2)];return r(V.x/s.L,V.y/s.L,2)()}}),M}return[]}function Se(){const a=e("labels");a.innerHTML="",ze=E().quiz?[]:He().map(s=>{const r=document.createElement("div");return r.className="tag",r.innerHTML=`<s></s><i></i><span>${s.text}</span>`,a.appendChild(r),{el:r,l:s}})}function Je(){if(!t.labels)return;const[a,s]=f.size();for(const{el:r,l:u}of ze){const M=(!u.when||u.when(t.run))&&u.at();if(!M){r.hidden=!0;continue}const w=f.project(M);r.hidden=w.behind||w.x<0||w.y<0||w.x>a||w.y>s,r.style.transform=`translate(${w.x.toFixed(1)}px, ${w.y.toFixed(1)}px)`,r.firstChild.style.cssText="width:30px;transform:rotate(-1.5708rad)",r.lastChild.style.left="0px",r.lastChild.style.top="-30px"}}const We=o.get("debug")==="1";function Oe(){const a=e("debug");if(a.hidden=!We||!t.sim||t.run.exp==="real"||!!E().quiz,a.hidden)return;const s=t.sim.params;a.innerHTML=`<div class="dh"><b>Tuning · ${t.run.exp}</b><button id="dbgCopy">Copy JSON</button></div><div class="dperf" id="dbgPerf"></div><label>steps / frame <input type="range" data-dbg="spf" min="0" max="40" step="1" value="${p}"><i>${p}</i></label><div class="dh"><b>Look</b></div>`+Gt.map(([r,u,M,w])=>{const V=r==="fogK"?+(l.fog*t.sim.L).toFixed(3):r==="renderScale"?f.quality().scale:l[r];return`<label>${r} <input type="range" data-look="${r}" min="${u}" max="${M}" step="${w}" value="${V}"><i>${V}</i></label>`}).join("")+'<div class="dh"><b>Simulation</b></div>'+Tt.map(([r,u,M,w])=>{const V=t.base[r]??s[r];return`<label>${r} <input type="range" data-dbg="${r}" min="${u}" max="${M}" step="${w}" value="${V}"><i>${V}</i></label>`}).join("")}e("debug").oninput=a=>{const s=a.target.dataset.look;if(s){const M=+a.target.value;s==="fogK"?l.fog=M/t.sim.L:s==="renderScale"?f.setQuality({scale:M}):l[s]=M,a.target.nextElementSibling.textContent=M;return}const r=a.target.dataset.dbg;if(!r)return;const u=+a.target.value;r==="spf"?(p=u,b=!0):(t.sim.params[r]=u,t.base[r]=u),a.target.nextElementSibling.textContent=u},e("debug").onclick=a=>{if(a.target.id!=="dbgCopy")return;const s=Object.fromEntries(Tt.map(([r])=>[r,t.base[r]??t.sim.params[r]]));s.look=Object.fromEntries(Gt.map(([r])=>[r,r==="fogK"?l.fog*t.sim.L:r==="renderScale"?f.quality().scale:l[r]])),navigator.clipboard?.writeText(JSON.stringify(s)),a.target.textContent="Copied"};function Ne(a){const s=t.run,r=s.params,u=t.sim.params,M=t.base;if(l.overlay=r.overlay??0,s.exp==="valley")u.rain=M.rain*r.rainK,u.uplift=M.uplift*r.upliftK,l.rain=s.running&&r.rainK>.05?Math.min(1,.4+r.rainK*.4):0,l.cloud=.45+.25*Math.min(1,r.rainK),l.cut=r.cut>.99?1.01:r.cut;else if(s.exp==="fan")u.inflowC=M.inflowC*r.supplyK*(1+s.flood*.8),u.inflowF=M.inflowF*r.supplyK*(1+s.flood*.8),u.inflowQ=s.inflow?M.inflowQ*(1+s.flood*1.4):0;else if(s.exp==="delta")u.inflowC=M.inflowC*r.supplyK,u.inflowF=M.inflowF*r.supplyK,u.sea=M.sea+r.seaK;else if(t.meander){if(s.running){const Z=t.meander.cutoffs;for(const $ of da((t.lastDY||0)/fa))t.meander.step($,{flood:1+(s.flood||0)*4});s.cutoffs=t.meander.cutoffs,t.meander.cutoffs>Z&&(t.chT=1),s.sinuosity=t.meander.sinuosity(),s.oxbowFill=t.meander.oxbows.at(-1)?.fill||0,u.inflowQ=M.inflowQ*(1+(s.flood||0)*1.2),t.chT+=a,t.chT>.4&&(t.chT=0,xe())}const w=t.meander.pts,V=w[Math.floor(w.length*.25)];l.dye=s.dye?1:0,l.dyeAt=[V.x/t.sim.L,V.y/t.sim.L]}s.exp==="real"&&t.siteInfo&&(l.exag=t.siteInfo.exag*r.exagK,l.baseY=t.siteInfo.min-.03*t.sim.L/l.exag,t.hf&&t.hf.exag!==l.exag&&(t.hf.exag=l.exag,f.setScene(Et({L:t.sim.L,baseY:l.baseY,exag:l.exag,top:t.top,plateYaw:l.plateYaw}))))}let je=performance.now(),Ie=0,Ze=0,Pe=0,et=0;document.addEventListener("visibilitychange",()=>{document.hidden||(je=performance.now(),d.hold(1))});async function pt(){if(!t.sim||t.run.exp==="real"||t.reading)return;t.reading=!0;const a=t.sim,s=t.run,r=await a.summary();if(t.reading=!1,a!==t.sim||s!==t.run)return;if(t.sum=r,t.hf&&a.M===$e){const M=t.hf.data;for(let w=0;w<$e*$e;w++)M[w]=r[w*8]+r[w*8+1]}if(!t.first){t.first=r.slice();return}const u=Ut(r,t.first,a.M,{sea:s.exp==="delta"?a.params.sea:null,zone:s.exp==="fan"?(M,w)=>w<ut[1]+.01:null});s.exp==="delta"&&(u.maxCutLand=Ut(r,t.first,a.M,{zone:(M,w)=>w>.6}).maxCut),s.exp==="fan"&&(s.sort=pa(r,t.first,a.M,ut,.32)),s.m=u,A(t.X.observe(s,u))}function q(a){requestAnimationFrame(q);const s=a-je,r=Math.min(.05,s/1e3);je=a,t.clock+=r;const u=t.run,M=!!E().quiz,w=!!(t.sim&&u&&!M&&u.exp!=="real"&&u.running&&p>0);if(t.sim&&u&&!M){if(Ne(r),t.lastDY=0,w){const $=ia(p,u.params.speed||1),J=t.sim.params;J.morph=(t.base.morph??J.morph)*$.boost;const ie=J.dt*J.morph*vn,te=E().maxYears??1/0,ae=la($.steps,u.years,ie,te);ae>0&&t.sim.step(ae);const X=ca(u.years,ae*ie,te);t.lastDY=X.years-u.years,u.years=X.years,X.ended&&we()}u.t+=u.running?r:0,A(t.X.tick(u,r)),t.sumT+=r,t.sumT>.6&&(u.running||!t.first)&&(t.sumT=0,pt())}Ie+=r,Ie>.15&&(Ie=0,fe(),se(),W(),!M&&!t.seen[E().id]&&!t.discAt&&t.X.checklist(t.run).every($=>$.ok)&&(t.discAt=t.clock+3),t.discAt&&t.clock>=t.discAt&&(t.discAt=0,C())),f.tick(r);const V=w||f.moving()||l.rain>0||l.dye>0||f.sizeChanged()||u?.exp==="real"&&!u.loaded,Z=V?0:M?.1:.05;if(!(!t.sim||t.clock-Ze<Z)&&(Ze=t.clock,V&&x==="auto"?d.update(s)!==null&&g():d.hold(.3),f.render(t.sim,r),Je(),We&&(Pe+=s,et++,Pe>500))){const $=f.quality(),J=e("dbgPerf");J&&(J.textContent=`${(1e3/(Pe/et)).toFixed(0)} fps · ${x}${x==="auto"?` rung ${d.rung}`:""} · canvas ${$.canvas.join("×")} · render ${$.internal.join("×")} · dpr ${(window.devicePixelRatio||1).toFixed(2)} · msaa ${$.samples} · spf ${p}`),Pe=et=0}}window.addEventListener("keydown",a=>{a.target.closest("input,select,textarea")||(a.key===","&&Y(t.lesson-1),a.key==="]"&&U(!e("dock").classList.contains("min")),a.key==="Escape"&&(B("tasks","stepsBtn",!1),B("logPop","bLog",!1)),a.key==="."&&Y(t.lesson+1),a.key===" "&&(a.preventDefault(),ce("play")))}),Y(+(o.get("lesson")||1)-1),document.body.classList.add("ready"),requestAnimationFrame(a=>{je=a,q(a)}),window.__river={lesson:a=>Y(a),act:a=>ce(a),set:(a,s)=>{ye(a,s),Ae()},get run(){return t.run},get sim(){return t.sim},renderer:f}}function Ra(){return Zt.useLayoutEffect(()=>{document.title=n("流水地貌 · RiverLab"),La()},[]),z.jsxs("div",{id:"app",children:[z.jsx("canvas",{id:"c3"}),z.jsx("div",{className:"scrim l"}),z.jsx("div",{className:"scrim t"}),z.jsx("div",{className:"scrim b"}),z.jsx("div",{id:"labels"}),z.jsxs("nav",{className:"topl fade",children:[z.jsx("a",{className:"back",href:yt("/"),children:"← WEDULAB"}),z.jsx(en,{}),z.jsx("button",{id:"bClassroom",className:"tlink",title:n("课堂模式：放大舞台、面板与讲解文字"),children:n("大屏")}),z.jsxs("button",{id:"bReset",className:"tlink reset",title:n("重做实验"),children:["↺ ",n("重做实验")]}),z.jsx("button",{id:"bLabels",className:"tlink",children:n("名称标注")}),z.jsx("button",{id:"bQuality",className:"tlink",title:n("画质：自动按流畅度调整，或固定为高、中、低")})]}),z.jsx("nav",{id:"chapters",className:"chapters fade"}),z.jsxs("section",{id:"chapter",className:"fade",children:[z.jsxs("div",{className:"kicker",children:[z.jsx("span",{id:"lNum"}),z.jsx("i",{}),z.jsx("span",{id:"lSub"})]}),z.jsx("h1",{id:"lTitle"}),z.jsx("div",{className:"cite",id:"lCite"}),z.jsxs("div",{id:"cMore",children:[z.jsx("div",{id:"lesson"}),z.jsx("div",{id:"quiz",hidden:!0})]}),z.jsxs("div",{className:"cnav",children:[z.jsx("button",{id:"bPrev",title:n("上一个课题 (,)"),children:"‹"}),z.jsx("button",{id:"lPick",title:n("选择课题"),children:z.jsx("b",{id:"lCount"})}),z.jsx("button",{id:"bNext",title:n("下一个课题 (.)"),children:"›"}),z.jsx("button",{id:"bFold",className:"txt",children:n("讲解")})]}),z.jsx("div",{id:"lMenu",hidden:!0})]}),z.jsx("div",{id:"stats",className:"fade","aria-live":"off",children:z.jsx("div",{id:"readouts"})}),z.jsxs("div",{id:"stage",className:"fade",children:[z.jsx("div",{id:"toast",role:"status"}),z.jsx("ol",{id:"tasks",className:"glass",hidden:!0}),z.jsxs("div",{id:"steps",className:"glass",children:[z.jsxs("button",{id:"stepsBtn","aria-expanded":"false",title:n("全部步骤"),children:[z.jsx("span",{className:"sl",children:n("实验步骤")}),z.jsx("span",{id:"prog"}),z.jsx("span",{id:"segs"}),z.jsx("span",{id:"stepNow"})]}),z.jsx("button",{id:"bDisc",className:"mini",hidden:!0,children:n("结论")})]}),z.jsx("div",{id:"ops",children:z.jsx("div",{id:"opsRow"})})]}),z.jsxs("aside",{id:"dock",className:"glass fade",children:[z.jsxs("div",{className:"dock-h",children:[z.jsxs("button",{id:"bDock",className:"dock-t","aria-expanded":"true",title:n("收起 / 展开条件面板 (])"),children:[z.jsx("span",{children:n("条件")}),z.jsx("svg",{viewBox:"0 0 16 16",children:z.jsx("path",{d:"M4 10l4-4 4 4"})})]}),z.jsxs("button",{id:"bLog",className:"chip","aria-expanded":"false",title:n("实验记录"),children:[n("记录")," ",z.jsx("b",{id:"logN",children:"0"})]})]}),z.jsx("div",{id:"controls"})]}),z.jsxs("div",{id:"logPop",className:"glass",hidden:!0,children:[z.jsx("div",{className:"pop-h",children:n("实验记录")}),z.jsx("ol",{id:"log"})]}),z.jsx("div",{id:"debug",hidden:!0}),z.jsx("div",{id:"nogpu",hidden:!0,children:z.jsxs("div",{children:[z.jsx("b",{children:n("这个实验需要 WebGPU")}),z.jsx("p",{children:n("流水地貌实验用显卡实时计算水流与侵蚀。请用最新版的 Chrome、Edge 或 Safari 打开本页。")}),z.jsx("a",{href:yt("/"),children:n("返回首页")})]})}),z.jsx("div",{id:"disc",hidden:!0,children:z.jsxs("div",{className:"disc-in",children:[z.jsx("small",{children:n("发现")}),z.jsx("b",{id:"discYear"}),z.jsx("h2",{id:"discHead"}),z.jsx("p",{id:"discNext"}),z.jsxs("div",{className:"disc-btns",children:[z.jsx("button",{id:"dNext",className:"op hero"}),z.jsx("button",{id:"dStay",className:"op ghost",children:n("留在这里继续实验")})]})]})})]})}export{Ra as default};
