/* @component sun-earth-moon */
import { P, grp } from "../../_shared/lab-kit.js";

export function SunEarthMoon({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, phase = 0.5, ...rest }) {
  const yaw = phase * Math.PI * 2;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.34, 0.38, 0.05, 48], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.01, 0.01, 0.05, 12], { at: [0.42, 0.03, 0], kind: "brass" }),
    P.tor([0.42, 0.005, 6, 64], { at: [0, 0.06, 0], rot: [Math.PI / 2, 0, 0], kind: "brass", opacity: 0.45 }),
    P.cyl([0.035, 0.045, 0.56, 20], { at: [0, 0.31, 0], kind: "brass" }),
    P.sph([0.125, 32, 24], { at: [0, 0.63, 0], kind: "bulbOn", color: "#ffd873" }),
    P.sph([0.14, 20, 14], { at: [0, 0.63, 0], kind: "orange", opacity: 0.16 }),
    grp(
      { rotation: [0, yaw, 0] },
      P.cyl([0.011, 0.011, 0.34, 12], { at: [0.21, 0.38, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.05, 14], { at: [0.06, 0.38, 0], kind: "brass" }),
      grp(
        { position: [0.42, 0.38, 0] },
        P.cyl([0.012, 0.012, 0.12, 10], { at: [0, 0.06, 0], kind: "steel" }),
        P.sph([0.072, 28, 20], { kind: "water", color: "#3f7fc4" }),
        P.sph([0.074, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.3], { scl: [1, 1, 1], kind: "leaf", opacity: 0.75 }),
        P.cyl([0.008, 0.008, 0.14, 10], { at: [0.08, 0.09, 0], rot: [0, 0, -0.7], kind: "steel" }),
        P.sph([0.026, 20, 14], { at: [0.15, 0.14, 0.02], kind: "white" }),
        P.tor([0.09, 0.003, 6, 32], { at: [0.09, 0.05, 0.02], rot: [Math.PI / 2, 0.3, 0], kind: "brass", opacity: 0.5 })
      )
    ),
    P.box([0.16, 0.02, 0.06], { at: [0, 0.055, 0.3], kind: "ivory" })
  );
}

export const Component = SunEarthMoon;
export default SunEarthMoon;

/* @component solar-system */
import { P, grp } from "../../_shared/lab-kit.js";

const PLANETS = [
  { r: 0.28, size: 0.042, kind: "sand", tilt: 0.02 },
  { r: 0.38, size: 0.06, kind: "yellow", tilt: 0.05 },
  { r: 0.5, size: 0.065, kind: "water", tilt: 0.03 },
  { r: 0.62, size: 0.05, kind: "orange", tilt: 0.06 },
  { r: 0.78, size: 0.1, kind: "wood", tilt: 0.04 },
  { r: 0.94, size: 0.088, kind: "sand", tilt: 0.05 },
  { r: 1.08, size: 0.07, kind: "water", tilt: 0.07 },
  { r: 1.22, size: 0.066, kind: "blue", tilt: 0.06 },
];

export function SolarSystem({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, spread = 1, ...rest }) {
  const k = Math.max(0.5, Math.min(1.4, spread));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([1.12 * k, 1.16 * k, 0.04, 64], { at: [0, 0.02, 0], kind: "darkIron" }),
    P.sph([0.16, 40, 28], { at: [0, 0.42, 0], kind: "bulbOn", color: "#ffcf5c" }),
    P.sph([0.19, 24, 16], { at: [0, 0.42, 0], kind: "orange", opacity: 0.18 }),
    grp(
      { rotation: [-0.2, 0, 0] },
      PLANETS.map((p, i) => {
        const a = (i / PLANETS.length) * Math.PI * 2 + 0.4;
        const r = p.r * k;
        return grp(
          { key: "orbit" + i },
          P.tor([r, 0.006, 6, 72], { at: [0, 0.42, 0], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.75 }),
          P.cyl([0.006, 0.006, r, 8], { at: [Math.cos(a) * r * 0.5, 0.42, Math.sin(a) * r * 0.5], rot: [0, -a, Math.PI / 2], kind: "brass", opacity: 0.5 }),
          P.sph([p.size, 24, 18], { at: [Math.cos(a) * r, 0.42, Math.sin(a) * r], kind: p.kind }),
          i === 4 && P.tor([p.size * 1.9, 0.008, 6, 32], { at: [Math.cos(a) * r, 0.42, Math.sin(a) * r], rot: [Math.PI / 2 + p.tilt, 0.4, 0], kind: "sand", opacity: 0.7 })
        );
      })
    ),
    P.cyl([0.03, 0.04, 0.4, 16], { at: [0, 0.22, 0], kind: "brass" }),
    P.box([0.3, 0.02, 0.08], { at: [0, 0.05, 1.32 * k], kind: "ivory" })
  );
}

export const Component = SolarSystem;
export default SolarSystem;

/* @component water-cycle */
import { P, grp } from "../../_shared/lab-kit.js";

export function WaterCycle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, rain = 0.6, ...rest }) {
  const drops = Array.from({ length: Math.round(rain * 18) }, (_, i) =>
    P.cyl([0.008, 0.004, 0.08, 8], {
      key: "drop" + i,
      at: [-0.42 + (i % 6) * 0.12 + Math.sin(i) * 0.02, 0.62 - Math.floor(i / 6) * 0.12, -0.18 + ((i * 7) % 5) * 0.07],
      kind: "water",
      opacity: 0.75,
    })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.3, 0.06, 0.9], { at: [0, 0.03, 0], kind: "soil" }),
    P.cyl([0.28, 0.5, 0.5, 32, 1, true], { at: [-0.34, 0.31, -0.06], kind: "green" }),
    P.cone([0.14, 0.3, 24], { at: [-0.34, 0.7, -0.06], kind: "leaf" }),
    P.box([0.52, 0.02, 0.8], { at: [0.36, 0.07, 0], kind: "water", opacity: 0.85 }),
    P.box([1.26, 0.012, 0.86], { at: [0, 0.065, 0], kind: "water", opacity: 0.25 }),
    P.cyl([0.09, 0.1, 0.05, 20], { at: [0.34, 0.75, 0.04], kind: "water", color: "#cfe6f2", opacity: 0.85 }),
    P.sph([0.15, 16, 12], { at: [0.5, 0.66, 0.02], kind: "white", opacity: 0.85 }),
    P.sph([0.1, 16, 12], { at: [0.6, 0.7, 0.04], kind: "white", opacity: 0.8 }),
    ...drops,
    P.cyl([0.007, 0.007, 0.42, 8], { at: [-0.16, 0.5, 0.1], rot: [0, 0, 0.35], kind: "red", opacity: 0.45 }),
    P.cone([0.022, 0.06, 10], { at: [-0.02, 0.68, 0.1], rot: [0, 0, -0.9], kind: "red", opacity: 0.5 }),
    P.cyl([0.007, 0.007, 0.3, 8], { at: [0.44, 0.3, 0.16], rot: [Math.PI / 2, 0, 0], kind: "red", opacity: 0.4 }),
    P.cone([0.02, 0.05, 10], { at: [0.44, 0.3, 0.02], rot: [-Math.PI / 2, 0, 0], kind: "red", opacity: 0.45 }),
    P.sph([0.05, 16, 12], { at: [-0.62, 0.9, 0.2], kind: "bulbOn", opacity: 0.5 })
  );
}

export const Component = WaterCycle;
export default WaterCycle;

/* @component volcano */
import { P, grp } from "../../_shared/lab-kit.js";

export function Volcano({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, eruption = 0.6, ...rest }) {
  const smoke = Array.from({ length: Math.round(6 + eruption * 10) }, (_, i) =>
    P.sph([0.05 + (i % 3) * 0.02, 12, 10], {
      key: "smoke" + i,
      at: [Math.sin(i * 1.7) * 0.08, 0.72 + i * 0.055, Math.cos(i * 1.3) * 0.08],
      kind: "white",
      opacity: 0.36 - i * 0.014,
    })
  );
  const lavas = [];
  for (const az of [0.25, 2.4, 4.55]) {
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const y = 0.69 - t * 0.6;
      const r = 0.1 + (0.52 * (0.71 - y)) / 0.66 + 0.012;
      lavas.push(
        P.sph([0.03 - t * 0.014, 10, 8], {
          key: "lava" + az + "-" + i,
          at: [Math.sin(az) * r, y, Math.cos(az) * r],
          kind: "magma",
        })
      );
    }
  }
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.34, 0.05, 1.04], { at: [0, 0.025, 0], kind: "soil" }),
    P.cyl([0.1, 0.62, 0.66, 40, 1, true], { at: [0, 0.38, 0], kind: "soil" }),
    P.tor([0.1, 0.014, 8, 32], { at: [0, 0.705, 0], rot: [Math.PI / 2, 0, 0], kind: "darkIron" }),
    P.cyl([0.095, 0.095, 0.02, 32], { at: [0, 0.69, 0], kind: "magma" }),
    ...lavas,
    ...smoke,
    eruption > 0.8 && P.sph([0.05, 12, 10], { at: [0.06, 0.86, -0.03], kind: "orange", opacity: 0.7 }),
    P.box([0.24, 0.02, 0.06], { at: [0, 0.06, 0.44], kind: "ivory" })
  );
}

export const Component = Volcano;
export default Volcano;

/* @component seismograph */
import { P, grp } from "../../_shared/lab-kit.js";

export function Seismograph({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, swing = 0.2, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.8, 0.06, 0.5], { at: [0, 0.03, 0], kind: "castIron" }),
    P.box([0.08, 0.9, 0.1], { at: [-0.3, 0.48, -0.16], kind: "darkIron" }),
    P.box([0.08, 0.9, 0.1], { at: [0.3, 0.48, -0.16], kind: "darkIron" }),
    P.box([0.7, 0.08, 0.12], { at: [0, 0.9, -0.16], kind: "darkIron" }),
    P.cyl([0.012, 0.012, 0.5, 10], { at: [0, 0.66, -0.05], kind: "steel" }),
    grp(
      { position: [0, 0.4, -0.05], rotation: [0, 0, swing] },
      P.cyl([0.09, 0.09, 0.05, 24], { at: [0, 0.04, 0], rot: [Math.PI / 2, 0, 0], kind: "brass" }),
      P.cyl([0.012, 0.012, 0.34, 10], { at: [0, 0.22, 0], kind: "steel" }),
      P.box([0.012, 0.02, 0.24], { at: [0.1, 0.06, 0.1], rot: [0, 0.3, 0], kind: "deepRed" })
    ),
    P.cyl([0.18, 0.18, 0.34, 36], { at: [0, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.cyl([0.185, 0.185, 0.3, 36, 1, true], { at: [0, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "ivory", opacity: 0.65 }),
    Array.from({ length: 5 }, (_, i) =>
      P.tor([0.186, 0.004, 6, 32], { key: "sgr" + i, at: [-0.1 + i * 0.05, 0.26, 0.12], rot: [0, Math.PI / 2, 0], kind: "black", opacity: 0.4 })
    ),
    P.cyl([0.012, 0.012, 0.5, 10], { at: [0.34, 0.26, 0.12], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.box([0.1, 0.1, 0.05], { at: [0.56, 0.26, 0.12], kind: "darkIron" })
  );
}

export const Component = Seismograph;
export default Seismograph;

/* @component celestial-globe */
import { P, grp } from "../../_shared/lab-kit.js";

export function CelestialGlobe({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0.4, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.34, 0.04, 40], { at: [0, 0.02, 0], kind: "darkWood" }),
    P.cyl([0.03, 0.04, 0.2, 16], { at: [0, 0.14, 0], kind: "brass" }),
    P.tor([0.46, 0.018, 10, 64], { at: [0, 0.6, 0], rot: [0, 0, 0], kind: "brass" }),
    P.tor([0.44, 0.012, 8, 64], { at: [0, 0.6, 0], rot: [Math.PI / 2, 0, 0], kind: "brass", opacity: 0.8 }),
    grp(
      { position: [0, 0.6, 0], rotation: [0, 0, tilt] },
      P.sph([0.34, 40, 28], { kind: "water", color: "#2c4f86" }),
      P.sph([0.345, 20, 14, 0, Math.PI * 2, 0, Math.PI], { kind: "film", opacity: 0.2 }),
      [0, 0.18, -0.18, 0.3, -0.3].map((y, i) => {
        const r = Math.sqrt(Math.max(0.02, 0.34 * 0.34 - y * y));
        return P.tor([r, 0.003, 6, 48], { key: "gl" + i, at: [0, y, 0], rot: [Math.PI / 2, 0, 0], kind: "ivory", opacity: 0.35 });
      }),
      Array.from({ length: 12 }, (_, i) =>
        P.sph([0.012, 8, 6], {
          key: "star" + i,
          at: [Math.sin(i * 2.3) * 0.32, Math.cos(i * 1.7) * 0.3, Math.sin(i * 3.1) * 0.3],
          kind: "bulbOn",
          opacity: 0.8,
        })
      ),
      P.cyl([0.012, 0.012, 0.76, 10], { at: [0, 0, 0], rot: [0, 0, Math.PI / 2], kind: "brass" })
    ),
    P.cyl([0.03, 0.03, 0.16, 12], { at: [0, 0.38, 0], kind: "brass" }),
    P.box([0.2, 0.02, 0.06], { at: [0, 0.05, 0.28], kind: "ivory" })
  );
}

export const Component = CelestialGlobe;
export default CelestialGlobe;
