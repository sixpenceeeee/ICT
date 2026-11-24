/* @component vernier-caliper */
import { P, grp } from "../../_shared/lab-kit.js";

export function VernierCaliper({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, reading = 2.46, ...rest }) {
  const shift = Math.max(0, Math.min(15, reading)) * 0.1;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([1.7, 0.05, 0.13], { at: [0, 0.06, 0], kind: "steel" }),
    P.box([1.66, 0.006, 0.1], { at: [0, 0.088, 0], kind: "ivory" }),
    Array.from({ length: 31 }, (_, i) =>
      P.box([0.005, 0.004, i % 10 === 0 ? 0.06 : i % 5 === 0 ? 0.04 : 0.025], {
        key: "ms" + i,
        at: [-0.8 + i * 0.053, 0.092, 0.02],
        kind: "black",
      })
    ),
    grp(
      { position: [-0.8, 0.06, 0] },
      P.box([0.05, 0.26, 0.13], { at: [0, 0.09, 0], kind: "steel" }),
      P.box([0.12, 0.05, 0.13], { at: [0.06, 0.2, 0], kind: "steel" }),
      P.box([0.1, 0.16, 0.11], { at: [0.03, -0.02, 0], kind: "steel" })
    ),
    grp(
      { position: [-0.8 + shift, 0.06, 0] },
      P.box([0.26, 0.07, 0.14], { at: [0, 0.02, 0], kind: "chrome" }),
      P.box([0.22, 0.005, 0.11], { at: [0, 0.058, 0], kind: "ivory" }),
      Array.from({ length: 11 }, (_, i) =>
        P.box([0.004, 0.004, i % 5 === 0 ? 0.05 : 0.03], { key: "vs" + i, at: [-0.09 + i * 0.018, 0.062, 0.02], kind: "black" })
      ),
      P.box([0.05, 0.2, 0.13], { at: [0.04, 0.1, 0], kind: "chrome" }),
      P.box([0.12, 0.05, 0.13], { at: [0.1, 0.2, 0], kind: "chrome" }),
      P.box([0.1, 0.16, 0.11], { at: [0.07, -0.02, 0], kind: "chrome" }),
      P.cyl([0.05, 0.05, 0.03, 24], { at: [0.02, 0.075, 0.09], rot: [Math.PI / 2, 0, 0], kind: "brass" })
    ),
    P.cyl([0.012, 0.012, 0.9, 12], { at: [0.55, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.box([0.05, 0.1, 0.05], { at: [1.0, 0.06, 0], kind: "chrome" })
  );
}

export const Component = VernierCaliper;
export default VernierCaliper;

/* @component stopwatch */
import { P, grp } from "../../_shared/lab-kit.js";

export function Stopwatch({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, seconds = 12.5, ...rest }) {
  const main = (seconds % 60) / 60;
  const sub = Math.floor(seconds / 60) / 15;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.24, 0.24, 0.08, 48], { at: [0, 0.04, 0], kind: "chrome" }),
    P.cyl([0.225, 0.225, 0.005, 48], { at: [0, 0.083, 0], kind: "ivory" }),
    Array.from({ length: 60 }, (_, i) => {
      const a = (i / 60) * Math.PI * 2;
      return P.box([0.006, 0.004, i % 5 === 0 ? 0.03 : 0.016], {
        key: "st" + i,
        at: [Math.sin(a) * 0.19, 0.087, Math.cos(a) * 0.19],
        rot: [0, a, 0],
        kind: i === 0 ? "deepRed" : "black",
      });
    }),
    P.box([0.012, 0.006, 0.17], { at: [0, 0.092, 0.085], rot: [0, -main * Math.PI * 2, 0], kind: "black" }),
    P.cyl([0.018, 0.018, 0.008, 16], { at: [0, 0.09, 0], kind: "black" }),
    P.cyl([0.075, 0.075, 0.012, 32], { at: [0, 0.092, -0.03], kind: "ivory" }),
    P.box([0.01, 0.004, 0.06], { at: [0, 0.1, -0.03], rot: [0, -sub * Math.PI * 2, 0], kind: "deepRed" }),
    P.cyl([0.035, 0.035, 0.08, 20], { at: [0.24, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "chrome" }),
    P.cyl([0.03, 0.03, 0.03, 20], { at: [0.29, 0.06, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.055, 0.012, 10, 28], { at: [-0.22, 0.04, 0], rot: [0, Math.PI / 2, 0], kind: "chrome" })
  );
}

export const Component = Stopwatch;
export default Stopwatch;

/* @component photogate */
import { P, grp } from "../../_shared/lab-kit.js";

export function Photogate({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, blocked = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.34, 0.04, 0.22], { at: [0, 0.02, 0], kind: "castIron" }),
    P.cyl([0.035, 0.045, 0.62, 20], { at: [0, 0.33, 0], kind: "aluminum" }),
    P.box([0.3, 0.06, 0.08], { at: [0.12, 0.66, 0], kind: "bakelite" }),
    P.box([0.06, 0.24, 0.08], { at: [0, 0.54, 0], kind: "bakelite" }),
    P.box([0.06, 0.2, 0.08], { at: [0.24, 0.54, 0], kind: "bakelite" }),
    P.cyl([0.026, 0.026, 0.02, 20], { at: [0.025, 0.5, 0.045], rot: [Math.PI / 2, 0, 0], kind: "deepRed" }),
    P.cyl([0.026, 0.026, 0.02, 20], { at: [0.215, 0.5, 0.045], rot: [Math.PI / 2, 0, 0], kind: "black" }),
    P.cyl([0.008, 0.008, 0.19, 10], { at: [0.12, 0.5, 0.045], rot: [0, 0, Math.PI / 2], kind: blocked ? "darkIron" : "red", opacity: 0.55 }),
    P.sph([0.014, 12, 10], { at: [0.12, 0.66, 0.05], kind: blocked ? "red" : "green" }),
    P.cyl([0.03, 0.03, 0.05, 12], { at: [-0.14, 0.05, 0.09], rot: [Math.PI / 2, 0, 0], kind: "black" })
  );
}

export const Component = Photogate;
export default Photogate;

/* @component spark-timer */
import { P, grp } from "../../_shared/lab-kit.js";

export function SparkTimer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, dots = 6, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.56, 0.18, 0.34], { at: [0, 0.09, 0], kind: "castIron" }),
    P.box([0.5, 0.05, 0.28], { at: [0, 0.2, 0], kind: "black" }),
    P.box([0.06, 0.12, 0.26], { at: [-0.28, 0.26, 0], kind: "bakelite" }),
    P.cyl([0.05, 0.05, 0.02, 24], { at: [-0.28, 0.33, 0], kind: "ivory" }),
    P.cyl([0.008, 0.008, 0.06, 10], { at: [-0.28, 0.36, 0], kind: "steel" }),
    P.box([0.9, 0.004, 0.11], { at: [0.35, 0.23, 0], kind: "ivory" }),
    Array.from({ length: Math.max(1, Math.min(14, Math.round(dots))) }, (_, i) =>
      P.cyl([0.009, 0.009, 0.005, 12], { key: "dot" + i, at: [0.05 + i * 0.058, 0.233, 0], kind: "black" })
    ),
    P.box([0.16, 0.06, 0.14], { at: [0.72, 0.26, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.07, 12], { at: [-0.2, 0.24, 0.12], kind: "red" }),
    P.cyl([0.02, 0.02, 0.07, 12], { at: [-0.2, 0.24, -0.12], kind: "black" }),
    P.cyl([0.02, 0.02, 0.05, 12], { at: [0.2, 0.02, 0.14], rot: [Math.PI / 2, 0, 0], kind: "steel" })
  );
}

export const Component = SparkTimer;
export default SparkTimer;

/* @component hydrometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function Hydrometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, density = 1.1, ...rest }) {
  const sink = Math.max(0, Math.min(1, (density - 0.8) / 0.6));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.2, 0.2, 0.9, 40, 1, true], { at: [0, 0.45, 0], kind: "glass" }),
    P.disc([0.195, 40], { at: [0, 0.005, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.18, 0.18, 0.62, 40], { at: [0, 0.32, 0], kind: "water" }),
    grp(
      { position: [0, 0.5 + sink * 0.18, 0] },
      P.sph([0.075, 24, 18], { at: [0, -0.12, 0], kind: "glass" }),
      P.cyl([0.03, 0.03, 0.4, 20], { at: [0, 0.12, 0], kind: "glass" }),
      P.cyl([0.032, 0.032, 0.26, 20], { at: [0, 0.16, 0], kind: "ivory" }),
      Array.from({ length: 9 }, (_, i) =>
        P.box([0.05, 0.004, 0.006], { key: "hs" + i, at: [0.0, 0.05 + i * 0.028, 0.033], kind: "black" })
      ),
      Array.from({ length: 12 }, (_, i) =>
        P.sph([0.012, 8, 6], { key: "shot" + i, at: [Math.cos(i) * 0.03, -0.16 + (i % 3) * 0.015, Math.sin(i) * 0.03], kind: "steel" })
      )
    ),
    P.tor([0.2, 0.012, 8, 40], { at: [0, 0.9, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" })
  );
}

export const Component = Hydrometer;
export default Hydrometer;

/* @component measuring-cup */
import { P, grp } from "../../_shared/lab-kit.js";

export function MeasuringCup({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, fill = 0.5, ...rest }) {
  const level = Math.max(0, Math.min(1, fill));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.cyl([0.3, 0.22, 0.44, 44, 1, true], { at: [0, 0.22, 0], kind: "glass" }),
    P.disc([0.22, 44], { at: [0, 0.002, 0], rot: [-Math.PI / 2, 0, 0], kind: "glass" }),
    P.cyl([0.295, 0.222, 0.4, 44, 1, true], { at: [0, 0.06, 0], kind: "water", opacity: 0.5 }),
    level > 0 && P.cyl([0.29 - level * 0.06, 0.23 + level * 0.06, level * 0.4, 44], { at: [0, level * 0.2 + 0.005, 0], kind: "water", opacity: 0.8 }),
    P.tor([0.3, 0.012, 8, 44], { at: [0, 0.44, 0], rot: [Math.PI / 2, 0, 0], kind: "glass" }),
    P.tor([0.12, 0.016, 8, 24, Math.PI * 1.1], { at: [0.32, 0.24, 0], rot: [0, 0, -Math.PI * 0.55], kind: "glass" }),
    Array.from({ length: 6 }, (_, i) =>
      P.box([0.06, 0.004, 0.005], { key: "mc" + i, at: [-0.24 + i * 0.008, 0.1 + i * 0.055, 0.28], kind: "black" })
    )
  );
}

export const Component = MeasuringCup;
export default MeasuringCup;

/* @component plumb-bob */
import { P, grp } from "../../_shared/lab-kit.js";

export function PlumbBob({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, angle = 0, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.5, 0.05, 0.34], { at: [0, 0.025, 0], kind: "castIron" }),
    P.cyl([0.025, 0.03, 0.95, 20], { at: [-0.14, 0.5, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.34, 16], { at: [-0.14, 0.96, 0.16], rot: [Math.PI / 2, 0, 0], kind: "steel" }),
    grp(
      { position: [-0.14, 0.96, 0.31], rotation: [0, 0, angle] },
      P.cyl([0.004, 0.004, 0.66, 8], { at: [0, -0.33, 0], kind: "ivory" }),
      P.sph([0.03, 16, 12], { at: [0, -0.66, 0], kind: "brass" }),
      P.cone([0.045, 0.18, 20], { at: [0, -0.75, 0], rot: [Math.PI, 0, 0], kind: "brass" }),
      P.cyl([0.01, 0.01, 0.02, 10], { at: [0, -0.85, 0], kind: "steel" })
    )
  );
}

export const Component = PlumbBob;
export default PlumbBob;

/* @component air-track */
import { P, grp } from "../../_shared/lab-kit.js";

export function AirTrack({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, tilt = 0, gliderAt = 0.55, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [0, 0, tilt] },
      P.box([1.9, 0.09, 0.2], { at: [0, 0.34, 0], kind: "aluminum" }),
      P.box([1.86, 0.02, 0.16], { at: [0, 0.39, 0], kind: "steel" }),
      Array.from({ length: 13 }, (_, i) =>
        P.cyl([0.008, 0.008, 0.012, 10], { key: "hole" + i, at: [-0.78 + i * 0.13, 0.4, 0], kind: "darkIron" })
      ),
      P.box([0.03, 0.1, 0.18], { at: [0.94, 0.4, 0], kind: "rubber" }),
      P.box([0.03, 0.1, 0.18], { at: [-0.94, 0.4, 0], kind: "rubber" }),
      grp(
        { position: [gliderAt, 0.46, 0] },
        P.box([0.16, 0.07, 0.19], { at: [0, 0, 0], kind: "steel" }),
        P.box([0.04, 0.1, 0.2], { at: [0.08, 0.03, 0], kind: "steel" }),
        P.box([0.04, 0.1, 0.2], { at: [-0.08, 0.03, 0], kind: "steel" }),
        P.box([0.015, 0.12, 0.2], { at: [0, 0.08, 0], kind: "red" })
      ),
      P.cyl([0.03, 0.03, 0.32, 16], { at: [-0.7, 0.2, 0], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.32, 16], { at: [0.7, 0.2, 0], kind: "steel" }),
      P.cyl([0.045, 0.045, 0.03, 16], { at: [-0.7, 0.03, 0], kind: "rubber" }),
      P.cyl([0.045, 0.045, 0.03, 16], { at: [0.7, 0.03, 0], kind: "rubber" })
    )
  );
}

export const Component = AirTrack;
export default AirTrack;

/* @component spring-oscillator */
import { P, grp } from "../../_shared/lab-kit.js";

export function SpringOscillator({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stretch = 0.6, ...rest }) {
  const coils = Array.from({ length: 9 }, (_, i) =>
    P.tor([0.055, 0.008, 8, 24], { key: "coil" + i, at: [0, 0.62 + (i / 8) * stretch * 0.4, 0], rot: [Math.PI / 2, 0, 0], kind: "steel" })
  );
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.52, 0.05, 0.34], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.cyl([0.025, 0.03, 1.15, 20], { at: [-0.2, 0.6, 0], kind: "steel" }),
    P.cyl([0.02, 0.02, 0.36, 16], { at: [-0.03, 1.16, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    ...coils,
    P.cyl([0.004, 0.004, 0.12, 8], { at: [0, 0.56, 0], kind: "steel" }),
    P.sph([0.085, 20, 16], { at: [0, 0.5 - stretch * 0.05, 0], kind: "chrome" }),
    P.box([0.04, 0.6, 0.02], { at: [0.18, 0.42, 0.05], kind: "ivory" }),
    Array.from({ length: 7 }, (_, i) =>
      P.box([0.03, 0.004, 0.006], { key: "sc" + i, at: [0.16, 0.2 + i * 0.075, 0.062], kind: "black" })
    )
  );
}

export const Component = SpringOscillator;
export default SpringOscillator;

/* @component spring-body */
import { P, grp } from "../../_shared/lab-kit.js";

export function SpringBody({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, stretch = 0.35, radius = 0.16, coils = 14, ...rest }) {
  const length = 1.05 + Math.max(0, Math.min(1.2, Number(stretch) || 0)) * 0.8;
  return grp(
    { position: at, rotation, scale, ...rest },
    Array.from({ length: Math.max(6, Math.round(coils)) }, (_, i) => P.tor([radius, 0.022, 10, 32], {
      key: "spring-ring-" + i,
      at: [0, length / 2 - (i / Math.max(1, coils - 1)) * length, 0],
      rot: [Math.PI / 2, 0, 0],
      kind: "chrome"
    }))
  );
}

export const Component = SpringBody;
export default SpringBody;

/* @component iron-clamp */
import { P, grp } from "../../_shared/lab-kit.js";

export function IronClamp({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.22, 0.12, 0.26], { kind: "brass" }),
    P.box([0.08, 0.28, 0.12], { at: [0.12, -0.15, 0], kind: "brass" })
  );
}

export const Component = IronClamp;
export default IronClamp;

/* @component pointer */
import { P, grp } from "../../_shared/lab-kit.js";

export function Pointer({ at = [0, 0, 0], rotation = [0, 0, Math.PI / 2], scale = 1, ...rest }) {
  return grp({ position: at, rotation, scale, ...rest }, P.cyl([0.018, 0.018, 0.5, 16], { kind: "deepRed" }));
}

export const Component = Pointer;
export default Pointer;

/* @component tuning-fork */
import { P, grp } from "../../_shared/lab-kit.js";

export function TuningFork({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, ringing = true, ...rest }) {
  const amp = ringing ? 0.012 : 0;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.42, 0.22, 0.24], { at: [0, 0.11, 0], kind: "darkWood" }),
    P.cyl([0.06, 0.06, 0.02, 20], { at: [0, 0.22, 0], kind: "black" }),
    P.cyl([0.03, 0.03, 0.16, 20], { at: [0, 0.31, 0], kind: "steel" }),
    P.box([0.16, 0.05, 0.05], { at: [0, 0.39, 0], kind: "steel" }),
    P.box([0.035, 0.42, 0.05], { at: [-0.07 - amp, 0.59, 0], kind: "steel" }),
    P.box([0.035, 0.42, 0.05], { at: [0.07 + amp, 0.59, 0], kind: "steel" }),
    P.sph([0.022, 12, 10], { at: [-0.07 - amp, 0.8, 0], kind: "steel" }),
    P.sph([0.022, 12, 10], { at: [0.07 + amp, 0.8, 0], kind: "steel" }),
    ringing && P.tor([0.13, 0.004, 6, 40], { at: [0, 0.66, 0], rot: [Math.PI / 2, 0, 0], kind: "steel", opacity: 0.25 })
  );
}

export const Component = TuningFork;
export default TuningFork;

/* @component newton-tube */
import { P, grp } from "../../_shared/lab-kit.js";

export function NewtonTube({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, vacuum = true, inverted = false, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.66, 0.05, 0.26], { at: [0, 0.025, 0], kind: "darkWood" }),
    P.box([0.05, 0.3, 0.2], { at: [-0.24, 0.18, 0], kind: "castIron" }),
    P.box([0.05, 0.3, 0.2], { at: [0.24, 0.18, 0], kind: "castIron" }),
    P.cyl([0.11, 0.11, 1.1, 40, 1, true], { at: [0, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.115, 0.115, 0.04, 40], { at: [-0.53, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.115, 0.115, 0.04, 40], { at: [0.53, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "brass" }),
    P.cyl([0.02, 0.02, 0.1, 12], { at: [0.6, 0.44, 0], rot: [0, 0, Math.PI / 2], kind: "steel" }),
    P.tor([0.05, 0.01, 8, 24], { at: [0.62, 0.44, 0], rot: [0, Math.PI / 2, 0], kind: "red" }),
    grp(
      { position: [0, inverted ? 0.38 : 0.52, 0] },
      P.box([0.16, 0.012, 0.06], { at: [0, 0, 0], rot: [0, 0, inverted ? Math.PI : 0], kind: "ivory" }),
      P.box([0.1, 0.008, 0.04], { at: [0.06, 0.012, 0], rot: [0, 0, inverted ? Math.PI : 0], kind: "ivory" }),
      P.cyl([0.035, 0.035, 0.012, 20], { at: [-0.14, -0.02, 0], kind: "brass" }),
      vacuum && P.sph([0.012, 8, 6], { at: [-0.24, 0.02, 0], kind: "white" })
    )
  );
}

export const Component = NewtonTube;
export default NewtonTube;

/* @component communicating-vessels */
import { P, grp } from "../../_shared/lab-kit.js";

export function CommunicatingVessels({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, level = 0.55, ...rest }) {
  const lv = Math.max(0.05, Math.min(0.9, level));
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.9, 0.04, 0.3], { at: [0, 0.02, 0], kind: "white" }),
    P.cyl([0.075, 0.075, 0.66, 28], { at: [-0.3, 0.35, 0], kind: "glass" }),
    P.cyl([0.11, 0.07, 0.5, 28], { at: [0, 0.27, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.8, 24], { at: [0.28, 0.42, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.22, 24], { at: [0.34, 0.79, 0], rot: [0, 0, -Math.PI / 3], kind: "glass" }),
    P.cyl([0.045, 0.045, 0.86, 20], { at: [0, 0.05, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.cyl([0.07, 0.062, lv * 0.64, 28], { at: [-0.3, 0.04 + (lv * 0.64) / 2, 0], kind: "water" }),
    P.cyl([0.1, 0.062, lv * 0.48, 28], { at: [0, 0.04 + (lv * 0.48) / 2, 0], kind: "water" }),
    P.cyl([0.045, 0.045, lv * 0.78, 24], { at: [0.28, 0.04 + (lv * 0.78) / 2, 0], kind: "water" }),
    P.cyl([0.042, 0.042, 0.84, 20], { at: [0, 0.05, 0], rot: [0, 0, Math.PI / 2], kind: "water" })
  );
}

export const Component = CommunicatingVessels;
export default CommunicatingVessels;

/* @component u-tube-manometer */
import { P, grp } from "../../_shared/lab-kit.js";

export function UTubeManometer({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, delta = 0.12, ...rest }) {
  const left = 0.34 - delta;
  const right = 0.34 + delta;
  return grp(
    { position: at, rotation, scale, ...rest },
    P.box([0.6, 0.7, 0.04], { at: [0, 0.42, -0.09], kind: "ivory" }),
    Array.from({ length: 12 }, (_, i) =>
      P.box([0.1, 0.004, 0.006], { key: "ut" + i, at: [-0.19, 0.12 + i * 0.05, -0.066], kind: "black" })
    ),
    P.cyl([0.05, 0.05, 0.62, 28], { at: [-0.13, 0.38, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.62, 28], { at: [0.13, 0.38, 0], kind: "glass" }),
    P.cyl([0.05, 0.05, 0.26, 28], { at: [0, 0.07, 0], rot: [0, 0, Math.PI / 2], kind: "glass" }),
    P.sph([0.05, 20, 16], { at: [-0.13, 0.07, 0], kind: "glass" }),
    P.sph([0.05, 20, 16], { at: [0.13, 0.07, 0], kind: "glass" }),
    P.cyl([0.042, 0.042, left * 0.62, 24], { at: [-0.13, 0.06 + (left * 0.62) / 2, 0], kind: "deepRed" }),
    P.cyl([0.042, 0.042, right * 0.62, 24], { at: [0.13, 0.06 + (right * 0.62) / 2, 0], kind: "deepRed" }),
    P.cyl([0.042, 0.042, 0.26, 24], { at: [0, 0.07, 0], rot: [0, 0, Math.PI / 2], kind: "deepRed" }),
    P.cyl([0.02, 0.02, 0.08, 12], { at: [0.13, 0.72, 0], kind: "rubber" })
  );
}

export const Component = UTubeManometer;
export default UTubeManometer;

/* @component force-sensor */
import { P, grp } from "../../_shared/lab-kit.js";

export function ForceSensor({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, value = 4.8, ...rest }) {
  return grp(
    { position: at, rotation, scale, ...rest },
    grp(
      { rotation: [-0.1, 0, 0] },
      P.box([0.16, 0.3, 0.12], { at: [0, 0.16, 0], kind: "darkIron" }),
      P.box([0.14, 0.12, 0.02], { at: [0, 0.2, 0.062], kind: "black" }),
      P.box([0.1, 0.05, 0.006], { at: [0, 0.21, 0.075], kind: "green" }),
      P.box([0.13, 0.05, 0.015], { at: [0, 0.1, 0.06], kind: "steel" }),
      P.cyl([0.03, 0.03, 0.08, 16], { at: [0, 0.31, 0], kind: "steel" }),
      P.tor([0.045, 0.009, 8, 24, Math.PI], { at: [0, 0.37, 0], kind: "steel" }),
      P.cyl([0.008, 0.008, 0.02, 8], { at: [0, 0.42, 0], kind: "steel" }),
      P.cyl([0.02, 0.02, 0.14, 12], { at: [0, 0.05, 0], kind: "steel" }),
      P.cyl([0.045, 0.045, 0.04, 16], { at: [0, 0.33, 0], kind: "red" }),
      P.cyl([0.005, 0.005, 0.4, 8], { at: [0.1, 0.12, -0.02], rot: [0.4, 0, 0.3], kind: "black" })
    )
  );
}

export const Component = ForceSensor;
export default ForceSensor;
